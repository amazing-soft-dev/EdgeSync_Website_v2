import Link from "next/link";
import { HeroMedia } from "@/components/hero-media";
import { Reveal } from "@/components/reveal";
import { capabilities, comparison, faqs, problems, statuses, steps } from "@/content/content";

export default function HomePage() {
  return (
    <main>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <HeroMedia
          stars
          poster="/images/hero-1600.webp"
          clips={[
            { src: "/video/earth.webm", className: "beat-earth" },
            { src: "/video/vessel.webm", className: "beat-ship" },
          ]}
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-28 text-[#eceae4]">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#c8e7df]">Offline-first sync engine · Air-gap ready</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">Keep data moving when networks do not.</h1>
          <p className="mt-6 max-w-2xl text-lg text-[#d7d4cb]">
            EdgeSync is an embeddable sync engine for apps that run where links are disconnected, degraded or intermittent.
            Your app writes locally and keeps working. EdgeSync syncs the changes when a link returns. Every conflict is
            resolved by a policy you declare, or queued for a person to review.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/design-partners" className="bg-[var(--accent)] px-4 py-3 text-sm font-medium text-[var(--accent-ink)]">
              Apply as a design partner
            </Link>
            <Link href="/how-it-works" className="border border-white/30 px-4 py-3 text-sm">
              Read the architecture
            </Link>
          </div>
          <p className="mt-6 max-w-xl text-sm text-[#c8c4b8]">
            Pre-release. Built in the U.S. for defense integrators and commercial edge teams. Runs on-prem, at the edge and fully air-gapped.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Your app works at the hub. The mission happens at the edge.</h2>
          <p className="mt-5 max-w-2xl text-[var(--muted)]">
            Ships, vehicles, forward sites, substations and plants lose connectivity for minutes or days. Teams that build sync themselves keep running into the same failures.
          </p>
          <ul className="mt-8 space-y-3">
            {problems.map(([lead, rest]) => (
              <li key={lead} className="border-t border-[var(--line)] py-3">
                <strong>{lead}</strong> {rest}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl">A message broker moves bytes. It does not reconcile data. EdgeSync is built for that missing layer.</p>
        </Reveal>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--raise)]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">From local write to verified sync in six steps.</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-2">
              {steps.map(([title, copy], index) => (
                <li key={title} className="border border-[var(--line)] p-5">
                  <p className="font-mono text-xs text-[var(--accent)]">0{index + 1}</p>
                  <h3 className="mt-2 text-xl font-medium">{title}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{copy}</p>
                </li>
              ))}
            </ol>
            <Link href="/how-it-works" className="mt-8 inline-block text-sm text-[var(--accent)]">
              Read the consistency model
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Built for the failure cases, not the demo.</h2>
          <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {capabilities.map(([title, copy]) => (
              <div key={title} className="grid gap-2 py-5 md:grid-cols-[16rem_1fr]">
                <h3 className="font-medium">{title}</h3>
                <p className="text-sm text-[var(--muted)]">{copy}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight">Sync you can explain to an accreditor.</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="font-mono text-xs tracking-wide text-[var(--muted)] uppercase">
                <tr>
                  <th className="py-2 pr-4 font-normal"> </th>
                  <th className="py-2 pr-4 font-normal">Typical approach</th>
                  <th className="py-2 font-normal">EdgeSync</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([topic, typical, ours]) => (
                  <tr key={topic} className="border-t border-[var(--line)]">
                    <th className="py-3 pr-4 font-medium">{topic}</th>
                    <td className="py-3 pr-4 text-[var(--muted)]">{typical}</td>
                    <td className="py-3">{ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-[var(--line)]">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-3">
          {[
            ["Defense", "Keep C2, logistics, maintenance and tasking apps working through DDIL conditions. Deploy inside the customer boundary.", "/solutions#defense"],
            ["Industrial", "Capture work orders, readings and inspections at plants, substations and well sites. Sync when the WAN allows.", "/solutions#industrial"],
            ["Maritime", "Vessels and vehicles keep operational records local and reconcile at port, at the depot, or during SATCOM windows.", "/solutions#maritime"],
          ].map(([title, copy, href]) => (
            <Link key={title} href={href} className="border border-[var(--line)] p-6 hover:border-[var(--accent)]">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm text-[var(--muted)]">{copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight">We are building in the open. Here is exactly where we are.</h2>
          <table className="mt-8 w-full text-left text-sm">
            <tbody>
              {statuses.map(([name, status]) => (
                <tr key={name} className="border-t border-[var(--line)]">
                  <td className="py-3 pr-4">{name}</td>
                  <td className="py-3 font-mono text-xs tracking-wide text-[var(--accent)] uppercase">{status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section className="bg-[var(--raise)]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-semibold tracking-tight">Help shape EdgeSync and get it first.</h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">We are looking for 3 to 5 engineering teams with a real, near-term disconnected-operations problem. About 6 months.</p>
          <ul className="mt-6 max-w-2xl space-y-2 text-sm">
            <li>What you get: early builds, a say in the conflict-policy model, and design-partner pricing for the first commercial term.</li>
            <li>What we ask: a 30-minute call every two weeks, a build against a representative non-sensitive dataset, and a go or no-go at the end.</li>
          </ul>
          <Link href="/design-partners" className="mt-8 inline-block bg-[var(--accent)] px-4 py-3 text-sm font-medium text-[var(--accent-ink)]">
            Apply as a design partner
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Questions</h2>
        <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-4">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 max-w-3xl text-sm text-[var(--muted)]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Have a disconnected-operations problem?</h2>
            <p className="mt-3 text-[var(--muted)]">Tell us about it. We will reply within two business days.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/design-partners" className="bg-[var(--accent)] px-4 py-3 text-sm font-medium text-[var(--accent-ink)]">
              Apply as a design partner
            </Link>
            <Link href="/contact" className="border border-[var(--line)] px-4 py-3 text-sm">
              Book a 30-minute technical call
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
