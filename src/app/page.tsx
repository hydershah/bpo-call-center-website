import Link from "next/link";
import type { Metadata } from "next";
import { industries, sortedPosts } from "@/data";
import { DashboardMock } from "@/components/dashboard-mock";
import { Icon } from "@/components/icons";
import {
  CtaBand,
  FaqSection,
  FeatureGrid,
  IndustryCard,
  ProcessSteps,
} from "@/components/sections";
import { ButtonLink, Container, Eyebrow, Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: `Call Center Outsourcing & Lead Generation Services | ${site.name}`,
  absoluteTitle: true,
  description:
    "Outsourced call center services for lead generation, appointment setting, live transfers, pay-per-call and customer support. Flexible pricing. Get a free quote.",
  path: "/",
});

const homeFaqs: FAQ[] = [
  {
    q: "What does a call center outsourcing company do?",
    a: "A call center outsourcing company provides trained agents, technology and management to handle your phone, SMS, email or chat conversations. That can mean outbound work such as lead generation, appointment setting and live transfers, or inbound work such as customer service, answering services and after-hours overflow, all reported against the KPIs you agree on.",
  },
  {
    q: "How much does it cost to outsource a call center?",
    a: "Cost depends on the pricing model, delivery location and complexity. Dialora's per-agent-hour rates run roughly $25–$45 for U.S.-based agents, $8–$18 for nearshore and $6–$14 for offshore delivery. Performance models such as per qualified lead, per appointment or pay-per-call shift more risk to the provider. We quote every program after a short discovery call.",
  },
  {
    q: "Which pricing models do you offer?",
    a: "We offer per-agent-hour pricing for steady programs, performance pricing per qualified lead or booked appointment, pay-per-call for inbound call buyers, and hybrid models that combine a lower hourly base with a per-result bonus. We recommend a model based on your volumes, sales cycle and how predictable your lead flow is.",
  },
  {
    q: "How quickly can a new calling program launch?",
    a: "Programs follow a four-step launch: discovery, scripting and compliance review, agent training with a pilot, then scale-up. Timelines depend on volume, licensing needs and integrations, so we give you a concrete launch date in your proposal rather than a generic promise.",
  },
  {
    q: "Do you use AI or human agents?",
    a: "Both. Trained human agents handle conversations that need judgment, empathy and persuasion. A program can add AI support, such as quality scoring of recorded calls, or chatbots and voice agents for routine or after-hours tasks, with escalation to a live person whenever it's needed.",
  },
  {
    q: "How do you handle TCPA and Do Not Call compliance?",
    a: "Our standard procedure for outbound programs is to scrub against the National Do Not Call Registry, state lists and your internal list before dialing, record consent language and source for each lead, apply calling-hour controls by time zone, and use call recording and disclosure language approved by your legal team. Programs follow the rules that apply to your industry. We don't give legal advice, so your counsel signs off on scripts.",
  },
];

const differentiators = [
  {
    icon: "users" as const,
    title: "Human agents, AI where it helps",
    text: "Trained agents for the conversations that close, with AI-assisted QA scoring of calls available as part of a program.",
  },
  {
    icon: "line-chart" as const,
    title: "Transparent reporting",
    text: "Reporting, call recordings and disposition data are scoped with you in each proposal, so you can see what you are paying for.",
  },
  {
    icon: "shield-check" as const,
    title: "Compliance controls scoped per program",
    text: "A program can include consent capture, DNC scrubbing, calling-window controls and script review by your compliance team.",
  },
  {
    icon: "badge-dollar" as const,
    title: "Pricing that fits your model",
    text: "Per hour, per qualified lead, per appointment, pay-per-call or hybrid, aligned to your unit economics.",
  },
  {
    icon: "globe" as const,
    title: "Onshore, nearshore, offshore",
    text: "Choose U.S., Latin American or Philippine delivery, or blend them for coverage, cost and language needs.",
  },
  {
    icon: "rocket" as const,
    title: "Pilot first, then scale",
    text: "Start with a focused pilot, prove the economics, then add seats and hours as results justify it.",
  },
];

const homeProcess = [
  {
    title: "Discovery & goals",
    text: "We learn your offer, ideal customer, current funnel and targets, then define the KPIs and pricing model together.",
  },
  {
    title: "Scripts & compliance",
    text: "We write call flows, rebuttals and qualification criteria, and configure consent, DNC and disclosure controls.",
  },
  {
    title: "Train & pilot",
    text: "Agents are trained on your product and systems, then a pilot validates contact, conversion and quality rates.",
  },
  {
    title: "Optimize & scale",
    text: "Weekly reviews and script testing, with AI-assisted QA scoring where a program includes it, aim to improve results while we add capacity as you grow.",
  },
];

const featuredIndustrySlugs = [
  "medicare",
  "final-expense",
  "auto-insurance",
  "aca-health-insurance",
  "mortgage",
  "debt-settlement",
  "solar",
  "roofing",
  "hvac",
  "home-services",
  "healthcare",
  "legal",
];

export default function HomePage() {
  const featuredIndustries = featuredIndustrySlugs
    .map((slug) => industries.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const latestPosts = sortedPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 via-white to-white">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid items-center gap-16 pt-16 pb-24 md:pt-24 lg:grid-cols-[1.15fr_1fr] lg:pb-32">
          <div>
            <h1 className="text-[42px] leading-[1.04] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
              Call center outsourcing that turns conversations into{" "}
              <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">revenue</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 md:text-xl md:leading-9">
              Outbound lead generation, appointment setting, live transfers and customer support, delivered by trained
              agents, with AI tools available where a program calls for them. Billed by the hour, the lead or the call.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" arrow>
                Get a Free Quote
              </ButtonLink>
              <ButtonLink href="/services/lead-generation" size="lg" variant="secondary">
                Lead generation services
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
              {site.trustPoints.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="shield-check" className="h-4 w-4 text-brand-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <DashboardMock />
        </Container>
      </section>

      {/* Why us */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="Why us"
          title="A calling partner built for accountability"
          description="The best outsourcing relationships are transparent, measurable and flexible. That is how we scope each program, from the first discovery call."
        />
        <div className="mt-14">
          <FeatureGrid items={differentiators} />
        </div>
      </Section>

      {/* Process */}
      <Section>
        <SectionHeader
          eyebrow="How it works"
          title="From discovery call to live program"
          description="A four-step launch process, from discovery call to a pilot, then scale-up."
        />
        <div className="mt-14">
          <ProcessSteps steps={homeProcess} />
        </div>
        <div className="mt-10 text-center">
          <Link href="/how-it-works" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
            See the full onboarding process →
          </Link>
        </div>
      </Section>

      {/* Industries */}
      <Section>
        <SectionHeader
          eyebrow="Industries"
          title="Built for roofing, HVAC, home services and mortgage"
          description="Industry-specific scripts, qualification criteria and compliance controls for roofing, HVAC and home services, and mortgage."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredIndustries.map((i) => (
            <IndustryCard key={i.slug} industry={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/industries" variant="secondary" arrow>
            View industries
          </ButtonLink>
        </div>
      </Section>

      {/* Pricing */}
      <Section tone="muted">
        <div className="grid gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold">Pay for outcomes, hours or calls</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Choose the commercial model that matches your economics, and change it as your program matures.
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Per agent hour", "Predictable cost for steady programs"],
                ["Per qualified lead", "Pay only for leads that meet your criteria"],
                ["Per appointment", "Booked, confirmed meetings on your calendar"],
                ["Pay-per-call", "Billable inbound calls over a set duration"],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl bg-slate-50 p-4">
                  <dt className="font-semibold text-ink">{t}</dt>
                  <dd className="mt-1 text-sm text-slate-600">{d}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/pricing" className="mt-8" arrow>
              See pricing models
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Resources */}
      {latestPosts.length > 0 && (
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader align="left" eyebrow="Resources" title="Guides for smarter outsourcing" />
            <Link href="/blog" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
              Visit the blog →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {latestPosts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-brand-300 hover:shadow-[0_18px_40px_-24px_rgb(36_71_240/0.35)]"
              >
                <span className="text-xs font-semibold tracking-wider text-brand-600 uppercase">{p.category}</span>
                <h3 className="mt-3 text-lg leading-7 font-semibold group-hover:text-brand-700">{p.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">{p.excerpt}</p>
                <span className="mt-5 text-sm font-semibold text-brand-600">Read guide →</span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <FaqSection faqs={homeFaqs} tone="muted" title="Call center outsourcing FAQs" />
      <CtaBand />
    </>
  );
}
