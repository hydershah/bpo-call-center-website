import Link from "next/link";
import type { Metadata } from "next";
import { CtaBand, FaqSection, PageHero } from "@/components/sections";
import { Icon, type IconName } from "@/components/icons";
import { ButtonLink, CheckList, Section, SectionHeader } from "@/components/ui";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui";
import type { FAQ } from "@/lib/types";
import { renderMarkdown } from "@/lib/markdown";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Pricing & Outsourcing Costs",
  description:
    "How call center outsourcing is priced: per agent hour, per qualified lead, per appointment, pay-per-call and hybrid models, plus Callbrisk's hourly rates.",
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
  { model: "Onshore", href: "/locations/united-states", range: "$25 – $45", min: 25, max: 45, note: "Native English, U.S. time zones, regulated programs" },
  { model: "Nearshore", href: "/locations/latin-america", range: "$8 – $18", min: 8, max: 18, note: "U.S.-aligned hours" },
  { model: "Offshore", href: "/locations/philippines", range: "$6 – $14", min: 6, max: 14, note: "Lowest hourly rates, suited to high-volume programs" },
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
    a: "It can be, depending on volume and program. An in-house agent's fully loaded cost includes wages, payroll taxes, benefits, recruiting, training, management, QA, telephony, software, workspace and attrition. Outsourcing bundles those into one rate and lets you scale up or down without hiring or layoffs. Compare total cost per result, not just hourly rates; our [in-house SDR versus outsourced cost comparison](/services/cold-calling) works one through with BLS wage data.",
  },
  {
    q: "Do you charge setup fees?",
    a: "Setup depends on program scope. Some programs may carry a one-time onboarding fee, for example where custom integrations, licensed agents or extensive training are needed. Any setup cost is itemized in your proposal before you commit.",
  },
  {
    q: "Are spam and wrong-number calls billed?",
    a: "No. On answering lines, spam calls and wrong numbers are left out of your billable time. You pay for the time agents spend on your real callers.",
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

const billingMd = `| Model | What you are billed for | What you are not billed for | What your proposal fixes |
|---|---|---|---|
| Per agent hour | Productive agent time on your program, at the hourly rate for your delivery location | Time shared agents spend on other clients' programs | The hourly rate, how productive time is counted, any minimum |
| Per qualified lead | Leads that meet the qualification criteria agreed before calling starts | Leads that fail those criteria | The criteria and the price per lead |
| Per appointment | Appointments booked and confirmed on your calendar | Appointments excluded under the show-rate and dispute rules you agree in writing | The price per appointment, the show-rate and dispute rules |
| Pay-per-call and live transfers | Live transferred calls that last longer than the agreed billable duration | Transfers that end before that duration | The billable duration, the price per call |
| Hybrid | Agent hours at a lower base rate, plus a bonus for each agreed result | Bonuses for results outside the agreed definition | The base rate, the bonus, the result definition |

Under every model, any one-time setup cost is itemized in your proposal before you commit, and a pilot's length, volume, measures and pricing are agreed before it starts.`;


const inhouseMd = `Comparing a vendor's hourly rate with an employee's hourly wage understates what the employee costs. Two public figures give a fairer starting point:

- The Bureau of Labor Statistics reports a [median wage of $21.53 an hour](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm) for customer service representatives (May 2025).
- For full-time private-industry workers, wages are 68.5% of what employers spend per hour worked; benefits are the other 31.5% ([BLS employer costs for employee compensation, September 2026 data, table 5, released 16 December 2026](https://www.bls.gov/news.release/ecec.t05.htm)).

| Cost per hour | In-house representative at the median wage | Callbrisk, onshore | Callbrisk, nearshore | Callbrisk, offshore |
|---|---|---|---|---|
| Wages and benefits only | $31.43 ($21.53 ÷ 0.685) | — | — | — |
| Published rate per agent hour | — | $25–$45 | $8–$18 | $6–$14 |
| One full-time month (about 173 hours) | about $5,448 | $4,333–$7,800 | $1,387–$3,120 | $1,040–$2,427 |

The in-house figure still leaves out recruiting, training, supervision, quality checks, phones and software, desks, idle time between calls and turnover. The outsourced figure covers the items your proposal includes from "What a program can include" above. The fair test is cost per result: divide each month's total by the sales, appointments or resolved contacts it produced. Sales roles cost more than service roles in-house; our [cold calling page](/services/cold-calling) runs the same comparison for SDRs.`;

const workedMd = `### Per agent hour

Two common program sizes, priced at the published ranges. 160 hours is one agent at 40 hours a week for four weeks; a full calendar month at that pace is about 173 hours (40 × 52 ÷ 12), roughly 8% more.

| Delivery model | Rate per agent hour | 40 hours (a small shared program) | 160 hours (one dedicated agent) |
|---|---|---|---|
| Onshore | $25–$45 | $1,000–$1,800 | $4,000–$7,200 |
| Nearshore | $8–$18 | $320–$720 | $1,280–$2,880 |
| Offshore | $6–$14 | $240–$560 | $960–$2,240 |

These totals come before any setup fee or minimum in your proposal. Outbound buyers can see a two-agent example, and the billable-time questions we settle on the scoping call, on our [outbound call center services](/services/outbound-call-center) page; for an answering line, see [how an after-hours line is priced](/services/after-hours-overflow) and what the proposal states. To compare hourly pricing with per-minute, per-call and AI answering plans, see our [answering service cost guide](/blog/answering-service-cost).

### Per qualified lead or per appointment

We do not publish a per-lead or per-appointment price; it depends on your criteria and is set in your proposal. The bill is a count multiplied by that price. As an illustration of the arithmetic, not a forecast: if 30 appointments are booked and confirmed in a month and 3 are excluded under your dispute rules, 27 are billed. Solar installers weighing appointments bought from a lead seller against appointments set on their own leads can compare the cost per kept appointment both ways in our guide to [buying solar appointments vs setting your own](/blog/buying-solar-appointments-vs-setting-your-own).

### Pay-per-call and live transfers

The bill counts transferred calls that pass the billable duration, multiplied by the price per call in your proposal. As an illustration of the arithmetic, not a forecast: of 100 transfers in a month, 18 end before the threshold, so 82 are billed.

### Hybrid

The bill has two lines: agent hours multiplied by the lower base rate, plus agreed results multiplied by the bonus. Both numbers are set in your proposal. To compare a hybrid quote with a straight hourly one, divide each month's total by the results it produced.`;

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={{
          ...serviceSchema({
            name: "Call center outsourcing pricing",
            description: "Per-hour, per-lead, per-appointment, pay-per-call and hybrid pricing for outsourced call center programs.",
            path: "/pricing",
            serviceType: "Call center outsourcing",
          }),
          // Published ranges only (the same numbers as the rate table); exact prices are set in a written proposal.
          offers: rates.map((r) => ({
            "@type": "Offer",
            name: `${r.model} agent hour`,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              priceCurrency: "USD",
              minPrice: r.min,
              maxPrice: r.max,
              unitText: "agent hour",
            },
          })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        eyebrow="Pricing"
        title="Call center pricing that fits your business model"
        subtitle="Callbrisk bills per agent hour, from $6 to $45 depending on delivery model; per qualified lead or appointment; per transferred call; or as a hybrid. We recommend the model that matches your economics, then itemize the costs in your proposal."
        secondaryCta={{ label: "How it works", href: "/how-it-works" }}
        updated="2026-12-08"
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

      <Section>
        <SectionHeader
          align="left"
          eyebrow="Billing rules"
          title="What each model bills, and what it doesn't"
          description="Every pricing model has a billable unit and a set of things that do not count toward it. This is how each of our four models splits."
        />
        <div
          className="prose-article mt-10 max-w-none"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(billingMd).html }}
        />
      </Section>

      <Section tone="muted">
        <SectionHeader
          align="left"
          eyebrow="Worked examples"
          title="What a monthly bill looks like"
          description="The arithmetic behind a month's invoice under each model, using only the rates published on this page."
        />
        <div
          className="prose-article mt-10 max-w-3xl"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(workedMd).html }}
        />
      </Section>

      <Section>
        <SectionHeader
          align="left"
          eyebrow="In-house vs. outsourced"
          title="What an in-house agent costs per hour"
          description="Public wage and benefit data next to the published rates, so you can compare like with like."
        />
        <div
          className="prose-article mt-10 max-w-3xl"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(inhouseMd).html }}
        />
      </Section>

      <FaqSection faqs={pricingFaqs} title="Pricing FAQs" />
      <CtaBand />
    </>
  );
}
