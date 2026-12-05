import type { MetadataRoute } from "next";
import { industries, locations, posts, services, technologies } from "@/data";
import { absoluteUrl } from "@/lib/site";

/** Bump when you publish significant site-wide changes. */
const SITE_UPDATED = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, lastModified = SITE_UPDATED, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, SITE_UPDATED, "weekly"),
    entry("/services", 0.9),
    entry("/industries", 0.9),
    entry("/pricing", 0.9),
    entry("/technology", 0.8),
    entry("/locations", 0.7),
    entry("/how-it-works", 0.7),
    entry("/compliance", 0.6),
    entry("/about", 0.6),
    entry("/contact", 0.8),
    entry("/blog", 0.7, SITE_UPDATED, "weekly"),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9)),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 0.8)),
    ...technologies.map((t) => entry(`/technology/${t.slug}`, 0.7)),
    ...locations.map((l) => entry(`/locations/${l.slug}`, 0.7)),
    ...posts.map((p) => entry(`/blog/${p.slug}`, 0.6, p.date)),
    entry("/privacy-policy", 0.2),
    entry("/terms", 0.2),
  ];
}
