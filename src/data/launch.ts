/**
 * Launch set (seo/MAP.md launch table, decisions D-009 and D-012). Only these records are built, linked,
 * listed in nav and in the sitemap; src/proxy.ts 404s every other /industries/* and /services/* slug.
 * Other records stay in their data files for a later wave: add a slug here when its map row moves to the
 * current wave. The /technology, /locations and /blog routes are removed while their lists are empty
 * (Cache Components rejects an empty generateStaticParams); restore them from git history when a slug is added.
 */
export const LAUNCH = {
  services: ["lead-generation"],
  industries: ["home-services", "roofing", "hvac", "mortgage"],
  technologies: [] as string[],
  locations: [] as string[],
  posts: [
    "how-to-generate-mortgage-leads",
    "how-to-get-hvac-leads",
    "how-to-get-roofing-leads",
    "lead-qualification-process",
    "mortgage-trigger-leads",
  ],
};
