// lib/booking/emails.ts
// Customer confirmation email. Inline styles are intentional — email clients ignore classes.
import { SITE } from "@/lib/site"

export type ConfirmationEmailInput = {
  readonly name: string
  readonly dateLabel: string
  readonly timeLabel: string
  readonly endTimeLabel: string
  readonly zoneLabel: string
  readonly hostTimeLabel: string
  readonly durationMinutes: number
  readonly meetingPlatform: string
  readonly meetLink: string | null
  readonly icsUrl: string
  readonly calendarInviteSent: boolean
}

export type EmailContent = { subject: string; html: string; text: string }

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export function buildConfirmationEmail(input: ConfirmationEmailInput): EmailContent {
  const firstName = input.name.trim().split(/\s+/)[0] ?? input.name
  const subject = `Confirmed: your call with Mad Brain — ${input.dateLabel}`
  const inviteLine = input.calendarInviteSent
    ? "A Google Calendar invite with the Meet link is in your inbox too."
    : "Use the button below to add the call to your calendar."

  const whereCell = input.meetLink
    ? `<a href="${escapeHtml(input.meetLink)}" style="color:#FF5500;text-decoration:none;">${escapeHtml(input.meetingPlatform)}</a>`
    : `${escapeHtml(input.meetingPlatform)} — link in your calendar invite`

  const row = (label: string, value: string): string =>
    `<tr><td style="padding:10px 0;width:96px;vertical-align:top;color:#6B7280;font-size:13px;">${label}</td><td style="padding:10px 0;font-size:14px;color:#0A0E1A;">${value}</td></tr>`

  const joinButton = input.meetLink
    ? `<a href="${escapeHtml(input.meetLink)}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 20px;background:#FF5500;color:#FFFFFF;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;">Join on ${escapeHtml(input.meetingPlatform)}</a>`
    : ""

  const html = `
<div style="margin:0;padding:32px 16px;background:#FAFAF7;font-family:Inter,-apple-system,'Segoe UI',Roboto,sans-serif;color:#0A0E1A;">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E1D6;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 28px;border-bottom:1px solid #E5E1D6;font-family:'JetBrains Mono',Menlo,Consolas,monospace;font-size:15px;font-weight:600;">Mad Brain<span style="color:#FF5500;">.</span></div>
    <div style="padding:28px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#FF5500;">Call confirmed</p>
      <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;font-weight:600;">You're booked, ${escapeHtml(firstName)}.</h1>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">${inviteLine}</p>
      <table role="presentation" style="width:100%;border-collapse:collapse;border-top:1px solid #E5E1D6;border-bottom:1px solid #E5E1D6;margin:0 0 24px;">
        ${row("When", `${escapeHtml(input.dateLabel)}<br/>${escapeHtml(input.timeLabel)} – ${escapeHtml(input.endTimeLabel)} (${escapeHtml(input.zoneLabel)})`)}
        ${row("Length", `${input.durationMinutes} minutes`)}
        ${row("Where", whereCell)}
        ${row("Our time", escapeHtml(input.hostTimeLabel))}
      </table>
      <div style="margin:0 0 24px;">
        ${joinButton}<a href="${escapeHtml(input.icsUrl)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 19px;border:1px solid #E5E1D6;color:#0A0E1A;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;">Add to calendar</a>
      </div>
      <p style="margin:0 0 8px;font-size:14px;font-weight:600;">What to expect</p>
      <ul style="margin:0 0 20px;padding-left:18px;font-size:14px;line-height:1.8;color:#374151;">
        <li>No sales pitch — a straight conversation about what you're building.</li>
        <li>An honest read on fit, scope, and timing.</li>
        <li>A clear next step, even if it isn't with us.</li>
      </ul>
      <p style="margin:0;font-size:13px;line-height:1.6;color:#6B7280;">Need to reschedule? Just reply to this email.</p>
    </div>
  </div>
  <p style="max-width:560px;margin:16px auto 0;font-size:12px;color:#6B7280;text-align:center;">Mad Brain — Custom software development studio · <a href="${SITE.url}" style="color:#6B7280;">madbrain.dev</a></p>
</div>`

  const text = [
    `You're booked, ${firstName}.`,
    "",
    `When: ${input.dateLabel}, ${input.timeLabel} – ${input.endTimeLabel} (${input.zoneLabel})`,
    `Length: ${input.durationMinutes} minutes`,
    input.meetLink ? `Join: ${input.meetLink}` : `Where: ${input.meetingPlatform} (link in your calendar invite)`,
    `Our time: ${input.hostTimeLabel}`,
    "",
    `Add to calendar: ${input.icsUrl}`,
    "",
    inviteLine,
    "Need to reschedule? Just reply to this email.",
    "",
    "— Mad Brain",
  ].join("\n")

  return { subject, html, text }
}