import type { Metadata } from "next";
import { industries, industryGroups } from "@/data";
import { CtaBand, IndustryCard, PageHero } from "@/components/sections";
import { JsonLd, Section } from "@/components/ui";
import { buildMetadata, itemListSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries: Lead Gen & Call Center Programs",
  description:
    "Call center and lead generation programs for insurance, Medicare, mortgage, lending, solar, roofing, HVAC, home services, healthcare, legal, education and B2B.",
  path: "/industries",
});

export default function IndustriesPage() {
  const groups = Object.keys(industryGroups) as (keyof typeof industryGroups)[];
  return (
    <>
      <JsonLd
        data={itemListSchema(
          industries.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })),
          "Industries",
        )}
      />
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries"
        title="Call center & lead generation services by industry"
        subtitle="Every market buys differently. We build scripts, qualification criteria and compliance controls around how your customers decide, and the rules your industry plays by."
      />
      {groups.map((g, idx) => {
        const items = industries.filter((i) => i.group === g);
        if (!items.length) return null;
        return (
          <Section key={g} tone={idx % 2 ? "muted" : "white"} className="!py-14 md:!py-16">
            <h2 className="text-[28px] leading-8 font-normal md:text-[32px] md:leading-9">{industryGroups[g]}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((i) => (
                <IndustryCard key={i.slug} industry={i} />
              ))}
            </div>
          </Section>
        );
      })}
      <CtaBand title="Don't see your industry?" description="Tell us who you sell to and we'll tell you whether we can help and how we'd approach it." />
    </>
  );
}
