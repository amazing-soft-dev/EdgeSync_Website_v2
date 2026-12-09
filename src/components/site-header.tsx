"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { nav } from "@/lib/site";

function subscribeTheme(onChange: () => void) {
  window.addEventListener("edgesync-theme", onChange);
  return () => window.removeEventListener("edgesync-theme", onChange);
}

function themeSnapshot() {
  return document.documentElement.dataset.theme === "light";
}

export function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const light = useSyncExternalStore(subscribeTheme, themeSnapshot, () => false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = themeSnapshot() ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    window.dispatchEvent(new Event("edgesync-theme"));
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition ${
        solid || open
          ? "border-[var(--line)] bg-[var(--bg)]/90 text-[var(--fg)] backdrop-blur"
          : "border-transparent text-[#eceae4]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="text-sm font-semibold tracking-[0.18em] uppercase">
          EdgeSync
        </Link>
        <nav
          className={`hidden items-center gap-6 text-sm lg:flex ${solid ? "text-[var(--muted)]" : "text-[#eceae4]/75"}`}
          aria-label="Primary"
        >
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[var(--fg)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className={`text-xs tracking-wide ${solid || open ? "text-[var(--muted)]" : "text-[#eceae4]/80"}`}
            aria-pressed={light}
          >
            {light ? "Dark" : "Light"}
          </button>
          <Link
            href="/design-partners"
            className="hidden bg-[var(--accent)] px-3 py-2 text-xs font-medium tracking-wide text-[var(--accent-ink)] sm:inline"
          >
            Apply as a design partner
          </Link>
          <button type="button" className="text-sm lg:hidden" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="flex flex-col gap-3 border-t border-[var(--line)] px-5 py-4 lg:hidden" aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/design-partners" onClick={() => setOpen(false)}>
            Apply as a design partner
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
