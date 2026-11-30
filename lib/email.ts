// lib/email.ts
import { Resend } from "resend";

import { getServiceBySlug } from "@/content/services";
import { isConfigured } from "@/lib/env";
import {
  buildEstimateRows,
  formatPrice,
  type EstimateResult,
  type EstimatorAnswers,
} from "@/lib/estimator";
import { SITE } from "@/lib/site";

const API_KEY = process.env.RESEND_API_KEY;
const FROM_ADDRESS =
  process.env.RESEND_FROM_EMAIL ?? "Mad Brain <hello@madbrain.dev>";

export const ALYSSA_FROM = "Alyssa at Mad Brain <alyssa@madbrain.dev>";
export const ALYSSA_REPLY_TO = "alyssa@madbrain.dev";

let cachedClient: Resend | null = null;

function getClient(): Resend | null {
  if (!isConfigured(API_KEY)) return null;
  if (cachedClient) return cachedClient;
  cachedClient = new Resend(API_KEY as string);
  return cachedClient;
}

export type SendEmailInput = {
  readonly to: string | ReadonlyArray<string>;
  readonly subject: string;
  readonly html: string;
  readonly text?: string;
  readonly replyTo?: string;
  readonly from?: string;
  readonly attachments?: Array<{
    // ← Add this
    filename: string;
    content: string | Buffer; // For ICS, use Buffer
    content_type?: string; // MIME type
  }>;
};

export type SendEmailResult = {
  readonly skipped: boolean;
  readonly success: boolean;
  readonly error?: string;
  readonly id?: string;
};

/**
 * Sends a transactional email via Resend.
 * Default sender is FROM_ADDRESS (hello@); pass `from` to override per email
 * (e.g. ALYSSA_FROM for chat-related emails).
 * Graceful degradation: when RESEND_API_KEY is unset, logs a warning and
 * returns { skipped: true } without throwing.
 */
export async function sendEmail(
  input: SendEmailInput,
): Promise<SendEmailResult> {
  const client = getClient();
  if (!client) {
    console.warn("[email] RESEND_API_KEY not configured, skipping send");
    return { skipped: true, success: false };
  }

  try {
    const result = await client.emails.send({
      from: input.from ?? FROM_ADDRESS,
      to: typeof input.to === "string" ? input.to : [...input.to],
      subject: input.subject,
      html: input.html,
      text: input.text,
      replyTo: input.replyTo,
    });
    if (result.error) {
      console.warn("[email] send failed:", result.error);
      return { skipped: false, success: false, error: result.error.message };
    }
    return { skipped: false, success: true, id: result.data?.id };
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown_error";
    console.warn("[email] send threw:", message);
    return { skipped: false, success: false, error: message };
  }
}

// ---------------------------------------------------------------------------
// Estimate email template — calls sendEmail() directly (same module)
// ---------------------------------------------------------------------------

type SendEstimateEmailInput = {
  to: string;
  token: string;
  answers: EstimatorAnswers;
  estimate: EstimateResult;
};

export async function sendEstimateEmail(
  input: SendEstimateEmailInput,
): Promise<SendEmailResult> {
  const { to, token, answers, estimate } = input;
  const service = getServiceBySlug(answers.service);
  const serviceTitle = service?.title ?? "your project";
  const range = `${formatPrice(estimate.priceLow)} – ${formatPrice(estimate.priceHigh)}`;
  const timeline = `${estimate.timelineWeeksLow}–${estimate.timelineWeeksHigh} weeks`;

  const interestedUrl = `${SITE.url}/api/intent/${token}?action=interested`;
  const adjustUrl = `${SITE.url}/api/intent/${token}?action=adjust`;
  const laterUrl = `${SITE.url}/api/intent/${token}?action=later`;

  const featureCount = answers.features.length;
  const sizeLabel =
    answers.size === "focused"
      ? "focused"
      : answers.size === "medium"
        ? "medium"
        : "large";
  const speedLabel =
    answers.speed === "asap"
      ? "as soon as possible"
      : answers.speed === "normal"
        ? "a normal timeline"
        : "a flexible timeline";

  const subject = `Your estimate for ${serviceTitle} — Mad Brain`;

  // Everything the client entered, in the same order as the estimator.
  const answerRows = buildEstimateRows(answers, estimate, serviceTitle).filter(
    (row) =>
      row.label !== "Estimated range" && row.label !== "Estimated timeline",
  );
  const answersText = answerRows.map((row) => `${row.label}: ${row.value}`);
  const answersHtml = answerRows
    .map(
      (row) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #E5E1D6;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#6B7280;vertical-align:top;white-space:nowrap;">${escapeHtmlText(row.label)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #E5E1D6;font-size:14px;color:#0A0E1A;line-height:1.6;white-space:pre-line;">${escapeHtmlText(row.value)}</td>
        </tr>`,
    )
    .join("");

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
    `Your answers:`,
    ...answersText,
    ``,
    `This is a starting range based on what you told us. The final number depends on what we discover during the discovery call.`,
    ``,
    `This works — let's talk: ${interestedUrl}`,
    `Want to adjust the scope: ${adjustUrl}`,
    `Not the right time: ${laterUrl}`,
    ``,
    `— Mad Brain`,
    `${SITE.url}`,
  ].join("\n");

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
    <p style="margin:24px 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#6B7280;">Your answers</p>
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #E5E1D6;border-radius:12px;border-collapse:separate;overflow:hidden;margin:0 0 20px;">${answersHtml}
    </table>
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
  </div>`;

  return sendEmail({ to, subject, html, text });
}

// ---------------------------------------------------------------------------
// Chat follow-up email — sent to the visitor once Alyssa captures their email.
// Sent FROM alyssa@madbrain.dev; replies go to alyssa@madbrain.dev.
// ---------------------------------------------------------------------------

export async function sendChatFollowUpEmail(input: {
  to: string;
  name?: string;
}): Promise<SendEmailResult> {
  const greetingName = input.name ? input.name.split(" ")[0] : "there";
  const subject = "Thanks for chatting with us — Mad Brain";

  const text = [
    `Hi ${greetingName},`,
    ``,
    `Thanks for chatting with me on the Mad Brain site. Our team has the full context of your conversation and will follow up within 24 hours.`,
    ``,
    `If you'd rather move faster, you can:`,
    `Book a call: ${SITE.url}/book`,
    `Get a cost estimate: ${SITE.url}/tools/project-cost-estimator`,
    ``,
    `Mad Brain is a custom software development studio. We build the software and systems behind successful businesses — and we stick around for the long run.`,
    ``,
    `— Alyssa, Client Partner at Mad Brain`,
    `${SITE.url}`,
  ].join("\n");

  const html = `
  <div style="background:#FAFAF7;padding:32px 16px;">
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;">
      <p style="font-family:'JetBrains Mono',monospace;font-weight:500;font-size:18px;color:#0A0E1A;margin:0 0 20px;">madbrain<span style="color:#FF5500;">.dev</span></p>
      <div style="background:#FFFFFF;border:1px solid #E5E1D6;border-radius:12px;padding:28px 24px;">
        <p style="margin:0 0 14px;font-size:16px;color:#0A0E1A;">Hi ${escapeHtmlText(greetingName)},</p>
        <p style="margin:0 0 14px;font-size:14px;color:#0A0E1A;line-height:1.6;">Thanks for chatting with me on the Mad Brain site. Our team has the full context of your conversation and will follow up within 24 hours.</p>
        <p style="margin:0 0 20px;font-size:14px;color:#6B7280;line-height:1.6;">If you'd rather move faster:</p>
        <table role="presentation" cellpadding="0" cellspacing="0">
          <tr><td style="padding-bottom:10px;">
            <a href="${SITE.url}/book" style="display:inline-block;background:#FF5500;color:#FFFFFF;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:600;font-size:14px;">Book a call</a>
          </td></tr>
          <tr><td>
            <a href="${SITE.url}/tools/project-cost-estimator" style="display:inline-block;border:1px solid #E5E1D6;color:#0A0E1A;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:600;font-size:14px;">Get a cost estimate</a>
          </td></tr>
        </table>
        <p style="margin:24px 0 0;font-size:13px;color:#6B7280;line-height:1.6;">Mad Brain is a custom software development studio. We build the software and systems behind successful businesses — and we stick around for the long run.</p>
      </div>
      <p style="font-size:12px;color:#6B7280;margin:20px 0 0;">— Alyssa, Client Partner at Mad Brain · <a href="${SITE.url}" style="color:#6B7280;">${SITE.url.replace("https://", "")}</a></p>
    </div>
  </div>`;

  return sendEmail({
    to: input.to,
    subject,
    html,
    text,
    from: ALYSSA_FROM,
    replyTo: ALYSSA_REPLY_TO,
  });
}

// ADDITION to lib/email.ts — append at the end of the file (before escapeHtmlText
// if you prefer, anywhere top-level). Nothing else in email.ts changes.

// ---------------------------------------------------------------------------
// Personalized follow-up email — AI-written content in the branded shell
// ---------------------------------------------------------------------------

export async function sendPersonalizedFollowUpEmail(input: {
  to: string;
  name?: string;
  subject: string;
  paragraphs: string[];
  options: { title: string; description: string; benefit: string }[];
}): Promise<SendEmailResult> {
  const greetingName = input.name ? input.name.split(" ")[0] : "there";

  const text = [
    `Hi ${greetingName},`,
    ``,
    ...input.paragraphs.flatMap((p) => [p, ""]),
    ...(input.options.length > 0
      ? [
          `Proposed directions:`,
          ...input.options.flatMap((o, i) => [
            `${i + 1}. ${o.title}`,
            `   ${o.description}`,
            `   Why it helps: ${o.benefit}`,
            ``,
          ]),
        ]
      : []),
    `Book a call: ${SITE.url}/book`,
    `Cost estimator: ${SITE.url}/tools/project-cost-estimator`,
    ``,
    `— Alyssa, Client Partner at Mad Brain`,
    `${SITE.url}`,
  ].join("\n");

  const paragraphsHtml = input.paragraphs
    .map(
      (p) =>
        `<p style="margin:0 0 14px;font-size:14px;color:#0A0E1A;line-height:1.6;">${escapeHtmlText(p)}</p>`,
    )
    .join("");

  const optionsHtml =
    input.options.length > 0
      ? `<div style="margin:6px 0 20px;">
          ${input.options
            .map(
              (o, i) => `
          <div style="border:1px solid #E5E1D6;border-radius:12px;padding:16px;margin:0 0 12px;">
            <p style="margin:0 0 6px;font-size:14px;font-weight:600;color:#0A0E1A;">${i + 1}. ${escapeHtmlText(o.title)}</p>
            <p style="margin:0 0 6px;font-size:13px;color:#0A0E1A;line-height:1.6;">${escapeHtmlText(o.description)}</p>
            <p style="margin:0;font-size:13px;color:#6B7280;line-height:1.6;"><span style="color:#FF5500;font-weight:600;">Why it helps:</span> ${escapeHtmlText(o.benefit)}</p>
          </div>`,
            )
            .join("")}
        </div>`
      : "";

  const html = `
  <div style="background:#FAFAF7;padding:32px 16px;">
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;">
      <p style="font-family:'JetBrains Mono',monospace;font-weight:500;font-size:18px;color:#0A0E1A;margin:0 0 20px;">madbrain<span style="color:#FF5500;">.dev</span></p>
      <div style="background:#FFFFFF;border:1px solid #E5E1D6;border-radius:12px;padding:28px 24px;">
        <p style="margin:0 0 14px;font-size:16px;color:#0A0E1A;">Hi ${escapeHtmlText(greetingName)},</p>
        ${paragraphsHtml}
        ${optionsHtml}
        <table role="presentation" cellpadding="0" cellspacing="0">
          <tr><td style="padding-bottom:10px;">
            <a href="${SITE.url}/book" style="display:inline-block;background:#FF5500;color:#FFFFFF;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:600;font-size:14px;">Book a call</a>
          </td></tr>
          <tr><td>
            <a href="${SITE.url}/tools/project-cost-estimator" style="display:inline-block;border:1px solid #E5E1D6;color:#0A0E1A;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:600;font-size:14px;">Get a cost estimate</a>
          </td></tr>
        </table>
      </div>
      <p style="font-size:12px;color:#6B7280;margin:20px 0 0;">— Alyssa, Client Partner at Mad Brain · <a href="${SITE.url}" style="color:#6B7280;">${SITE.url.replace("https://", "")}</a></p>
    </div>
  </div>`;

  return sendEmail({
    to: input.to,
    subject: input.subject,
    html,
    text,
    from: ALYSSA_FROM,
    replyTo: ALYSSA_REPLY_TO,
  });
}

function escapeHtmlText(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
