// lib/notifications.ts
import { sendEmail } from "@/lib/email"
import { isConfigured } from "@/lib/env"
import { getNotificationsCollection } from "@/lib/mongodb"
import { sendTelegramMessage } from "@/lib/telegram"
import {
    NOTIFICATION_TARGETS,
    resolveEmailRecipients,
    shouldSendTelegram,
    type NotificationEvent,
} from "@/content/notificationTargets"

type Channel = "email" | "telegram"

type ChannelResult = {
    attempted: boolean
    success: boolean
    error?: string
}

const SUBJECT_PREFIX = {
    booking: "[Mad Brain] New booking",
    newEstimate: "[Mad Brain] New estimate",
    chatStarted: "[Mad Brain] Chat started",
    contactForm: "[Mad Brain] Contact form",
    testimonial: "[Mad Brain] New testimonial",
    intentClick: "[Mad Brain] Intent click",
    newsletter: "[Mad Brain] Newsletter signup",
} satisfies Record<NotificationEvent, string>

function buildHtml(
    event: NotificationEvent,
    payload: Record<string, unknown>,
): string {
    const rows = Object.entries(payload)
        .map(
            ([key, value]) =>
                `<tr><td style="padding:6px 12px;border:1px solid #E5E1D6;font-family:monospace;font-size:12px;color:#6B7280;">${escape(key)}</td><td style="padding:6px 12px;border:1px solid #E5E1D6;font-family:Inter,sans-serif;font-size:13px;color:#0A0E1A;">${escape(stringify(value))}</td></tr>`,
        )
        .join("")

    return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#FAFAF7;font-family:Inter,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E1D6;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 24px;border-bottom:1px solid #E5E1D6;">
      <div style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#FF5500;font-weight:600;">${escape(event)}</div>
      <h1 style="margin:6px 0 0;font-size:18px;color:#0A0E1A;">${escape(SUBJECT_PREFIX[event])}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;">${rows}</table>
  </div>
</body></html>`
}

function buildTelegramText(
    event: NotificationEvent,
    payload: Record<string, unknown>,
): string {
    const lines = Object.entries(payload).map(
        ([key, value]) => `<b>${escape(key)}</b>: ${escape(stringify(value))}`,
    )
    return `🔔 <b>${escape(SUBJECT_PREFIX[event])}</b>\n\n${lines.join("\n")}`
}

function stringify(value: unknown): string {
    if (value === null || value === undefined) return "—"
    if (typeof value === "string") return value
    if (typeof value === "number" || typeof value === "boolean") return String(value)
    try {
        return JSON.stringify(value)
    } catch {
        return String(value)
    }
}

function escape(input: string): string {
    return input
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
}

export async function dispatchNotification(
    eventType: NotificationEvent,
    payload: Record<string, unknown>,
): Promise<void> {
    const channels: Record<Channel, ChannelResult> = {
        email: { attempted: false, success: false },
        telegram: { attempted: false, success: false },
    }

    const emailRecipients = resolveEmailRecipients(eventType)
    if (emailRecipients.length > 0) {
        channels.email.attempted = true
        try {
            const result = await sendEmail({
                to: emailRecipients,
                subject: SUBJECT_PREFIX[eventType],
                html: buildHtml(eventType, payload),
            })
            channels.email.success = result.success
            if (!result.success && result.error) {
                channels.email.error = result.error
            } else if (result.skipped) {
                channels.email.error = "skipped_not_configured"
            }
        } catch (error) {
            channels.email.success = false
            channels.email.error =
                error instanceof Error ? error.message : "unknown_error"
        }
    }

    if (
        shouldSendTelegram(eventType) &&
        isConfigured(
            process.env.TELEGRAM_BOT_TOKEN,
            NOTIFICATION_TARGETS.telegramGroupChatId,
        )
    ) {
        channels.telegram.attempted = true
        try {
            const result = await sendTelegramMessage(
                buildTelegramText(eventType, payload),
                [{ chatId: NOTIFICATION_TARGETS.telegramGroupChatId as string }],
            )
            channels.telegram.success = result.sent > 0
            if (result.errors.length > 0) {
                channels.telegram.error = result.errors.join(",")
            }
        } catch (error) {
            channels.telegram.success = false
            channels.telegram.error =
                error instanceof Error ? error.message : "unknown_error"
        }
    } else if (shouldSendTelegram(eventType)) {
        channels.telegram.attempted = false
        channels.telegram.error = "not_configured"
    }

    try {
        const collection = await getNotificationsCollection()
        await collection.insertOne({
            eventType,
            payload,
            channels: {
                email: channels.email,
                telegram: channels.telegram,
            },
            createdAt: new Date(),
        } as never)
    } catch (error) {
        console.warn("[notifications] failed to log dispatch:", error)
    }
}
