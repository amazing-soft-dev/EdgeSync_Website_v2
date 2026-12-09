import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InquiryForm } from "@/components/inquiry-form";

export const metadata: Metadata = { title: "Design partners" };

export default function DesignPartnersPage() {
  return (
    <main>
      <PageHero
        eyebrow="Program"
        title="Apply as a design partner."
        lede="3 to 5 engineering teams, about 6 months, ending in a go or no-go. We reply within two business days, then book a 30-minute call."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4 text-[var(--muted)]">
          <p>Who qualifies: a team with a real, near-term disconnected-operations problem and a representative non-sensitive dataset.</p>
          <p>What you get: early builds, direct access to the engineers, a say in the conflict-policy model, and design-partner pricing for the first commercial term.</p>
          <p>What we ask: a 30-minute call every two weeks, honest feedback, and a decision at the end.</p>
          <p>We never need your production or sensitive data.</p>
        </div>
        <InquiryForm kind="design-partner" />
      </div>
    </main>
  );
}
