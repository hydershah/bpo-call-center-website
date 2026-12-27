import Link from "next/link";
import type { Metadata } from "next";
import { AnsweringCostCalculator } from "@/components/answering-cost-calculator";
import { CtaBand, OnThisPage, PageHero } from "@/components/sections";
import { ButtonLink, JsonLd, Section, SectionHeader } from "@/components/ui";
import { PLANS_READ_DATE, answeringPlans, planSources, usd } from "@/data/answering-plans";
import { renderMarkdown } from "@/lib/markdown";
import { absoluteUrl, site } from "@/lib/site";
import { buildMetadata, orgId } from "@/lib/seo";

// New page, 27 Dec 2026 (Callbrisk new-pages queue row 1). Demand: GSC 90 days to 24 Dec, all on /blog/answering-service-cost:
// "answering service cost" 74 impressions @79, "answering service pricing" 54 @74.5, "how much does an answering service cost" 39 @81.
// The guide keeps "how much" wording; this tool owns "calculator" wording.
const path = "/tools/answering-service-cost-calculator";
const updated = "2026-12-27";
const title = "Answering Service Cost Calculator: Monthly Bill";
const description =
  "Enter calls, minutes and billing increment to see a per-minute answering plan's monthly bill with overage, next to handle time billed per agent hour.";

export const metadata: Metadata = buildMetadata({
  title,
  description,
  path,
  keywords: ["answering service cost calculator", "answering service pricing calculator", "answering service cost per month"],
});

const methodMd = `## How the calculator works out a per-minute bill

Per-minute answering plans charge a monthly fee that includes a set number of minutes, then a rate for every minute over that allowance. Three counting rules decide how many minutes you use, and pricing pages state them unevenly, so the calculator lets you set each one:

1. **Real calls and spam.** Your monthly calls are split by the spam and wrong-number share you enter. Spam calls are counted at the length you give them, if the plan bills them.
2. **Billed seconds per real call.** Average talk time, plus your after-call minutes if the plan bills wrap-up (Moneypenny caps what it adds at 180 seconds a call; PATLive adds none), is rounded up to the billing increment: per second, 6 seconds, 30 seconds or the full minute.
3. **The bill.** Billed minutes = (real calls × billed seconds + spam calls × billed spam seconds) ÷ 60. Monthly bill = monthly fee + (billed minutes − included minutes, if above zero) × the overage rate.

The calculator treats every call as the average length. Real calls vary, and with a 30-second or full-minute increment each call is rounded on its own, so a mix of lengths is usually rounded up by more than the average call is (as arithmetic: about half an increment a call when the leftover seconds are spread evenly). Read the figure as a floor for plans that round.

**Callbrisk's column is built differently.** Callbrisk bills an answering line per agent hour for handle time, the time agents spend on your calls, at the published ranges of $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Spam and wrong-number calls are left out. Handle time = real calls × average minutes ÷ 60, times each hourly rate, shown twice when you enter after-call minutes: once on talk time alone and once with after-call work added, because whether write-up time counts is one of the things your written proposal states. Those are ranges, not a quote, before any minimum.

## Worked example: 200 calls on a 250-minute plan

The calculator opens on these numbers. As arithmetic only, not a forecast: 200 calls a month, 10% of them spam or wrong numbers lasting 30 seconds, real calls averaging 2.2 minutes (132 seconds) with 1 minute of write-up after each, on Moneypenny's 250-minute live plan as published on 27 December 2026: $555 a month for 250 minutes, $2.39 a minute after that, up to 180 seconds of wrap-up added to each call, then rounded up to the next 30 seconds, with spam counted.

| Step | Arithmetic | Result |
|---|---|---|
| Real calls and spam calls | 200 × 10% = 20 spam; 200 − 20 | 180 real, 20 spam |
| Billed seconds per real call | 132 s talk + 60 s wrap-up = 192 s, rounded up to the next 30 s | 210 s |
| Billed seconds per spam call | 30 s, already a whole 30-second step | 30 s |
| Billed minutes | (180 × 210 + 20 × 30) ÷ 60 = (37,800 + 600) ÷ 60 | 640 minutes |
| Talk minutes | (180 × 132 + 20 × 30) ÷ 60 | 406 minutes |
| Minutes over the allowance | 640 − 250 | 390 minutes |
| Monthly bill | $555 + 390 × $2.39 = $555 + $932.10 | **$1,487.10** |

Wrap-up and rounding add 234 billed minutes to 406 minutes of talk (spam calls included in both). Plan fit matters as much: the same month on Moneypenny's 500-minute plan is $985 + 140 × $2.09 = **$1,277.60**, about $210 less, which is what the table under the calculator shows when it picks each provider's cheapest plan.

The increment alone moves the same month like this, keeping the 250-minute plan's prices and changing only the rounding step (Moneypenny itself publishes 30 seconds):

| Increment | Billed seconds per real call | Billed seconds per spam call | Billed minutes | Monthly bill |
|---|---|---|---|---|
| Per second or 6 seconds | 192 | 30 | 586 | $555 + 336 × $2.39 = $1,358.04 |
| 30 seconds | 210 | 30 | 640 | $1,487.10 |
| Full minute | 240 | 60 | 740 | $555 + 490 × $2.39 = $1,726.10 |

**The same 180 real calls at Callbrisk's published ranges,** with spam not billed: 180 × 2.2 minutes = 396 minutes, or 6.6 agent hours. That is $165–$297 onshore (6.6 × $25 and 6.6 × $45), $52.80–$118.80 nearshore and $39.60–$92.40 offshore. If your proposal counts the minute of write-up as handle time, it is 180 × 3.2 = 576 minutes, or 9.6 hours: $240–$432 onshore, $76.80–$172.80 nearshore and $57.60–$134.40 offshore. All before any monthly minimum, which your proposal sets.`;

const billedMd = `## What is billed and what isn't

| Item | Callbrisk (handle time per agent hour) | Per-minute plans in the presets, as each page states it |
|---|---|---|
| Talk time on real calls | Billed as handle time at the hourly rate for your delivery location | Billed per minute after rounding |
| Spam and wrong-number calls | Not billed | Moneypenny: every answered call counts, spam and silent calls included. Others: not stated |
| Write-up after the caller hangs up | Whether it counts as handle time is set in your written proposal | PATLive: not billed. Moneypenny: up to 180 seconds a call billed. Others: not stated |
| Rounding | How handle time is measured is set in your written proposal; none is published | Specialty Answering Service and AnswerFirst: per second. Moneypenny: next 30 seconds. AnswerMTI, MAP Communications, PATLive: not stated |
| Monthly minimum | Any minimum is set in your written proposal | Each plan's monthly fee, whether or not you use the minutes |
| Nights, weekends, holidays | Set in your written proposal | AnswerFirst: no extra fee. PATLive: no night or weekend fees. Moneypenny: no holiday charges |
| Setup | Any setup cost is itemized in your proposal before you commit | Specialty Answering Service and Moneypenny: no setup fee. AnswerFirst: a one-time charge may apply for complex needs |
| Other charges | Set in your written proposal | Specialty Answering Service: patching $0.10 a minute. PATLive: plus government taxes and fees |

Callbrisk bills answering by the agent hour, not by the minute: the calculator's per-minute side prices other providers' published plans, and the hourly side is arithmetic on [Callbrisk's published ranges](/pricing). To get your own line priced in writing, with the rate, any minimum and how handle time is measured, [send us last month's call count and average call length](/contact).`;

const presetIntro = `## The plans behind the presets

Each preset was copied from the provider's own pricing page on 27 December 2026. Prices are monthly, in US dollars, before tax. "Not stated" means the page did not say. The order follows the drop-down, not a ranking. Left out: annual-prepay discounts, trials and promotions, custom and enterprise plans, larger bundles, per-call plans and AI receptionist plans, which do not bill by the minute. For per-call, AI and dedicated-agent prices, and a month priced several ways, read our [answering service cost guide](/blog/answering-service-cost).`;

const sourcesMd = `## Sources

${planSources.map((s) => `- ${s.provider}, [pricing page](${s.url}), ${s.how}, 27 December 2026.`).join("\n")}
- Callbrisk, [pricing](/pricing): published per-agent-hour ranges. Answering lines are billed as handle time per agent hour; spam and wrong-number calls are not billed; any minimum, how handle time is measured, and night or holiday rates are set in a written proposal.`;

const method = renderMarkdown(methodMd);
const billed = renderMarkdown(billedMd);
const presets = renderMarkdown(presetIntro);
const sources = renderMarkdown(sourcesMd);

const incrementText = (s: number | null) => (s === null ? "Not stated" : s === 1 ? "1 second" : `${s} seconds`);

export default function AnsweringCostCalculatorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${absoluteUrl(path)}#app`,
          name: "Answering service cost calculator",
          description,
          url: absoluteUrl(path),
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          dateModified: updated,
          inLanguage: "en-US",
          publisher: { "@id": orgId() },
          isPartOf: { "@id": `${site.url}/#website` },
        }}
      />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: "Answering Service", path: "/services/answering-services" },
          { name: "Answering service cost calculator", path },
        ]}
        eyebrow="Free calculator"
        title="Answering service cost calculator"
        subtitle="Enter your monthly calls, how long they last and how a plan rounds them. See what a per-minute answering plan bills once its allowance, overage, wrap-up and spam rules are applied, next to Callbrisk's basis: handle time per agent hour at published ranges."
        primaryCta={{ label: "Get a written quote", href: "/contact" }}
        secondaryCta={{ label: "See Callbrisk's rates", href: "/pricing" }}
        updated={updated}
      />
      <OnThisPage
        items={[
          { id: "calculator", label: "Calculator" },
          ...method.toc.map((t) => ({ id: t.id, label: t.text.split(":")[0] })),
          ...billed.toc.map((t) => ({ id: t.id, label: t.text })),
          ...presets.toc.map((t) => ({ id: t.id, label: t.text })),
        ]}
      />

      <Section id="calculator" tone="muted">
        <SectionHeader
          align="left"
          eyebrow="Calculator"
          title="Work out your monthly answering bill"
          description={`Pick a published plan or type your own terms. Plan prices were read on each provider's pricing page on 27 December 2026; Callbrisk's figures use its published hourly ranges, not a quote.`}
        />
        <div className="mt-10">
          <AnsweringCostCalculator />
        </div>
      </Section>

      <Section>
        <div className="prose-article max-w-3xl" dangerouslySetInnerHTML={{ __html: method.html }} />
      </Section>

      <Section tone="muted">
        <div className="prose-article max-w-4xl" dangerouslySetInnerHTML={{ __html: billed.html }} />
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <ButtonLink href="/contact" size="lg" arrow>
            Get your line priced
          </ButtonLink>
          <Link href="/pricing" className="inline-flex min-h-11 items-center font-medium text-brand-700 underline underline-offset-4">
            See every Callbrisk pricing model
          </Link>
        </div>
      </Section>

      <Section>
        <div className="prose-article max-w-none">
          <div dangerouslySetInnerHTML={{ __html: presets.html }} />
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Per-minute answering plans used as presets, read <time dateTime={PLANS_READ_DATE}>27 December 2026</time></caption>
              <thead>
                <tr>
                  <th scope="col">Provider</th>
                  <th scope="col">Plan</th>
                  <th scope="col">Monthly price</th>
                  <th scope="col">Included minutes</th>
                  <th scope="col">Each extra minute</th>
                  <th scope="col">Billing increment</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {answeringPlans.map((p) => (
                  <tr key={p.id}>
                    <td>{p.provider}</td>
                    <td>{p.plan}</td>
                    <td>{usd(p.monthly)}</td>
                    <td>{p.included.toLocaleString("en-US")}</td>
                    <td>{usd(p.overage)}</td>
                    <td>{incrementText(p.incrementSec)}</td>
                    <td>
                      <a href={p.source}>
                        pricing page
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            AnswerFirst publishes a $30 monthly fee and a rate of $1.60–$1.95 a minute that falls as usage grows, without the usage tiers, so it appears twice: once at
            each end. Prices change; check the provider&apos;s page before you buy. Shopping by trade? Our{" "}
            <Link href="/services/answering-services">telephone answering service</Link> page links to each trade&apos;s call rules and priced examples.
          </p>
          <div dangerouslySetInnerHTML={{ __html: sources.html }} />
        </div>
      </Section>

      <CtaBand
        title="Want your own month priced in writing?"
        description="Send last month's call count and average call length. Your proposal states the agent location and hourly rate, any minimum, and how handle time is measured, before you commit."
      />
    </>
  );
}
