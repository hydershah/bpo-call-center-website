import Link from "next/link";
import type { Metadata } from "next";
import { CtaBand, FaqSection, PageHero } from "@/components/sections";
import { Icon, type IconName } from "@/components/icons";
import { ButtonLink, CheckList, Section, SectionHeader } from "@/components/ui";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Pricing & Outsourcing Costs",
  description:
    "How call center outsourcing is priced: per agent hour, per qualified lead, per appointment, pay-per-call and hybrid models, plus Callbrisk's per-hour rates.",
  path: "/pricing",
});

const models: {
  icon: IconName;
  name: string;
  bestFor: string;
  how: string;
  points: string[];
  /** The service page that most often uses this model. */
  service: { href: string; anchor: string };
  featured?: boolean;
}[] = [
  {
    icon: "clock",
    name: "Per agent hour",
    bestFor: "Steady inbound or outbound programs",
    how: "You pay for productive agent time on your program, dedicated or shared. The most flexible model for complex scripts and changing priorities.",
    points: ["Dedicated or shared agents", "Full control of scripts and priorities", "Predictable monthly budget"],
    service: { href: "/services/outbound-call-center", anchor: "outbound call center services" },
  },
  {
    icon: "target",
    name: "Per qualified lead or appointment",
    bestFor: "Sales teams that want to pay for outcomes",
    how: "You pay when a lead meets your agreed qualification criteria or an appointment is booked and confirmed on your calendar.",
    points: ["Qualification criteria defined up front", "Show-rate and dispute rules agreed in writing", "Aligns our incentives with your pipeline"],
    service: { href: "/services/appointment-setting", anchor: "appointment setting services" },
    featured: true,
  },
  {
    icon: "phone-forwarded",
    name: "Pay-per-call & live transfers",
    bestFor: "Insurance, home services, legal and lending",
    how: "You pay for live, pre-qualified calls transferred to your team that exceed an agreed billable duration.",
    points: ["Real-time warm transfers", "Billable duration thresholds", "Call recording on transfers where the program includes it"],
    service: { href: "/services/pay-per-call", anchor: "pay-per-call programs" },
  },
  {
    icon: "layers",
    name: "Hybrid",
    bestFor: "Scaling programs that need both stability and upside",
    how: "A lower hourly base rate plus a per-result bonus. Shares risk while keeping agents focused on quality.",
    points: ["Lower base cost", "Performance bonus on results", "Easy to tune as data comes in"],
    service: { href: "/services/telemarketing", anchor: "telemarketing services" },
  },
];

const rates = [
  { model: "Onshore", href: "/locations/united-states", range: "$25 – $45", note: "Native English, U.S. time zones, regulated programs" },
  { model: "Nearshore", href: "/locations/latin-america", range: "$8 – $18", note: "Bilingual English/Spanish, U.S.-aligned hours" },
  { model: "Offshore", href: "/locations/philippines", range: "$6 – $14", note: "Lowest hourly rates, suited to high-volume programs" },
];

const drivers = [
  "Delivery location and language requirements",
  "Dedicated vs. shared agents and hours of coverage",
  "Script complexity, licensing and industry regulation",
  "Lead source quality and data provided by you",
  "Integrations with your CRM, dialer or scheduling tools",
  "Volume commitments and program length",
];

const included = [
  "Discovery, call-flow design and script writing",
  "Agent recruiting, training and product certification",
  "Dialer, call recording and telephony, where the program includes them",
  "DNC scrubbing against the National DNC Registry, state lists and your internal list before dialing, and consent language and source recorded for each lead",
  "Quality assurance, which can include AI-assisted call scoring",
  "Performance reporting and reviews, which can include dashboards",
  "Dedicated account manager",
  "CRM and calendar integrations where available",
];

const pricingFaqs: FAQ[] = [
  {
    q: "How much does call center outsourcing cost per hour?",
    a: "Callbrisk's rates are roughly $25–$45 per agent hour for U.S.-based agents, $8–$18 for nearshore agents and $6–$14 for offshore agents. Your rate depends on language, regulation, script complexity, coverage hours and whether agents are dedicated or shared. We confirm exact pricing in a written proposal.",
  },
  {
    q: "Is it cheaper to outsource than to hire in-house agents?",
    a: "It can be, depending on volume and program. An in-house agent's fully loaded cost includes wages, payroll taxes, benefits, recruiting, training, management, QA, telephony, software, workspace and attrition. Outsourcing bundles those into one rate and lets you scale up or down without hiring or layoffs. Compare total cost per result, not just hourly rates.",
  },
  {
    q: "Do you charge setup fees?",
    a: "Setup depends on program scope. Some programs may carry a one-time onboarding fee, for example where custom integrations, licensed agents or extensive training are needed. Any setup cost is itemized in your proposal before you commit.",
  },
  {
    q: "What is the difference between pay-per-lead and pay-per-call?",
    a: "Pay-per-lead charges for a contact record that meets agreed criteria, which your team then follows up. Pay-per-call charges for a live phone conversation, usually transferred in real time, that lasts longer than a set billable duration. Pay-per-call can cost more per unit but may convert faster because the prospect is already on the line.",
  },
  {
    q: "Can we start with a pilot?",
    a: "Yes. A focused pilot with clear success metrics is the best way to validate contact rates, conversion and quality before scaling. We agree on the pilot's length, volume, KPIs and pricing up front, and use the results to recommend the right long-term model.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Call center outsourcing pricing",
          description: "Per-hour, per-lead, per-appointment, pay-per-call and hybrid pricing for outsourced call center programs.",
          path: "/pricing",
          serviceType: "Call center outsourcing",
        })}
      />
      <PageHero
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        eyebrow="Pricing"
        title="Call center pricing that fits your business model"
        subtitle="Pay by the hour, by the result or by the call. We recommend the model that matches your economics, then itemize the costs in your proposal."
        secondaryCta={{ label: "How it works", href: "/how-it-works" }}
      />

      <Section>
        <SectionHeader
          eyebrow="Pricing models"
          title="Four ways to pay for performance"
          description="Start with the model that fits your sales cycle, then adjust it as data comes in."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {models.map((m) => (
            <div
              key={m.name}
              className={
                m.featured
                  ? "relative flex flex-col rounded-xl bg-ink p-7 text-slate-300"
                  : "flex flex-col rounded-xl border border-slate-200 bg-white p-7"
              }
            >
              {m.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                  Outcome-based pricing
                </span>
              )}
              <Icon name={m.icon} className={m.featured ? "h-7 w-7 text-brand-300" : "h-7 w-7 text-brand-600"} />
              <h3 className={m.featured ? "mt-5 text-xl font-semibold text-white" : "mt-5 text-xl font-semibold"}>{m.name}</h3>
              <p className={m.featured ? "mt-1 text-sm text-brand-200" : "mt-1 text-sm text-brand-700"}>{m.bestFor}</p>
              <p className={m.featured ? "mt-4 flex-1 leading-7 text-slate-400" : "mt-4 flex-1 leading-7 text-slate-600"}>{m.how}</p>
              <CheckList dark={m.featured} items={m.points} className="mt-6 text-sm" />
              <p className={m.featured ? "mt-6 text-sm text-slate-400" : "mt-6 text-sm text-slate-600"}>
                See the service:{" "}
                <Link
                  href={m.service.href}
                  className={
                    m.featured
                      ? "font-medium text-white underline underline-offset-4 hover:text-brand-300"
                      : "font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600"
                  }
                >
                  {m.service.anchor}
                </Link>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeader
            align="left"
            eyebrow="Our rates"
            title="How much does call center outsourcing cost?"
            description="Callbrisk's per-agent-hour ranges by delivery model. These are ranges, not a quote: your price depends on the factors below."
          />
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">Callbrisk rates per agent hour by delivery model</caption>
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Delivery model</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Callbrisk rate / hour</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rates.map((r) => (
                  <tr key={r.model}>
                    <td className="px-6 py-5">
                      <Link href={r.href} className="font-semibold text-ink hover:text-brand-700">
                        {r.model}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500">{r.note}</p>
                    </td>
                    <td className="px-6 py-5 text-lg font-semibold whitespace-nowrap text-ink">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-8">
            <h3 className="text-xl font-semibold">What affects your price</h3>
            <CheckList items={drivers} className="mt-6" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8">
            <h3 className="text-xl font-semibold">What a program can include</h3>
            <CheckList items={included} className="mt-6" />
          </div>
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/contact" size="lg" arrow>
            Get your custom quote
          </ButtonLink>
          <p className="mt-4 text-sm text-slate-500">
            Want the details? Read our{" "}
            <Link href="/blog/call-center-outsourcing-cost" className="font-medium text-brand-700 underline underline-offset-4">
              call center outsourcing cost guide
            </Link>
            . Comparing vendors? Our guide on{" "}
            <Link
              href="/blog/how-to-choose-call-center-outsourcing-company"
              className="font-medium text-brand-700 underline underline-offset-4"
            >
              how to choose a call center outsourcing company
            </Link>{" "}
            lists the questions to ask before you sign.
          </p>
        </div>
      </Section>

      <FaqSection faqs={pricingFaqs} title="Pricing FAQs" />
      <CtaBand />
    </>
  );
}
