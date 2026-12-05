import Link from "next/link";
import type { Metadata } from "next";
import { industries, locations, serviceCategories, services, sortedPosts, technologies } from "@/data";
import { DashboardMock } from "@/components/dashboard-mock";
import { Icon } from "@/components/icons";
import {
  CtaBand,
  FaqSection,
  FeatureGrid,
  IndustryCard,
  OfferingCard,
  ProcessSteps,
} from "@/components/sections";
import { ButtonLink, CheckList, Container, Eyebrow, Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: `Call Center Outsourcing & Lead Generation Services | ${site.name}`,
  absoluteTitle: true,
  description:
    "Outsourced call center services for lead generation, appointment setting, live transfers, pay-per-call and 24/7 support. Flexible pricing. Get a free quote.",
  path: "/",
});

const homeFaqs: FAQ[] = [
  {
    q: "What does a call center outsourcing company do?",
    a: "A call center outsourcing company provides trained agents, technology and management to handle your phone, SMS, email or chat conversations. That can mean outbound work such as lead generation, appointment setting and live transfers, or inbound work such as customer service, answering services and after-hours overflow, all reported against the KPIs you agree on.",
  },
  {
    q: "How much does it cost to outsource a call center?",
    a: "Cost depends on the pricing model, delivery location and complexity. Typical market rates run roughly $25–$45 per agent hour for U.S.-based agents, $8–$18 for nearshore and $6–$14 for offshore teams. Performance models such as per qualified lead, per appointment or pay-per-call shift more risk to the provider. We quote every program after a short discovery call.",
  },
  {
    q: "Which pricing models do you offer?",
    a: "We offer per-agent-hour pricing for steady programs, performance pricing per qualified lead or booked appointment, pay-per-call for inbound call buyers, and hybrid models that combine a lower hourly base with a per-result bonus. We recommend a model based on your volumes, sales cycle and how predictable your lead flow is.",
  },
  {
    q: "How quickly can a new calling program launch?",
    a: "Most programs follow a four-step launch: discovery, scripting and compliance review, agent training with a pilot, then scale-up. Timelines depend on volume, licensing needs and integrations, so we give you a concrete launch date in your proposal rather than a generic promise.",
  },
  {
    q: "Do you use AI or human agents?",
    a: "Both. Trained human agents handle conversations that need judgment, empathy and persuasion. AI supports them with real-time accent harmonization, automated quality scoring of every call, chatbots and voice agents for routine or after-hours tasks, with clear escalation to a live person whenever it's needed.",
  },
  {
    q: "How do you handle TCPA and Do Not Call compliance?",
    a: "Compliance is designed into every outbound workflow: consent verification, National and internal Do Not Call scrubbing, calling-hour controls by time zone, call recording and disclosure language approved by your legal team. We follow industry-specific rules such as CMS marketing requirements for Medicare. We don't give legal advice, so your counsel signs off on scripts.",
  },
];

const differentiators = [
  {
    icon: "users" as const,
    title: "Human + AI, not either/or",
    text: "Experienced agents for the conversations that close, AI for speed, consistency and 100% call coverage in QA.",
  },
  {
    icon: "line-chart" as const,
    title: "Transparent, real-time reporting",
    text: "Live dashboards, call recordings and disposition data so you see exactly what you are paying for.",
  },
  {
    icon: "shield-check" as const,
    title: "Compliance-first workflows",
    text: "Consent capture, DNC scrubbing, calling-window controls and script governance built into every campaign.",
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
    text: "Weekly reviews, A/B-tested scripts and AI-scored QA lift results while we add capacity as you grow.",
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
  const sales = services.filter((s) => s.category === "sales").slice(0, 6);
  const cx = services.filter((s) => s.category !== "sales");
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
            <Link
              href="/technology"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-brand-700 shadow-sm hover:border-brand-300"
            >
              <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white">New</span>
              AI-powered QA & voice agents
              <span aria-hidden="true">→</span>
            </Link>
            <h1 className="mt-7 text-[42px] leading-[1.04] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
              Call center outsourcing that turns conversations into{" "}
              <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">revenue</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 md:text-xl md:leading-9">
              Outbound lead generation, appointment setting, live transfers and 24/7 customer support, delivered by trained
              agents and amplified by AI. Billed by the hour, the lead or the call.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" arrow>
                Get a Free Quote
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary">
                Explore services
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

      {/* Capability strip */}
      <section className="border-y border-slate-200 bg-white">
        <Container className="grid grid-cols-2 divide-slate-200 py-8 md:grid-cols-4 md:divide-x">
          {[
            { value: `${services.length}`, label: "Outsourced services" },
            { value: `${industries.length}`, label: "Industries served" },
            { value: `${locations.length}`, label: "Delivery models" },
            { value: "24/7", label: "Coverage available" },
          ].map((s) => (
            <div key={s.label} className="px-4 py-3 text-center">
              <p className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Services */}
      <Section>
        <SectionHeader
          eyebrow="Services"
          title="Outsourced call center services for every stage of the customer journey"
          description="From the first cold call to the renewal conversation, one accountable partner for acquisition, conversion and retention."
        />
        <div className="mt-16">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold">{serviceCategories.sales.label}</h3>
              <p className="mt-2 text-slate-600">{serviceCategories.sales.blurb}</p>
            </div>
            <Link href="/services" className="hidden text-sm font-semibold text-brand-600 hover:text-brand-700 sm:block">
              All services →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sales.map((s) => (
              <OfferingCard key={s.slug} offering={s} href={`/services/${s.slug}`} />
            ))}
          </div>
        </div>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold">{serviceCategories.cx.label}</h3>
          <p className="mt-2 text-slate-600">{serviceCategories.cx.blurb}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cx.map((s) => (
              <OfferingCard key={s.slug} offering={s} href={`/services/${s.slug}`} />
            ))}
          </div>
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/services" variant="secondary" arrow>
            View all {services.length} services
          </ButtonLink>
        </div>
      </Section>

      {/* Why us */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="Why us"
          title="A calling partner built for accountability"
          description="The best outsourcing relationships are transparent, measurable and flexible. Ours are built that way from day one."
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
          description="A proven launch process that de-risks outsourcing and gets you to measurable results quickly."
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

      {/* AI */}
      <Section tone="dark" className="relative overflow-hidden">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow dark>AI & Technology</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-white md:text-[42px] md:leading-[1.1]">
              Human agents, amplified by AI
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">
              We pair experienced people with practical AI: clearer conversations, faster qualification, every call scored for
              quality, and always-on coverage with a human one step away.
            </p>
            <CheckList
              dark
              className="mt-8"
              items={[
                "AI voice agents & chatbots with live-agent escalation",
                "Real-time accent harmonization for clearer calls",
                "Automated QA scoring on 100% of conversations",
              ]}
            />
            <ButtonLink href="/technology" variant="white" className="mt-9" arrow>
              Explore our technology
            </ButtonLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {technologies.map((t) => (
              <Link
                key={t.slug}
                href={`/technology/${t.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-400/50 hover:bg-white/[0.06]"
              >
                <Icon name={t.icon} className="h-6 w-6 text-brand-300" />
                <h3 className="mt-4 font-semibold text-white">{t.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{t.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Industries */}
      <Section>
        <SectionHeader
          eyebrow="Industries"
          title="Specialists in high-intent, regulated markets"
          description="Industry-specific scripts, qualification criteria and compliance controls for insurance, lending, home services, healthcare and more."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredIndustries.map((i) => (
            <IndustryCard key={i.slug} industry={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/industries" variant="secondary" arrow>
            All {industries.length} industries
          </ButtonLink>
        </div>
      </Section>

      {/* Pricing + locations */}
      <Section tone="muted">
        <div className="grid gap-6 lg:grid-cols-2">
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
          <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10">
            <Eyebrow>Locations</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold">Onshore, nearshore or offshore</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Match the delivery model to your customers, compliance needs and budget, or blend them for 24/7 coverage.
            </p>
            <ul className="mt-8 space-y-3">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-brand-300"
                  >
                    <span className="flex items-center gap-3">
                      <Icon name={l.icon} className="h-5 w-5 text-brand-600" />
                      <span>
                        <span className="block font-semibold text-ink">
                          {l.name} <span className="font-normal text-slate-500">· {l.model}</span>
                        </span>
                        <span className="block text-sm text-slate-500">{l.typicalRate}</span>
                      </span>
                    </span>
                    <span className="text-brand-600 transition-transform group-hover:translate-x-0.5">→</span>
                  </Link>
                </li>
              ))}
            </ul>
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
