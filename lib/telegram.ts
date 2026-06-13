// lib/telegram.ts
import { isConfigured } from "@/lib/env"

export type TelegramResult = {
    readonly sent: number
    readonly failed: number
    readonly errors: ReadonlyArray<string>
}

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const GROUP_CHAT_ID = process.env.TELEGRAM_GROUP_CHAT_ID

type TelegramTarget = {
    readonly chatId: string
}

export function isTelegramConfigured(): boolean {
    return isConfigured(BOT_TOKEN, GROUP_CHAT_ID)
}

/**
 * Sends a Telegram message.
 * When `targets` is omitted, defaults to the team group (TELEGRAM_GROUP_CHAT_ID).
 * Graceful degradation: missing env vars → logs a warning, never throws.
 */
export async function sendTelegramMessage(
    text: string,
    targets?: ReadonlyArray<TelegramTarget>,
): Promise<TelegramResult> {
    if (!isConfigured(BOT_TOKEN)) {
        console.warn("[telegram] TELEGRAM_BOT_TOKEN not configured, skipping")
        return { sent: 0, failed: 0, errors: ["not_configured"] }
    }

    const resolvedTargets: ReadonlyArray<TelegramTarget> =
        targets ??
        (isConfigured(GROUP_CHAT_ID) ? [{ chatId: GROUP_CHAT_ID as string }] : [])

    if (resolvedTargets.length === 0) {
        console.warn("[telegram] no targets (TELEGRAM_GROUP_CHAT_ID not configured), skipping")
        return { sent: 0, failed: 0, errors: ["not_configured"] }
    }

    let sent = 0
    let failed = 0
    const errors: string[] = []

    await Promise.all(
        resolvedTargets.map(async (target) => {
            try {
                const res = await fetch(
                    `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            chat_id: target.chatId,
                            text,
                            parse_mode: "HTML",
                            disable_web_page_preview: true,
                        }),
                        signal: AbortSignal.timeout(5000),
                    },
                )
                if (!res.ok) {
                    failed += 1
                    const detail = await res.text().catch(() => "")
                    errors.push(`http_${res.status}:${detail.slice(0, 200)}`)
                    return
                }
                sent += 1
            } catch (error) {
                failed += 1
                errors.push(error instanceof Error ? error.message : "unknown_error")
            }
        }),
    )

    if (failed > 0) {
        console.warn("[telegram] some sends failed:", errors)
    }

    return { sent, failed, errors }
}

/** Helper to escape HTML special chars in message body */
export function escapeTelegramHtml(s: string): string {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}
