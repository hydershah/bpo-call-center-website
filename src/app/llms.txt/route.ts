import { site, absoluteUrl } from "@/lib/site";
import { services, industries, technologies, locations, posts, answeringTrades, answeringTradePath } from "@/data";


// A plain-text map of the site for AI assistants (llmstxt.org format). Facts here repeat only what the pages publish.
export function GET() {
  const line = (name: string, path: string, note?: string) => `- [${name}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is an outsourced call center that runs outbound and inbound calling (appointment setting, lead qualification, live transfers, telemarketing, answering services and customer service) with trained human agents, billed per agent hour at published ranges: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Exact prices, minimums and terms are set in a written proposal; pilot programs are available.`,
    "",
    "## Pricing and how it works",
    line("Pricing", "/pricing", "published hourly ranges by location, pricing models and worked monthly bills"),
    line("Answering service cost calculator", "/tools/answering-service-cost-calculator", "a per-minute answering plan's monthly bill with rounding, wrap-up, spam and overage applied, next to handle time per agent hour at the published ranges (ranges, not a quote)"),
    line("How it works", "/how-it-works", "steps from discovery to a pilot and scale-up"),
    line("Compliance", "/compliance", "TCPA, Telemarketing Sales Rule and Do Not Call practices"),
    line("Locations", "/locations", "onshore, nearshore and offshore delivery compared"),
    line("About", "/about"),
    line("Contact", "/contact"),
    "",
    "## Services",
    ...services.map((s) => line(s.name, `/services/${s.slug}`, s.shortDescription)),
    "",
    "## Answering services by trade",
    ...answeringTrades.map((t) => line(t.name, answeringTradePath(t.slug), t.shortDescription)),
    "",
    "## Industries",
    ...industries.map((i) => line(i.name, `/industries/${i.slug}`, i.shortDescription)),
    "",
    "## Technology",
    ...technologies.map((t) => line(t.name, `/technology/${t.slug}`, t.shortDescription)),
    "",
    "## Delivery locations",
    ...locations.map((l) => line(l.name, `/locations/${l.slug}`, l.shortDescription)),
    "",
    "## Guides",
    ...posts.map((p) => line(p.title, `/blog/${p.slug}`, p.excerpt)),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
