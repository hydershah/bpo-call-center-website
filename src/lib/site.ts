/**
 * Global site configuration. Rebrand the whole site by editing this file.
 * Anything left as an empty string is hidden in the UI.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;
  const vercelPreview = process.env.VERCEL_URL;
  if (vercelPreview) return `https://${vercelPreview}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Callbrisk",
  legalName: "Callbrisk",
  tagline: "Call center outsourcing that turns conversations into revenue",
  description:
    "Outsourced call center services for lead generation, appointment setting, live transfers, pay-per-call and customer support. Trained human agents, with AI tools available, delivered onshore, nearshore or offshore.",
  url: resolveSiteUrl(),
  /** Public contact details. Leave empty to hide. */
  phone: "" as string,
  email: "" as string,
  address: "" as string,
  /** Social profile URLs used in Organization schema (sameAs). */
  social: [] as string[],
  /** Short trust points shown in the hero and CTA bands. Keep these true for your business. */
  trustPoints: [
    "Built around TCPA and Do Not Call rules",
    "Onshore, nearshore & offshore delivery options",
    "Pilot programs available",
  ],
} as const;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
