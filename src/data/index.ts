import type { Industry, Offering, Post } from "@/lib/types";
import { services as allServices } from "./services";
import { servicesB } from "./services-b";
import { technologies as allTechnologies } from "./technology";
import { industriesA } from "./industries-a";
import { industriesB } from "./industries-b";
import { locations as allLocations } from "./locations";
import { posts as basePosts, relatedPostSlugs as baseRelatedPostSlugs } from "./posts";
import { postsC, relatedPostSlugsC } from "./posts-c";
import { answeringTrades as allAnsweringTrades } from "./answering-trades";
import { answeringTradesB } from "./answering-trades-b";
import { answeringHubGuide, serviceGuides, technologyGuides, tradeReviews } from "./guides-services";
import { industryGuides } from "./guides-industries";
import { locationGuides } from "./guides-locations";

/**
 * Overlay review-pass additions (guide, guideTitle, updated) from ./guides-* onto the base records.
 * Base records stay the source for everything else; check the guides file before editing a page's guide.
 */
function withPatches<T extends { slug: string }>(list: T[], patches: Record<string, Partial<T>>): T[] {
  return list.map((x) => (patches[x.slug] ? { ...x, ...patches[x.slug] } : x));
}

// Every record is published: 17 services, 5 technology pages, 25 industries (education merged into /industries on 21 Dec 2026; home-insurance and medicare into /industries and mortgage into /services/lead-generation on 26 Dec 2026), 3 locations and all posts.
export const services = withPatches([...allServices, ...servicesB], { ...serviceGuides, "answering-services": answeringHubGuide });
export const industries: Industry[] = withPatches([...industriesA, ...industriesB], industryGuides);
export const technologies = withPatches(allTechnologies, technologyGuides);
export const locations = withPatches(allLocations, locationGuides);
export const posts = [...basePosts, ...postsC];
/** "Keep reading" lists from ./posts plus the guides added in ./posts-c. */
const relatedPostSlugs: Record<string, string[]> = { ...baseRelatedPostSlugs, ...relatedPostSlugsC };
/** Trade-specific answering service pages, nested under /services/answering-services/<slug>. */
export const answeringTrades: Offering[] = withPatches([...allAnsweringTrades, ...answeringTradesB], tradeReviews);
export const answeringTradesParent = "answering-services";
export const answeringTradePath = (slug: string) => `/services/${answeringTradesParent}/${slug}`;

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
    blurb: "Human agents supported by AI for speed, clarity and broader QA coverage.",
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
export const getAnsweringTrade = (slug: string) => answeringTrades.find((t) => t.slug === slug);

/**
 * Resolve a slug that may be a service, a technology page, or a trade answering page
 * written as "answering-services/<trade>".
 */
export function getOfferingLink(slug: string): { name: string; href: string; offering: Offering } | null {
  if (slug.startsWith(`${answeringTradesParent}/`)) {
    const trade = getAnsweringTrade(slug.slice(answeringTradesParent.length + 1));
    return trade ? { name: trade.name, href: answeringTradePath(trade.slug), offering: trade } : null;
  }
  const s = getService(slug);
  if (s) return { name: s.name, href: `/services/${s.slug}`, offering: s };
  const t = getTechnology(slug);
  if (t) return { name: t.name, href: `/technology/${t.slug}`, offering: t };
  return null;
}

export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));

/**
 * Three topic-matched posts for a post's "Keep reading" block: the explicit list in ./posts first,
 * then posts in the same category, then the newest posts. Never includes the post itself.
 */
export function getRelatedPosts(slug: string, count = 3): Post[] {
  const current = getPost(slug);
  const picked: Post[] = [];
  const add = (p: Post | undefined) => {
    if (p && p.slug !== slug && !picked.some((x) => x.slug === p.slug) && picked.length < count) picked.push(p);
  };
  (relatedPostSlugs[slug] ?? []).forEach((s) => add(getPost(s)));
  sortedPosts()
    .filter((p) => p.category === current?.category)
    .forEach(add);
  sortedPosts().forEach(add);
  return picked;
}
