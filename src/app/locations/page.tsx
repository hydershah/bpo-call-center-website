import Link from "next/link";
import type { Metadata } from "next";
import { locations } from "@/data";
import { Icon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/sections";
import { Section, SectionHeader } from "@/components/ui";
import { renderMarkdown } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Locations: Onshore & Offshore",
  description:
    "Compare Callbrisk's onshore, nearshore and offshore call center options: published per-agent-hour ranges, time-zone coverage and which calls each one fits.",
  path: "/locations",
});

// Ranges and time zones as published on /pricing and the three location pages. 160 hours matches the
// "one dedicated agent" worked example on /pricing (40 hours a week for four weeks).
const locationsMd = `## Three delivery options, one hourly price basis

Callbrisk prices every delivery option per agent hour. The published ranges are $25–$45 onshore (United States), $8–$18 nearshore (Latin America) and $6–$14 offshore (Philippines). They are ranges, not a quote: your rate is set in a written proposal, and the location is one of the things that moves it.

| | Onshore: United States | Nearshore: Latin America | Offshore: Philippines |
|---|---|---|---|
| Published range per agent hour | $25–$45 | $8–$18 | $6–$14 |
| One dedicated agent, 160 hours | $4,000–$7,200 | $1,280–$2,880 | $960–$2,240 |
| One seat staffed around the clock, about 728 hours a month | $18,200–$32,760 | $5,824–$13,104 | $4,368–$10,192 |
| Time zone | All U.S. time zones | Within about two hours of U.S. Eastern | Philippine Time (UTC+8), 12–16 hours ahead of the U.S. |
| How U.S. business hours are covered | Day shifts in your own time zones | Day shifts that overlap your working day | Night shifts in the Philippines |
| Typically chosen for | Licensed sales, U.S.-only data requirements, high-value or sensitive calls | Same-day collaboration with your team at a lower rate | High-volume, well-scripted work and extended hours |

The 160-hour and around-the-clock rows are arithmetic on the published ranges (40 hours a week for four weeks; 24 × 7 × 52 ÷ 12 hours a month), before any setup fee or minimum in your proposal. The [pricing page](/pricing) has worked bills for every pricing model.

## How location affects the hours you can cover

Coverage follows the clock where the agents work.

- **U.S. business hours only.** Any option works. Onshore and nearshore agents cover them on day shifts; offshore agents cover them on night shifts.
- **Evenings and weekends.** Your proposal sets the coverage hours for any location; the time-zone offset decides whether those hours are a day or a night shift where the agents work.
- **U.S. overnight hours.** Because the Philippines is 12–16 hours ahead, U.S. nights fall in the Philippine daytime. That time difference is why offshore teams are often used for overnight and after-hours coverage.
- **Every hour of the week.** A blended program can hand the line from one location to another at set times, under one set of scripts, QA rules and reports.

## Which calls belong where

Location is a decision per call type, not per company.

1. **Calls that need a state license or a U.S.-only data rule** stay onshore. Selling insurance, for example, requires a licensed agent, and some contracts require that customer data stays in the United States.
2. **Calls where your team needs to join training and calibration in real time** suit onshore or nearshore, which share your working day.
3. **High-volume, well-scripted calls** such as order status, appointment reminders or first-level qualification are where offshore rates make the most difference.
4. **A mix of the above** is common: qualification or overflow at a lower rate, with licensed and sensitive calls kept onshore.

Not sure which fits? Tell us your call types and hours on the [contact form](/contact), and the proposal will recommend a location for each.
`;

export default function LocationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Locations", path: "/locations" }]}
        eyebrow="Locations"
        title="Onshore, nearshore & offshore call center delivery"
        subtitle="Callbrisk prices onshore, nearshore and offshore agents per agent hour at published ranges. Choose by the calls you need handled, the hours you need covered and your budget, or blend locations."
        updated="2026-12-08"
      />
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {locations.map((l) => (
            <Link
              key={l.slug}
              href={`/locations/${l.slug}`}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-8 transition-colors hover:border-ink"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-ink">
                <Icon name={l.icon} className="h-6 w-6" />
              </span>
              <p className="mt-6 text-sm font-semibold tracking-wider text-brand-600 uppercase">{l.model}</p>
              <h2 className="mt-1 text-[28px] leading-8 font-normal">{l.name}</h2>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{l.shortDescription}</p>
              <dl className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Published range</dt>
                  <dd className="text-right font-medium text-ink">{l.typicalRate}</dd>
                </div>
              </dl>
              <span className="mt-6 text-sm font-semibold text-brand-600">
                {l.model} call center in {l.name === "United States" ? "the United States" : l.name === "Philippines" ? "the Philippines" : l.name} →
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeader
          align="left"
          eyebrow="Compare"
          title="Rates, time zones and best-fit calls"
          description="What each option means for your bill and your schedule, using only the ranges and time zones published on this site."
        />
        <div className="prose-article mt-10 max-w-4xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(locationsMd).html }} />
      </Section>
      <CtaBand />
    </>
  );
}
