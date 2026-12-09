import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Solutions" };

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Solutions"
        title="One engine. Three disconnected environments."
        lede="Defense, industrial, and maritime teams share the same problem: the work happens where the network does not."
        video="/video/vessel.webm"
      />
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16">
        <section id="defense" className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Defense</h2>
            <p className="mt-4 text-[var(--muted)]">
              Keep mission applications working through DDIL: links that are denied, degraded, intermittent or limited, including MANET, SATCOM windows, and partitions that last hours.
            </p>
            <p className="mt-4 text-[var(--muted)]">
              EdgeSync sits under the application as the sync layer. It is not a cross-domain solution and it is not an orchestrator. It runs inside your boundary: air-gapped install, no phone-home, no SaaS dependency.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>FIPS 140-3 crypto build: planned.</li>
              <li>SBOM and signed releases: planned.</li>
              <li>STIG-aligned hardening guide: planned.</li>
              <li>Designed to help customers meet NIST SP 800-171 controls. No certification is claimed.</li>
            </ul>
          </div>
          <Image src="/images/sea-1600.webp" alt="Open ocean, used as a stand-in for afloat operations" width={1600} height={1000} className="h-72 w-full object-cover" />
        </section>
        <section id="industrial" className="grid items-center gap-8 md:grid-cols-2">
          <Image src="/images/industrial-1600.webp" alt="Industrial plant at dusk" width={1600} height={1000} className="h-72 w-full object-cover md:order-2" />
          <div>
            <h2 className="text-3xl font-semibold">Industrial</h2>
            <p className="mt-4 text-[var(--muted)]">
              Plants, substations, rigs and depots with weak WAN links. Work orders, inspections, meter readings and maintenance logs stay local and sync to the enterprise when the link allows.
            </p>
            <p className="mt-4 text-[var(--muted)]">Runs on-prem and on an edge gateway, including ARM64, alongside the systems you already operate.</p>
          </div>
        </section>
        <section id="maritime" className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Maritime</h2>
            <p className="mt-4 text-[var(--muted)]">
              Vessels and vehicles keep operational records local and reconcile at port, at the depot, or during SATCOM windows. The same deployment facts apply: on-prem, at the edge, and fully air-gapped.
            </p>
          </div>
          <Image src="/images/sea-1600.webp" alt="Sea surface" width={1600} height={1000} className="h-72 w-full object-cover" />
        </section>
        <Link href="/design-partners" className="inline-block bg-[var(--accent)] px-4 py-3 text-sm font-medium text-[var(--accent-ink)]">
          Apply as a design partner
        </Link>
      </div>
    </main>
  );
}
