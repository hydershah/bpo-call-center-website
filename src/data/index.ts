import type { Industry, Offering } from "@/lib/types";
import { services as allServices } from "./services";
import { technologies as allTechnologies } from "./technology";
import { industriesA } from "./industries-a";
import { industriesB } from "./industries-b";
import { locations as allLocations } from "./locations";
import { posts as allPosts } from "./posts";
import { LAUNCH } from "./launch";

const only = <T extends { slug: string }>(items: T[], keep: string[]) => items.filter((i) => keep.includes(i.slug));

export const services = only(allServices, LAUNCH.services);
export const industries: Industry[] = only([...industriesA, ...industriesB], LAUNCH.industries);
export const technologies = only(allTechnologies, LAUNCH.technologies);
export const locations = only(allLocations, LAUNCH.locations);
export const posts = only(allPosts, LAUNCH.posts);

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
