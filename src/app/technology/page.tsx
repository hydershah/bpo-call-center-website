import type { Metadata } from "next";
import { technologies } from "@/data";
import { CtaBand, FeatureGrid, OfferingCard, PageHero } from "@/components/sections";
import { JsonLd, Section, SectionHeader } from "@/components/ui";
import { buildMetadata, itemListSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Contact Center Technology",
  description:
    "Conversational AI voice agents, accent harmonization, AI quality assurance, agent soundboards and generative AI chatbots, paired with trained human agents.",
  path: "/technology",
});

export default function TechnologyHub() {
  return (
    <>
      <JsonLd
        data={itemListSchema(
          technologies.map((t) => ({ name: t.name, path: `/technology/${t.slug}` })),
          "AI contact center technology",
        )}
      />
      <PageHero
        crumbs={[{ name: "AI & Technology", path: "/technology" }]}
        eyebrow="AI & Technology"
        icon="sparkles"
        title="AI contact center technology, with humans in the loop"
        subtitle="We use AI where it makes conversations faster, clearer and more consistent, and keep skilled agents in charge of the moments that build trust and close deals."
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((t) => (
            <OfferingCard key={t.slug} offering={t} href={`/technology/${t.slug}`} />
          ))}
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeader
          eyebrow="Principles"
          title="How we apply AI responsibly"
          description="Technology should make your customers' experience better, not just cheaper."
        />
        <div className="mt-14">
          <FeatureGrid
            items={[
              {
                icon: "users",
                title: "A human is always one step away",
                text: "Every AI workflow has a clear escalation path to a trained agent, and customers can ask for a person at any time.",
              },
              {
                icon: "shield-check",
                title: "Compliance by design",
                text: "AI-voice and automated outreach follow consent and disclosure requirements, including TCPA rules that apply to artificial voices.",
              },
              {
                icon: "line-chart",
                title: "Measured against outcomes",
                text: "We deploy AI where it improves contact, conversion, quality or cost metrics, and we report on it the same way as human work.",
              },
            ]}
          />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
