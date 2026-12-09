import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Docs" };

export default function DocsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Docs"
        title="Documentation ships with the product."
        lede="This page is the public overview. It is not a manual for features that are not built yet."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="max-w-3xl text-[var(--muted)]">
          When the engine ships, the docs will be organized by what a reader needs to do: a short tutorial, how-to guides, concepts, and a generated reference. Pages that describe unshipped behavior will carry a design-planned label.
        </p>
        <p className="mt-6">
          <Link href="/how-it-works" className="text-[var(--accent)]">
            Read the architecture that exists today.
          </Link>
        </p>
      </div>
    </main>
  );
}
