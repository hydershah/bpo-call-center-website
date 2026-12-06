import type { Metadata } from "next";
import { CtaBand, FaqSection, FeatureGrid, PageHero } from "@/components/sections";
import { CheckList, Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "How Call Center Outsourcing Works",
  description:
    "See how we launch an outsourced call center program: discovery, scripting and compliance, agent training, pilot, and weekly optimization as you scale.",
  path: "/how-it-works",
});

const phases = [
  {
    title: "Discovery & program design",
    text: "A working session on your offer, ideal customer, lead sources, current conversion rates and goals. We define success metrics, the pricing model and the reporting you'll receive.",
    items: ["Goals, KPIs and budget", "Lead sources and data flow", "Systems and integrations", "Staffing model and coverage hours"],
  },
  {
    title: "Scripts, compliance & setup",
    text: "We write call flows, qualification criteria, objection handling and disposition codes, then configure the dialer, recordings, consent capture and DNC controls.",
    items: ["Call flows and rebuttals", "Qualification and disposition rules", "Consent, disclosures and DNC scrubbing", "CRM, calendar and transfer routing"],
  },
  {
    title: "Recruiting, training & pilot",
    text: "Agents are selected for your program and trained on your product, systems and compliance requirements. A pilot validates the numbers before you commit to scale.",
    items: ["Product and script certification", "Mock calls and calibration", "Pilot with agreed success criteria", "Daily huddles in week one"],
  },
  {
    title: "Optimize & scale",
    text: "Weekly performance reviews and A/B-tested scripts drive continuous improvement, and a program can add AI-assisted QA scoring. We add agents, hours or locations as results justify it.",
    items: ["Weekly business reviews", "Script and list optimization", "Call QA scoring and coaching", "Capacity planning for growth"],
  },
];

const needs = [
  "A clear description of your offer, pricing and ideal customer",
  "Access to lead lists or inbound call routing (or we can advise on sourcing)",
  "Approval of scripts and disclosures by your compliance or legal team",
  "A point of contact for escalations and weekly reviews",
  "CRM or calendar access if we're booking appointments or logging leads",
];

const faqs: FAQ[] = [
  {
    q: "How long does it take to launch an outsourced call center program?",
    a: "Simple programs with existing scripts and data can launch quickly once discovery and compliance approval are complete. Programs that need licensed agents, custom integrations or large teams take longer. We give you a specific launch plan with dates in your proposal, and a pilot comes before full scale.",
  },
  {
    q: "Do we need to provide scripts?",
    a: "No. We write scripts, call flows and objection handling based on your offer and your industry. If you already have scripts that work, we start from them. Either way, your team approves final scripts and required disclosures before any calls are made.",
  },
  {
    q: "How will we know how the program is performing?",
    a: "Reporting is set up during discovery and can include dashboards, call recordings and disposition data, plus a weekly review with your account manager. We report on the KPIs agreed during discovery, such as contact rate, conversion rate, cost per qualified lead or appointment, transfer rate and quality scores.",
  },
  {
    q: "Can we change the program after launch?",
    a: "Yes. Programs evolve as data comes in. We refine scripts, lists, call times and staffing, and we can add services, channels, hours or delivery locations as your needs change. Material changes to scope or pricing are agreed in writing.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "How It Works", path: "/how-it-works" }]}
        eyebrow="How it works"
        icon="rocket"
        title="How call center outsourcing works with us"
        subtitle="A structured launch with a pilot before you scale, followed by a weekly optimization rhythm."
      />
      <Section>
        <ol className="relative space-y-6 before:absolute before:top-0 before:bottom-0 before:left-[27px] before:w-px before:bg-slate-200 md:before:left-[31px]">
          {phases.map((p, i) => (
            <li key={p.title} className="relative grid gap-6 pl-20 md:grid-cols-[1.2fr_1fr] md:pl-24">
              <span className="absolute top-0 left-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-lg font-semibold text-white shadow-lg shadow-brand-600/30 md:h-16 md:w-16">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-2">
                <h2 className="text-2xl font-semibold">{p.title}</h2>
                <p className="mt-3 text-lg leading-8 text-slate-600">{p.text}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <CheckList items={p.items} className="text-[15px]" />
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeader
            align="left"
            eyebrow="What we need from you"
            title="A successful launch is a partnership"
            description="Here's what helps us get your program live quickly and performing well."
          />
          <CheckList items={needs} className="text-lg" />
        </div>
      </Section>
      <Section>
        <SectionHeader eyebrow="Ongoing" title="What you get every week" />
        <div className="mt-12">
          <FeatureGrid
            items={[
              { icon: "bar-chart", title: "Program reporting", text: "Dials, contacts, conversions, transfers and appointments, reported in the format agreed in discovery." },
              { icon: "clipboard-check", title: "QA & coaching", text: "Call scoring (AI-assisted if the program includes it) plus human calibration and targeted coaching." },
              { icon: "line-chart", title: "Business reviews", text: "Weekly reviews of results, insights from calls and the next experiments to run." },
            ]}
          />
        </div>
      </Section>
      <FaqSection faqs={faqs} tone="muted" />
      <CtaBand />
    </>
  );
}
