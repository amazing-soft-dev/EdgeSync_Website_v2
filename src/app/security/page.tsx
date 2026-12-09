import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Security" };

export default function SecurityPage() {
  return (
    <main>
      <PageHero
        eyebrow="Security"
        title="Report a vulnerability in this website."
        lede="This policy covers the marketing site. The product is pre-release and is not in scope until it ships."
        video="/video/earth.webm"
      />
      <article className="mx-auto max-w-3xl space-y-6 px-5 py-16">
        <section>
          <h2 className="text-2xl font-semibold">In scope</h2>
          <p className="mt-2 text-[var(--muted)]">
            The public EdgeSync website, its forms, and the files served from this domain. Reports about the unshipped sync engine can be sent to the same address and will be read, but there is no production system to patch yet.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">How to report</h2>
          <p className="mt-2 text-[var(--muted)]">
            Email {site.securityEmail} with the URL, the steps you took, and the effect you observed. Give us a reasonable time to respond before any public write-up. We acknowledge reports within three business days.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Safe harbor</h2>
          <p className="mt-2 text-[var(--muted)]">
            We will not pursue legal action against good-faith research that stays within this site, avoids privacy harm, does not degrade the service for others, and stops when access beyond what is needed to demonstrate the issue is obtained. Do not access other customers, other accounts, or data that is not yours.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Out of scope</h2>
          <p className="mt-2 text-[var(--muted)]">
            Do not submit classified information, CUI, or export-controlled technical data. Missing security headers on a page we already document, social-engineering our staff, and volumetric denial of service are out of scope.
          </p>
        </section>
        <p className="text-sm text-[var(--muted)]">
          Machine-readable policy: <a className="text-[var(--accent)]" href="/.well-known/security.txt">/.well-known/security.txt</a>
        </p>
      </article>
    </main>
  );
}
