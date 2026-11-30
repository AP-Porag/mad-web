// app/api/estimate/route.ts
//need to work on this
import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { z } from "zod";

import { getServiceBySlug } from "@/content/services";
import { botBlockedResponse, runBotChecks } from "@/lib/bot-protection";
import { BOT_ACTIONS, botFieldsSchema } from "@/lib/bot-protection-shared";
import { sendEstimateEmail } from "@/lib/email";
import {
  buildEstimateRows,
  calculateEstimate,
  type EstimatorAnswers,
  type FeatureId,
} from "@/lib/estimator";
import { getEstimatesCollection } from "@/lib/mongodb";
import { dispatchNotification } from "@/lib/notifications";
import { formatPrice } from "@/lib/estimator";

const featureEnum = z.enum([
  "user-accounts",
  "payments",
  "admin-dashboard",
  "email-notifications",
  "file-uploads",
  "api-integration",
  "ai-features",
  "mobile-app",
  "multi-language",
  "real-time",
  "advanced-reporting",
  "custom-design",
]);

const answersSchema = z.object({
  service: z.enum([
    "custom-databases",
    "excel-to-web",
    "admin-panels",
    "saas-mvp",
    "api-integration",
    "web-scraping",
    "ai-integration",
    "mobile-apps",
    "legacy-modernization",
    "database-tuning",
    "crms-tools",
    "hosting",
  ]),
  size: z.enum(["focused", "medium", "large"]),
  features: z.array(featureEnum).max(12),
  dataSource: z.enum(["fresh", "migrating", "connecting"]),
  speed: z.enum(["asap", "normal", "flexible"]),
  description: z.string().min(20).max(2000),
});

const payloadSchema = z
  .object({
    answers: answersSchema,
    email: z.string().email().max(320),
    sessionId: z.string().max(128).optional(),
    source: z.string().max(128).optional(),
  })
  .merge(botFieldsSchema);

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request): Promise<NextResponse> {
  let parsed: z.infer<typeof payloadSchema>;
  try {
    const json = (await request.json()) as unknown;
    parsed = payloadSchema.parse(json);
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_input" },
      { status: 400 },
    );
  }

  const answers: EstimatorAnswers = {
    ...parsed.answers,
    features: parsed.answers.features as FeatureId[],
  };
  const estimate = calculateEstimate(answers);
  const token = nanoid(16);

  const bot = await runBotChecks(parsed, {
    ip: getClientIp(request),
    action: BOT_ACTIONS.estimate,
  });
  if (!bot.ok) {
    // Honeypot: show the estimate as usual, but store nothing and email no one.
    if (bot.silent)
      return NextResponse.json({ ok: true, token, estimate }, { status: 200 });
    return botBlockedResponse(bot);
  }
  const partialFailures: string[] = [];

  const estimatesCollection = await getEstimatesCollection();
  const dbWrite = estimatesCollection
    .insertOne({
      token,
      service: parsed.answers.service,
      email: parsed.email,
      answers,
      estimate,
      status: "new",
      source: parsed.source ?? "estimator",
      sessionId: parsed.sessionId ?? null,
      ip: getClientIp(request),
      intentClicks: [],
      createdAt: new Date(),
    })
    .catch((error: unknown) => {
      partialFailures.push("mongodb");
      console.error("[estimate] mongodb write failed", error);
      return null;
    });

  const range = `${formatPrice(estimate.priceLow)} – ${formatPrice(estimate.priceHigh)}`;

  const emailSend = sendEstimateEmail({
    to: parsed.email,
    token,
    answers,
    estimate,
  }).catch((error: unknown) => {
    partialFailures.push("email");
    console.error("[estimate] email send failed", error);
    return { skipped: true };
  });

  // Every field the client entered — nothing skipped.
  const serviceTitle =
    getServiceBySlug(answers.service)?.title ?? answers.service;
  const details: Record<string, string> = { "Client email": parsed.email };
  for (const row of buildEstimateRows(answers, estimate, serviceTitle)) {
    details[row.label] = row.value;
  }
  details.Source = parsed.source ?? "estimator";
  details["Estimate token"] = token;

  const notify = dispatchNotification("newEstimate", {
    title: "💰 New Estimate Request",
    summary: `${serviceTitle} — ${range} · ${parsed.email}`,
    details,
  }).catch((error: unknown) => {
    partialFailures.push("telegram");
    console.error("[estimate] notification failed", error);
    return null;
  });

  await Promise.allSettled([dbWrite, emailSend, notify]);

  return NextResponse.json(
    {
      ok: true,
      token,
      estimate,
      ...(partialFailures.length > 0 ? { partialFailures } : {}),
    },
    { status: 200 },
  );
}
