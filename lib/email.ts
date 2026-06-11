// lib/email.ts — ADDITION (append; do not regenerate the existing file)
// Adds the estimate email template alongside the existing Resend client + sendEmail() helper.

import { sendEmail } from "@/lib/email"
import { formatPrice, type EstimateResult, type EstimatorAnswers } from "@/lib/estimator"
import { getServiceBySlug } from "@/content/services"
import { SITE } from "@/lib/site"

type SendEstimateEmailInput = {
  to: string
  token: string
  answers: EstimatorAnswers
  estimate: EstimateResult
}

export async function sendEstimateEmail(
  input: SendEstimateEmailInput,
): Promise<{ skipped?: boolean; id?: string }> {
  const { to, token, answers, estimate } = input
  const service = getServiceBySlug(answers.service)
  const serviceTitle = service?.title ?? "your project"
  const range = `${formatPrice(estimate.priceLow)} – ${formatPrice(estimate.priceHigh)}`
  const timeline = `${estimate.timelineWeeksLow}–${estimate.timelineWeeksHigh} weeks`

  const interestedUrl = `${SITE.url}/api/intent/${token}?action=interested`
  const adjustUrl = `${SITE.url}/api/intent/${token}?action=adjust`
  const laterUrl = `${SITE.url}/api/intent/${token}?action=later`

  const featureCount = answers.features.length
  const sizeLabel =
    answers.size === "focused" ? "focused" : answers.size === "medium" ? "medium" : "large"
  const speedLabel =
    answers.speed === "asap" ? "as soon as possible" : answers.speed === "normal" ? "a normal timeline" : "a flexible timeline"

  const subject = `Your estimate for ${serviceTitle} — Mad Brain`

  const text = [
    `Hi there,`,
    ``,
    `Here's your estimate for a ${serviceTitle} project.`,
    ``,
    `What you told us: a ${sizeLabel} build, ${featureCount} feature${featureCount === 1 ? "" : "s"}, ${speedLabel}.`,
    ``,
    `Estimated range: ${range}`,
    `Estimated timeline: ${timeline}`,
    ``,
    `This is a starting range based on what you told us. The final number depends on what we discover during the discovery call.`,
    ``,
    `This works — let's talk: ${interestedUrl}`,
    `Want to adjust the scope: ${adjustUrl}`,
    `Not the right time: ${laterUrl}`,
    ``,
    `— Mad Brain`,
    `${SITE.url}`,
  ].join("\n")

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#0A0E1A;">
    <p style="font-family:'JetBrains Mono',monospace;font-weight:500;font-size:18px;color:#0A0E1A;">madbrain<span style="color:#FF5500;">.dev</span></p>
    <p>Hi there,</p>
    <p>Here's your estimate for a <strong>${serviceTitle}</strong> project.</p>
    <p style="color:#6B7280;font-size:14px;">A ${sizeLabel} build · ${featureCount} feature${featureCount === 1 ? "" : "s"} · ${speedLabel}.</p>
    <div style="border:1px solid #E5E1D6;border-radius:12px;padding:20px;margin:20px 0;">
      <p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#6B7280;">Estimated range</p>
      <p style="margin:6px 0 0;font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:600;">${range}</p>
      <p style="margin:10px 0 0;font-size:14px;color:#6B7280;">Estimated timeline: ${timeline}</p>
    </div>
    <p style="font-size:14px;color:#6B7280;">This is a starting range based on what you told us. The final number depends on what we discover during the discovery call.</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
      <tr><td style="padding-bottom:10px;">
        <a href="${interestedUrl}" style="display:inline-block;background:#FF5500;color:#FFFFFF;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:600;">This works — let's talk</a>
      </td></tr>
      <tr><td style="padding-bottom:10px;">
        <a href="${adjustUrl}" style="display:inline-block;border:1px solid #E5E1D6;color:#0A0E1A;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:600;">Want to adjust the scope</a>
      </td></tr>
      <tr><td>
        <a href="${laterUrl}" style="font-size:13px;color:#6B7280;text-decoration:underline;">Not the right time</a>
      </td></tr>
    </table>
    <p style="font-size:13px;color:#6B7280;">— Mad Brain · <a href="${SITE.url}" style="color:#6B7280;">${SITE.url.replace("https://", "")}</a></p>
  </div>`

  return sendEmail({ to, subject, html, text })
}