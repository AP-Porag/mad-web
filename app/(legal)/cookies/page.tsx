// app/(legal)/cookies/page.tsx
// NOTE: This cookies notice is placeholder, real-feeling content.
// Have a qualified lawyer review it before relying on it in production.

import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import {
  LegalCallout,
  LegalSection,
  LegalShell,
  LegalTable,
} from "@/components/legal/LegalShell";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const PATH = "/cookies";
const LAST_UPDATED = "2026-11-19";
const TITLE = "Cookies Notice";
const DESCRIPTION =
  "The cookies Mad Brain sets, the third parties that may set cookies, and how you can control or opt out of them.";

const SECTIONS = [
  { id: "what-are-cookies", title: "What cookies are" },
  { id: "essential", title: "Essential cookies and storage" },
  { id: "security-checks", title: "Security checks on our forms" },
  { id: "optional", title: "Optional third-party cookies" },
  { id: "opt-out", title: "How to opt out" },
  { id: "changes", title: "Changes to this notice" },
  { id: "contact", title: "Contact" },
] as const;

const SUMMARY: string[] = [
  "Essential storage keeps the site working and secure. It cannot be turned off.",
  "Analytics and ads load only after you say yes in the cookie banner.",
  "Spam protection runs only on pages with forms, and never tracks you across sites.",
  "You can change your choice at any time.",
];

const ESSENTIAL_ROWS: string[][] = [
  [
    "madbrain_consent_v1",
    "Remembers your cookie choice",
    "Cookie + local storage",
    "Until you change it",
  ],
  ["theme", "Remembers light or dark mode", "Local storage", "Until cleared"],
  [
    "Cloudflare Turnstile",
    "Confirms a form submission comes from a person",
    "Browser signals, short-lived token",
    "About 5 minutes",
  ],
];

const OPTIONAL_ROWS: string[][] = [
  [
    "_ga, _ga_*",
    "Google Analytics 4 — shows which pages are useful",
    "Analytics",
    "Up to 2 years",
  ],
  [
    "Vercel Analytics",
    "Basic traffic stats, without cookies",
    "Analytics",
    "No cookie set",
  ],
  [
    "Google AdSense",
    "Ads on free tool pages, when enabled",
    "Marketing",
    "Set by Google",
  ],
];

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
  });
}

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE.url}${PATH}`,
  inLanguage: "en-US",
  dateModified: LAST_UPDATED,
  isPartOf: { "@type": "WebSite", name: "Mad Brain", url: SITE.url },
  publisher: { "@type": "Organization", name: "Mad Brain", url: SITE.url },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Legal", path: "/privacy" },
  { name: TITLE, path: PATH },
]);

export default function CookiesNoticePage(): React.JSX.Element {
  return (
    <>
      <JsonLd id="cookies-webpage-jsonld" data={webPageJsonLd} />
      <JsonLd id="cookies-breadcrumb-jsonld" data={breadcrumbJsonLd} />

      <LegalShell
        current="cookies"
        title={TITLE}
        description="This notice explains the cookies and browser storage madbrain.dev uses, and how you stay in control of them."
        lastUpdated={LAST_UPDATED}
        summary={SUMMARY}
        sections={SECTIONS}
      >
        <LegalSection number={1} section={SECTIONS[0]}>
          <p>
            A cookie is a small file a website stores in your browser. Local
            storage works in a similar way. Mad Brain uses both sparingly.
            Nothing optional runs until you accept it through our consent
            banner.
          </p>
        </LegalSection>

        <LegalSection number={2} section={SECTIONS[1]}>
          <p>
            These are always active because the site needs them to work and stay
            secure. They do not track you and are not used for advertising.
          </p>
          <LegalTable
            caption="Essential cookies and browser storage used on madbrain.dev"
            columns={["Name", "Purpose", "Type", "Duration"]}
            rows={ESSENTIAL_ROWS}
          />
        </LegalSection>

        <LegalSection number={3} section={SECTIONS[2]}>
          <p>
            Our forms use Cloudflare Turnstile to tell people and bots apart. It
            loads only on pages that contain a form. It processes browser and
            connection signals and may store a short-lived verification token,
            which is sent with your submission and expires within minutes.
          </p>
          <LegalCallout
            title="Why Turnstile is not behind the consent banner"
            icon={ShieldCheck}
          >
            Cloudflare describes the signals Turnstile collects as strictly
            necessary for detecting and blocking bots. Without it, our forms
            cannot accept submissions safely. That is why it runs without opt-in
            consent.
          </LegalCallout>
          <p>
            Our other spam checks, a hidden honeypot field and a minimum submit
            time, run on our server and use no cookies or browser storage at
            all. See our{" "}
            <Link href="/privacy#security-and-spam-protection">
              Privacy Policy
            </Link>{" "}
            for full details.
          </p>
        </LegalSection>

        <LegalSection number={4} section={SECTIONS[3]}>
          <p>
            These load only after you opt in. If you decline, they never run.
          </p>
          <LegalTable
            caption="Optional third-party cookies used on madbrain.dev"
            columns={["Name", "Purpose", "Category", "Duration"]}
            rows={OPTIONAL_ROWS}
          />
        </LegalSection>

        <LegalSection number={5} section={SECTIONS[4]}>
          <p>You are always in control.</p>
          <ul>
            <li>
              <strong>Change your choice.</strong> Clear the saved site data for
              madbrain.dev in your browser, and the consent banner will appear
              again on your next visit.
            </li>
            <li>
              <strong>Block cookies in your browser.</strong> Every major
              browser lets you block or delete cookies. The site still works,
              but your preferences will not be remembered.
            </li>
            <li>
              <strong>Opt out of Google Analytics everywhere.</strong> Install
              the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Analytics opt-out add-on
              </a>
              .
            </li>
          </ul>
          <p>
            Spam protection cannot be switched off on pages with forms. If you
            prefer not to use our forms, email us directly at{" "}
            <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a>.
          </p>
        </LegalSection>

        <LegalSection number={6} section={SECTIONS[5]}>
          <p>
            We may update this notice when we add or remove tools. When we do,
            we revise the &ldquo;Updated&rdquo; date at the top of this page.
          </p>
        </LegalSection>

        <LegalSection number={7} section={SECTIONS[6]}>
          <p>
            Questions about cookies? Email{" "}
            <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a> or use
            our <Link href="/contact">contact page</Link>.
          </p>
        </LegalSection>
      </LegalShell>
    </>
  );
}
