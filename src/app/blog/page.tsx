import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <main>
      <PageHero eyebrow="Notes" title="Blog" lede="Short notes tied to public work. One so far." />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <Link href="/blog/diu-gambit-proj00667" className="grid max-w-xl overflow-hidden border border-[var(--line)] md:grid-cols-[14rem_1fr]">
          <Image src="/images/blog-800.webp" alt="" width={800} height={500} className="h-full w-full object-cover" />
          <div className="p-5">
            <p className="font-mono text-xs tracking-wide text-[var(--accent)] uppercase">15 December 2026</p>
            <h2 className="mt-2 text-2xl font-semibold">Gambit: resource-optimized compute</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">DIU PROJ00667. Where EdgeSync overlaps the sync lines, and where it does not.</p>
          </div>
        </Link>
      </div>
    </main>
  );
}
