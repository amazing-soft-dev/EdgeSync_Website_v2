import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Accessibility" lede="This statement covers the marketing website. It is not a VPAT for the product. Last updated 8 December 2026." />
      <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-[var(--muted)]">
        <p>We aim for WCAG 2.2 AA on this site: keyboard access, visible focus, text that meets contrast on the page body, form errors you can read, and a way to use every page without the hero video.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Video</h2>
        <p>Hero video is decorative. The headline and the body carry the message. If you prefer reduced motion, the site shows a still poster and does not start the star field or the crossfade.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Known limits</h2>
        <p>Placeholder portraits are photographs of other people and are labeled as placeholders in their text alternative. Some video stills are low contrast under the scrim by design so the type stays readable. A light theme is available from the header.</p>
        <h2 className="text-2xl font-semibold text-[var(--fg)]">Report a barrier</h2>
        <p>Email {site.privacyEmail} with the page URL, what you were trying to do, and the assistive technology you use. We will reply within two business days.</p>
      </article>
    </main>
  );
}
