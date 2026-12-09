import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "",
  "/how-it-works",
  "/solutions",
  "/careers",
  "/design-partners",
  "/about",
  "/blog",
  "/blog/diu-gambit-proj00667",
  "/docs",
  "/contact",
  "/security",
  "/legal/privacy",
  "/legal/terms",
  "/legal/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified: new Date("2026-12-08") }));
}
