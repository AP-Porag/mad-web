// lib/telegram.ts
import { isConfigured } from "@/lib/env"

export type TelegramResult = {
    readonly sent: number
    readonly failed: number
    readonly errors: ReadonlyArray<string>
}

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN

type TelegramTarget = {
    readonly chatId: string
}

export async function sendTelegramMessage(
    text: string,
    targets: ReadonlyArray<TelegramTarget>,
): Promise<TelegramResult> {
    if (!isConfigured(BOT_TOKEN)) {
        console.warn("[telegram] TELEGRAM_BOT_TOKEN not configured, skipping")
        return { sent: 0, failed: 0, errors: ["not_configured"] }
    }
    if (targets.length === 0) {
        return { sent: 0, failed: 0, errors: [] }
    }

    let sent = 0
    let failed = 0
    const errors: string[] = []

    await Promise.all(
        targets.map(async (target) => {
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
                errors.push(
                    error instanceof Error ? error.message : "unknown_error",
                )
            }
        }),
    )

    if (failed > 0) {
        console.warn("[telegram] some sends failed:", errors)
    }

    return { sent, failed, errors }
}
