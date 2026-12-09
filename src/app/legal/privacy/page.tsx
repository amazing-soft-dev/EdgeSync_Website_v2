import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Privacy" lede="What this website collects, who processes it, and how to ask us to delete it. Last updated 8 December 2026." />
      <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-[var(--muted)]">
        <p>EdgeSync operates this marketing site. It is a pre-release product company. This policy covers the website, not a hosted sync service. Counsel should review this text before it is treated as approved legal advice.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">What we collect</h2>
        <p>If you use the design-partner form we receive your name, work email, organization, role, environment, and an optional description of up to 500 characters. The contact form sends your name, work email, an optional role, and a message. We also receive the technical data a host normally logs, such as IP address and user agent, to operate and secure the site.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">What you must not send</h2>
        <p>Do not submit classified information, Controlled Unclassified Information, export-controlled technical data, credentials, or proprietary operational details. The forms are not an approved channel for that material.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Processors</h2>
        <p>The site is hosted on Vercel. Form mail is sent through Resend to the address we configure. In production only, Vercel Web Analytics and Speed Insights measure aggregate traffic and performance. We do not run advertising pixels and we do not sell personal information.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Retention and your requests</h2>
        <p>We keep form messages for as long as we need them to answer you and to keep a record of the conversation, then delete them. Email {site.privacyEmail} to access, correct, or delete what we hold about you. We will respond within 30 days.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Children</h2>
        <p>This site is not directed at children, and we do not knowingly collect information from anyone under 16.</p>
        <p>Governing details that depend on a state of formation will be added when that state is confirmed. Until then, this policy describes the practices above and nothing broader.</p>
      </article>
    </main>
  );
}
