import type { IconName } from "@/components/icons";

export type FAQ = { q: string; a: string };

export type TitledText = { title: string; text: string };

/** Shared shape for service pages (/services/[slug]) and AI/technology pages (/technology/[slug]). */
export type Offering = {
  slug: string;
  /** Short display name used in nav, cards and breadcrumbs, e.g. "Appointment Setting". */
  name: string;
  category: "sales" | "cx" | "back-office" | "ai";
  icon: IconName;
  /** Card blurb, 15-25 words. */
  shortDescription: string;
  /** <= 50 characters. The site appends " | <Brand>" automatically. Must contain the primary keyword. */
  metaTitle: string;
  /** 140-160 characters. Contains the primary keyword and a reason to click. */
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** Page H1. Contains the primary keyword. */
  h1: string;
  /** 1-2 sentences under the H1. */
  heroSubtitle: string;
  /** 2-3 paragraphs. Paragraph 1 is a direct, quotable definition ("X is ..."), 40-60 words. */
  intro: string[];
  /** 4-6 benefits. */
  benefits: TitledText[];
  /** 6-8 bullet points: what the client gets. */
  included: string[];
  /** Exactly 4 steps. */
  process: TitledText[];
  /** 5-6 KPIs we report on, e.g. "Cost per qualified appointment". */
  metrics: string[];
  /** Industry slugs from the master list. 4-6 entries. */
  relatedIndustries: string[];
  /** Service slugs (or technology slugs for category "ai"). 3 entries. */
  relatedServices: string[];
  /** 5-6 FAQs phrased like Google "People also ask" questions. Answers 40-80 words. */
  faqs: FAQ[];
  /** Optional long-form buyer guide (markdown, ## sections). Rendered with a table of contents. */
  guide?: string;
  /** Optional H2 overrides for pages where "What is <name>?" or "Why outsource <name> to us" read badly. */
  overviewTitle?: string;
  benefitsTitle?: string;
  processTitle?: string;
  guideTitle?: string;
  /** ISO date of the last substantive content review, shown as "Updated <date>" and used as sitemap lastmod. */
  updated?: string;
};

export type Industry = {
  slug: string;
  name: string;
  group: "insurance" | "financial" | "home" | "health" | "other";
  icon: IconName;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1: string;
  heroSubtitle: string;
  /** Optional intro H2; defaults to "<name> lead generation by phone". */
  introTitle?: string;
  /** Optional H2 overrides for the challenge, approach and services sections. */
  challengesTitle?: string;
  approachTitle?: string;
  servicesTitle?: string;
  /** Optional compliance-section heading and description; override the default Callbrisk-practice wording. */
  complianceTitle?: string;
  complianceDescription?: string;
  /** 2 paragraphs. Paragraph 1 is a direct definition/answer, 40-60 words. */
  intro: string[];
  /** Exactly 3 pain points this industry has with lead gen / contact centers. */
  challenges: TitledText[];
  /** 4-6 things we do for this industry. */
  solutions: TitledText[];
  /** 3-5 short notes on rules that matter (TCPA, TSR, CMS TPMO, HIPAA, etc). Accurate, non-legal-advice. */
  compliance: string[];
  /** Service slugs from the master list. 4-5 entries. */
  relatedServices: string[];
  /** 4 FAQs. */
  faqs: FAQ[];
  /** Optional long-form buyer guide (markdown, ## sections). Rendered with a table of contents. */
  guide?: string;
  /** Optional H2 for the guide; defaults to "<name> leads: the buyer's guide". */
  guideTitle?: string;
  /** ISO date of the last substantive content review. */
  updated?: string;
};

export type Location = {
  slug: string;
  name: string;
  /** e.g. "Onshore", "Nearshore", "Offshore" */
  model: string;
  icon: IconName;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  h1: string;
  heroSubtitle: string;
  intro: string[];
  /** 4-6 reasons to choose this delivery model. */
  benefits: TitledText[];
  /** 4-6 situations this model fits best. */
  bestFor: string[];
  /** Typical market rate range text, e.g. "$25-$45 per agent hour (typical U.S. market range)". */
  typicalRate: string;
  timeZones: string;
  languages: string[];
  faqs: FAQ[];
  /** Optional long-form guide (markdown, ## sections). */
  guide?: string;
  guideTitle?: string;
  /** ISO date of the last substantive content review. */
  updated?: string;
};

export type Post = {
  slug: string;
  title: string;
  /** <= 50 characters, brand appended automatically. */
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  /** ISO date, e.g. "2026-12-01". */
  date: string;
  category: string;
  primaryKeyword: string;
  /** Markdown body. Start with an intro paragraph (no H1). Use ## and ### headings, lists and tables. */
  body: string;
  /** Service slugs to link at the end. */
  relatedServices: string[];
  faqs: FAQ[];
  /** ISO date of the last substantive revision, when later than `date`. */
  updated?: string;
};
