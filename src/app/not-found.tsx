import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-3xl flex-col justify-center px-5 pt-24">
      <p className="font-mono text-xs tracking-[0.18em] text-[var(--muted)] uppercase">404</p>
      <h1 className="mt-3 text-4xl font-semibold">That page is not on this site.</h1>
      <Link href="/" className="mt-6 text-[var(--accent)]">
        Back to the home page
      </Link>
    </main>
  );
}
