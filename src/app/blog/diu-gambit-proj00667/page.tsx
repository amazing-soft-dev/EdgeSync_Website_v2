import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Gambit, DIU PROJ00667" };

export default function GambitPost() {
  return (
    <main>
      <PageHero
        eyebrow="DIU PROJ00667"
        title="Gambit, resource-optimized compute."
        lede="A public solicitation about syncing and orchestrating data across disconnected nodes. Responses are due 15 December 2026, US/Eastern."
      />
      <article className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-[var(--muted)]">
        <p>
          The Defense Innovation Unit area of interest, Gambit, asks for an orchestration and data integration layer across distributed, resource-constrained environments. Line of effort 1 is a Navy use case: data trapped on ships. Line of effort 2 is joint multi-domain ingestion and sync.
        </p>
        <p>
          EdgeSync overlaps the sync lines: durable local writes, a prioritized outbox, resume after a partition, and declared conflict handling on DDIL links. It is not the full orchestration layer in the solicitation, and it is not a cross-domain solution.
        </p>
        <p>
          This note is not a submission, a selection, or an endorsement. EdgeSync does not claim an Authority to Operate, an impact level, or a CAGE or UEI.
        </p>
        <p>
          <a className="text-[var(--accent)]" href="https://www.diu.mil/work-with-us/submit-solution/PROJ00667">
            Read the official DIU page for PROJ00667.
          </a>
        </p>
      </article>
    </main>
  );
}
