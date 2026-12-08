import type { Metadata } from "next";
import { CtaBand, FeatureGrid, PageHero } from "@/components/sections";
import { JsonLd, Section, SectionHeader } from "@/components/ui";
import { renderMarkdown } from "@/lib/markdown";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us: Outsourced Call Center Partner",
  description: `About ${site.name}: an outsourced call center for outbound and inbound phone programs, billed per agent hour at published ranges, with a pilot before you scale.`,
  path: "/about",
});

// Facts on this page come from the published pricing, services and how-it-works pages only.
const aboutMd = `## Who Callbrisk is

Callbrisk is an outsourced call center for outbound and inbound phone programs, billed per agent hour. The published ranges are $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore per agent hour, and your exact rate is set in a written proposal before you commit. Programs can start with a pilot, with its length, volume, targets and price agreed up front.

## What Callbrisk does

Programs fall into three groups. Each link opens the page that explains how that program runs.

| Program type | What agents do | Where to read more |
|---|---|---|
| Outbound sales | Prospect, qualify, book meetings and connect interested people to your closers | [Outbound call center](/services/outbound-call-center), [lead generation](/services/lead-generation), [appointment setting](/services/appointment-setting), [cold calling](/services/cold-calling), [telemarketing](/services/telemarketing) |
| Inbound and support | Answer sales and service lines, chats and after-hours calls in your company name, following your rules | [Inbound call center](/services/inbound-call-center), [customer service](/services/customer-service), [live chat](/services/live-chat-support), [answering service](/services/answering-services), [after-hours and overflow](/services/after-hours-overflow) |
| Account growth | Call existing customers about renewals, cancellations and add-ons | [Customer retention](/services/customer-retention), [upselling and cross-selling](/services/upselling-cross-selling) |

Industry pages show how scripts, screening questions and calling rules change by vertical, from [Medicare call centers](/industries/medicare) to [home services](/industries/home-services).

## What Callbrisk does not do

- **Advise on regulated products.** Agents do not quote or sell insurance, give legal or medical advice, or quote loan terms. They collect facts and hand the conversation to your licensed staff.
- **Fix technical problems on an answering line.** On an IT answering line, agents verify callers, write tickets and page your engineers; they do not troubleshoot or change accounts.
- **Promise results before a pilot.** There are no client logos, testimonials or results on this site. Prices and process are published instead, and a pilot is how a program shows what it can do for you.
- **Hide the price.** Rate ranges are on the [pricing page](/pricing), and anything outside the hourly rate, such as a setup fee, is itemized in your proposal before you sign.

## How pricing works

Most programs are billed per agent hour. Three other models are available where they fit: per qualified lead or appointment, pay-per-call and live transfers with an agreed billable call length, and a hybrid of a lower hourly base plus a bonus per agreed result. What moves a rate within its range:

- location and language;
- dedicated or shared agents, and the hours you need covered;
- script complexity, licensing and regulation;
- lead source quality and integrations;
- volume commitment and program length.

The [pricing page](/pricing) shows worked monthly bills for each model.

## How a program starts

1. **Discovery and program design.** A call about what you sell, who you call or who calls you, your targets and your systems.
2. **Proposal.** Recommended services, delivery location, pricing model, rate and launch plan, in writing.
3. **Scripts, compliance and setup.** Scripts, disclosures and call rules are written and approved by your team; systems and reporting are connected.
4. **Pilot, then scale.** Agents are trained and the pilot runs against the targets you agreed. You decide to scale, adjust or stop.

[How call center outsourcing works](/how-it-works) covers each step in detail.

## Where to go next

- Comparing prices: [pricing and worked bills](/pricing)
- Choosing where agents work: [onshore, nearshore and offshore options](/locations)
- Checking calling rules: [compliance and data security](/compliance)
- Ready to scope a program: [contact Callbrisk](/contact)
`;

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About us"
        title="An outsourced call center that publishes its prices"
        subtitle={`${site.name} runs outbound and inbound phone programs for businesses that need more conversations than their own team can handle, billed per agent hour at published ranges.`}
        secondaryCta={{ label: "See pricing", href: "/pricing" }}
        updated="2026-12-08"
      />
      <JsonLd
        data={webPageSchema({
          type: "AboutPage",
          name: `About ${site.name}`,
          description: "Who Callbrisk is, what it does and does not do, how pricing works and how a program starts.",
          path: "/about",
          dateModified: "2026-12-08",
        })}
      />
      <Section>
        <div className="prose-article max-w-3xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(aboutMd).html }} />
      </Section>
      <Section tone="muted">
        <SectionHeader eyebrow="How we work" title="Operating principles" />
        <div className="mt-14">
          <FeatureGrid
            items={[
              { icon: "line-chart", title: "Transparency over spin", text: "Program reporting and honest weekly reviews of what is working and what is not." },
              { icon: "shield-check", title: "Compliance before targets", text: "Consent, Do Not Call and disclosure requirements come before any campaign target." },
              { icon: "users", title: "People first", text: "Trained and coached agents, supported by technology where it helps." },
              { icon: "target", title: "Outcomes, not activity", text: "Programs are measured against your pipeline and revenue, not by how many dials were made." },
              { icon: "repeat", title: "Continuous improvement", text: "Each program is reviewed weekly so scripts, lists, timing and coaching are tested and refined." },
              { icon: "handshake", title: "Pilot before scale", text: "Flexible pricing models and a pilot before you commit to a larger program." },
            ]}
          />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
