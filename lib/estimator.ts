// lib/estimator.ts

export type ServiceSlug =
  | "custom-databases"
  | "excel-to-web"
  | "admin-panels"
  | "saas-mvp"
  | "api-integration"
  | "web-scraping"
  | "ai-integration"
  | "mobile-apps"
  | "legacy-modernization"
  | "database-tuning"
  | "crms-tools"
  | "hosting";

export type ProjectSize = "focused" | "medium" | "large";
export type DataSource = "fresh" | "migrating" | "connecting";
export type Speed = "asap" | "normal" | "flexible";

export type FeatureId =
  | "user-accounts"
  | "payments"
  | "admin-dashboard"
  | "email-notifications"
  | "file-uploads"
  | "api-integration"
  | "ai-features"
  | "mobile-app"
  | "multi-language"
  | "real-time"
  | "advanced-reporting"
  | "custom-design";

export type EstimatorAnswers = {
  service: ServiceSlug;
  size: ProjectSize;
  features: FeatureId[];
  dataSource: DataSource;
  speed: Speed;
  description: string;
};

export type EstimateResult = {
  priceLow: number;
  priceHigh: number;
  timelineWeeksLow: number;
  timelineWeeksHigh: number;
};

type ServiceBase = { low: number; high: number; baseWeeks: number };

// Base prices in USD. Tuned for Mad Brain's $1,500–$15,000 sweet spot.
const SERVICE_BASE: Record<ServiceSlug, ServiceBase> = {
  "custom-databases": { low: 2000, high: 4500, baseWeeks: 3 },
  "excel-to-web": { low: 1800, high: 4000, baseWeeks: 3 },
  "admin-panels": { low: 2500, high: 5000, baseWeeks: 3.5 },
  "saas-mvp": { low: 3800, high: 5900, baseWeeks: 4.8 },
  "api-integration": { low: 1500, high: 3500, baseWeeks: 2.5 },
  "web-scraping": { low: 1500, high: 3200, baseWeeks: 2.5 },
  "ai-integration": { low: 2800, high: 5500, baseWeeks: 4 },
  "mobile-apps": { low: 3500, high: 6500, baseWeeks: 5 },
  "legacy-modernization": { low: 3000, high: 6000, baseWeeks: 4.5 },
  "database-tuning": { low: 1500, high: 3000, baseWeeks: 2 },
  "crms-tools": { low: 2500, high: 5000, baseWeeks: 3.5 },
  hosting: { low: 1500, high: 2500, baseWeeks: 1.5 },
};

const SIZE_MULT: Record<ProjectSize, number> = {
  focused: 0.8,
  medium: 1.15,
  large: 1.6,
};

const SIZE_WEEKS_ADD: Record<ProjectSize, number> = {
  focused: 0,
  medium: 1,
  large: 3,
};

const DATA_SOURCE_MULT: Record<DataSource, number> = {
  fresh: 1.0,
  migrating: 1.12,
  connecting: 1.2,
};

const DATA_SOURCE_WEEKS_ADD: Record<DataSource, number> = {
  fresh: 0,
  migrating: 1,
  connecting: 1.5,
};

const SPEED_MULT: Record<Speed, number> = {
  asap: 1.35,
  normal: 1.0,
  flexible: 0.92,
};

const SPEED_WEEKS_MULT: Record<Speed, number> = {
  asap: 0.8,
  normal: 1.0,
  flexible: 1.1,
};

type FeatureCost = { cost: number; weeks: number };

const FEATURE_COST: Record<FeatureId, FeatureCost> = {
  "user-accounts": { cost: 600, weeks: 0.8 },
  payments: { cost: 900, weeks: 1.2 },
  "admin-dashboard": { cost: 800, weeks: 1.0 },
  "email-notifications": { cost: 300, weeks: 0.4 },
  "file-uploads": { cost: 400, weeks: 0.5 },
  "api-integration": { cost: 700, weeks: 0.8 },
  "ai-features": { cost: 1200, weeks: 1.5 },
  "mobile-app": { cost: 1500, weeks: 2.0 },
  "multi-language": { cost: 500, weeks: 0.6 },
  "real-time": { cost: 800, weeks: 1.0 },
  "advanced-reporting": { cost: 700, weeks: 0.9 },
  "custom-design": { cost: 600, weeks: 0.8 },
};

// Silent buffers. The user sees a confident range, never a "±" disclaimer.
const HIGH_END_BUFFER = 1.18;
const TIMELINE_HIGH_BUFFER = 1.3;

export function calculateEstimate(answers: EstimatorAnswers): EstimateResult {
  const base = SERVICE_BASE[answers.service];
  const sizeMult = SIZE_MULT[answers.size];
  const dataMult = DATA_SOURCE_MULT[answers.dataSource];
  const speedMult = SPEED_MULT[answers.speed];

  const featureCost = answers.features.reduce(
    (sum, f) => sum + (FEATURE_COST[f]?.cost ?? 0),
    0,
  );
  const featureWeeks = answers.features.reduce(
    (sum, f) => sum + (FEATURE_COST[f]?.weeks ?? 0),
    0,
  );

  const lowPrice = Math.round(
    (base.low * sizeMult + featureCost) * dataMult * speedMult,
  );
  const highPrice = Math.round(
    (base.high * sizeMult + featureCost * 1.4) *
      dataMult *
      speedMult *
      HIGH_END_BUFFER,
  );

  const baseWeeks =
    base.baseWeeks +
    SIZE_WEEKS_ADD[answers.size] +
    DATA_SOURCE_WEEKS_ADD[answers.dataSource] +
    featureWeeks;

  const weeksLow = Math.max(
    2,
    Math.round(baseWeeks * SPEED_WEEKS_MULT[answers.speed] * 0.85),
  );
  const weeksHigh = Math.max(
    3,
    Math.round(
      baseWeeks * SPEED_WEEKS_MULT[answers.speed] * TIMELINE_HIGH_BUFFER,
    ),
  );

  const cleanLow = Math.round(lowPrice / 100) * 100;
  const cleanHigh = Math.round(highPrice / 100) * 100;

  return {
    priceLow: cleanLow,
    priceHigh: cleanHigh,
    timelineWeeksLow: weeksLow,
    timelineWeeksHigh: weeksHigh,
  };
}

export function formatPrice(value: number): string {
  return `$${value.toLocaleString("en-US")}`;
}

export const SERVICE_SLUGS = Object.keys(SERVICE_BASE) as ServiceSlug[];

// ---------------------------------------------------------------------------
// Human-readable answer labels — same wording the estimator steps show.
// Used by the client estimate email and the internal notification.
// ---------------------------------------------------------------------------

type OptionLabel = { title: string; description: string };

export const SIZE_LABELS: Record<ProjectSize, OptionLabel> = {
  focused: {
    title: "Focused",
    description: "One main flow. A single tool that does one job well.",
  },
  medium: {
    title: "Medium",
    description: "Multi-feature. Several connected screens and workflows.",
  },
  large: {
    title: "Large",
    description: "Multi-system. Many parts working together as a platform.",
  },
};

export const FEATURE_LABELS: Record<FeatureId, string> = {
  "user-accounts": "User accounts & login",
  payments: "Payments / billing",
  "admin-dashboard": "Admin dashboard",
  "email-notifications": "Email notifications",
  "file-uploads": "File uploads",
  "api-integration": "Third-party API integration",
  "ai-features": "AI features",
  "mobile-app": "Mobile app version",
  "multi-language": "Multi-language",
  "real-time": "Real-time updates",
  "advanced-reporting": "Advanced reporting",
  "custom-design": "Custom design",
};

export const DATA_SOURCE_LABELS: Record<DataSource, OptionLabel> = {
  fresh: {
    title: "Fresh start",
    description: "No existing data. We build clean from day one.",
  },
  migrating: {
    title: "Migrating",
    description: "Moving from spreadsheets or another system.",
  },
  connecting: {
    title: "Connecting",
    description: "Plugging into software you already use.",
  },
};

export const SPEED_LABELS: Record<Speed, OptionLabel> = {
  asap: {
    title: "ASAP",
    description: "Rush. We reorganize the schedule to ship faster.",
  },
  normal: {
    title: "Normal",
    description: "6–10 weeks. The steady, sensible pace.",
  },
  flexible: {
    title: "Flexible",
    description: "No rush. We fit it around quality.",
  },
};

export type EstimateRow = { label: string; value: string };

function optionText(option: OptionLabel | undefined, fallback: string): string {
  return option ? `${option.title} — ${option.description}` : fallback;
}

/**
 * Every answer the client gave, plus the result, as ordered label/value rows.
 * Nothing is skipped: an empty feature list reads "None selected".
 */
export function buildEstimateRows(
  answers: EstimatorAnswers,
  estimate: EstimateResult,
  serviceTitle: string,
): EstimateRow[] {
  const features = answers.features.map((id) => FEATURE_LABELS[id] ?? id);

  return [
    { label: "Service", value: serviceTitle },
    {
      label: "Project size",
      value: optionText(SIZE_LABELS[answers.size], answers.size),
    },
    {
      label: `Features (${features.length})`,
      value: features.length > 0 ? features.join(", ") : "None selected",
    },
    {
      label: "Existing data",
      value: optionText(
        DATA_SOURCE_LABELS[answers.dataSource],
        answers.dataSource,
      ),
    },
    {
      label: "Speed",
      value: optionText(SPEED_LABELS[answers.speed], answers.speed),
    },
    { label: "Project description", value: answers.description },
    {
      label: "Estimated range",
      value: `${formatPrice(estimate.priceLow)} – ${formatPrice(estimate.priceHigh)}`,
    },
    {
      label: "Estimated timeline",
      value: `${estimate.timelineWeeksLow}–${estimate.timelineWeeksHigh} weeks`,
    },
  ];
}
