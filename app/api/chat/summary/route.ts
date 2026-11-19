// app/api/chat/summary/route.ts  — FULL REPLACEMENT
import { NextResponse } from "next/server"
import { z } from "zod"

import {
    generateChatSummary,
    generateFollowUpEmail,
    type ChatTurn,
} from "@/lib/ai"
import {
    getSession,
    markFollowUpEmailed,
    saveLeadFromChat,
    updateSessionInsights,
} from "@/lib/chat"
import {
    ALYSSA_FROM,
    sendChatFollowUpEmail,
    sendPersonalizedFollowUpEmail,
} from "@/lib/email"
import { chatVerificationRequired, isChatTokenValid } from "@/lib/bot-protection"
import { isDbConfigured } from "@/lib/mongodb"
import { dispatchNotification } from "@/lib/notifications"

const summarySchema = z.object({
    sessionId: z.string().min(8).max(64),
    chatToken: z.string().max(256).optional(),
    page: z.string().min(1).max(512).optional().default("/"),
    messages: z
        .array(
            z.object({
                role: z.enum(["user", "assistant"]),
                content: z.string().min(1).max(4000),
            }),
        )
        .min(2)
        .max(60),
    allowFollowUpEmail: z.boolean().optional().default(false),
})

const RATE_LIMIT = 10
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

    const parsed = summarySchema.safeParse(raw)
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

    const result = await generateChatSummary(data.messages as ChatTurn[])

    if (!result) {
        return NextResponse.json({ ok: true, summarized: false }, { status: 200 })
    }

    const { summary, insights } = result
    const partialFailures: string[] = []

    // Geo fallback: prefer what the visitor said; fall back to silent geo capture.
    if (isDbConfigured()) {
        const session = await getSession(data.sessionId)
        if (session?.geo) {
            if (!insights.country && session.geo.country) insights.country = session.geo.country
            if (!insights.city && session.geo.city) {
                insights.city = decodeURIComponent(session.geo.city)
            }
        }
    }

    const detailEntries: Record<string, string> = {}
    if (insights.name) detailEntries["Name"] = insights.name
    if (insights.email) detailEntries["Email"] = insights.email
    if (insights.phone) detailEntries["Phone"] = insights.phone
    if (insights.whatsapp) detailEntries["WhatsApp"] = insights.whatsapp
    if (insights.company) detailEntries["Company"] = insights.company
    if (insights.industry) detailEntries["Industry"] = insights.industry
    if (insights.country) detailEntries["Country"] = insights.country
    if (insights.city) detailEntries["City"] = insights.city
    if (insights.budget) detailEntries["Budget signal"] = insights.budget
    if (insights.timeline) detailEntries["Timeline"] = insights.timeline
    if (insights.surface && insights.surface !== "unknown") {
        detailEntries["Project type"] =
            insights.surface === "public"
                ? "Public-facing"
                : insights.surface === "internal"
                    ? "Internal tool"
                    : "Public + internal"
    }
    const p = insights.persona
    if (p?.role) detailEntries["Role"] = p.role
    if (p?.urgency) detailEntries["Urgency"] = p.urgency
    if (p?.preferredChannel) detailEntries["Prefers"] = p.preferredChannel
    if (p?.technicalLevel) detailEntries["Technical level"] = p.technicalLevel
    if (insights.nextStep) detailEntries["Suggested next step"] = insights.nextStep
    detailEntries["Page"] = data.page

    // NOTE: no `link` — the "Open →" line is gone. We'll re-add it pointing to
    // the brain software's session view once that exists.
    const [dbResult, leadResult, notifyResult] = await Promise.allSettled([
        updateSessionInsights(data.sessionId, summary, insights),
        saveLeadFromChat({
            sessionId: data.sessionId,
            insights,
            summary,
            page: data.page,
        }),
        dispatchNotification("chatStarted", {
            title: "Chat summary",
            summary,
            details: detailEntries,
            from: ALYSSA_FROM,
        }),
    ])

    if (dbResult.status === "rejected") {
        partialFailures.push("mongodb")
        console.error("[chat/summary] DB update failed:", dbResult.reason)
    }
    if (leadResult.status === "rejected") {
        partialFailures.push("lead")
        console.error("[chat/summary] lead save failed:", leadResult.reason)
    }
    if (notifyResult.status === "rejected") {
        partialFailures.push("notifications")
        console.error("[chat/summary] notification failed:", notifyResult.reason)
    }

    // Visitor follow-up email — personalized, once per session, email channel only.
    if (insights.email) {
        let shouldEmail = false
        if (isDbConfigured()) {
            const session = await getSession(data.sessionId)
            shouldEmail = !session?.followUpEmailedAt
        } else {
            shouldEmail = data.allowFollowUpEmail
        }

        if (shouldEmail) {
            const personalized = await generateFollowUpEmail(
                data.messages as ChatTurn[],
                insights,
            )

            const [emailResult] = await Promise.allSettled([
                personalized
                    ? sendPersonalizedFollowUpEmail({
                        to: insights.email,
                        name: insights.name,
                        subject: personalized.subject,
                        paragraphs: personalized.paragraphs,
                        options: personalized.options,
                    })
                    : sendChatFollowUpEmail({ to: insights.email, name: insights.name }),
            ])
            if (emailResult.status === "fulfilled" && emailResult.value.success) {
                await Promise.allSettled([markFollowUpEmailed(data.sessionId)])
            } else if (emailResult.status === "rejected") {
                partialFailures.push("followup_email")
                console.error("[chat/summary] follow-up email failed:", emailResult.reason)
            }
        }
    }

    return NextResponse.json(
        { ok: true, summarized: true, hasContact: Boolean(insights.email || insights.phone || insights.whatsapp), partialFailures },
        { status: 200 },
    )
}
