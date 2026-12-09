import Link from "next/link";
import { disclaimer } from "@/lib/site";

const columns = [
  {
    title: "Product",
    links: [
      ["/how-it-works", "How it works"],
      ["/docs", "Docs"],
      ["/design-partners", "Design partners"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["/solutions#defense", "Defense"],
      ["/solutions#industrial", "Industrial"],
      ["/solutions#maritime", "Maritime"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About"],
      ["/careers", "Open roles"],
      ["/blog", "Blog"],
      ["/contact", "Contact"],
      ["/security", "Security"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["/legal/privacy", "Privacy"],
      ["/legal/terms", "Terms"],
      ["/legal/accessibility", "Accessibility"],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {columns.map((column) => (
          <div key={column.title}>
            <p className="font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase">{column.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-[var(--accent)]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl space-y-3 px-5 pb-10 text-sm text-[var(--muted)]">
        <p>EdgeSync: offline-first sync for applications that cannot count on the network.</p>
        <p>{disclaimer}</p>
        <p>
          Imagery: Wikimedia Commons ({" "}
          <a href="https://commons.wikimedia.org/wiki/File:Animation_of_Rotating_Earth_at_Night.webm">rotating Earth at night</a>
          {"; "}
          <a href="https://commons.wikimedia.org/wiki/File:Container_ship.webm">container ship</a> by Jan Ainali, CC BY-SA 4.0).
          Unsplash portraits and stills. Placeholder portraits are not photographs of the people named on the about page.
        </p>
      </div>
    </footer>
  );
}
