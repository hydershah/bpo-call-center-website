import type { MetadataRoute } from "next";
import { answeringTradePath, answeringTrades, industries, locations, posts, services, technologies } from "@/data";
import { absoluteUrl } from "@/lib/site";

// lastmod only where a real per-record date exists (posts, and records with an `updated` review date). A site-wide constant is ignored by
// Google as unreliable, so pages without a true change date omit it.
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified?: string) => ({
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
  });

  return [
    entry("/"),
    entry("/services"),
    entry("/industries"),
    entry("/technology"),
    entry("/locations"),
    entry("/pricing"),
    entry("/how-it-works"),
    entry("/compliance"),
    entry("/about"),
    entry("/contact"),
    entry("/tools/answering-service-cost-calculator", "2026-12-27"),
    ...services.map((s) => entry(`/services/${s.slug}`, s.updated)),
    ...answeringTrades.map((t) => entry(answeringTradePath(t.slug), t.updated)),
    ...industries.map((i) => entry(`/industries/${i.slug}`, i.updated)),
    ...technologies.map((t) => entry(`/technology/${t.slug}`, t.updated)),
    ...locations.map((l) => entry(`/locations/${l.slug}`, l.updated)),
    entry("/blog"),
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.updated ?? p.date)),
    entry("/privacy-policy"),
    entry("/terms"),
  ];
}
