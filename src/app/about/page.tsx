import type { Metadata } from "next";
import { CtaBand, FeatureGrid, PageHero } from "@/components/sections";
import { Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us: Outsourced Call Center Partner",
  description: `Learn how ${site.name} plans outsourced phone lead generation programs around trained agents, compliance requirements and clear reporting.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About us"
        title="Conversations are still the fastest path to revenue"
        subtitle={`${site.name} is an outsourced call center and lead generation partner. We build phone programs that help growing companies reach and qualify customers through people and process.`}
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
              understand the product. We are building {site.name} to be the opposite: transparent, measurable and accountable to the
              outcomes you care about.
            </p>
            <p>
              We run outbound and inbound phone programs, from lead generation and appointment setting to customer service
              and answering, for insurance, lending, home services, healthcare, B2B and more. Teams can be onshore,
              nearshore or offshore so you can match quality, language, coverage and cost to every program.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeader eyebrow="What we believe" title="Our operating principles" />
        <div className="mt-14">
          <FeatureGrid
            items={[
              { icon: "line-chart", title: "Transparency over spin", text: "Program reporting and honest weekly reviews of what is working and what is not." },
              { icon: "shield-check", title: "Compliance is non-negotiable", text: "Consent, DNC and disclosure requirements come before any campaign target." },
              { icon: "users", title: "People first", text: "Great agents, well trained and well coached, supported by technology where it helps." },
              { icon: "target", title: "Outcomes, not activity", text: "Programs are measured against your pipeline and revenue, not by how many dials were made." },
              { icon: "repeat", title: "Continuous improvement", text: "Each program is reviewed weekly so scripts, lists, timing and coaching are tested and refined." },
              { icon: "handshake", title: "Partnership", text: "Flexible models and a pilot before you commit to scale." },
            ]}
          />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
