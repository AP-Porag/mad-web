// components/legal/LegalShell.tsx
// NOTE: Pages built on this shell contain placeholder, real-feeling legal copy.
// Have a qualified lawyer review all legal text before relying on it in production.

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Cookie,
  FileText,
  Globe,
  ListOrdered,
  Mail,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { format, parseISO } from "date-fns";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type LegalPageKey = "privacy" | "terms" | "cookies";

export type LegalSectionMeta = { id: string; title: string };

type LegalPageLink = {
  key: LegalPageKey;
  title: string;
  noun: string;
  href: string;
  blurb: string;
  icon: LucideIcon;
};

type LegalShellProps = {
  current: LegalPageKey;
  title: string;
  description: string;
  lastUpdated: string; // ISO date, e.g. "2026-11-19"
  summary: string[];
  sections: readonly LegalSectionMeta[];
  children: ReactNode;
};

type LegalSectionProps = {
  number: number;
  section: LegalSectionMeta;
  children: ReactNode;
};

type LegalCalloutProps = {
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
};

type LegalTableProps = {
  caption: string;
  columns: string[];
  rows: string[][];
};

const LEGAL_PAGES: LegalPageLink[] = [
  {
    key: "privacy",
    title: "Privacy Policy",
    noun: "policy",
    href: "/privacy",
    blurb:
      "What we collect, why we collect it, and the control you have over it.",
    icon: ShieldCheck,
  },
  {
    key: "terms",
    title: "Terms of Service",
    noun: "agreement",
    href: "/terms",
    blurb:
      "How you can use this site and how project work is agreed and delivered.",
    icon: FileText,
  },
  {
    key: "cookies",
    title: "Cookies Notice",
    noun: "notice",
    href: "/cookies",
    blurb:
      "The cookies and browser storage we use, and how to switch them off.",
    icon: Cookie,
  },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const PROSE = cn(
  "prose prose-neutral max-w-none dark:prose-invert",
  "prose-p:leading-relaxed prose-p:text-foreground/85",
  "prose-li:my-1.5 prose-li:text-foreground/85 [&_li::marker]:text-accent",
  "prose-strong:font-semibold prose-strong:text-foreground",
  "prose-h3:mb-3 prose-h3:mt-8 prose-h3:text-lg prose-h3:font-semibold prose-h3:text-foreground",
  "prose-a:font-medium prose-a:text-accent prose-a:no-underline prose-a:underline-offset-4 prose-a:hover:underline",
);

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function LegalShell({
  current,
  title,
  description,
  lastUpdated,
  summary,
  sections,
  children,
}: LegalShellProps): React.JSX.Element {
  const formattedDate = format(parseISO(lastUpdated), "MMMM d, yyyy");
  const currentPage =
    LEGAL_PAGES.find((page) => page.key === current) ?? LEGAL_PAGES[0];
  const relatedPages = LEGAL_PAGES.filter((page) => page.key !== current);

  return (
    <article aria-labelledby="legal-title">
      {/* Hero */}
      <header className="border-b border-border bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <li>
                <Link
                  href="/"
                  className={cn(
                    "rounded-sm transition-colors hover:text-foreground",
                    FOCUS_RING,
                  )}
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight strokeWidth={1.5} className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link
                  href="/privacy"
                  className={cn(
                    "rounded-sm transition-colors hover:text-foreground",
                    FOCUS_RING,
                  )}
                >
                  Legal
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight strokeWidth={1.5} className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-foreground">
                {title}
              </li>
            </ol>
          </nav>

          <p className="mt-10 inline-flex items-center gap-2 font-mono text-sm font-medium text-accent">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            ~/legal/{current}
          </p>

          <h1
            id="legal-title"
            className="mt-4 max-w-3xl font-mono text-4xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl"
          >
            {title}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          <ul
            className="mt-8 flex flex-wrap gap-2.5"
            aria-label="Document details"
          >
            <li className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <CalendarDays
                aria-hidden="true"
                strokeWidth={1.5}
                className="h-3.5 w-3.5"
              />
              Updated <time dateTime={lastUpdated}>{formattedDate}</time>
            </li>
            <li className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <ListOrdered
                aria-hidden="true"
                strokeWidth={1.5}
                className="h-3.5 w-3.5"
              />
              {sections.length} sections
            </li>
            <li className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <Globe
                aria-hidden="true"
                strokeWidth={1.5}
                className="h-3.5 w-3.5"
              />
              Applies to madbrain.dev
            </li>
          </ul>

          <nav aria-label="Legal documents" className="mt-10 overflow-x-auto">
            <ul className="inline-flex gap-1 rounded-xl border border-border bg-background p-1">
              {LEGAL_PAGES.map((page) => {
                const isActive = page.key === current;
                return (
                  <li key={page.key}>
                    <Link
                      href={page.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-flex whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        FOCUS_RING,
                      )}
                    >
                      {page.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:py-20">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          {/* Mobile table of contents */}
          <details className="group rounded-xl border border-border lg:hidden">
            <summary
              className={cn(
                "flex cursor-pointer list-none items-center justify-between rounded-xl px-5 py-4 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden",
                FOCUS_RING,
              )}
            >
              On this page
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.5}
                className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180"
              />
            </summary>
            <ol className="space-y-0.5 border-t border-border px-3 py-3">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <Link
                    href={`#${section.id}`}
                    className={cn(
                      "flex gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                      FOCUS_RING,
                    )}
                  >
                    <span className="pt-px font-mono text-xs text-accent">
                      {pad(index + 1)}
                    </span>
                    {section.title}
                  </Link>
                </li>
              ))}
            </ol>
          </details>

          {/* Desktop table of contents */}
          <nav aria-label="On this page" className="hidden lg:block">
            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              On this page
            </p>
            <ol className="border-l border-border">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <Link
                    href={`#${section.id}`}
                    className={cn(
                      "-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm leading-snug text-muted-foreground transition-colors hover:border-accent hover:text-foreground",
                      FOCUS_RING,
                    )}
                  >
                    <span className="pt-0.5 font-mono text-xs text-muted-foreground/70">
                      {pad(index + 1)}
                    </span>
                    {section.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0">
          {/* Plain-English summary */}
          <section
            aria-labelledby="legal-summary-heading"
            className="rounded-xl border border-border bg-muted/40 p-6 sm:p-8"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              At a glance
            </p>
            <h2
              id="legal-summary-heading"
              className="mt-2 text-xl font-semibold text-foreground"
            >
              The short version
            </h2>
            <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {summary.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent"
                  >
                    <Check strokeWidth={2} className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground">
              This summary is for convenience. The full text below is what
              applies.
            </p>
          </section>

          <div className="mt-14 space-y-12">{children}</div>

          {/* Contact card */}
          <section
            aria-labelledby="legal-contact-heading"
            className="mt-16 rounded-xl border border-border p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-accent"
                >
                  <Mail strokeWidth={1.5} className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="legal-contact-heading"
                    className="text-lg font-semibold text-foreground"
                  >
                    Questions about this {currentPage.noun}?
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Write to us. A real person replies within 24 hours on
                    business days.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:shrink-0 sm:flex-row">
                <Button asChild>
                  <a href="mailto:hello@madbrain.dev">Email us</a>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/contact">Contact page</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Related policies */}
      <nav
        aria-labelledby="legal-related-heading"
        className="border-t border-border bg-muted/30"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
          <h2
            id="legal-related-heading"
            className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Related policies
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedPages.map((page) => {
              const Icon = page.icon;
              return (
                <li key={page.key}>
                  <Link
                    href={page.href}
                    className={cn(
                      "group flex h-full items-start gap-4 rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50",
                      FOCUS_RING,
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:text-accent"
                    >
                      <Icon strokeWidth={1.5} className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center justify-between gap-3 text-base font-semibold text-foreground">
                        {page.title}
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                        {page.blurb}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </article>
  );
}

export function LegalSection({
  number,
  section,
  children,
}: LegalSectionProps): React.JSX.Element {
  const headingId = `${section.id}-heading`;

  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="scroll-mt-28 border-t border-border pt-10 first:border-t-0 first:pt-0"
    >
      <div className="flex items-baseline gap-4">
        <span
          aria-hidden="true"
          className="font-mono text-sm font-medium text-accent"
        >
          {pad(number)}
        </span>
        <h2
          id={headingId}
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]"
        >
          {section.title}
        </h2>
      </div>
      <div className={cn(PROSE, "mt-5 sm:pl-10")}>{children}</div>
    </section>
  );
}

export function LegalCallout({
  title,
  icon: Icon = ShieldCheck,
  children,
}: LegalCalloutProps): React.JSX.Element {
  return (
    <div className="not-prose my-6 flex gap-4 rounded-xl border border-accent/30 bg-accent/5 p-5">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"
      >
        <Icon strokeWidth={1.5} className="h-[18px] w-[18px]" />
      </span>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <div className="mt-1 text-sm leading-relaxed text-foreground/80">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LegalTable({
  caption,
  columns,
  rows,
}: LegalTableProps): React.JSX.Element {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-border bg-muted/50">
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`} className="align-top">
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={cellIndex}
                    scope="row"
                    className="px-4 py-3 font-mono text-[13px] font-medium text-foreground"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={cellIndex}
                    className="px-4 py-3 leading-relaxed text-muted-foreground"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
