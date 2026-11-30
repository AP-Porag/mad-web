// components/estimator/EstimatorWizard.tsx
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";

import { EmailGate } from "@/components/estimator/EmailGate";
import { ProgressBar } from "@/components/estimator/ProgressBar";
import { ResultReveal } from "@/components/estimator/ResultReveal";
import { Step1Service } from "@/components/estimator/Step1Service";
import { Step2Size } from "@/components/estimator/Step2Size";
import { Step3Features } from "@/components/estimator/Step3Features";
import { Step4DataSource } from "@/components/estimator/Step4DataSource";
import { Step5Speed } from "@/components/estimator/Step5Speed";
import { Step6Description } from "@/components/estimator/Step6Description";
import { Honeypot } from "@/components/shared/Honeypot";
import { Turnstile } from "@/components/shared/Turnstile";
import { useBotProtection } from "@/components/shared/useBotProtection";
import { Button } from "@/components/ui/button";
import { getServiceBySlug } from "@/content/services";
import { BOT_ACTIONS, getBotErrorMessage } from "@/lib/bot-protection-shared";
import {
  calculateEstimate,
  type DataSource,
  type EstimateResult,
  type EstimatorAnswers,
  type FeatureId,
  type ProjectSize,
  type ServiceSlug,
  type Speed,
} from "@/lib/estimator";

type Phase = "wizard" | "gate" | "result";

type PartialAnswers = {
  service: ServiceSlug | null;
  size: ProjectSize | null;
  features: FeatureId[];
  dataSource: DataSource | null;
  speed: Speed | null;
  description: string;
};

const TOTAL_STEPS = 6;
const STORAGE_KEY = "madbrain_estimator_progress";
const SESSION_KEY = "madbrain_session_id";
const MIN_DESCRIPTION = 20;

const EMPTY: PartialAnswers = {
  service: null,
  size: null,
  features: [],
  dataSource: null,
  speed: null,
  description: "",
};

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = window.localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function EstimatorWizard(): React.JSX.Element {
  const [step, setStep] = useState(1);
  const [phase, setPhase] = useState<Phase>("wizard");
  const [answers, setAnswers] = useState<PartialAnswers>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const bot = useBotProtection(BOT_ACTIONS.estimate);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PartialAnswers;
        setAnswers({ ...EMPTY, ...parsed });
      }
    } catch {
      // Ignore malformed saved progress.
    }
  }, []);

  useEffect(() => {
    if (phase !== "wizard") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Storage may be unavailable; non-fatal.
    }
  }, [answers, phase]);

  const update = useCallback(
    <K extends keyof PartialAnswers>(key: K, value: PartialAnswers[K]) => {
      setAnswers((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const canAdvance = useMemo(() => {
    switch (step) {
      case 1:
        return answers.service !== null;
      case 2:
        return answers.size !== null;
      case 3:
        return true;
      case 4:
        return answers.dataSource !== null;
      case 5:
        return answers.speed !== null;
      case 6:
        return answers.description.trim().length >= MIN_DESCRIPTION;
      default:
        return false;
    }
  }, [step, answers]);

  const completeAnswers = useMemo<EstimatorAnswers | null>(() => {
    if (
      answers.service &&
      answers.size &&
      answers.dataSource &&
      answers.speed &&
      answers.description.trim().length >= MIN_DESCRIPTION
    ) {
      return {
        service: answers.service,
        size: answers.size,
        features: answers.features,
        dataSource: answers.dataSource,
        speed: answers.speed,
        description: answers.description.trim(),
      };
    }
    return null;
  }, [answers]);

  const preview = useMemo<EstimateResult | null>(
    () => (completeAnswers ? calculateEstimate(completeAnswers) : null),
    [completeAnswers],
  );

  function goNext(): void {
    if (!canAdvance) return;
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    } else {
      setPhase("gate");
    }
  }

  function goBack(): void {
    if (phase === "gate") {
      setPhase("wizard");
      return;
    }
    if (step > 1) setStep((s) => s - 1);
  }

  async function handleEmailSubmit(email: string): Promise<void> {
    if (!completeAnswers || !preview) return;
    setSubmitting(true);
    try {
      const botFields = await bot.collect();
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: completeAnswers,
          email,
          sessionId: getSessionId(),
          source: "tools/project-cost-estimator",
          ...botFields,
        }),
      });

      if (!response.ok) {
        const botMessage = getBotErrorMessage(
          await response.json().catch(() => null),
        );
        if (botMessage) {
          bot.reset();
          toast.error(botMessage);
          return;
        }
        throw new Error("request_failed");
      }

      const data = (await response.json()) as {
        token?: string;
        estimate?: EstimateResult;
      };

      setResult(data.estimate ?? preview);
      setToken(data.token ?? null);
      setPhase("result");
      window.localStorage.removeItem(STORAGE_KEY);
      toast.success("Estimate sent. Check your inbox.");
    } catch {
      bot.reset();
      toast.error("Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (phase === "result" && result) {
    const serviceTitle = answers.service
      ? (getServiceBySlug(answers.service)?.title ?? "your project")
      : "your project";
    return (
      <ResultReveal result={result} token={token} serviceTitle={serviceTitle} />
    );
  }

  if (phase === "gate" && preview) {
    return (
      <div className="space-y-5">
        <EmailGate
          preview={preview}
          submitting={submitting}
          onSubmit={(email) => void handleEmailSubmit(email)}
        />
        <Honeypot id="estimate-website" onMount={bot.honeypot} />
        <Turnstile {...bot.turnstileProps} />
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <ArrowLeft strokeWidth={1.5} className="size-4" aria-hidden />
          Back to questions
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
      <ProgressBar current={step} total={TOTAL_STEPS} />

      <div className="mt-8 min-h-[18rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {step === 1 ? (
              <Step1Service
                value={answers.service}
                onChange={(v) => update("service", v)}
              />
            ) : null}
            {step === 2 ? (
              <Step2Size
                value={answers.size}
                onChange={(v) => update("size", v)}
              />
            ) : null}
            {step === 3 ? (
              <Step3Features
                value={answers.features}
                onChange={(v) => update("features", v)}
              />
            ) : null}
            {step === 4 ? (
              <Step4DataSource
                value={answers.dataSource}
                onChange={(v) => update("dataSource", v)}
              />
            ) : null}
            {step === 5 ? (
              <Step5Speed
                value={answers.speed}
                onChange={(v) => update("speed", v)}
              />
            ) : null}
            {step === 6 ? (
              <Step6Description
                value={answers.description}
                onChange={(v) => update("description", v)}
              />
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
        <Button
          type="button"
          variant="ghost"
          onClick={goBack}
          disabled={step === 1}
          className="text-muted-foreground"
        >
          <ArrowLeft strokeWidth={1.5} className="mr-2 size-4" aria-hidden />
          Back
        </Button>
        <Button type="button" onClick={goNext} disabled={!canAdvance}>
          {step === TOTAL_STEPS ? "See my estimate" : "Continue"}
          <ArrowRight strokeWidth={1.5} className="ml-2 size-4" aria-hidden />
        </Button>
      </div>
    </div>
  );
}
