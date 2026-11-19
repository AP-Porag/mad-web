// components/shared/Logo.tsx
import Image from "next/image";

import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";
type LogoVariant = "full" | "mark";

interface LogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
  /** Set true only for an above-the-fold instance (e.g. the desktop header). */
  priority?: boolean;
}

const markSizes: Record<LogoSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-16 w-16",
};

// Source art is 1681x267 (~6.3:1). Intrinsic width/height kept at that ratio
// so next/image never reflows; the className controls the rendered height.
const WORDMARK_RATIO = 1681 / 267;

const wordmarkHeights: Record<LogoSize, number> = {
  sm: 28,
  md: 36,
  lg: 56,
};

const wordmarkHeightClasses: Record<LogoSize, string> = {
  sm: "h-7",
  md: "h-9",
  lg: "h-14",
};

export function Logo({
  size = "md",
  variant = "full",
  className,
  priority = false,
}: LogoProps): React.ReactElement {
  if (variant === "mark") {
    return (
      <span
        className={cn("inline-flex items-center", className)}
        role="img"
        aria-label="madbrain.dev"
      >
        <svg
          viewBox="0 0 40 40"
          xmlns="http://www.w3.org/2000/svg"
          className={cn("shrink-0", markSizes[size])}
          aria-hidden="true"
          focusable="false"
        >
          <rect width="40" height="40" rx="8" className="fill-accent" />
          <text
            x="20"
            y="29"
            textAnchor="middle"
            fontSize="26"
            fontWeight={600}
            className="font-mono fill-white"
          >
            M
          </text>
        </svg>
      </span>
    );
  }

  const height = wordmarkHeights[size];
  const width = Math.round(height * WORDMARK_RATIO);

  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src="/madbrain-logo-horizontal-light.png"
        alt="madbrain.dev"
        width={width}
        height={height}
        priority={priority}
        className={cn("w-auto dark:hidden", wordmarkHeightClasses[size])}
      />
      <Image
        src="/madbrain-logo-horizontal-dark.png"
        alt="madbrain.dev"
        width={width}
        height={height}
        priority={priority}
        className={cn("hidden w-auto dark:block", wordmarkHeightClasses[size])}
      />
    </span>
  );
}
