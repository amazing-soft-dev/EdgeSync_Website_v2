import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InquiryForm } from "@/components/inquiry-form";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const { role = "" } = await searchParams;
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Tell us about the link that fails."
        lede="A short note is enough. We reply within two business days. Use the call to share anything that should not be in a web form."
      />
      <div className="mx-auto max-w-xl px-5 py-16">
        <InquiryForm kind="contact" presetRole={role} />
      </div>
    </main>
  );
}
