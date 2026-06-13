// lib/notifications.ts
import { NOTIFICATION_TARGETS } from "@/content/notificationTargets"
import { sendEmail } from "@/lib/email"
import { isConfigured } from "@/lib/env"
import { getNotificationsCollection, isDbConfigured } from "@/lib/mongodb"
import { sendTelegramMessage, escapeTelegramHtml } from "@/lib/telegram"


export type NotificationEvent = keyof typeof NOTIFICATION_TARGETS.routes

export type EventPayload = {
    title: string
    summary: string
    email?: string
    service?: string | Record<string, any>
    action?: string
    range?: string
    timeline?: string
    details?: string | Record<string, any>
    token?:string
    link?: string
    /** Optional sender override, e.g. ALYSSA_FROM for chat events */
    from?: string
    attachments?: Array<{  // ← Add this
        filename: string
        content: string
        contentType?: string
    }>
}

/**
 * Fires all configured notification channels for an event.
 * Never throws. Each channel is independent: if Telegram fails, email still
 * goes; if both fail, the calling form submission still succeeds.
 *
 * TELEGRAM FORMAT — human readable, one item per line, no JSON:
 *   🔔 New chat — Mad Brain
 *   Visitor opened a chat from the homepage — Page: /
 *   First message: Hey, Alyssa
 *   Referrer: localhost:3000
 */
export async function dispatchNotification(
    event: NotificationEvent,
    payload: EventPayload,
): Promise<void> {
    const route = NOTIFICATION_TARGETS.routes[event]
    if (!route) return

    const emailTargets: string[] =
        route.emails === "all"
            ? [...NOTIFICATION_TARGETS.emails]
            : ((route.emails as unknown as string[]) ?? [])

    const telegramText = buildTelegramText(payload)

    const [telegramResult, emailResult] = await Promise.allSettled([
        route.telegram === "group"
            ? sendTelegramMessage(telegramText)
            : Promise.resolve({ sent: 0, failed: 0, errors: ["disabled"] }),
        emailTargets.length > 0 && isConfigured(process.env.RESEND_API_KEY)
            ? sendEmail({
                to: emailTargets,
                subject: `${payload.title} — Mad Brain`,
                html: buildAdminEmailHtml(payload),
                text: buildPlainText(payload),
                from: payload.from,
            })
            : Promise.resolve({ skipped: true, success: false }),
    ])

    if (isDbConfigured()) {
        try {
            const col = await getNotificationsCollection()
            if (col) {
                await col.insertOne({
                    event,
                    payload,
                    telegramResult:
                        telegramResult.status === "fulfilled"
                            ? telegramResult.value
                            : { error: String(telegramResult.reason) },
                    emailResult:
                        emailResult.status === "fulfilled"
                            ? emailResult.value
                            : { error: String(emailResult.reason) },
                    createdAt: new Date(),
                } as any)
            }
        } catch (err) {
            console.error("[notifications] audit log failed", err)
        }
    }
}

function buildTelegramText(payload: EventPayload): string {
    const lines: string[] = []
    lines.push(`🔔 <b>${escapeTelegramHtml(payload.title)} — Mad Brain</b>`)
    lines.push(escapeTelegramHtml(payload.summary))

    if (payload.details) {
        for (const [key, value] of Object.entries(payload.details)) {
            if (!value) continue
            lines.push(`<b>${escapeTelegramHtml(key)}:</b> ${escapeTelegramHtml(value)}`)
        }
    }

    if (payload.link) {
        lines.push(`<a href="${payload.link}">Open →</a>`)
    }

    return lines.join("\n")
}

function buildPlainText(payload: EventPayload): string {
    const lines = [payload.title, "", payload.summary, ""]
    if (payload.details) {
        for (const [key, value] of Object.entries(payload.details)) {
            if (!value) continue
            lines.push(`${key}: ${value}`)
        }
    }
    if (payload.link) lines.push("", payload.link)
    return lines.join("\n")
}

/** Branded admin notification email — Mad Brain theme, scannable rows. */
function buildAdminEmailHtml(payload: EventPayload): string {
    const rows = payload.details
        ? Object.entries(payload.details)
            .filter(([, v]) => Boolean(v))
            .map(
                ([key, value]) => `
        <tr>
          <td style="padding:10px 16px;border-bottom:1px solid #E5E1D6;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#6B7280;white-space:nowrap;vertical-align:top;">${escapeHtml(key)}</td>
          <td style="padding:10px 16px;border-bottom:1px solid #E5E1D6;font-size:14px;color:#0A0E1A;line-height:1.6;">${escapeHtml(value)}</td>
        </tr>`,
            )
            .join("")
        : ""

    const button = payload.link
        ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 0;"><tr><td>
        <a href="${payload.link}" style="display:inline-block;background:#FF5500;color:#FFFFFF;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:600;font-size:14px;">Open →</a>
      </td></tr></table>`
        : ""

    return `
  <div style="background:#FAFAF7;padding:32px 16px;">
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;">
      <p style="font-family:'JetBrains Mono',monospace;font-weight:500;font-size:18px;color:#0A0E1A;margin:0 0 20px;">madbrain<span style="color:#FF5500;">.dev</span></p>
      <div style="background:#FFFFFF;border:1px solid #E5E1D6;border-radius:12px;overflow:hidden;">
        <div style="padding:20px 16px;border-bottom:2px solid #FF5500;">
          <p style="margin:0;font-size:18px;font-weight:600;color:#0A0E1A;">${escapeHtml(payload.title)}</p>
          <p style="margin:6px 0 0;font-size:14px;color:#6B7280;line-height:1.6;">${escapeHtml(payload.summary)}</p>
        </div>
        ${rows ? `<table role="presentation" cellpadding="0" cellspacing="0" width="100%">${rows}</table>` : ""}
      </div>
      ${button}
      <p style="font-size:12px;color:#6B7280;margin:24px 0 0;">Internal notification · Mad Brain</p>
    </div>
  </div>`
}

function escapeHtml(s: string): string {
    return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
}
