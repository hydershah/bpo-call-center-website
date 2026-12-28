import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { getService, industries, services } from "@/data";
import { ContactForm } from "@/components/contact-form";
import { IndustryTabs } from "@/components/industry-tabs";
import { FaqSection } from "@/components/sections";
import { ButtonLink, Container, Eyebrow, Section, SectionHeader } from "@/components/ui";
import { renderMarkdown } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: `Contact Center Outsourcing Priced per Agent Hour | ${site.name}`,
  absoluteTitle: true,
  description:
    "Contact center outsourcing for lead generation, appointment setting, live transfers and inbound support, at published rates of $6–$45 per agent hour.",
  path: "/",
});


// Arithmetic on the published ranges only (A3); BLS figures read 8 Dec 2026.
const monthMd = `| One full-time agent, about 173 hours a month (40 × 52 ÷ 12) | Rate per agent hour | Monthly cost |
|---|---|---|
| [Onshore](/locations/united-states) | $25–$45 | $4,333–$7,800 |
| [Nearshore](/locations/latin-america) | $8–$18 | $1,387–$3,120 |
| [Offshore](/locations/philippines) | $6–$14 | $1,040–$2,427 |

For comparison, an in-house customer service representative at the [May 2025 median wage](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm) of $21.53 an hour costs about $31.43 an hour once benefits are added (wages are 68.5% of full-time employer costs in the [BLS employer-cost release for September 2026, table 5](https://www.bls.gov/news.release/ecec.t05.htm)), or about $5,448 a month before recruiting, supervision, software and turnover. The [call center outsourcing cost guide](/blog/call-center-outsourcing-cost) works through the full comparison, and [onshore, nearshore and offshore delivery](/locations) explains the trade-offs.`;

const fitMd = `| Your goal | Program | Usually billed |
|---|---|---|
| Fill reps' calendars with qualified meetings | [Appointment setting services](/services/appointment-setting) or [B2B appointment setting](/services/b2b-appointment-setting) | Per agent hour or per appointment |
| Hand interested prospects to closers in real time | [Live transfer leads](/services/live-transfers) | Per billable transfer or per hour |
| Pay only for qualifying inbound calls from ads | [Pay per call campaigns](/services/pay-per-call) | Per qualifying call |
| Call lists and build pipeline | [Outbound call center services](/services/outbound-call-center), [cold calling](/services/cold-calling), [telemarketing](/services/telemarketing) | Per agent hour |
| Answer sales and support lines | [Inbound call center services](/services/inbound-call-center), [customer service outsourcing](/services/customer-service) | Per agent hour |
| Stop missing calls at night or at peak | [After-hours answering and overflow](/services/after-hours-overflow) | Set in your proposal |
| Keep and grow existing customers | [Customer retention](/services/customer-retention), [upselling and cross-selling](/services/upselling-cross-selling) | Per agent hour or hybrid |

Weighing a per-appointment quote against an hourly one? Our [appointment setting cost guide](/blog/appointment-setting-cost) sets ten vendors' published per-meeting, per-seat, monthly and per-call prices side by side, then converts most of the seat and retainer plans, and our hourly ranges, into a cost per held meeting.`;

const homeFaqs: FAQ[] = [
  {
    q: "What does a call center outsourcing company do?",
    a: "A call center outsourcing company provides trained agents, technology and management to handle your phone, SMS, email or chat conversations. That can mean outbound work such as lead generation, appointment setting and live transfers, or inbound work such as customer service, answering services and after-hours overflow, all reported against the KPIs you agree on.",
  },
  {
    q: "What should an outsourced call center program cost?",
    a: "Cost depends on the pricing model, team model and complexity. Typical per-agent-hour ranges run roughly $25–$45 for onshore agents, $8–$18 for nearshore and $6–$14 for offshore teams. Performance models such as per qualified lead, per appointment or pay-per-call shift more risk to the provider. We quote every program after a short discovery call.",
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
    a: "Our standard procedure for outbound programs is to compare every number with the internal do-not-call list you keep, any state lists that apply and the National Do Not Call Registry before dialing, record consent language and source for each lead, apply calling-hour controls by time zone, and use call recording and disclosure language approved by your legal team. Programs follow the rules that apply to your industry. We don't give legal advice, so your counsel signs off on scripts.",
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
    text: "Choose an onshore, nearshore or offshore team, or blend them for cost and language needs.",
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
    sample: { title: "Discovery summary", rows: [["Offer", "Roof replacement"], ["Ideal customer", "Homeowner, older roof"], ["KPI", "Booked inspections"], ["Model", "Per appointment"]] },
    text: "We learn your offer, ideal customer, current funnel and targets, then define the KPIs and pricing model together.",
  },
  {
    title: "Scripts & compliance",
    sample: { title: "Script and controls", rows: [["Opening question", "Do you own the home?"], ["Disqualifier", "Renter"], ["DNC scrub", "Before dialing"], ["Disclosure", "Your counsel signs off"]] },
    text: "We write call flows, rebuttals and qualification criteria, and configure consent, DNC and disclosure controls.",
  },
  {
    title: "Train & pilot",
    sample: { title: "Pilot scorecard", rows: [["Contact rate", "Tracked daily"], ["Conversion rate", "Tracked daily"], ["Call quality", "Recordings reviewed"], ["Decision", "Scale, adjust or stop"]] },
    text: "Agents are trained on your product and systems, then a pilot validates contact, conversion and quality rates.",
  },
  {
    title: "Optimize & scale",
    sample: { title: "Weekly review", rows: [["Script test", "Opening line B"], ["QA scoring", "Where included"], ["Seats", "Added as results justify"], ["Report", "Every week"]] },
    text: "Weekly reviews and script testing, with AI-assisted QA scoring where a program includes it, aim to improve results while we add capacity as you grow.",
  },
];

// Services on the homepage, each linked to its page.
type ServiceLink = { name: string; href: string };
const svc = (slug: string, name: string): ServiceLink => ({ name, href: `/services/${slug}` });
const outboundServices = [
  svc("lead-generation", "Lead generation"),
  svc("appointment-setting", "Appointment setting"),
  svc("live-transfers", "Live transfers"),
  svc("pay-per-call", "Pay-per-call"),
  svc("cold-calling", "Cold calling & SDR"),
];
const inboundServices = [
  svc("inbound-call-center", "Inbound call center"),
  svc("answering-services", "Answering service"),
  svc("after-hours-overflow", "After-hours & overflow"),
  svc("customer-service", "Customer service"),
  svc("customer-retention", "Customer retention"),
];
const otherServices = [
  svc("appointment-setting", "Appointment setting"),
  svc("live-transfers", "Live transfers"),
  svc("lead-qualification", "Lead qualification"),
  svc("pay-per-call", "Pay-per-call"),
  svc("telesales", "Telesales & telemarketing"),
  svc("cold-calling", "Cold calling & outsourced SDR"),
  svc("inbound-call-center", "Inbound call center"),
  svc("answering-services", "Answering service"),
  svc("after-hours-overflow", "After-hours & overflow"),
];

// "New and updated guides" link block (Callbrisk on-site fix, 19 Dec 2026): every page added or
// substantially upgraded since 8 Dec, so each one is a click from the homepage as well as from its hub.
const recentGroups: { title: string; links: ServiceLink[] }[] = [
  {
    title: "Answering and front desk",
    links: [
      { name: "Auto repair answering service for tow-ins, VINs and approval calls", href: "/services/answering-services/auto-repair" },
      { name: "Appliance repair answering service for leaks, warranty calls and model numbers", href: "/services/answering-services/appliance-repair" },
      { name: "Snow removal answering service for storm days and contract accounts", href: "/services/answering-services/snow-removal" },
      { name: "Garage door answering service for broken springs and stuck doors", href: "/services/answering-services/garage-door" },
      { name: "Locksmith answering service for lockouts and ownership checks", href: "/services/answering-services/locksmith" },
      { name: "Towing answering service for roadside, police and impound calls", href: "/services/answering-services/towing" },
      { name: "Maintenance emergency list for after-hours tenant calls", href: "/blog/property-maintenance-emergency-list" },
      { name: "In-house vs virtual receptionist: what each costs", href: "/blog/in-house-receptionist-vs-virtual-receptionist-cost" },
      { name: "Virtual receptionist services for small business", href: "/services/virtual-receptionist" },
      { name: "Real estate answering service for agents on showings", href: "/services/answering-services/real-estate" },
      { name: "How to forward calls to an answering service", href: "/blog/how-to-forward-calls-to-an-answering-service" },
      { name: "Answering services for property management compared", href: "/blog/best-answering-services-property-management" },
      { name: "Best answering services for HVAC companies", href: "/blog/best-answering-services-hvac" },
    ],
  },
  {
    title: "Outbound calling and appointments",
    links: [
      { name: "Appointment setting prices from 10 vendors, as of 24 Dec 2026", href: "/blog/appointment-setting-cost" },
      { name: "Buying solar appointments vs setting your own", href: "/blog/buying-solar-appointments-vs-setting-your-own" },
      { name: "Lead qualification process for phone leads", href: "/blog/lead-qualification-process" },
      { name: "What pay per call is and how calls are billed", href: "/blog/what-is-pay-per-call" },
      { name: "Inbound vs outbound call centers compared", href: "/blog/inbound-vs-outbound-call-center" },
      { name: "B2B lead generation services by phone", href: "/services/b2b-lead-generation" },
    ],
  },
  {
    title: "Costs, support and lending rules",
    links: [
      { name: "Answering service cost calculator: per-minute plans vs handle time", href: "/tools/answering-service-cost-calculator" },
      { name: "Answering service prices and billing increments, as of 23 Dec 2026", href: "/blog/answering-service-cost" },
      { name: "IT and MSP after-hours answering service", href: "/services/answering-services/it-msp" },
      { name: "Live chat outsourcing for support and sales", href: "/services/live-chat-support" },
      { name: "Mortgage lead generation laws and calling rules", href: "/blog/mortgage-lead-generation-laws" },
    ],
  },
];

// Industry tabs: a featured set; the full list lives on /industries.
const featuredIndustrySlugs = ["roofing", "hvac", "home-services", "solar", "final-expense", "healthcare"];

const funnel = [
  { title: "Your list, scrubbed", text: "DNC and consent checks before anyone dials." },
  { title: "Conversations", text: "Trained agents on your script, with calls recorded where your program includes it." },
  { title: "Qualified on your criteria", text: "Only people who pass your questions move on." },
  { title: "Transferred or booked", text: "A live transfer to your team, or a meeting on your calendar." },
];

// ponytail: V252 (owner rule) — no delivery country, buyer markets or coverage hours anywhere on the page.
const deliveryModels = [
  { name: "Offshore", rate: "$6–14", text: "The lowest hourly cost, for high-volume programs." },
  { name: "Nearshore", rate: "$8–18", text: "U.S.-aligned time zones." },
  { name: "Onshore", rate: "$25–45", text: "For licensed, regulated and high-value conversations." },
];

const payModels = [
  ["Per agent hour", "Predictable cost for steady programs"],
  ["Per qualified lead", "Pay only for leads that meet your criteria"],
  ["Per appointment", "Booked, confirmed meetings on your calendar"],
  ["Pay-per-call", "Billable inbound calls over a set duration"],
  ["Hybrid", "A lower hourly base with a per-result bonus"],
  ["Pilot first", "Prove the economics before you add seats"],
];

/** Helpware division block: flat ghost word, photo left, dark panel right with chips. */
function Division({
  ghost,
  label,
  title,
  cta,
  chips,
  image,
  alt,
}: {
  ghost: [string, string];
  label: string;
  title: string;
  cta: { label: string; href: string };
  chips: ServiceLink[];
  image: string;
  alt: string;
}) {
  return (
    <div className="overflow-hidden">
      <Container>
        <p
          aria-hidden="true"
          className="relative z-10 -mb-5 pt-10 text-[48px] leading-[0.9] font-extrabold tracking-[-0.03em] text-white/[0.09] uppercase select-none sm:text-[64px] md:-mb-14 md:pt-14 md:text-[168px] md:leading-[0.85]"
        >
          {ghost[0]}
          <span className="block text-right">{ghost[1]}</span>
        </p>
      </Container>
      <div className="grid border-t border-ink-line md:grid-cols-2">
        <div className="relative min-h-[260px] md:min-h-[560px]">
          <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col px-5 py-8 md:border-l md:border-ink-line md:px-10 md:py-10">
          <p className="text-[26px] leading-none font-extrabold tracking-[-0.02em] text-white uppercase">
            Callbrisk<span className="text-brand-500">.</span>
            <span className="font-medium normal-case text-brand-500">{label}</span>
          </p>
          <h2 className="mt-7 text-[32px] leading-9 text-white md:text-5xl md:leading-[52px]">{title}</h2>
          <Link
            href={cta.href}
            className="mt-7 inline-flex items-center gap-3 self-start border border-ink-line py-1.5 pr-4 pl-1.5 text-base font-semibold text-white hover:border-slate-500"
          >
            <span className="grid h-8 w-8 place-items-center bg-brand-500 text-ink">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
            {cta.label}
          </Link>
          <ul className="mt-auto flex flex-wrap gap-2 pt-12 md:pt-16" aria-label={`${label} services`}>
            {chips.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-ink-line px-3.5 text-sm text-slate-300 hover:border-slate-500 hover:text-white"
                >
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="inline-flex min-h-11 items-center px-1 text-sm text-slate-400 hover:text-white">
                …and more
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Belkins "What sets us apart" header: H2 left, lede in the right column. */
function SplitHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-end">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-[32px] leading-9 md:text-5xl md:leading-[52px]">{title}</h2>
      </div>
      <p className="max-w-[52ch] text-lg leading-7 text-slate-600 lg:justify-self-end">{description}</p>
    </div>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return <em className="mark-phrase">{children}</em>;
}

export default function HomePage() {
  const leadGen = getService("lead-generation");
  const industryTabs = featuredIndustrySlugs
    .map((slug) => industries.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i))
    .map((i) => ({
    slug: i.slug,
    name: i.name,
    shortDescription: i.shortDescription,
    challenges: i.challenges.slice(0, 4).map((c) => c.title),
    solutions: i.solutions.slice(0, 4).map((c) => c.title),
  }));

  return (
    <>
      {/* 1. Hero: Helpware centred serif on black, Smith.ai highlighter, Belkins button */}
      <section className="bg-ink">
        <Container className="pt-14 pb-10 text-center md:pt-20 md:pb-12">
          <h1 className="mx-auto max-w-[24ch] text-[40px] leading-[44px] text-white md:text-[72px] md:leading-[72px]">
            Contact center outsourcing that sends you calls <Mark>already qualified.</Mark>
          </h1>
          <p className="mx-auto mt-7 max-w-[60ch] text-lg leading-7 text-slate-300">
            Callbrisk runs outbound and inbound phone programs, from lead generation and appointment setting to live
            transfers and answering, billed per agent hour at $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore, or
            per lead, appointment or call.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
            <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
              Get a free quote
            </ButtonLink>
            <Link href="/pricing" className="inline-flex min-h-11 items-center font-medium text-white underline underline-offset-[5px] hover:text-brand-300">
              See pricing
            </Link>
          </div>
        </Container>
      </section>

      {/* 2. Trust line in the Belkins / Smith.ai "trusted by" slot, kept on black so the opening stays continuous */}
      <section className="bg-ink">
        <Container>
          <ul className="flex flex-col items-center gap-2 border-y border-ink-line py-5 text-sm text-slate-400 md:flex-row md:justify-center md:gap-0 md:divide-x md:divide-ink-line">
            {site.trustPoints.map((t) => (
              <li key={t} className="md:px-8">
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Helpware divisions, toned down: real-work photos, no glow, one accent */}
      <section className="bg-ink" aria-label="What we do">
        <Division
          ghost={["Outbound", "calling"]}
          label="Outbound"
          title="Qualified conversations, handed to your closers."
          cta={{ label: "Explore lead generation", href: "/services/lead-generation" }}
          chips={outboundServices}
          image="/images/home/outbound.jpg"
          alt="A team lead reads an agent's screen while he listens on a headset during an outbound call"
        />
        <Division
          ghost={["Inbound", "answering"]}
          label="Inbound"
          title="Inbound calls answered on your script."
          cta={{ label: "Explore inbound services", href: "/services/inbound-call-center" }}
          chips={inboundServices}
          image="/images/home/inbound.jpg"
          alt="An agent on a headset answers an inbound call at her desk during an evening shift"
        />
      </section>

      {/* 4. Belkins services index */}
      <Section tone="muted">
        <SplitHeader
          eyebrow="What we run for you"
          title="A calling team, set up and managed for you"
          description="Every program is staffed, scripted and reported by us. You choose the services and the billing model."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-[420px_1fr]">
          {leadGen && (
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="relative h-52 overflow-hidden rounded-lg">
                <Image src="/images/home/floor.jpg" alt="A row of call agents on headsets mid-shift" fill sizes="420px" className="object-cover" />
              </div>
              <h3 className="mt-5 text-xl leading-7 font-semibold">{leadGen.name}</h3>
              <p className="mt-2 text-base leading-6 text-slate-600">{leadGen.shortDescription}</p>
              <ul className="mt-4 grid gap-y-1.5 text-base leading-6 text-slate-600">
                {leadGen.included.slice(0, 6).map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 flex-none text-brand-600" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
              <ButtonLink href={`/services/${leadGen.slug}`} variant="secondary" className="mt-6" arrow>
                Lead generation services
              </ButtonLink>
            </div>
          )}
          <div>
            <ul className="grid h-full auto-rows-fr gap-3 sm:grid-cols-2">
              {otherServices.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="flex h-full min-h-14 items-center justify-between rounded-lg border border-slate-200 bg-white px-5 text-base font-medium text-ink hover:border-slate-400"
                  >
                    {s.name}
                    <ArrowRight className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="flex h-full min-h-14 items-center justify-between rounded-lg bg-ink px-5 text-base font-semibold text-white hover:bg-ink-soft"
                >
                  View all {services.length} services
                  <ArrowRight className="h-4 w-4 text-brand-500" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 5. Smith.ai tinted flow panels */}
      <Section>
        <SectionHeader
          eyebrow="How it works"
          title="From discovery call to a live program"
          description="A four-step launch, the same for every program: discovery, scripting, a pilot, then scale-up."
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeProcess.map((step, i) => (
            <li key={step.title} className="flex flex-col rounded-xl bg-slate-50 p-6">
              <p className="flex items-center gap-2.5 font-semibold text-ink">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-sm text-white">{i + 1}</span>
                {step.title}
              </p>
              <p className="mt-3 flex-1 text-base leading-6 text-slate-600">{step.text}</p>
              <figure className="mt-6 rounded-lg border border-slate-200 bg-white p-3 text-sm leading-5">
                <figcaption className="mb-2 flex justify-between text-xs font-semibold tracking-[0.06em] text-slate-600 uppercase">
                  {step.sample.title}
                  <span className="rounded bg-highlight px-1.5 text-ink">Sample</span>
                </figcaption>
                <dl>
                  {step.sample.rows.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-t border-slate-200 py-1.5">
                      <dt className="text-slate-600">{k}</dt>
                      <dd className="text-right font-medium text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </figure>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center">
          <Link href="/how-it-works" className="inline-flex min-h-11 items-center text-base font-semibold text-brand-600 hover:text-brand-700">
            See the full onboarding process →
          </Link>
        </p>
      </Section>

      {/* 6. Belkins pipeline funnel, stages only (no numbers on file) */}
      <section className="px-5 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[20px] bg-ink p-6 text-white md:p-16 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <h2 className="text-[32px] leading-9 text-white md:text-5xl md:leading-[52px]">How your pipeline looks with Callbrisk</h2>
            <p className="mt-3 text-slate-400">We run the calls. You close the deals.</p>
            <ul className="mt-8 space-y-2.5">
              {funnel.map((f) => (
                <li key={f.title} className="rounded-[10px] border border-ink-line bg-[#181818] px-5 py-4">
                  <p className="font-semibold">{f.title}</p>
                  <p className="mt-1 text-sm leading-[22px] text-slate-400">{f.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm tracking-[0.06em] text-slate-400 uppercase">Your part in the process</p>
            <p className="mt-2 rounded-[10px] border border-brand-500/40 bg-[#181818] px-5 py-4 font-semibold">Closed by your team</p>
          </div>
          <ol className="flex flex-col items-center gap-1.5 self-center" aria-label="Pipeline stages">
            {[...funnel.map((f) => f.title), "Closed by your team"].map((t, i) => (
              <li
                key={t}
                style={{ width: `max(240px, ${100 - i * 13}%)`, clipPath: "polygon(0 0, 100% 0, 94% 100%, 6% 100%)" }}
                className={
                  i === 0
                    ? "grid h-16 place-items-center bg-brand-500 px-8 text-center font-semibold text-ink"
                    : i === 4
                      ? "grid h-16 place-items-center bg-white px-8 text-center font-semibold text-ink"
                      : "grid h-16 place-items-center bg-[#3a3a3a] px-8 text-center font-semibold text-white"
                }
              >
                {t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Belkins "What sets us apart": copy left, stacked dark cards right */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Why Callbrisk</Eyebrow>
            <h2 className="mt-3 text-[32px] leading-9 md:text-5xl md:leading-[52px]">A calling partner built for accountability</h2>
            <p className="mt-5 text-lg leading-7 text-slate-600">
              The best outsourcing relationships are transparent, measurable and flexible. That is how we scope each
              program, from the first discovery call.
            </p>
            <ButtonLink href="/contact" className="mt-8">
              Get a quote
            </ButtonLink>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {differentiators.map((d) => (
              <li key={d.title} className="rounded-xl bg-ink p-6 text-white">
                <h3 className="text-lg leading-7 font-semibold text-white">{d.title}</h3>
                <p className="mt-2 text-base leading-6 text-slate-400">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 8. Smith.ai industry tabs */}
      <Section>
        <div className="max-w-3xl">
          <Eyebrow>Industries</Eyebrow>
          <h2 className="mt-3 text-[32px] leading-9 md:text-5xl md:leading-[52px]">
            Tailored to your industry, <Mark>not a generic script.</Mark>
          </h2>
        </div>
        <div className="mt-10">
          <IndustryTabs items={industryTabs} />
        </div>
        <Link href="/industries" className="mt-8 inline-flex min-h-11 items-center font-semibold text-brand-600 hover:text-brand-700">
          See all {industries.length} industries →
        </Link>
      </Section>

      {/* 9. Smith.ai human + AI */}
      <Section tone="muted">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 mx-auto aspect-[23/15] w-full max-w-[460px] lg:order-none" aria-hidden="true">
            <div className="absolute top-0 left-0 flex h-full w-[64%] items-center rounded-full border border-slate-300 bg-white pl-[9%]">
              <span className="font-serif text-xl leading-6 md:text-2xl">
                Human
                <br />
                agents
              </span>
            </div>
            <div className="absolute top-0 right-0 flex h-full w-[64%] items-center justify-end rounded-full border border-slate-300 bg-white/60 pr-[11%]">
              <span className="text-right font-serif text-xl leading-6 md:text-2xl">
                AI
                <br />
                support
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-white">
              Your program
            </div>
          </div>
          <div>
            <Eyebrow>Human + AI</Eyebrow>
            <h2 className="mt-3 text-[32px] leading-9 md:text-5xl md:leading-[52px]">
              People for judgment. AI where it helps.
            </h2>
            <ul className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {[
                ["Human-led calls", "Trained agents handle conversations that need judgment, empathy and persuasion."],
                ["AI-assisted QA", "A program can add quality scoring of recorded calls."],
                ["AI for routine work", "Chatbots or voice agents for routine or after-hours tasks, with escalation to a live person whenever it's needed."],
              ].map(([t, d]) => (
                <li key={t} className="py-4">
                  <p className="font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-base leading-6 text-slate-600">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 10. Smith.ai pricing cards + included grid */}
      <Section>
        <SplitHeader
          eyebrow="Pricing"
          title="Pick the team model that fits your calls"
          description="Typical per-agent-hour ranges by team model. Every program is quoted after a short discovery call."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {deliveryModels.map((m, i) => {
            const featured = i === 1;
            return (
              <div key={m.name} className={featured ? "rounded-xl bg-ink p-7 text-white" : "rounded-xl border border-slate-200 bg-white p-7"}>
                <p className="text-sm font-semibold">{m.name}</p>
                <p className={featured ? "mt-5 font-serif text-[44px] leading-[48px] text-white" : "mt-5 font-serif text-[44px] leading-[48px] text-ink"}>
                  {m.rate}
                  <span className={featured ? "font-sans text-base text-slate-400" : "font-sans text-base text-slate-600"}> / agent hour</span>
                </p>
                <p className={featured ? "mt-1 text-sm text-slate-400" : "mt-1 text-sm text-slate-600"}>Typical range, not a quote</p>
                <p className={featured ? "mt-3 text-base leading-6 text-slate-300" : "mt-3 text-base leading-6 text-slate-600"}>{m.text}</p>
                <Link
                  href="/contact"
                  className={
                    featured
                      ? "mt-6 inline-flex h-11 items-center rounded-md border border-brand-500 px-4 text-base font-semibold text-brand-500 hover:bg-white/5"
                      : "mt-6 inline-flex h-11 items-center rounded-md border border-brand-600 px-4 text-base font-semibold text-brand-600 hover:bg-brand-50"
                  }
                >
                  Get a quote
                </Link>
              </div>
            );
          })}
        </div>
        <p className="mt-12 text-center text-sm font-semibold text-ink">Ways to pay, on any location</p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {payModels.map(([t, d]) => (
            <div key={t} className="rounded-lg border border-slate-200 p-4">
              <dt className="font-semibold text-ink">{t}</dt>
              <dd className="mt-1 text-sm leading-6 text-slate-600">{d}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-center">
          <Link href="/pricing" className="inline-flex min-h-11 items-center text-base font-semibold text-brand-600 hover:text-brand-700">
            See pricing models →
          </Link>
        </p>
      </Section>


      {/* 10b. Worked monthly cost and a service-fit table (rank-readiness pass, 8 Dec 2026) */}
      <Section tone="muted">
        <SplitHeader
          eyebrow="What it costs"
          title="What one agent costs per month"
          description="The published hourly ranges turned into a monthly figure, next to what an in-house hire costs. Rates updated December 8, 2026."
        />
        <div className="prose-article mt-10 max-w-4xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(monthMd).html }} />
        <h2 className="mt-16 text-[28px] leading-9 md:text-4xl md:leading-[44px]">Which program fits your goal?</h2>
        <div className="prose-article mt-8 max-w-4xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(fitMd).html }} />
        <p className="mt-8">
          <ButtonLink href="/contact">Get a written quote</ButtonLink>
        </p>
      </Section>

      {/* 10c. New and updated guides: compact link block, one click to every recent page */}
      <Section>
        <SplitHeader
          eyebrow="New and updated"
          title="Guides and services added or updated this month"
          description="Recently published or rewritten pages, grouped by what you are trying to decide. Each one is also listed on its hub page."
        />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {recentGroups.map((g) => (
            <div key={g.title}>
              <h3 className="text-lg leading-7 font-semibold text-ink">{g.title}</h3>
              <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-11 items-center justify-between gap-3 py-2.5 text-base text-ink hover:text-brand-700">
                      {l.name}
                      <ArrowRight className="h-4 w-4 flex-none text-brand-600" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 text-base leading-7 text-slate-600">
          Before you call:{" "}
          <Link href="/pricing" className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
            published rates and pricing models
          </Link>
          ,{" "}
          <Link href="/how-it-works" className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
            how a program launches, step by step
          </Link>{" "}
          and{" "}
          <Link href="/contact" className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
            what to send for a written quote
          </Link>
          .
        </p>
      </Section>

      {/* 11. Smith.ai FAQ */}
      <FaqSection faqs={homeFaqs} tone="muted" title={<>Questions buyers <Mark>ask us first</Mark></>} />

      {/* 12. Smith.ai closing statement + form */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-[40px] leading-[44px] md:text-[64px] md:leading-[68px]">
              Tell us what a qualified call means to you.
            </h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-7 text-slate-600">
              Tell us about your goals, volumes and target customers. Our reply covers three things:
            </p>
            <ol className="mt-6 max-w-md divide-y divide-slate-200 border-y border-slate-200">
              {["A staffing plan", "A pricing model that fits", "A launch timeline"].map((t, i) => (
                <li key={t} className="flex items-center gap-4 py-4 text-lg text-ink">
                  <span className="font-serif text-2xl text-brand-600">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
          <ContactForm serviceOptions={services.map((s) => s.name)} />
        </div>
      </Section>
    </>
  );
}
