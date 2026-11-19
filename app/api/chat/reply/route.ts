// app/api/chat/reply/route.ts
import { NextResponse } from "next/server"
import { z } from "zod"
import * as XLSX from "xlsx"

import { generateChatReply, type AiAttachment, type ChatTurn } from "@/lib/ai"
import { chatVerificationRequired, isChatTokenValid } from "@/lib/bot-protection"
import { addAttachment, addMessage } from "@/lib/chat"

const MAX_FILE_BYTES = 3 * 1024 * 1024 // 3 MB (Vercel request body limit safety)
const MAX_EXTRACT_CHARS = 8000

const ALLOWED_TYPES = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/gif",
    "application/pdf",
    "text/csv",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
] as const

const replySchema = z.object({
    sessionId: z.string().min(8).max(64),
    chatToken: z.string().max(256).optional(),
    messages: z
        .array(
            z.object({
                role: z.enum(["user", "assistant"]),
                content: z.string().min(1).max(4000),
            }),
        )
        .min(1)
        .max(40),
    attachment: z
        .object({
            name: z.string().min(1).max(200),
            mediaType: z.enum(ALLOWED_TYPES),
            data: z.string().min(1),
        }).optional(),
    context: z
        .object({
            timezone: z.string().max(64).optional(),
            localTime: z.string().max(64).optional(),
            page: z.string().max(512).optional(),
            isReturning: z.boolean().optional(),
            returnGapHours: z.number().min(0).max(100_000).optional(),
        })
        .optional(),
})

const RATE_LIMIT = 20
const WINDOW_MS = 60_000
const hits = new Map<string, number[]>()

function getClientIp(request: Request): string {
    const forwarded = request.headers.get("x-forwarded-for")
    if (forwarded) return forwarded.split(",")[0]!.trim()
    return request.headers.get("x-real-ip") ?? "unknown"
}

function isRateLimited(ip: string): boolean {
    const now = Date.now()
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
    if (recent.length >= RATE_LIMIT) {
        hits.set(ip, recent)
        return true
    }
    recent.push(now)
    hits.set(ip, recent)
    return false
}

/** Turns spreadsheet/CSV base64 into readable text for the AI and the DB. */
function extractSpreadsheetText(base64: string, mediaType: string): string | undefined {
    try {
        const buffer = Buffer.from(base64, "base64")
        if (mediaType === "text/csv") {
            return buffer.toString("utf-8").slice(0, MAX_EXTRACT_CHARS)
        }
        const workbook = XLSX.read(buffer, { type: "buffer" })
        const parts: string[] = []
        for (const sheetName of workbook.SheetNames) {
            const sheet = workbook.Sheets[sheetName]
            if (!sheet) continue
            parts.push(`--- Sheet: ${sheetName} ---`)
            parts.push(XLSX.utils.sheet_to_csv(sheet))
            if (parts.join("\n").length > MAX_EXTRACT_CHARS) break
        }
        return parts.join("\n").slice(0, MAX_EXTRACT_CHARS)
    } catch (err) {
        console.error("[chat/reply] spreadsheet extraction failed:", err)
        return undefined
    }
}

export async function POST(request: Request): Promise<NextResponse> {
    const ip = getClientIp(request)
    if (isRateLimited(ip)) {
        return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 })
    }

    let raw: unknown
    try {
        raw = await request.json()
    } catch {
        return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
    }

    const parsed = replySchema.safeParse(raw)
    if (!parsed.success) {
        return NextResponse.json(
            { ok: false, error: "validation_failed", issues: parsed.error.flatten() },
            { status: 400 },
        )
    }

    const data = parsed.data

    if (!isChatTokenValid(data.sessionId, data.chatToken)) {
        return chatVerificationRequired()
    }

    // Prepare the attachment (if any): extract spreadsheets, size-check everything.
    let aiAttachment: AiAttachment | undefined
    if (data.attachment) {
        const sizeBytes = Math.floor((data.attachment.data.length * 3) / 4)
        if (sizeBytes > MAX_FILE_BYTES) {
            return NextResponse.json({ ok: false, error: "file_too_large" }, { status: 413 })
        }

        const isSheet =
            data.attachment.mediaType === "text/csv" ||
            data.attachment.mediaType === "application/vnd.ms-excel" ||
            data.attachment.mediaType ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"

        const extractedText = isSheet
            ? extractSpreadsheetText(data.attachment.data, data.attachment.mediaType)
            : undefined

        aiAttachment = {
            name: data.attachment.name,
            mediaType: data.attachment.mediaType,
            data: isSheet ? undefined : data.attachment.data,
            extractedText,
        }

        // Persist the original (base64) + readable extraction to the session.
        // The "brain" software reads/decodes these from the same database.
        await Promise.allSettled([
            addAttachment(data.sessionId, {
                name: data.attachment.name,
                mediaType: data.attachment.mediaType,
                size: sizeBytes,
                data: data.attachment.data,
                extractedText,
                at: new Date(),
            }),
        ])
    }

    const reply = await generateChatReply({
        history: data.messages as ChatTurn[],
        attachment: aiAttachment,
        context: data.context,
    })

    // AI unconfigured or failed → client shows the canned fallback.
    if (!reply) {
        return NextResponse.json({ ok: true, reply: null }, { status: 200 })
    }

    await Promise.allSettled([
        addMessage(data.sessionId, {
            from: "alyssa",
            body: reply,
            at: new Date(),
        }),
    ])

    return NextResponse.json({ ok: true, reply }, { status: 200 })
}
