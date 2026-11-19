// app/(legal)/terms/page.tsx
// NOTE: These terms are placeholder, real-feeling content.
// Have a qualified lawyer review them before relying on them in production.
// Governing law is set to Bangladesh as a starting point — confirm with counsel.

import type { Metadata } from "next";
import Link from "next/link";
import { Ban } from "lucide-react";

import {
  LegalCallout,
  LegalSection,
  LegalShell,
} from "@/components/legal/LegalShell";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const PATH = "/terms";
const LAST_UPDATED = "2026-11-19";
const TITLE = "Terms of Service";
const DESCRIPTION =
  "The terms that govern your use of madbrain.dev and any custom software development work Mad Brain delivers.";

const SECTIONS = [
  { id: "acceptance", title: "Acceptance" },
  { id: "services", title: "Our services" },
  { id: "acceptable-use", title: "Acceptable use" },
  { id: "free-tools", title: "Free tools and estimates" },
  { id: "project-terms", title: "Project terms" },
  { id: "your-responsibilities", title: "Your responsibilities" },
  { id: "limitation-of-liability", title: "Limitation of liability" },
  { id: "termination", title: "Termination" },
  { id: "governing-law", title: "Governing law" },
  { id: "changes", title: "Changes to these terms" },
  { id: "contact", title: "Contact" },
] as const;

const SUMMARY: string[] = [
  "Every project runs on a written scope you approve before work starts.",
  "Once you have paid in full, the custom code we write for you is yours.",
  "Use the site honestly: no bots, spam, or attempts to bypass our protections.",
  "Tool results and estimates are guidance, not a binding quote.",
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

export default function TermsOfServicePage(): React.JSX.Element {
  return (
    <>
      <JsonLd id="terms-webpage-jsonld" data={webPageJsonLd} />
      <JsonLd id="terms-breadcrumb-jsonld" data={breadcrumbJsonLd} />

      <LegalShell
        current="terms"
        title={TITLE}
        description="These terms cover how you use this website and how we work together on a project."
        lastUpdated={LAST_UPDATED}
        summary={SUMMARY}
        sections={SECTIONS}
      >
        <LegalSection number={1} section={SECTIONS[0]}>
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of
            madbrain.dev and any work Mad Brain (&ldquo;we,&rdquo;
            &ldquo;us,&rdquo; or &ldquo;our&rdquo;) delivers. By using this site
            or engaging us for a project, you agree to these Terms. If you do
            not agree, please do not use the site or our services.
          </p>
        </LegalSection>

        <LegalSection number={2} section={SECTIONS[1]}>
          <p>
            Mad Brain is a custom software development studio. We build custom
            databases, dashboards, admin panels, SaaS products, integrations, AI
            features, and related software. We also offer managed hosting and
            maintenance for software we deliver.
          </p>
          <p>
            The exact scope of any engagement is set out in a written proposal
            or statement of work agreed with you. If that document conflicts
            with these Terms, the signed document wins.
          </p>
        </LegalSection>

        <LegalSection number={3} section={SECTIONS[2]}>
          <p>When using this site, you agree not to:</p>
          <ul>
            <li>
              use bots, scripts, or automated tools to submit forms, book calls,
              or send chat messages;
            </li>
            <li>
              bypass, disable, or interfere with our security measures,
              including Cloudflare Turnstile, hidden form fields, timing checks,
              or rate limits;
            </li>
            <li>submit false information or pretend to be someone else;</li>
            <li>
              upload malicious code or try to access systems you are not allowed
              to access;
            </li>
            <li>
              scrape or load the site in a way that slows it down for other
              visitors;
            </li>
            <li>use the site for anything unlawful.</li>
          </ul>
          <LegalCallout title="We may block abuse without notice." icon={Ban}>
            Submissions or traffic that break these rules can be rejected or
            blocked automatically. See our{" "}
            <Link
              href="/privacy#security-and-spam-protection"
              className="font-medium text-accent hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            for how our spam protection handles data.
          </LegalCallout>
        </LegalSection>

        <LegalSection number={4} section={SECTIONS[3]}>
          <p>
            Our free tools, such as the{" "}
            <Link href="/tools/project-cost-estimator">
              project cost estimator
            </Link>
            , give general guidance. An estimate is not a quote or a binding
            offer. A final price is agreed only in a written proposal after a
            discovery call.
          </p>
          <p>
            Tools are provided &ldquo;as is.&rdquo; We work to keep them
            accurate, but we do not guarantee any result they produce.
          </p>
        </LegalSection>

        <LegalSection number={5} section={SECTIONS[4]}>
          <h3>Scope</h3>
          <p>
            Each project has a defined scope agreed in writing before work
            starts. Changes to scope go through a written change request and may
            affect timeline and cost.
          </p>
          <h3>Payment</h3>
          <p>
            Fees, milestones, and the payment schedule are set out in your
            proposal. Invoices are due within the terms stated on each invoice.
            Work may pause on overdue accounts.
          </p>
          <h3>Intellectual property</h3>
          <p>
            On full payment, ownership of the custom code we write for your
            project transfers to you. We keep the right to reuse general
            know-how, techniques, and components that are not specific to your
            project. Third-party and open-source libraries stay under their own
            licenses.
          </p>
          <h3>Confidentiality</h3>
          <p>
            We keep your business information confidential and use it only to
            deliver your project. We sign an NDA on request before any detailed
            discussion.
          </p>
        </LegalSection>

        <LegalSection number={6} section={SECTIONS[5]}>
          <p>
            You agree to provide accurate information, timely feedback, and any
            access or content we need to do the work. You confirm you have the
            rights to any material you give us. Delays on your side may move the
            delivery timeline.
          </p>
        </LegalSection>

        <LegalSection number={7} section={SECTIONS[6]}>
          <p>
            We deliver work with reasonable skill and care. To the extent the
            law allows, our total liability for any claim is limited to the fees
            you paid for the engagement that gave rise to the claim. We are not
            liable for indirect or consequential losses, such as lost profits or
            lost data.
          </p>
          <p>
            Nothing in these Terms limits liability that cannot be limited by
            law.
          </p>
        </LegalSection>

        <LegalSection number={8} section={SECTIONS[7]}>
          <p>
            Either party may end an engagement with written notice, as set out
            in the proposal. On termination, you pay for work completed up to
            that point, and we hand over the deliverables produced and paid for.
          </p>
        </LegalSection>

        <LegalSection number={9} section={SECTIONS[8]}>
          <p>
            These Terms are governed by the laws of Bangladesh. Any dispute will
            be handled by the courts of Bangladesh, unless your proposal states
            otherwise. We always try to resolve issues directly first.
          </p>
        </LegalSection>

        <LegalSection number={10} section={SECTIONS[9]}>
          <p>
            We may update these Terms over time. When we do, we revise the
            &ldquo;Updated&rdquo; date at the top of this page. Changes do not
            affect projects already under a signed agreement.
          </p>
        </LegalSection>

        <LegalSection number={11} section={SECTIONS[10]}>
          <p>
            Questions about these Terms? Email{" "}
            <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a> or use
            our <Link href="/contact">contact page</Link>.
          </p>
        </LegalSection>
      </LegalShell>
    </>
  );
}
