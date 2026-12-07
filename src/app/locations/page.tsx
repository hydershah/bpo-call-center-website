import Link from "next/link";
import type { Metadata } from "next";
import { locations } from "@/data";
import { Icon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/sections";
import { Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Locations: Onshore & Offshore",
  description:
    "Compare onshore U.S., nearshore Latin America and offshore Philippines call center delivery: typical rates, time zones, languages and best-fit programs.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Locations", path: "/locations" }]}
        eyebrow="Locations"
        title="Onshore, nearshore & offshore call center delivery"
        subtitle="Choose the delivery model that fits your customers, compliance requirements and budget, or blend locations for follow-the-sun coverage."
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
                  <dt className="text-slate-500">Typical rate</dt>
                  <dd className="text-right font-medium text-ink">{l.typicalRate}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Languages</dt>
                  <dd className="text-right font-medium text-ink">{l.languages.join(", ")}</dd>
                </div>
              </dl>
              <span className="mt-6 text-sm font-semibold text-brand-600">Explore {l.model.toLowerCase()} →</span>
            </Link>
          ))}
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeader
          eyebrow="Blended delivery"
          title="Mix locations for coverage and cost"
          description="Many programs combine onshore agents for complex or regulated conversations with nearshore or offshore teams for volume, overflow and overnight coverage, all under one QA framework and one report."
        />
      </Section>
      <CtaBand />
    </>
  );
}
