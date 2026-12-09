import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Terms" lede="The rules for using this website. Last updated 8 December 2026. Counsel should review this text before it is treated as approved legal advice." />
      <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-[var(--muted)]">
        <p>EdgeSync is pre-release. The status table on the home page is the claim of record. A capability marked planned or in development is not a promise that it exists, performs, or is certified.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">No endorsement</h2>
        <p>Nothing on this site is a government endorsement, a contract award, a certification, an Authority to Operate, or a production deployment. Naming a public solicitation is not a claim that EdgeSync was selected.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Using the forms</h2>
        <p>You may send a design-partner application or a contact message if you have authority to share what you send and you do not include classified, CUI, or export-controlled technical data. We may decline a request.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">The site itself</h2>
        <p>The text, layout, and original diagrams are owned by EdgeSync. Stock photographs and videos remain under their own licenses, credited in the footer. You may link to public pages. You may not copy the site and present it as your product.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Liability</h2>
        <p>The site is provided as-is. To the extent the law allows, EdgeSync is not liable for decisions you make from this pre-release information, or for loss caused by using the forms. Some jurisdictions do not allow that limit, and in those places the limit applies only as far as the law allows.</p>
        <p>Governing law is the law of the company state of formation. That state is not published here until it is confirmed.</p>
      </article>
    </main>
  );
}
