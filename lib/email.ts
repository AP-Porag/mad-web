// lib/email.ts
import { Resend } from "resend"

import { isConfigured } from "@/lib/env"

const API_KEY = process.env.RESEND_API_KEY
const FROM_ADDRESS =
    process.env.RESEND_FROM_EMAIL ?? "Mad Brain <hello@madbrain.dev>"

let cachedClient: Resend | null = null

function getClient(): Resend | null {
    if (!isConfigured(API_KEY)) return null
    if (cachedClient) return cachedClient
    cachedClient = new Resend(API_KEY as string)
    return cachedClient
}

export type SendEmailInput = {
    readonly to: string | ReadonlyArray<string>
    readonly subject: string
    readonly html: string
    readonly text?: string
    readonly replyTo?: string
}

export type SendEmailResult = {
    readonly skipped: boolean
    readonly success: boolean
    readonly error?: string
    readonly id?: string
}

export async function sendEmail(
    input: SendEmailInput,
): Promise<SendEmailResult> {
    const client = getClient()
    if (!client) {
        console.warn("[email] RESEND_API_KEY not configured, skipping send")
        return { skipped: true, success: false }
    }

    try {
        const result = await client.emails.send({
            from: FROM_ADDRESS,
            to: typeof input.to === "string" ? input.to : [...input.to],
            subject: input.subject,
            html: input.html,
            text: input.text,
            replyTo: input.replyTo,
        })
        if (result.error) {
            console.warn("[email] send failed:", result.error)
            return {
                skipped: false,
                success: false,
                error: result.error.message,
            }
        }
        return {
            skipped: false,
            success: true,
            id: result.data?.id,
        }
    } catch (error) {
        const message = error instanceof Error ? error.message : "unknown_error"
        console.warn("[email] send threw:", message)
        return { skipped: false, success: false, error: message }
    }
}
