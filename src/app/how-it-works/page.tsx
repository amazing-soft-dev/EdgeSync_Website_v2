import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { statuses } from "@/content/content";

export const metadata: Metadata = { title: "How it works" };

const sections = [
  ["Lifecycle of a change", "Capture, outbox, transfer, validate, reconcile, acknowledge, audit. An interrupted transfer resumes from the last checkpoint instead of starting over."],
  ["Consistency", "The public model will state guarantees and the cases we explicitly do not guarantee. Exactly-once delivery is not one of them. At-least-once delivery with idempotent apply is."],
  ["Conflict policies", "Each data type declares field merge, a domain rule, a CRDT where it is safe, last-write-wins only if you opt in, or human review. No silent overwrites."],
  ["Priority and bandwidth", "Mission-critical events go before bulk data and telemetry. Transfers are chunked, compressed and resumable on thin links."],
  ["Security boundaries", "Node identity, per-dataset authorization, and signed envelopes. EdgeSync is not a cross-domain solution and it does not move data between security domains."],
  ["Topologies", "Single site, hub-and-spoke, multi-tier relay, or fully air-gapped. Relays are optional. The agent is one process next to the app."],
  ["How we test", "Deterministic simulation and DDIL fault profiles, published before any benchmark numbers. Results that are not reproduced are not published."],
];

export default function HowItWorksPage() {
  return (
    <main>
      <PageHero
        eyebrow="Architecture"
        title="From a local write to a verified sync."
        lede="The page a tech lead can forward. Every capability below carries the same status labels as the home page."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-5 py-16">
        <section className="grid gap-4 border border-[var(--line)] p-6 md:grid-cols-3">
          {["Edge app and SQLite", "Hub beside PostgreSQL", "Control plane, air-gapped"].map((item) => (
            <p key={item} className="font-mono text-sm">{item}</p>
          ))}
        </section>
        {sections.map(([title, copy]) => (
          <section key={title}>
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-3 max-w-3xl text-[var(--muted)]">{copy}</p>
          </section>
        ))}
        <table className="w-full text-left text-sm">
          <tbody>
            {statuses.map(([name, status]) => (
              <tr key={name} className="border-t border-[var(--line)]">
                <td className="py-3 pr-4">{name}</td>
                <td className="py-3 font-mono text-xs tracking-wide text-[var(--accent)] uppercase">{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
