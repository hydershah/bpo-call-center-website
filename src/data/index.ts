import type { Industry, Offering } from "@/lib/types";
import { services } from "./services";
import { technologies } from "./technology";
import { industriesA } from "./industries-a";
import { industriesB } from "./industries-b";
import { locations } from "./locations";
import { posts } from "./posts";

export const industries: Industry[] = [...industriesA, ...industriesB];
export { services, technologies, locations, posts };

export const serviceCategories: Record<Offering["category"], { label: string; blurb: string }> = {
  sales: {
    label: "Sales & Lead Generation",
    blurb: "Fill your pipeline with qualified conversations, appointments and transfers.",
  },
  cx: {
    label: "Customer Experience",
    blurb: "Answer every call, keep every customer and protect your brand around the clock.",
  },
  "back-office": {
    label: "Back Office & Data",
    blurb: "Accurate, scalable human-in-the-loop work for data and AI teams.",
  },
  ai: {
    label: "AI & Technology",
    blurb: "Human agents amplified by AI for speed, clarity and 100% QA coverage.",
  },
};

export const industryGroups: Record<Industry["group"], string> = {
  insurance: "Insurance",
  financial: "Lending & Financial",
  home: "Home Services",
  health: "Healthcare",
  other: "More Industries",
};

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getTechnology = (slug: string) => technologies.find((t) => t.slug === slug);
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Resolve a slug that may be a service or a technology page. */
export function getOfferingLink(slug: string): { name: string; href: string; offering: Offering } | null {
  const s = getService(slug);
  if (s) return { name: s.name, href: `/services/${s.slug}`, offering: s };
  const t = getTechnology(slug);
  if (t) return { name: t.name, href: `/technology/${t.slug}`, offering: t };
  return null;
}

export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));
