"use client";

import { useEffect, useState } from "react";
import { AstraField } from "@/components/astra-field";

type Props = {
  poster: string;
  clips: { src: string; className: string }[];
  stars?: boolean;
};

export function HeroMedia({ poster, clips, stars = false }: Props) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <div className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {stars && !reduced ? <AstraField /> : null}
      {reduced
        ? null
        : clips.map((clip) => (
            <video
              key={clip.src}
              className={`absolute inset-0 h-full w-full object-cover ${clip.className}`}
              autoPlay
              muted
              loop
              playsInline
              poster={poster}
            >
              <source src={clip.src} type="video/webm" />
            </video>
          ))}
      <div className="hero-scrim absolute inset-0" />
    </div>
  );
}
