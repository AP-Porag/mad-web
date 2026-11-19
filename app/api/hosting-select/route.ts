// app/api/hosting-select/route.ts
import { NextResponse } from "next/server"

import { z } from "zod"

import { botBlockedResponse, runBotChecks } from "@/lib/bot-protection"
import { BOT_ACTIONS, botFieldsSchema } from "@/lib/bot-protection-shared"
import { getClientIp } from "@/lib/booking/rate-limit"
import { sendEmail } from "@/lib/email"
import { sendTelegramMessage } from "@/lib/telegram"
import {
  SETUP_ADDONS,
  addOnCost,
  getPlan,
  type PlanId,
} from "@/content/hostingPackages"

export const runtime = "nodejs"

const planIds = ["flexible", "annual", "biennial"] as const

const SelectionSchema = z.object({
  clientToken: z.string().optional(),
  clientName: z.string().max(120).optional(),
  plan: z.enum(planIds),
  monthly: z.number().nonnegative(),
  setupTotal: z.number().nonnegative(),
  selected: z.array(z.string()).max(50),
  method: z.enum(["whatsapp", "email", "both"]),
  whatsapp: z.string().max(40).optional(),
  email: z.string().email().optional(),
}).merge(botFieldsSchema)

function buildLines(plan: PlanId, selectedIds: string[]): string[] {
  const kept = SETUP_ADDONS.filter((a) => selectedIds.includes(a.id))
  return kept.map((a) => {
    const cost = addOnCost(a, plan)
    return `• ${a.name} — ${cost === 0 ? "Free" : `$${cost}`}`
  })
}

export async function POST(request: Request): Promise<NextResponse> {
  let parsed: z.infer<typeof SelectionSchema>
  try {
    const json: unknown = await request.json()
    parsed = SelectionSchema.parse(json)
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 })
  }

  const bot = await runBotChecks(parsed, { ip: getClientIp(request), action: BOT_ACTIONS.hosting })
  if (!bot.ok) {
    // Honeypot: pretend success, email no one.
    if (bot.silent) return NextResponse.json({ ok: true, partialFailures: [] })
    return botBlockedResponse(bot)
  }

  const plan = getPlan(parsed.plan)
  const adminEmail = process.env.RESEND_ADMIN_EMAIL ?? "hello@madbrain.dev"
  const addonLines = buildLines(parsed.plan, parsed.selected)

  const summaryText = [
    `New hosting selection${parsed.clientName ? ` from ${parsed.clientName}` : ""}`,
    parsed.clientToken ? `Client token: ${parsed.clientToken}` : "Token: (generic page)",
    "",
    `Plan: ${plan.name} — $${parsed.monthly}/mo (${plan.billingLabel})`,
    `One-time setup: ${parsed.setupTotal === 0 ? "$0 (included)" : `$${parsed.setupTotal}`}`,
    addonLines.length ? "Add-ons:" : "Add-ons: none",
    ...addonLines,
    "",
    `Contact via: ${parsed.method}`,
    parsed.whatsapp ? `WhatsApp: ${parsed.whatsapp}` : "",
    parsed.email ? `Email: ${parsed.email}` : "",
  ]
    .filter(Boolean)
    .join("\n")

  const adminHtml = `<pre style="font-family:ui-monospace,monospace;font-size:14px;white-space:pre-wrap">${summaryText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")}</pre>`

  const clientHtml = `
    <div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0A0E1A">
      <p>Hi${parsed.clientName ? ` ${parsed.clientName}` : ""},</p>
      <p>Thanks — we've received your managed hosting selection:</p>
      <p><strong>${plan.name}</strong> — $${parsed.monthly}/mo (${plan.billingLabel})<br/>
      One-time setup: ${parsed.setupTotal === 0 ? "$0 (included)" : `$${parsed.setupTotal}`}</p>
      ${addonLines.length ? `<p>Add-ons:<br/>${addonLines.join("<br/>")}</p>` : ""}
      <p>We'll send your invoice with payment details shortly. No payment is needed until you receive it.</p>
      <p>— Mad Brain, a custom software development studio</p>
    </div>`

  // Every external call degrades gracefully; the user already saw success.
  const tasks: Promise<unknown>[] = [
    sendTelegramMessage(summaryText),
    sendEmail({
      to: adminEmail,
      subject: `Hosting selection: ${plan.name}${parsed.clientName ? ` — ${parsed.clientName}` : ""}`,
      html: adminHtml,
    }),
  ]

  if (parsed.email) {
    tasks.push(
      sendEmail({
        to: parsed.email,
        subject: "Your Mad Brain managed hosting selection",
        html: clientHtml,
      }),
    )
  }

  const results = await Promise.allSettled(tasks)
  const partialFailures = results
    .map((r, i) => (r.status === "rejected" ? `task_${i}` : null))
    .filter((v): v is string => v !== null)

  return NextResponse.json({ ok: true, partialFailures })
}