import { industries, locations, posts, services, technologies } from "@/data";
import { absoluteUrl, site } from "@/lib/site";

/** llms.txt: a plain-text map of the site for AI assistants and answer engines. */
export function GET() {
  const line = (name: string, path: string, desc: string) => `- [${name}](${absoluteUrl(path)}): ${desc}`;
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Key pages",
    line("Pricing", "/pricing", "Pricing models (per hour, per lead, per appointment, pay-per-call, hybrid) and typical market rates."),
    line("How it works", "/how-it-works", "Onboarding process from discovery to pilot to scale."),
    line("Compliance", "/compliance", "TCPA, Telemarketing Sales Rule, DNC, HIPAA-aligned and PCI-aware practices."),
    line("Contact", "/contact", "Request a free quote."),
    "",
    "## Services",
    ...services.map((s) => line(s.name, `/services/${s.slug}`, s.shortDescription)),
    "",
    "## AI & technology",
    ...technologies.map((t) => line(t.name, `/technology/${t.slug}`, t.shortDescription)),
    "",
    "## Industries",
    ...industries.map((i) => line(i.name, `/industries/${i.slug}`, i.shortDescription)),
    "",
    "## Delivery locations",
    ...locations.map((l) => line(`${l.name} (${l.model})`, `/locations/${l.slug}`, l.shortDescription)),
    "",
    "## Guides",
    ...posts.map((p) => line(p.title, `/blog/${p.slug}`, p.excerpt)),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
