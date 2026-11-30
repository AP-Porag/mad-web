// app/api/intent/[token]/route.ts
import { NextResponse } from "next/server";

import { Estimate, getEstimatesCollection } from "@/lib/mongodb";
import { dispatchNotification } from "@/lib/notifications";
import { formatPrice } from "@/lib/estimator";
import { SITE } from "@/lib/site";

type Action = "interested" | "adjust" | "later";

const STATUS_BY_ACTION: Record<Action, Estimate["status"]> = {
  interested: "interested",
  adjust: "adjusting",
  later: "not_now",
};

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isAction(value: string | null): value is Action {
  return value === "interested" || value === "adjust" || value === "later";
}

export async function GET(
  request: Request,
  context: { params: Promise<{ token: string }> },
): Promise<NextResponse> {
  const { token } = await context.params;
  const url = new URL(request.url);
  const actionParam = url.searchParams.get("action");
  const action: Action = isAction(actionParam) ? actionParam : "interested";

  const destinations: Record<Action, string> = {
    interested: `${SITE.url}/book/${token}`,
    adjust: `${SITE.url}/tools/project-cost-estimator/adjust?token=${token}`,
    later: `${SITE.url}/blog`,
  };

  try {
    const collection = await getEstimatesCollection();
    const estimate = await collection.findOne({ token });

    await collection.updateOne(
      { token },
      {
        $set: { status: STATUS_BY_ACTION[action], updatedAt: new Date() },
        $push: {
          intentClicks: {
            action,
            clickedAt: new Date(),
            ip: getClientIp(request),
            userAgent: request.headers.get("user-agent") ?? "unknown",
          },
        },
      },
    );

    if (estimate) {
      const range =
        estimate.estimate && typeof estimate.estimate.priceLow === "number"
          ? `${formatPrice(estimate.estimate.priceLow)} – ${formatPrice(estimate.estimate.priceHigh)}`
          : "unknown";
      await dispatchNotification("intentClick", {
        token,
        title: `Intent: ${action}`,
        summary: `${estimate.email ?? "unknown"} clicked ${action}`,
        email: estimate.email ?? "unknown",
        action,
        service:
          typeof estimate.answers?.service === "string"
            ? estimate.answers.service
            : "unknown",
        range,
      }).catch((error: unknown) => {
        console.error("[intent] notification failed", error);
      });
    }
  } catch (error) {
    console.error("[intent] tracking failed", error);
  }

  return NextResponse.redirect(destinations[action], { status: 302 });
}
