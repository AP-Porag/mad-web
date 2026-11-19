// app/(legal)/privacy/page.tsx
// NOTE: This privacy policy is placeholder, real-feeling content.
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

const PATH = "/privacy";
const LAST_UPDATED = "2026-11-19";
const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Mad Brain collects, uses, and protects your data, the services we rely on, and the rights you have over your information.";

const SECTIONS = [
  { id: "who-we-are", title: "Who we are" },
  { id: "what-we-collect", title: "What we collect" },
  { id: "how-we-use-it", title: "How we use it" },
  { id: "security-and-spam-protection", title: "Security and spam protection" },
  { id: "third-party-services", title: "Third-party services we use" },
  { id: "international-transfers", title: "International transfers" },
  { id: "data-retention", title: "How long we keep data" },
  { id: "your-rights", title: "Your rights" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact" },
] as const;

const SUMMARY: string[] = [
  "We collect what you type into our forms, plus analytics only if you allow it.",
  "We never sell your data or use it for ad profiling.",
  "Our forms use spam protection, including Cloudflare Turnstile, to keep bots out.",
  "You can ask us to see, correct, or delete your data at any time.",
];

const PROCESSORS: string[][] = [
  [
    "Vercel",
    "Hosts the website and measures basic traffic",
    "IP address, browser details, pages viewed",
  ],
  [
    "MongoDB Atlas",
    "Stores form submissions, bookings, and chat logs",
    "Everything you submit through our forms",
  ],
  [
    "Resend",
    "Sends confirmations, estimates, and replies",
    "Name, email address, message content",
  ],
  [
    "Cloudflare Turnstile",
    "Checks that a form submission comes from a person",
    "IP address, browser and device signals",
  ],
  [
    "Google Analytics 4",
    "Shows which pages are useful (with consent only)",
    "Pseudonymous usage data, approximate location",
  ],
  [
    "Google Calendar",
    "Schedules discovery calls and sends invites",
    "Name, email address, chosen time slot",
  ],
  [
    "Anthropic",
    "Powers Alyssa, our website chat assistant",
    "Messages you type into the chat",
  ],
  [
    "Telegram",
    "Alerts our team about new enquiries",
    "Name, email address, short enquiry summary",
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

export default function PrivacyPolicyPage(): React.JSX.Element {
  return (
    <>
      <JsonLd id="privacy-webpage-jsonld" data={webPageJsonLd} />
      <JsonLd id="privacy-breadcrumb-jsonld" data={breadcrumbJsonLd} />

      <LegalShell
        current="privacy"
        title={TITLE}
        description="Mad Brain is a custom software development studio. This policy explains what we collect, why we collect it, and the control you have."
        lastUpdated={LAST_UPDATED}
        summary={SUMMARY}
        sections={SECTIONS}
      >
        <LegalSection number={1} section={SECTIONS[0]}>
          <p>
            Mad Brain (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
            is a custom software development studio based in Bangladesh, working
            with clients worldwide. This policy covers madbrain.dev and the
            enquiries, bookings, and chats that happen through it.
          </p>
          <p>
            For data collected on this website, Mad Brain is the data
            controller. Data we handle inside a client project is covered by
            that project&rsquo;s written agreement.
          </p>
        </LegalSection>

        <LegalSection number={2} section={SECTIONS[1]}>
          <h3>Information you give us</h3>
          <p>
            When you use the contact form, request an estimate, book a call,
            submit a testimonial, subscribe to the newsletter, or chat with
            Alyssa, we receive what you enter. That is usually your name, email
            address, company, and project details.
          </p>
          <h3>Information collected automatically</h3>
          <p>
            Like every website, our servers see your IP address and basic
            browser details when you visit. With your consent, analytics tools
            also record pages viewed, approximate location, and device type.
            Optional analytics never load before you accept them.
          </p>
        </LegalSection>

        <LegalSection number={3} section={SECTIONS[2]}>
          <p>We use your information to:</p>
          <ul>
            <li>reply to your message and scope your project;</li>
            <li>
              send estimates, booking confirmations, and calendar invites;
            </li>
            <li>keep our forms and systems safe from spam and abuse;</li>
            <li>
              understand which pages are useful, once you have opted in to
              analytics;
            </li>
            <li>send the newsletter, only if you asked for it.</li>
          </ul>
          <LegalCallout title="We do not sell your data.">
            We do not sell or rent personal information, and we do not use it to
            build advertising profiles.
          </LegalCallout>
          <p>
            Our legal bases are your consent (analytics and newsletter), steps
            you ask us to take before a contract (estimates and calls), and our
            legitimate interest in running a secure, working website.
          </p>
        </LegalSection>

        <LegalSection number={4} section={SECTIONS[3]}>
          <p>
            Public forms attract bots. To keep real enquiries from getting
            buried in spam, every form on this site uses several layers of
            protection.
          </p>
          <h3>Hidden honeypot field</h3>
          <p>
            Each form contains a field that people never see. Automated scripts
            tend to fill it in. If it contains anything, we discard the
            submission. This uses no cookies and collects nothing about you.
          </p>
          <h3>Minimum submit time</h3>
          <p>
            We check how long a form was open before it was sent. A form
            completed faster than a person could type is treated as automated.
            We use this timing only to accept or reject that one submission.
          </p>
          <h3>Rate limiting</h3>
          <p>
            We briefly use your IP address to limit how many submissions one
            connection can send in a short time. This counter is held in memory
            and is not stored in our database.
          </p>
          <h3>Cloudflare Turnstile</h3>
          <p>
            Our forms use Cloudflare Turnstile, a privacy-focused alternative to
            traditional CAPTCHAs. In most cases it runs quietly in the
            background without puzzles. To decide whether a visitor is a person,
            Turnstile processes signals such as your IP address, browser user
            agent, and connection details.
          </p>
          <p>
            Cloudflare processes these signals on our behalf to protect our
            forms. Cloudflare also uses them to improve its bot detection,
            acting as an independent controller for that purpose. Turnstile
            signals are not used to identify you, profile you, or show you ads.
            Read{" "}
            <a
              href="https://www.cloudflare.com/turnstile-privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cloudflare&rsquo;s Turnstile Privacy Addendum
            </a>{" "}
            for details.
          </p>
          <LegalCallout
            title="Why this is not consent-based"
            icon={ShieldCheck}
          >
            Spam protection is strictly necessary to keep our forms working and
            secure. We rely on our legitimate interest in security (GDPR Article
            6(1)(f)). Turnstile loads only on pages that contain a form.
          </LegalCallout>
        </LegalSection>

        <LegalSection number={5} section={SECTIONS[4]}>
          <p>
            A few trusted providers handle data for us. Each one only sees what
            it needs to do its job, under its own terms and data protection
            commitments.
          </p>
          <LegalTable
            caption="Third-party services Mad Brain uses and the data they handle"
            columns={["Provider", "What it does", "Data it handles"]}
            rows={PROCESSORS}
          />
        </LegalSection>

        <LegalSection number={6} section={SECTIONS[5]}>
          <p>
            Mad Brain is based in Bangladesh, and our providers run servers in
            the United States, the European Union, and elsewhere. Your data may
            be processed outside your country.
          </p>
          <p>
            Where a provider offers them, we rely on recognized safeguards such
            as Standard Contractual Clauses or the EU&ndash;US Data Privacy
            Framework.
          </p>
        </LegalSection>

        <LegalSection number={7} section={SECTIONS[6]}>
          <ul>
            <li>
              <strong>Enquiries and estimates</strong> &mdash; up to 24 months
              after our last contact, unless they become a project.
            </li>
            <li>
              <strong>Project records</strong> &mdash; as long as the contract
              and accounting rules require.
            </li>
            <li>
              <strong>Newsletter</strong> &mdash; until you unsubscribe.
            </li>
            <li>
              <strong>Spam-check data</strong> &mdash; not stored by us beyond
              the single request.
            </li>
          </ul>
        </LegalSection>

        <LegalSection number={8} section={SECTIONS[7]}>
          <p>Depending on where you live, you have the right to:</p>
          <ul>
            <li>access the personal data we hold about you;</li>
            <li>correct data that is wrong or incomplete;</li>
            <li>delete your data, or limit how we use it;</li>
            <li>receive a copy of your data in a portable format;</li>
            <li>object to processing based on our legitimate interests;</li>
            <li>
              withdraw consent at any time, without affecting earlier
              processing.
            </li>
          </ul>
          <p>
            These rights apply in full to visitors in the EU and UK under the
            GDPR. California residents have similar rights under the CCPA. We do
            not sell or share personal information as those laws define it.
          </p>
          <p>
            To use any of these rights, email{" "}
            <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a>. We
            respond within 30 days. You can also complain to your local data
            protection authority.
          </p>
        </LegalSection>

        <LegalSection number={9} section={SECTIONS[8]}>
          <p>
            This site is meant for businesses and adults. We do not knowingly
            collect data from children under 16. If you believe a child has sent
            us data, contact us and we will delete it.
          </p>
        </LegalSection>

        <LegalSection number={10} section={SECTIONS[9]}>
          <p>
            We may update this policy as our services and tools change. When we
            do, we revise the &ldquo;Updated&rdquo; date at the top of this
            page. For significant changes, we will make that clear on the site.
          </p>
        </LegalSection>

        <LegalSection number={11} section={SECTIONS[10]}>
          <p>
            Questions about your data? Email{" "}
            <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a> or use
            our <Link href="/contact">contact page</Link>. For details on
            cookies, see our <Link href="/cookies">Cookies Notice</Link>.
          </p>
        </LegalSection>
      </LegalShell>
    </>
  );
}
