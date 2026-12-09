import { HeroMedia } from "@/components/hero-media";

export function PageHero({
  eyebrow,
  title,
  lede,
  video = "/video/earth.webm",
}: {
  eyebrow: string;
  title: string;
  lede: string;
  video?: string;
}) {
  return (
    <section className="relative flex min-h-[70svh] items-end overflow-hidden">
      <HeroMedia poster="/images/hero-1600.webp" clips={[{ src: video, className: "" }]} />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-32 text-[#eceae4]">
        <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#c8e7df]">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-[#d7d4cb]">{lede}</p>
      </div>
    </section>
  );
}
