import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { openings } from "@/content/content";

export const metadata: Metadata = { title: "Open roles" };

export default function CareersPage() {
  return (
    <main>
      <PageHero eyebrow="Careers" title="Open roles" lede="Three additional seats. These are not replacements for the people on the about page." />
      <ul className="mx-auto max-w-6xl space-y-4 px-5 py-16">
        {openings.map(([title, copy]) => (
          <li key={title} className="flex flex-col justify-between gap-4 border border-[var(--line)] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-1 font-mono text-xs tracking-wide text-[var(--accent)] uppercase">1 opening</p>
              <p className="mt-3 max-w-xl text-sm text-[var(--muted)]">{copy}</p>
            </div>
            <Link href={`/contact?role=${encodeURIComponent(title)}`} className="border border-[var(--line)] px-4 py-3 text-sm">
              Apply
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
