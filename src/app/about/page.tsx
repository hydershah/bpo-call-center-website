import type { Metadata } from "next";
import { industries, locations, services } from "@/data";
import { CtaBand, FeatureGrid, PageHero } from "@/components/sections";
import { Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us: Outsourced Call Center Partner",
  description: `Learn how ${site.name} combines trained agents, AI and compliance-first operations to deliver outsourced lead generation and customer experience programs.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About us"
        icon="users"
        title="Conversations are still the fastest path to revenue"
        subtitle={`${site.name} is an outsourced call center and lead generation partner. We help growing companies reach, qualify, convert and keep customers through people, process and practical AI.`}
        secondaryCta={{ label: "Explore services", href: "/services" }}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeader
            align="left"
            eyebrow="Our mission"
            title="Make outsourcing feel like an extension of your team"
          />
          <div className="space-y-5 text-lg leading-8 text-slate-600">
            <p>
              Too many outsourcing relationships are black boxes: unclear pricing, vague reporting and agents who don&apos;t
              understand the product. We built {site.name} to be the opposite: transparent, measurable and accountable to the
              outcomes you care about.
            </p>
            <p>
              Today we offer {services.length} services across {industries.length} industries, delivered from{" "}
              {locations.length} delivery models (onshore, nearshore and offshore) so you can match quality, language,
              coverage and cost to every program.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeader eyebrow="What we believe" title="Our operating principles" />
        <div className="mt-14">
          <FeatureGrid
            items={[
              { icon: "line-chart", title: "Transparency over spin", text: "Live dashboards, recordings and honest weekly reviews, including what isn't working yet." },
              { icon: "shield-check", title: "Compliance is non-negotiable", text: "We would rather lose a campaign than cut a corner on consent, DNC or disclosures." },
              { icon: "users", title: "People first, AI-assisted", text: "Great agents, well trained and well coached, made faster and more consistent by technology." },
              { icon: "target", title: "Outcomes, not activity", text: "We measure success by your pipeline, revenue and retention, not by how many dials we made." },
              { icon: "repeat", title: "Continuous improvement", text: "Every week we test, learn and refine scripts, lists, timing and coaching." },
              { icon: "handshake", title: "Partnership", text: "Flexible models, pilots before scale and no surprises in pricing or scope." },
            ]}
          />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
