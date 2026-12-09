"use client";

import { useEffect, useState } from "react";
import { AstraField } from "@/components/astra-field";

type Props = {
  poster: string;
  clips: { src: string; className: string }[];
  stars?: boolean;
};

export function HeroMedia({ poster, clips, stars = false }: Props) {
  const [motion, setMotion] = useState<"unknown" | "full" | "reduced">("unknown");

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setMotion(media.matches ? "reduced" : "full");
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  const play = motion === "full";

  return (
    <div className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {stars && play ? <AstraField /> : null}
      {play
        ? clips.map((clip) => (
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
          ))
        : null}
      <div className="hero-scrim absolute inset-0" />
    </div>
  );
}
