import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { team } from "@/content/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Company"
        title="Honest claims. An open protocol."
        lede="EdgeSync is a U.S. team building an offline-first sync engine for defense integrators and commercial edge teams."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="max-w-3xl text-lg text-[var(--muted)]">
          We publish status labels instead of implied endorsements. If a capability is planned, the site says planned.
        </p>
        <h2 className="mt-14 text-3xl font-semibold">Team</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(([name, role, bio, src]) => (
            <li key={name} className="border border-[var(--line)]">
              <Image
                src={src}
                alt={`Placeholder portrait for the ${role} seat`}
                width={800}
                height={1000}
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-medium">{name}</h3>
                <p className="font-mono text-xs tracking-wide text-[var(--accent)] uppercase">{role}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{bio}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-[var(--muted)]">
          Portraits are licensed placeholders and will be replaced with photographs of these people.{" "}
          <Link href="/careers" className="text-[var(--accent)]">
            Three roles are open.
          </Link>
        </p>
      </div>
    </main>
  );
}
