import type { Post } from "@/lib/types";

export const posts: Post[] = [
  {
    slug: "answering-service-cost",
    title: "How Much Does an Answering Service Cost? Prices by Pricing Model",
    metaTitle: "How Much Does an Answering Service Cost?",
    metaDescription:
      "Answering service cost by model: per-minute, per-call, AI and per-agent-hour prices from vendors' own pages, with worked bills at 50, 200 and 600 calls.",
    excerpt:
      "A sourced table of answering service prices from 11 providers' own pricing pages as of 23 December 2026, how each one counts minutes and calls, the same month priced several ways, and the call volume at which paying per agent hour starts to beat paying per minute.",
    date: "2026-12-08",
    updated: "2026-12-23",
    category: "Pricing",
    primaryKeyword: "answering service cost",
    body: `An answering service costs $1.09–$2.99 a receptionist minute on the live per-minute plans priced below, $7–$10 a call on per-call bundles, or a flat $199 a month for an AI receptionist (pricing pages re-checked 23 December 2026). Callbrisk bills per agent hour of handle time instead: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore (published ranges, not a quote).

Those headline numbers hide most of the difference between two bills. The unit you are billed in, how each call is rounded, what counts as billable work and whether there is a minimum decide what you actually pay. This guide sets out what vendors publish, how each one counts a minute or a call, what moves the total, and one month of calls priced at five vendors, with the arithmetic shown.

## What do answering services charge? Published prices as of 23 December 2026

Each row below was copied from the provider's own pricing page on 23 December 2026. Prices are monthly, in US dollars, before tax. Where a page does not say how calls are rounded, the table says "not stated" rather than guessing. Callbrisk publishes this guide and appears in the last row; the order is not a ranking.

### Live receptionist plans

| Provider | Plan | Monthly price | Included | Overage | Billing increment (as published) | Source |
|---|---|---|---|---|---|---|
| Specialty Answering Service | Economy | $44 | None | $1.54 a minute | 1 second (billed by the second) | [pricing page](https://specialtyansweringservice.net/pricing/) |
| Specialty Answering Service | 100 Minute | $159 | 100 minutes | $1.44 a minute | 1 second | [pricing page](https://specialtyansweringservice.net/pricing/) |
| Specialty Answering Service | 220 Minute | $269 | 220 minutes | $1.44 a minute | 1 second | [pricing page](https://specialtyansweringservice.net/pricing/) |
| Specialty Answering Service | 500 Minute | $649 | 500 minutes | $1.34 a minute | 1 second | [pricing page](https://specialtyansweringservice.net/pricing/) |
| Specialty Answering Service | 1,000 Minute | $1,199 | 1,000 minutes | $1.29 a minute | 1 second | [pricing page](https://specialtyansweringservice.net/pricing/) |
| Specialty Answering Service | 2,500 Minute | $2,929 | 2,500 minutes | $1.19 a minute | 1 second | [pricing page](https://specialtyansweringservice.net/pricing/) |
| Specialty Answering Service | 5,000 Minute | $5,649 | 5,000 minutes | $1.19 a minute | 1 second | [pricing page](https://specialtyansweringservice.net/pricing/) |
| Specialty Answering Service | 10,000 Minute | $10,599 | 10,000 minutes | $1.09 a minute | 1 second | [pricing page](https://specialtyansweringservice.net/pricing/) |
| AnswerMTI | Business | $47 | None | $1.37 a minute | Not stated | [pricing page](https://www.answermti.com/pricing/) |
| AnswerMTI | Growth | $177 | 125 minutes | $1.30 a minute | Not stated | [pricing page](https://www.answermti.com/pricing/) |
| AnswerMTI | Premium | $296 | 225 minutes | $1.28 a minute | Not stated | [pricing page](https://www.answermti.com/pricing/) |
| MAP Communications | Pay As You Go | $49 | None | $1.37 a minute | Not stated | [pricing page](https://www.mapcommunications.com/pricing/) |
| MAP Communications | Business | $179 | 125 minutes | $1.30 a minute | Not stated | [pricing page](https://www.mapcommunications.com/pricing/) |
| MAP Communications | Enterprise | $339 | 250 minutes | $1.28 a minute | Not stated | [pricing page](https://www.mapcommunications.com/pricing/) |
| MAP Communications | Premium | $649 | 500 minutes | $1.28 a minute | Not stated | [pricing page](https://www.mapcommunications.com/pricing/) |
| PATLive | Pay as you go | $49 | None | $2.99 a minute | Not stated; only time live on the call is billed | [pricing page](https://www.patlive.com/pricing/) |
| PATLive | 50 minutes | $99 | 50 minutes | $2.29 a minute | Not stated | [pricing page](https://www.patlive.com/pricing/) |
| PATLive | 100 minutes | $189 | 100 minutes | $2.09 a minute | Not stated | [pricing page](https://www.patlive.com/pricing/) |
| PATLive | 200 minutes | $349 | 200 minutes | $1.99 a minute | Not stated | [pricing page](https://www.patlive.com/pricing/) |
| PATLive | 300 minutes | $479 | 300 minutes | $1.89 a minute | Not stated | [pricing page](https://www.patlive.com/pricing/) |
| PATLive | 500 minutes | $759 | 500 minutes | $1.79 a minute | Not stated | [pricing page](https://www.patlive.com/pricing/) |
| AnswerFirst | Pay as you go | $30 | None | $1.60–$1.95 a minute, falling with usage | 1 second | [pricing page](https://answerfirst.com/pricing/) |
| Moneypenny | 50 minutes | $165 | 50 minutes | $2.85 a minute | Rounded up to the next 30 seconds, after adding up to 180 seconds of wrap-up | [pricing page](https://www.moneypenny.com/us/pricing) |
| Moneypenny | 100 minutes | $265 | 100 minutes | $2.65 a minute | As above | [pricing page](https://www.moneypenny.com/us/pricing) |
| Moneypenny | 250 minutes | $555 | 250 minutes | $2.39 a minute | As above | [pricing page](https://www.moneypenny.com/us/pricing) |
| Moneypenny | 500 minutes | $985 | 500 minutes | $2.09 a minute | As above | [pricing page](https://www.moneypenny.com/us/pricing) |
| Smith.ai | Starter | $300 | 30 calls | $11.50 a call | Per call | [pricing page](https://smith.ai/pricing) |
| Smith.ai | Basic | $810 | 90 calls | $10.50 a call | Per call | [pricing page](https://smith.ai/pricing) |
| Smith.ai | Pro | $2,100 | 300 calls | $8.50 a call | Per call | [pricing page](https://smith.ai/pricing) |
| ReceptionHQ | MessageExpress | From $25 | By tier | $1.99 per call answered on the pay-as-you-go tier | Per call | [pricing page](https://www.receptionhq.com/pricing/) |
| ReceptionHQ | ReceptionistPlus | From $40 | By tier | Not stated on the pricing page | Per call | [pricing page](https://www.receptionhq.com/pricing/) |
| ReceptionHQ | MyAssistant and MyDiary | From $50 | By tier | Not stated on the pricing page | 1 second (exact seconds) | [pricing page](https://www.receptionhq.com/pricing/) |

### AI receptionist and dedicated-agent plans

| Provider | Plan | Monthly price | Included | Overage | Billing increment (as published) | Source |
|---|---|---|---|---|---|---|
| Moneypenny AI Receptionist | 50 calls | $99 | 50 calls | $2.39 a call | Per call | [pricing page](https://www.moneypenny.com/us/pricing) |
| Moneypenny AI Receptionist | 100 calls | $199 | 100 calls | $2.19 a call | Per call | [pricing page](https://www.moneypenny.com/us/pricing) |
| Moneypenny AI Receptionist | 250 calls | $435 | 250 calls | $1.89 a call | Per call | [pricing page](https://www.moneypenny.com/us/pricing) |
| Moneypenny AI Receptionist | 500 calls | $775 | 500 calls | $1.69 a call | Per call | [pricing page](https://www.moneypenny.com/us/pricing) |
| NextPhone | Pro | $199 | Unlimited inbound calls | None | Flat monthly; no per-minute charge | [pricing page](https://www.getnextphone.com/pricing) |
| NextPhone | Growth | $299 | Unlimited inbound calls | None | Flat monthly | [pricing page](https://www.getnextphone.com/pricing) |
| NextPhone | Scale | $599 | Unlimited inbound calls | None | Flat monthly | [pricing page](https://www.getnextphone.com/pricing) |
| LobbyStack | Starter | $30 | 150 voice minutes | $0.20 a minute | Not stated; calls under 10 seconds not counted | [pricing page](https://lobbystack.com/pricing/) |
| LobbyStack | Pro | $100 | 500 voice minutes | $0.18 a minute | Not stated; calls under 10 seconds not counted | [pricing page](https://lobbystack.com/pricing/) |
| HelpSquad (dedicated assistant) | Core roles, full-time (front desk, scheduling, intake, patient-facing phone) | $8–$13 an hour | Hours worked | n/a | Hours actually worked, billed in arrears | [pricing page](https://helpsquad.com/pricing/) |
| Callbrisk | Answering, per agent hour | $25–$45 an hour onshore, $8–$18 nearshore, $6–$14 offshore | Handle time on your calls | n/a | How handle time is measured is set in your proposal | [pricing page](/pricing) |

Want your own month priced this way? [Send Callbrisk last month's call count and average call length](/contact) for a written quote that states the rate, any minimum and how handle time is measured.

## How do answering services count minutes and calls?

The increment is only half of the rule. What else is added to a call, and which calls are left out, moves a bill just as much. This is what each page says, read on 23 December 2026.

| Provider | After-call work (wrap-up) | Spam, wrong numbers, short calls | Nights, weekends, holidays | Other charges named on the page |
|---|---|---|---|---|
| Specialty Answering Service | Not stated | Not stated | Not stated in the page text | Patching $0.10 a minute; IVR and voicemail $0.15 a minute; sub-accounts $10 a month; no setup fee |
| AnswerMTI | Says you pay only for time agents spend on the phone with your callers | Not stated | 24/7/365 included; no surcharge stated | Says no plan feature costs extra |
| MAP Communications | Not stated | Not stated | 24/7 coverage on every plan; no surcharge listed, though the page's general advice says after-hours or holiday support can add cost | None listed |
| PATLive | Not billed: no charge for after-call notes, message entry or wrap-up | Not stated | No night or weekend fees; holidays included | Plus government taxes and fees |
| AnswerFirst | Not stated | Not stated | No extra fee for nights, weekends or holidays | Possible one-time fee for complex setups; extra forwarding numbers $3 a month |
| Moneypenny (live) | Up to 180 seconds per call is billed | Spam, telemarketing, automated and silent calls all count; time callers wait for a receptionist is not charged | Same price as weekdays | Sub-accounts $25 a month and extra lines $5 a month from 1 January 2027 |
| Smith.ai | Per call, so call length does not change the price | Spam and unsolicited sales calls not charged on lines that pass caller ID | A 2 a.m. call costs the same as a 2 p.m. call | Add-ons per call, such as $1.50 to book an appointment |
| ReceptionHQ | Not stated | Not stated | Surcharge outside 5am–7pm MST, Monday to Friday, and on US federal holidays | Prices plus sales tax |
| NextPhone | Flat price | Spam and wrong numbers not billed | Included | No setup fee |
| LobbyStack | Not stated | Spam and calls under 10 seconds not counted; wrong numbers, robocalls, hang-ups and pocket dials use no minutes | Included on paid plans | Transfer attempts and SMS segments $0.02 each beyond the allowance |
| HelpSquad | Hours worked | n/a (staffed hours) | Same hourly rate for nights and weekends on full-time schedules | 20 hours a week minimum per assistant; 3-month initial term |
| Callbrisk | Handle time is the agent time spent on your calls | Spam and wrong-number calls are not billed | Set in your written proposal | Any monthly minimum and setup cost are set in your proposal |

### What the increment does to one 65-second call

A short message call is where rounding shows. The rate of $1.50 a minute below is an illustration, not any vendor's price; the increments are the ones vendors publish or that consumer guides tell buyers to ask about (Ruby's guide names 1-, 6- and 12-second intervals as examples).

| Billing increment | Billed time for a 65-second call | Extra over real talk time | 200 such calls at $1.50 a minute |
|---|---|---|---|
| 1 second | 65 seconds | 0% | $325.00 |
| 6 seconds | 66 seconds | 1.5% | $330.00 |
| 30 seconds | 90 seconds | 38.5% | $450.00 |
| Full minute | 120 seconds | 84.6% | $600.00 |

The arithmetic: billed seconds × 200 ÷ 60 × $1.50. If 60 seconds of wrap-up is added before rounding to the next 30 seconds, the same call is billed as 150 seconds, and 200 of them come to $750.00. That is why the wrap-up column matters as much as the increment column.

### Method and date

- **What was read:** each provider's own pricing page, plus ReceptionHQ's after-hours FAQ for its surcharge hours, all opened on 23 December 2026. Earlier versions of this table were read on 8 and 15 December 2026.
- **What is listed:** plan name, monthly price, what the plan includes, the overage rate and the billing increment, worded as the provider publishes them. "Not stated" means the page we read did not say.
- **What was left out:** annual-prepay discounts, free trials and promotions, enterprise and custom-quote plans, PATLive's larger bundles (1,000 to 5,000 minutes, behind its "show larger plans" link), chat-only and outbound plans, and Ruby, whose pricing page shows two sets of plan prices without a billing term we could tie to each set.
- **Callbrisk's row:** answering is billed as handle time per agent hour at the published ranges, and spam and wrong-number calls are not billed. How handle time is measured, any minimum and any night, weekend or holiday rate are set in a written proposal and are not published.
- **Prices change.** This is a snapshot as of 23 December 2026. Check the provider's page before you buy; when we re-read the pages, the date above changes with them.

## How do answering services bill: per minute, per call or per hour?

### Per minute

You buy a monthly bundle of receptionist minutes, or pay a small base fee and a rate for every minute. It suits short calls. The catch is rounding: AnswerFirst's pricing page notes that a 65-second call billed in half-minute or full-minute steps is charged as 90 or 120 seconds. Ask whether the time an agent spends writing up a message after the caller hangs up is billed as well. Moneypenny's US pricing page answers both openly: live plans bill receptionist time plus up to 180 seconds of wrap-up per call, rounded up to the next 30 seconds, and every answered call counts, spam and silent calls included. Moneypenny's smallest live plan is $165 for 50 minutes, about $3.30 a minute, with extra minutes on that plan at $2.85, and wrap-up counts toward those minutes.

### Per call

A bundle of calls for a monthly fee, with a set price for each call beyond it. Call length stops mattering, so long intake calls are good value and short "what are your hours?" calls are poor value. Check which calls count: Smith.ai, for example, does not charge for spam.

### Low-volume monthly plans

Plans from $25 to $50 a month cover message taking for one contact or a small team, with limited details per call. They suit a solo business with a handful of calls. Look for after-hours surcharges and caps on what the receptionist can do.

### Flat-rate AI receptionists

A fixed monthly price for an automated voice agent that answers, books and transfers. The bill does not rise in a busy month. What it cannot do well is judgment: distressed callers, messy addresses, and anything outside its script. See our note on [live agents versus AI on an after-hours line](/services/after-hours-overflow).

### Per agent hour

You pay for agent time on your program, shared or dedicated. This is how outsourced call centers usually bill. Callbrisk applies it to answering lines by billing handle time, the agent time spent on your calls, rather than whole staffed hours. It fits lines where agents do work beyond taking a message, such as booking jobs, opening tickets or running intake in your systems. A Ruby guide notes that dedicated agents are typically billed by the hour, often in full eight-hour days.

## What makes an answering service bill go up?

- **Average call length.** On per-minute plans, a minute of extra questioning on every call shows up on every invoice.
- **Billing increment.** Per-second billing charges a 65-second call as 65 seconds; full-minute rounding charges it as 120.
- **Plan fit.** A bundle you never use is wasted; overage on a plan that is too small costs more per minute than the next plan up.
- **After-hours share.** AnswerFirst and Smith.ai publish no night or weekend premium; ReceptionHQ adds a surcharge outside its core hours. Ask every vendor.
- **Patching and dispatch.** Connecting a caller to your on-call person can be billed separately: Specialty Answering Service lists patching at $0.10 a minute, and Smith.ai charges per notification when a caller qualifies for a transfer.
- **Add-ons.** Booking appointments, extra intake questions, payment taking and CRM entry are often priced per call on top of the plan.
- **Minimums and setup.** Dedicated hourly programs often set a minimum (HelpSquad's is 20 hours a week). Setup fees range from none, as Specialty Answering Service and Smith.ai publish, to a one-time charge for custom scripting or integrations.

## How much does an answering service cost per month? One month priced at five vendors

To compare models, price the same calls under each. The assumptions below are **illustrative**, chosen to show the arithmetic, not a forecast: every call takes 3 billable minutes, and the cheapest published plan (including overage) is used for each vendor, at the prices in the table above as of 23 December 2026.

| Calls a month | Minutes | AnswerMTI | Specialty Answering Service | AnswerFirst | Smith.ai (per call) | NextPhone (AI) | Callbrisk onshore (before any minimum) |
|---|---|---|---|---|---|---|---|
| 50 | 150 | $209.50 | $231 | $270–$322.50 | $530 | $199 | $62.50–$112.50 |
| 200 | 600 | $776 | $783 | $990–$1,200 | $1,965 | $199 | $250–$450 |
| 600 | 1,800 | $2,312 | $2,231 | $2,910–$3,540 | $4,650 | $199 | $750–$1,350 |

How each figure is built:

- **AnswerMTI.** 150 minutes: $177 plan with 125 minutes + 25 × $1.30 = $209.50. 600 minutes: $296 plan with 225 minutes + 375 × $1.28 = $776. 1,800 minutes: $296 + 1,575 × $1.28 = $2,312.
- **Specialty Answering Service.** 150 minutes: 100-minute plan $159 + 50 × $1.44 = $231 (cheaper than Economy at $44 + 150 × $1.54 = $275). 600 minutes: 500-minute plan $649 + 100 × $1.34 = $783. 1,800 minutes: 1,000-minute plan $1,199 + 800 × $1.29 = $2,231 (the 2,500-minute plan is $2,929).
- **AnswerFirst.** $30 + minutes × $1.60 to $1.95: $30 + $240 to $292.50; $30 + $960 to $1,170; $30 + $2,880 to $3,510.
- **Smith.ai.** 50 calls: Starter $300 + 20 × $11.50 = $530. 200 calls: Basic $810 + 110 × $10.50 = $1,965 (Pro is $2,100). 600 calls: Pro $2,100 + 300 × $8.50 = $4,650. No add-ons included.
- **NextPhone.** $199 Pro plan, unlimited inbound calls, at every volume.
- **Callbrisk.** Handle time ÷ 60 × the hourly rate, treating the 3 minutes a call as handle time. 150 minutes is 2.5 agent hours: 2.5 × $25–$45 = $62.50–$112.50 onshore, $20–$45 nearshore, $15–$35 offshore. 600 minutes is 10 hours: $250–$450 onshore, $80–$180 nearshore, $60–$140 offshore. 1,800 minutes is 30 hours: $750–$1,350 onshore, $240–$540 nearshore, $180–$420 offshore. These figures come before any minimum, which your proposal sets; add it if your proposal includes one.

Three things stand out. At 3 minutes a call, per-minute plans beat per-call plans at every volume here; per-call plans win only when calls run long. Among the per-minute, per-call and AI plans, AI is cheapest on price at every volume, so the question is which calls you can trust to it. Callbrisk's column is handle time at the published ranges before any minimum; the minimum in your proposal and how handle time is measured decide the real figure, so read it as arithmetic, not a quote. And the gap between per-minute vendors widens with volume: at 1,800 minutes, the lowest per-minute bill ($2,231) and the highest ($3,540) are $1,309 a month apart.

## When is paying per agent hour cheaper than paying per minute?

A per-agent-hour price is not set by call count, so it does not fit in the table above. The useful question is how busy an agent's hour has to be before an hourly rate costs less than per-minute pricing.

A per-minute plan at $1.09–$1.95 charges $65.40–$117 for every 60 minutes of billed calls. An agent hour billed in full costs the same whether the agent spends 15 minutes or 50 minutes of it on your calls. So, for such an hour, the hourly rate is cheaper once your calls fill more than the hourly rate divided by the per-minute price:

| Delivery model | Rate per agent hour | Break-even call minutes in that hour (at $1.95 a minute) | Break-even call minutes (at $1.09 a minute) |
|---|---|---|---|
| Onshore | $25–$45 | 12.8–23.1 | 22.9–41.3 |
| Nearshore | $8–$18 | 4.1–9.2 | 7.3–16.5 |
| Offshore | $6–$14 | 3.1–7.2 | 5.5–12.8 |

For example, $25 ÷ $1.95 = 12.8 minutes and $45 ÷ $1.09 = 41.3 minutes. If your calls keep an agent busy for more than those minutes in each hour you are billed for, hourly pricing costs less; if they do not, per-minute pricing does. This break-even applies to staffed hours, such as a dedicated seat. Callbrisk bills an answering line for handle time instead, so compare its per-minute equivalent: $0.42–$0.75 onshore, $0.13–$0.30 nearshore and $0.10–$0.23 offshore (the hourly rate ÷ 60), plus any minimum your proposal sets.

### Why is round-the-clock hourly cover rarely the cheap option?

A month averages 730 hours (24 × 365 ÷ 12). One seat staffed every hour of a month is therefore 730 agent hours, about 4.2 times the roughly 173 hours of one full-time schedule. At $6–$45 an hour that is $4,380–$32,850 a month for a single seat. A line that takes a few calls a night does not keep that seat busy, which is why shared per-minute or per-call plans usually win for light after-hours traffic, and why hourly programs fit daytime volume, overflow on busy hours, or calls that need real work in your systems.

## Is an answering service cheaper than hiring a receptionist?

For phone coverage alone, usually yes. The US Bureau of Labor Statistics puts the 2025 median pay for receptionists at [$18.27 an hour, or $38,010 a year](https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm). Spread over twelve months that is $3,167.50 in wages, before payroll taxes, benefits, a desk and phone, and someone to cover breaks, sick days and holidays. Here is the same 200-call month from the table above set against that salary.

| Option for 200 three-minute calls a month | Monthly cost | What the figure leaves out |
|---|---|---|
| In-house receptionist at the BLS median wage | $3,167.50 in wages | Taxes, benefits, equipment, cover for leave; one person is at the desk about 40 of the 168 hours in a week |
| Per-minute answering service (AnswerMTI, Specialty Answering Service, AnswerFirst) | $776–$1,200 | Add-ons such as patching or booking, and any rounding beyond per-second billing |
| Per-call answering service (Smith.ai) | $1,965 | Per-call add-ons such as $1.50 to book an appointment |
| Callbrisk, handle time per agent hour | $250–$450 onshore, $80–$180 nearshore, $60–$140 offshore | Any monthly minimum your proposal sets; ranges, not a quote |

The comparison flips when the phone is only part of the job. A receptionist who also greets visitors, files and runs the office is doing work no answering service replaces, so compare the phone share of that salary, not all of it. For the full hire-or-outsource sum, with benefit costs from BLS employer-cost data, the number of hires it takes to staff 40, 60 or all 168 hours of a week, and a cost per call, read [what an in-house receptionist costs next to a virtual receptionist](/blog/in-house-receptionist-vs-virtual-receptionist-cost).

## How can you lower your answering service bill?

- **Forward only the hours you need.** Scheduled or no-answer forwarding sends fewer calls than forwarding everything.
- **Trim the script.** Every question you do not use later is billed handle time on every call; keep the fields your team acts on.
- **Match the billing unit to call length.** Short message calls suit per-second billing; long intake calls suit per-call plans; calls that need work in your software suit hourly.
- **Deal with spam before it reaches the service.** Block known robocall numbers on your phone system, or choose a plan that does not bill spam.
- **Answer common questions elsewhere.** Hours, service area and directions on your website and business listings remove some calls entirely.
- **Check plan fit every quarter.** Compare three months of usage with the next plan up; regular overage usually means the bundle is too small.

## When does Callbrisk's per-hour billing fit?

Callbrisk bills answering lines per agent hour for handle time, the time agents spend on your calls, at the [published rates](/pricing): $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Spam and wrong-number calls are not billed. The minimum is set per proposal: before you commit, your written proposal states the agent location and rate, any monthly minimum, any setup cost and whether nights or holidays are priced differently. That suits:

- businesses whose calls need agents to book, dispatch or log work in their own software;
- steady daytime volume or [overflow on your busiest hours](/services/after-hours-overflow);
- trades and service firms that want calls triaged by their own rules, such as [plumbing](/services/answering-services/plumbing), [HVAC](/services/answering-services/hvac), [property management](/services/answering-services/property-management), [contractors](/services/answering-services/contractors), [real estate](/services/answering-services/real-estate) and [IT and MSP support lines](/services/answering-services/it-msp).

For a handful of message-only calls a month, the minimum in your proposal may outweigh the low per-minute equivalent, and a low-volume per-call or per-minute plan may cost less. Our page on [telephone answering service for small businesses](/services/answering-services) explains how the line is forwarded and tested, and shows three example lines priced per month.

## What should you ask before signing with an answering service?

Get these answered in writing:

1. What is the billing unit, and how is each call rounded?
2. Is after-call work, such as writing the message, billed?
3. Which calls are not billed: spam, wrong numbers, hang-ups?
4. What do patching, transfers, bookings and extra questions cost?
5. Is there a monthly minimum, a setup fee or a night and holiday surcharge?
6. How much notice ends the contract, and do you keep your call records?

Our [after-hours page](/services/after-hours-overflow) adds the operational questions: who updates the on-call schedule, and what happens when the on-call person does not answer.

To compare eight named services on their own published prices and billing rules, see [the best answering services for small business](/blog/best-answering-services-small-business). For heating and cooling companies, [the HVAC answering service comparison](/blog/best-answering-services-hvac) prices a normal month and a heat-wave month on each plan.

## Sources

Every page below was opened on 23 December 2026. Vendor pricing pages were first read on 8 December 2026 and re-checked on 15 and 23 December 2026.

- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/) (plans, overage, per-second billing, patching).
- AnswerMTI, [pricing](https://www.answermti.com/pricing/).
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/).
- PATLive, [pricing](https://www.patlive.com/pricing/) (plans and what is not billed).
- AnswerFirst, [pricing](https://answerfirst.com/pricing/) (one-second billing; no night, weekend or holiday fee).
- Moneypenny, [US pricing](https://www.moneypenny.com/us/pricing) (live and AI plans; wrap-up, rounding and spam rules).
- Smith.ai, [plans and pricing](https://smith.ai/pricing).
- ReceptionHQ, [pricing](https://www.receptionhq.com/pricing/) and [after-hours FAQ](https://www.receptionhq.com/service/live-call-answering/after-hours-virtual-receptionist/) (surcharge outside 5am–7pm MST, Monday to Friday, and on US federal holidays).
- NextPhone, [pricing](https://www.getnextphone.com/pricing).
- LobbyStack, [pricing](https://lobbystack.com/pricing/).
- HelpSquad, [pricing](https://helpsquad.com/pricing/).
- Ruby, [How much does an answering service cost?](https://www.ruby.com/how-much-does-an-answering-service-cost) (dedicated agents billed by the hour; billing intervals to ask about).
- US Bureau of Labor Statistics, [Occupational Outlook Handbook: Receptionists](https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm) (2025 median pay).
- Callbrisk, [pricing](/pricing) (published hourly ranges; spam and wrong-number calls not billed).`,
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/it-msp"],
    faqs: [
      {
        q: "Is an AI receptionist cheaper than a live answering service?",
        a: "On price, usually yes. NextPhone publishes a flat $199 a month for unlimited inbound calls, while 200 three-minute calls cost $776 or more on the per-minute plans in the worked example. The trade-off is judgment: AI handles routine, scripted calls well and struggles with distressed callers or anything off-script. Many businesses send simple calls to AI and urgent or unclear calls to people.",
      },
      {
        q: "Do answering services charge more for nights and weekends?",
        a: "Some do. AnswerFirst says it charges no extra for nights, weekends or holidays, and Smith.ai prices a 2 a.m. call the same as a 2 p.m. call. ReceptionHQ adds a surcharge outside 5am–7pm MST on weekdays. Callbrisk states in your proposal whether nights or holidays are priced differently. Ask every vendor before you compare totals.",
      },
      {
        q: "Do answering services charge for spam calls?",
        a: "It depends on the vendor, so ask before you sign. Smith.ai's pricing page says it does not charge for spam on forwarded lines that pass caller ID, while Moneypenny's US pricing page says every answered call counts, including spam and silent calls. Callbrisk does not bill spam or wrong-number calls; it bills handle time per agent hour on real callers, and your proposal states how that time is measured.",
      },
      {
        q: "Why is my per-minute answering bill higher than expected?",
        a: "Three usual causes: calls rounded up to the full minute, time spent writing up messages after the caller hangs up being billed, and short spam or wrong-number calls each costing a full increment. Download a month of call detail, count calls under one minute and compare the billed minutes with actual talk time.",
      },
    ],
  },
  {
    slug: "call-center-outsourcing-cost",
    title:
      "Call Center Outsourcing Cost: Pricing Models, Rates and Hidden Fees",
    metaTitle: "Call Center Outsourcing Cost: A Pricing Guide",
    metaDescription:
      "What does call center outsourcing cost? Compare pricing models, typical onshore, nearshore and offshore hourly rates, hidden fees and true in-house costs.",
    excerpt:
      "A practical breakdown of call center outsourcing cost: how vendors price their work, typical hourly ranges by location, the fees that rarely appear on page one of a proposal, and how to compare against an in-house team.",
    date: "2026-12-05",
    category: "Pricing",
    primaryKeyword: "call center outsourcing cost",
    body: `Call center outsourcing cost is what you pay a third-party contact center to handle calls for you, usually billed per agent hour, per minute, per call or per qualified outcome. Typical market rates run roughly $25–$45 per agent hour onshore in the U.S., $8–$18 nearshore and $6–$14 offshore, before setup, technology and minimums.

That headline rate is only part of the picture. Two proposals with the same hourly number can produce very different invoices once you account for what counts as a billable hour, who pays for training, which technology is included and what minimum volume you commit to. This guide breaks down call center pricing models, the drivers behind them, the fees that tend to surface after signing, and how to build an honest comparison against running the work in-house.

## The six common call center pricing models

Most vendors use one of six structures, or a blend of them. The incentive built into each model matters as much as the rate itself, because it decides who carries the risk when results fall short.

### Per agent hour

The most common model for dedicated programs. You pay an hourly rate for each agent assigned to your account. It is transparent and easy to scale, but you carry the performance risk: you pay for hours whether or not they produce results. The key question is what counts as a billable hour (logged-in time, productive time or scheduled time) and whether training, coaching and team meetings are billed.

### Per minute

Common for shared-agent programs such as answering services, after-hours coverage and overflow. You pay for talk time, or sometimes for total handle time including after-call work. Our [answering service cost guide](/blog/answering-service-cost) compares published per-minute, per-call and AI prices. Ask how minutes are rounded (per second, per six seconds or per full minute), whether hold time and wrap-up are billable, and what the monthly minimum is.

### Per call

A flat fee per handled call. It works for short, predictable interactions like order status, message taking or appointment confirmations. It gets expensive if a meaningful share of calls are wrong numbers, hang-ups or spam, so confirm which calls are billable.

### Per lead or per appointment

Performance pricing: you pay only for an outcome that meets an agreed definition, such as a qualified lead or a held appointment. The vendor carries more risk, so the unit price is higher. The definition is everything. A "lead" that only means a completed form is very different from one verified by phone against your criteria.

### Pay-per-call

You pay for inbound calls from interested consumers that last longer than an agreed duration and pass qualification filters. It combines media buying with performance pricing and is used heavily in insurance, home services, legal and debt relief.

### Hybrid

A reduced hourly rate plus a bonus per qualified outcome, or a base retainer plus performance fees. Hybrids share risk between both sides and are common for outbound sales, lead qualification and appointment setting programs.

| Pricing model | You pay for | Best fit | Watch out for |
|---|---|---|---|
| Per agent hour | Each billable agent hour | Dedicated inbound or outbound teams | Definition of billable time, idle hours |
| Per minute | Talk or handle minutes | Answering service, overflow, after-hours | Rounding rules, monthly minimums |
| Per call | Each handled call | Short, simple, predictable calls | Billing for wrong numbers and hang-ups |
| Per lead or appointment | Outcomes that meet criteria | Lead generation, appointment setting | Loose definitions of "qualified" |
| Pay-per-call | Calls over a duration threshold | Insurance, home services, legal | Call quality, duplicate and fraud filters |
| Hybrid | Base rate plus outcome bonus | Outbound sales, lead qualification | More complex reconciliation |

## Typical hourly rates by location

Location is the single largest driver of outsourced call center pricing, mostly because of local labor costs. The ranges below are typical market ranges for dedicated agents, not quotes. Specialized programs can land above them.

| Delivery model | Typical rate per agent hour | Strengths | Consider |
|---|---|---|---|
| Onshore | Roughly $25–$45 | Native English, local market knowledge, licensed and regulated roles | Highest labor cost |
| Nearshore | Roughly $8–$18 | Bilingual English and Spanish, U.S.-aligned time zones, cultural proximity | English fluency varies with hiring standards |
| Offshore | Roughly $6–$14 | Large English-speaking talent pool, strong service culture, 24/7 coverage | U.S. daytime coverage means overnight local shifts |

Within any location, rates move based on:

- **Complexity and skill.** Technical support, licensed insurance sales and collections cost more than message taking.
- **Language.** Bilingual and multilingual agents typically command a premium.
- **Coverage hours.** Overnight, weekend and holiday shifts often carry differentials.
- **Dedicated vs. shared agents.** Dedicated agents cost more per hour but learn your business deeply. Shared agents cost less but split attention across many clients.
- **Volume and term.** Larger, longer and more predictable programs usually earn lower rates.
- **Compliance scope.** Programs that touch payment card data, protected health information or regulated sales need extra controls, training and auditing.

## Hidden costs to look for in a proposal

The hourly rate is the number buyers compare, so it is the number vendors compete on. Costs that do not show up there tend to show up elsewhere. Ask about each of these in writing.

- **Setup and implementation fees.** One-time charges for onboarding, workflow design, integrations, phone numbers and IVR configuration.
- **Initial training.** Some vendors bill training hours at the full rate, some at a reduced rate, and some absorb them. Multiply training weeks by headcount to see the real number.
- **Backfill training.** When an agent leaves, who pays to train the replacement? If you do, the vendor's attrition becomes your cost.
- **Minimums.** Minimum hours per month, minimum headcount or minimum contract terms. A low rate with a large minimum can cost more than a higher rate without one.
- **Technology and telephony.** Dialer or ACD seats, CRM licenses, call recording storage, carrier minutes, toll-free numbers, SMS, and speech or quality analytics.
- **Management and QA.** Team leads, quality analysts, workforce management and account management may be bundled into the rate or billed as separate line items.
- **Reporting and integrations.** Custom dashboards and API work sometimes carry development fees.
- **Premiums and change fees.** Overtime, holiday rates, short-notice schedule changes and scope changes.
- **Exit costs.** Early termination fees, long notice periods and charges to export your recordings and data.
- **Data costs for outbound.** Lists, enrichment and DNC scrubbing tools are often priced separately from agent time.

## In-house vs. outsourced: comparing fully loaded cost

Comparing a vendor's hourly rate against an in-house agent's hourly wage is the most common mistake in call center cost analysis. The fair comparison is the fully loaded cost of an in-house productive hour against the vendor's all-in cost per productive hour.

### What goes into a fully loaded in-house agent

| Cost component | What it includes |
|---|---|
| Wages | Base pay, overtime, shift differentials, incentives and commissions |
| Payroll taxes | Employer share of Social Security and Medicare (7.65% combined), plus federal and state unemployment taxes |
| Benefits | Health insurance, retirement contributions, paid time off |
| Recruiting | Job ads, recruiter time, background checks, assessments |
| Training | Trainer time plus weeks of paid but unproductive new-hire time |
| Attrition | Repeating recruiting and training for every agent who leaves |
| Supervision and support | Team leads, QA analysts, workforce planners, trainers and managers |
| Technology | Telephony, ACD or dialer, CRM, recording, QA and WFM software, headsets, computers |
| Facilities or remote setup | Seats, rent, utilities, internet stipends, equipment shipping |
| Compliance and security | DNC scrubbing tools, consent management, audits, security tooling |

### Adjust for shrinkage

Shrinkage is the share of paid hours when agents are not available to handle contacts: breaks, meetings, coaching, training, paid time off and absenteeism. As a simple illustration, if an agent is paid for 2,080 hours a year and your shrinkage is 30%, only about 1,456 of those hours are productive. Divide total annual cost by productive hours, not paid hours, to get your true in-house cost per productive hour.

### Apply the same scrutiny to the vendor

If you pay a vendor for logged-in time, ask what portion of that time is productive. Add setup costs spread over the contract term, technology fees, your own team's vendor-management time and any minimums you are unlikely to use. Then compare cost per productive hour, or better, cost per outcome: cost per resolved contact, cost per qualified lead or cost per sale.

Outsourcing is not always cheaper per hour, particularly against a small, stable and highly specialized in-house team. It tends to win on flexibility: scaling for seasonality, covering nights and weekends, adding languages, and avoiding the fixed cost of hiring, training and supervising a team you may not need year-round.

## How to get an accurate call center quote

Vendors can only price what they understand. The more operating data you share, the less padding a quote needs and the fewer surprises you will see later.

1. **Share historical volume.** Calls by day and by 30-minute interval, seasonality and growth forecasts. For outbound, share list sizes, lead flow and contact rates if you know them.
2. **Share handle times.** Average handle time by call type, including after-call work.
3. **Define the scope.** Call types, channels (voice, SMS, email, chat), languages, hours of coverage and escalation paths.
4. **State your targets.** Service level, abandonment, quality, conversion or cost-per-outcome goals.
5. **Clarify the technology.** Will agents work in your CRM and phone system, or the vendor's? Which integrations are required?
6. **List compliance requirements.** Payment card handling, protected health information, consent capture, recording disclosures and state registration.
7. **Ask for a standardized price sheet.** Have every vendor break out hourly or unit rates, setup, training, technology, management, minimums and term so you can compare line by line.
8. **Price a pilot separately.** A defined pilot with written success criteria shows real performance before you commit to a longer term.

When we scope a program, we start from the same inputs, because a quote built on real volumes and handle times is the only kind worth comparing.

## The bottom line on call center outsourcing cost

The cheapest hourly rate rarely produces the lowest cost per result. Start from the outcome you are buying (resolved calls, qualified leads, booked appointments or sales), work backward to the staffing and pricing model that fits, and insist on a quote that shows every line item. Compare outsourced call center pricing on that basis and the right choice is usually clear.`,
    relatedServices: [
      "inbound-call-center",
      "outbound-call-center",
      "customer-service",
    ],
    faqs: [
      {
        q: "How much does it cost to outsource a call center?",
        a: "Costs depend mainly on location, complexity and pricing model. Typical market ranges for dedicated agents run roughly $25–$45 per hour onshore in the U.S., $8–$18 nearshore in Latin America and $6–$14 offshore in the Philippines. Add setup, training, technology and any monthly minimums to estimate the true total, and compare vendors on cost per outcome rather than hourly rate alone.",
      },
      {
        q: "Is it cheaper to outsource a call center or keep it in-house?",
        a: "Outsourcing is often cheaper once you count the fully loaded cost of in-house agents, including payroll taxes, benefits, recruiting, training, attrition, supervision, technology and facilities, divided by productive rather than paid hours. A small, stable in-house team doing specialized work can still compete. Outsourcing tends to win when you need flexibility, extended hours, extra languages or fast scaling.",
      },
      {
        q: "What is the most common call center pricing model?",
        a: "Per agent hour is the most common model for dedicated inbound and outbound programs because it is transparent and easy to scale. Shared-agent services such as answering and overflow are usually priced per minute or per call, while lead generation and appointment setting programs often use per-outcome or hybrid pricing that ties part of the fee to results.",
      },
      {
        q: "What hidden fees should I ask a call center vendor about?",
        a: "Ask about setup and implementation fees, how initial and replacement training is billed, minimum hours or headcount, technology and telephony charges, separate management or QA fees, overtime and holiday premiums, reporting or integration costs, and early termination or data export fees. Request a standardized price sheet so every line item is visible and comparable across vendors.",
      },
    ],
  },
  {
    slug: "inbound-vs-outbound-call-center",
    title:
      "Inbound vs Outbound Call Center: Differences, Costs and Which You Need",
    metaTitle: "Inbound vs Outbound Call Center: Key Differences",
    metaDescription:
      "Inbound vs outbound call center: a side-by-side table, which one you need, KPIs, TSR and TCPA rules, agent-hour math and per-hour pricing.",
    excerpt:
      "Inbound call centers answer the calls customers make; outbound call centers place calls to leads and customers. This guide compares them side by side, matches each to the situations it fits, and shows how each is priced, staffed, measured and regulated.",
    date: "2026-12-05",
    updated: "2026-12-12",
    category: "Guides",
    primaryKeyword: "inbound vs outbound call center",
    body: `An inbound call center answers calls that customers start; an outbound call center places calls to prospects or customers. Inbound serves existing demand (support, orders, bookings); outbound creates it (sales, follow-up, appointments, renewals). Callbrisk runs both, billed per agent hour: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore (ranges, not a quote).

So the inbound vs outbound call center difference comes down to who dials. That one fact changes the metrics, the staffing method, the technology, the price model and the regulations that apply. In one sentence each:

- **Inbound call center:** a team that answers calls customers or prospects place to your business.
- **Outbound call center:** a team that places calls from your business to leads, prospects or customers.
- **Blended call center:** one team that does both, with incoming calls taking priority and outbound work filling the gaps.

## What is the difference between inbound and outbound call centers?

| Dimension | Inbound call center | Outbound call center |
|---|---|---|
| Who starts the call | The customer or prospect | The agent or a dialer |
| Purpose | Serve and capture demand: support, orders, billing, bookings | Create demand or revenue: sales, lead follow-up, appointments, renewals, surveys |
| What drives volume | Your customers, your marketing and the calendar | Your list size, calling hours and the agent hours you assign |
| Staffing method | Forecast calls by interval and staff to a service-level target | Decide how many agent hours to apply to a list |
| Core technology | IVR, automatic call distribution (ACD), skills-based routing, knowledge base | Dialer (preview, progressive or predictive), list management, CRM |
| Headline metrics | Service level, average speed of answer, abandonment, handle time, first contact resolution | Contact rate, conversion rate, cost per acquisition |
| Agent profile | Patient problem-solvers with deep product knowledge | Resilient, persuasive agents comfortable with rejection |
| Common price models | Per agent hour for dedicated teams; per minute or per call at many answering services | Per agent hour; per lead, appointment or transfer; hybrid |
| Main U.S. rules | Mostly exempt from the Telemarketing Sales Rule, except upsells and some ad categories; recording, payment and privacy rules | Telemarketing Sales Rule, TCPA, Do Not Call registry, calling hours, abandonment limits |

## What does an inbound call center do?

An inbound team waits for demand. Customers call a published number after seeing an ad, getting a bill or hitting a problem, and the phone system routes each call to the next available agent with the right skills. Typical inbound work:

- Customer service and account changes, handled by a [customer service outsourcing](/services/customer-service) team
- Technical support and help desk
- Order taking, reservations and scheduling
- Billing questions and payments
- Answering calls generated by ads, including pay-per-call campaigns
- Overnight, weekend and overflow coverage through [after-hours and overflow call answering](/services/after-hours-overflow)
- Message taking and booking for small offices through a [live answering service](/services/answering-services)

The hard part of inbound is that you do not control when calls arrive. Too few agents and callers wait or hang up; too many and you pay for idle time. Our [inbound call center services](/services/inbound-call-center) page explains how a program is sized and routed.

## What does an outbound call center do?

An outbound team starts the conversation. Agents work through a list of leads, prospects or customers, and each campaign aims at one result. Typical outbound work:

- Calling web leads and inquiries back
- B2B cold calling and [appointment setting](/services/appointment-setting)
- [Lead qualification](/services/lead-qualification) and live transfers to your closers
- Closing sales on the phone through [telesales](/services/telesales)
- Renewals, win-back and [customer retention calls](/services/customer-retention)
- Appointment reminders, surveys and market research

The hard part of outbound is reaching the right person and then converting enough of those conversations to pay for the hours. Contact rates depend on data quality, timing and consent. See our [outbound call center services](/services/outbound-call-center) for how a campaign is scoped and reported.

## Which one do I need: inbound, outbound or blended?

Start from the problem you are trying to fix, not from the label. This table maps common situations to the model that fits and the Callbrisk page that covers it.

| Your situation | Model | Where to start |
|---|---|---|
| Callers wait on hold or hang up at busy times | Inbound | [Inbound call center](/services/inbound-call-center) |
| Existing customers call about orders, accounts or problems | Inbound | [Customer service](/services/customer-service) |
| A small office misses calls and needs messages and bookings | Inbound (answering) | [Answering services](/services/answering-services) |
| Calls go unanswered at night, at weekends or in spikes | Inbound (overflow) | [After-hours and overflow](/services/after-hours-overflow) |
| Web leads sit for hours before anyone calls them | Outbound | [Outbound call center](/services/outbound-call-center) |
| Your sales team needs qualified meetings on its calendar | Outbound | [Appointment setting](/services/appointment-setting) |
| You sell from a list with a script and want calls made at volume | Outbound (telemarketing) | [Telemarketing](/services/telemarketing) |
| Customers cancel or let renewals lapse | Outbound | [Customer retention](/services/customer-retention) |
| Inbound callers could buy more than they called about | Inbound with upsell (telemarketing rules apply to the upsell) | [Upselling and cross-selling](/services/upselling-cross-selling) |
| Inbound volume is uneven and the follow-up work is closely related | Blended | [Inbound](/services/inbound-call-center) plus [outbound](/services/outbound-call-center) |

If two rows describe you, start with the one that loses the most revenue or goodwill today, and measure it for a month before adding the second.

## Can one team handle both inbound and outbound calls?

Yes. A blended call center uses the same agents for both, with routing rules that put incoming calls first and fill idle time with outbound tasks. Blending makes sense when:

- Inbound volume is uneven, leaving agents idle between peaks.
- The outbound work is closely related: callbacks, follow-ups, reminders or leads from campaigns the agents already support.
- The team is small and two dedicated groups would sit half idle.
- Agents already know the product well enough for both kinds of call.

It works poorly when service-level commitments are strict, when the outbound work needs a different skill set (cold B2B prospecting against technical support, say), or when the two sides carry different compliance rules. Keep separate metrics for each work type, and make sure outbound targets never tempt agents to leave inbound callers waiting. Callbrisk's published per-agent-hour ranges apply to inbound and outbound programs alike.

## How is each priced?

Dedicated outsourced programs in both directions are most often billed per agent hour. The differences show up in the alternatives.

| Pricing model | Usually used for | What you pay for | At Callbrisk |
|---|---|---|---|
| Per agent hour, dedicated | Inbound and outbound programs with steady volume | Each productive agent hour on your program | $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore; ranges, not a quote |
| Per agent hour for handle time | Answering and after-hours lines | The time agents spend on your calls | Same hourly ranges; any minimum is set in your proposal |
| Per minute or per call | Many answering services | Each minute or each call answered | Not used for answering lines; Callbrisk bills handle time per agent hour |
| Per qualified lead or appointment | Outbound lead generation and appointment setting | Results that meet criteria agreed before calling starts | Offered; price set in your proposal |
| Pay per call or live transfer | Outbound qualification and pay-per-call campaigns | Live transfers that last past an agreed billable duration | Offered; price set in your proposal |
| Hybrid | Outbound programs that want a shared-risk model | A lower hourly base plus a bonus per agreed result | Offered; base and bonus set in your proposal |

Price within each range depends on delivery location, dedicated or shared agents, coverage hours, script complexity and regulation, lead source quality, integrations and volume commitment. Any setup fee is itemized in the proposal before you commit. Our [call center pricing page](/pricing) explains each model, and the [call center outsourcing cost guide](/blog/call-center-outsourcing-cost) compares it with in-house cost.

## How many agent hours will I need?

Both directions end in the same unit, agent hours, but you get there differently. The inputs below are placeholders chosen to show the arithmetic. They are not benchmarks or Callbrisk results; use your own call data, or a pilot, to replace them.

### Inbound: from call volume to hours

1. **Workload hours = calls × average handle time.** 1,000 calls a week × 6 minutes ÷ 60 = 100 hours of talk, hold and after-call work.
2. **Staffed hours = workload hours ÷ occupancy.** Agents cannot be on calls 100% of the time without long queues. At a planning occupancy of 80%, 100 ÷ 0.80 = 125 staffed hours a week.
3. **Price the hours.** 125 × $25–$45 = $3,125–$5,625 a week onshore; 125 × $8–$18 = $1,000–$2,250 nearshore; 125 × $6–$14 = $750–$1,750 offshore.

On a line billed for handle time only, as Callbrisk's answering lines are, the basis is the 100 workload hours: $2,500–$4,500 a week onshore. For a dedicated team, ask whether the quote counts scheduled hours or productive hours; the proposal fixes how productive time is counted.

The occupancy shortcut is a first estimate. Staffing to a target such as 80% of calls answered in 20 seconds is done interval by interval with an Erlang C model, and small teams usually need lower occupancy, so more hours, to hit the same target.

### Outbound: from a result target to hours

1. **Conversations needed = target results ÷ conversion rate.** 20 appointments a week at 10% of conversations = 200 conversations.
2. **Dials needed = conversations ÷ contact rate.** At 10% of dials reaching the right person, 200 ÷ 0.10 = 2,000 dials.
3. **Agent hours = dials ÷ dials per agent hour.** At 25 dials an hour, 2,000 ÷ 25 = 80 hours a week.
4. **Price the hours and divide by results.** 80 × $25–$45 = $2,000–$3,600 a week onshore, or $100–$180 per appointment (÷ 20). The same hours cost $640–$1,440 nearshore and $480–$1,120 offshore.

Contact rate is the input that moves most, and it depends on your list. A pilot on your own data gives the real figure. Calling windows also cap outbound hours, because telemarketing calls to homes are limited to 8 a.m.–9 p.m. at the called person's location.

## Which metrics does each type track?

| Metric | Type | How it is calculated |
|---|---|---|
| Service level | Inbound | Calls answered within a target time ÷ calls offered |
| Average speed of answer | Inbound | Total wait time ÷ calls answered |
| Abandonment rate | Inbound | Callers who hang up before reaching an agent ÷ calls offered |
| Average handle time | Both | (Talk + hold + after-call work) ÷ calls handled |
| First contact resolution | Inbound | Issues resolved without a repeat contact ÷ issues handled |
| Customer satisfaction (CSAT) | Inbound | Positive survey responses ÷ total responses |
| Contact rate | Outbound | Dials that reach a live person ÷ dials; right-party contact counts only the person you meant to reach |
| Conversion rate | Outbound | Target results (sales, appointments, qualified leads) ÷ contacts |
| Cost per acquisition | Outbound | Program cost ÷ results |
| Show rate | Outbound | Appointments held ÷ appointments booked |
| Dialer abandonment | Outbound | Answered calls not connected to an agent within 2 seconds ÷ calls answered by a person |

Inbound teams are judged on how well they meet demand, outbound teams on how efficiently they create it. Dialer abandonment is a compliance measure as well as a quality one: to stay inside the Telemarketing Sales Rule's safe harbor, it must not exceed 3% of person-answered calls, counted per campaign, or per 30-day block when a campaign runs longer ([16 CFR 310.4(b)(4)](https://www.ecfr.gov/current/title-16/part-310/section-310.4)).

## Which compliance rules apply to each?

Outbound calling carries more regulatory exposure because the business starts the contact. What follows summarizes the federal rules as published on eCFR on 12 December 2026; it is general information, not legal advice, and state laws can add to it.

### Outbound: Telemarketing Sales Rule, TCPA and Do Not Call

- **National Do Not Call Registry.** The FTC's Telemarketing Sales Rule (TSR) bars outbound sales calls to registered numbers unless the seller can show a written agreement signed by that person or an established business relationship, and it bars calls to anyone who has asked that seller not to call ([16 CFR 310.4(b)(1)(iii)](https://www.ecfr.gov/current/title-16/part-310/section-310.4)). The FCC's TCPA rules contain a parallel registry ban for residential subscribers ([47 CFR 64.1200(c)(2)](https://www.ecfr.gov/current/title-47/part-64/section-64.1200)).
- **Calling hours.** Telemarketing calls to a person's home must fall between 8 a.m. and 9 p.m. local time where that person is; the TSR allows other times only with the person's prior consent ([16 CFR 310.4(c)](https://www.ecfr.gov/current/title-16/part-310/section-310.4); [47 CFR 64.1200(c)(1)](https://www.ecfr.gov/current/title-47/part-64/section-64.1200)).
- **Consent for autodialed or prerecorded calls.** Telemarketing to cell phones by autodialer, or using artificial or prerecorded voices, requires the called person's prior express written consent, under [47 CFR 64.1200(a)(2)](https://www.ecfr.gov/current/title-47/part-64/section-64.1200).
- **Abandonment.** A call is abandoned if no agent connects within 2 seconds of the greeting. Besides the 3% cap, the safe harbor requires letting a call ring 15 seconds or four rings, playing a recording that gives the seller's name and phone number when no agent is free, and keeping records that show compliance ([16 CFR 310.4(b)(4)](https://www.ecfr.gov/current/title-16/part-310/section-310.4)).
- **Disclosures and caller ID.** Agents must promptly disclose the seller's identity, that the purpose is to sell, and what kind of product or service is offered, and the call must transmit a caller ID number ([16 CFR 310.4(d) and (a)(8)](https://www.ecfr.gov/current/title-16/part-310/section-310.4)).
- **Business-to-business calls.** Most calls to businesses are exempt from the TSR, but since the 2024 amendments the rule's bans on misrepresentation still apply to them ([16 CFR 310.6(b)(7)](https://www.ecfr.gov/current/title-16/part-310/section-310.6)).

### Inbound: mostly exempt, with exceptions

- **Customer-initiated calls.** Calls a customer starts that were not prompted by a solicitation are exempt from the TSR ([16 CFR 310.6(b)(4)](https://www.ecfr.gov/current/title-16/part-310/section-310.6)).
- **Calls answering an ad.** Calls responding to an ad in any medium other than direct mail are exempt too, except where the ad offers, among other listed categories, investment opportunities, debt relief, technical support or certain business opportunities ([16 CFR 310.6(b)(5)](https://www.ecfr.gov/current/title-16/part-310/section-310.6)). Calls answering direct mail are exempt only if the mail piece made the required disclosures ([16 CFR 310.6(b)(6)](https://www.ecfr.gov/current/title-16/part-310/section-310.6)).
- **Upsells are not exempt.** None of those exemptions covers an upsell made on the call. The TSR treats an upsell as a separate telemarketing transaction ([16 CFR 310.2](https://www.ecfr.gov/current/title-16/part-310/section-310.2)), so the agent must make the TSR's sales disclosures for it (for an upsell by the same seller, only what differs from the first sale) ([16 CFR 310.4(d)](https://www.ecfr.gov/current/title-16/part-310/section-310.4)).
- **Callbacks are outbound.** If an agent calls an inbound caller back later to sell, that is an outbound call and the outbound rules apply.
- **Recording, payments and private data.** Some states require every party's consent to record, so many operations announce recording on every call. Taking card payments brings PCI DSS into scope, and handling health or financial information can bring HIPAA or GLBA obligations, depending on who the client is.

Industry rules sit on top of both, such as CMS marketing rules for Medicare plans and the FDCPA for debt collection. Our [compliance page](/compliance) describes how Callbrisk approaches these rules.

## What are inbound and outbound telemarketing?

The TSR defines telemarketing as a "plan, program, or campaign" run by telephone to get people to buy goods or services or give to charity ([16 CFR 310.2](https://www.ecfr.gov/current/title-16/part-310/section-310.2)). That covers both directions:

- **Outbound telemarketing:** agents call people on a list to sell, book or qualify. This is what most people mean by telemarketing, and it carries the Do Not Call, calling-hour, consent and disclosure rules above. See our [telemarketing services](/services/telemarketing) page.
- **Inbound telemarketing:** agents answer calls generated by ads, mailers or a website and then sell, take the order or book the next step. Most of these calls are exempt from the TSR, but upsells, callbacks and ads for the categories listed above are not.

Telesales is the closing end of either: an agent who finishes the sale on the call, whoever dialed.

## What do inbound and outbound mean in BPO?

In business process outsourcing (BPO), a "process" or "account" is one client program, so an **inbound process** is a program where outsourced agents handle contacts the client's customers start: calls, and often chat and email. An **outbound process** is a program where the agents start the contact: sales, lead generation, collections, surveys or retention calls. Job listings use the same terms to describe what an agent will do all day. Callbrisk is a BPO in this sense: an outsourced call center that runs inbound and outbound programs, billed per agent hour.

## What should I ask before outsourcing either?

For an inbound program:

- How do you forecast and schedule against my call volume by interval, and how fast can you add agents for a seasonal peak?
- How are overflow and after-hours calls handled, and who updates agents when my knowledge base changes?
- Will I see service level and first contact resolution by interval, not just monthly averages?

For an outbound program:

- How are lists loaded, scrubbed against Do Not Call lists and recycled, and how is consent recorded?
- Which dialer mode will my campaign use, and how is the abandonment rate kept within the safe harbor?
- Which number shows on caller ID, and how is it registered?
- Will reporting connect activity to results: contacts, conversions and cost per result by list source?

For both: listen to recorded calls before signing, agree metric definitions in writing, and start with a pilot whose length, volume, measures and price are set up front. Our [guide to choosing a call center outsourcing company](/blog/how-to-choose-call-center-outsourcing-company) covers vendor selection in more depth.

## Sources

Read 12 December 2026.

- Telemarketing Sales Rule, [16 CFR part 310](https://www.ecfr.gov/current/title-16/part-310) on eCFR (current through 9 December 2026): definitions in [310.2](https://www.ecfr.gov/current/title-16/part-310/section-310.2), abusive practices, Do Not Call, abandonment and calling hours in [310.4](https://www.ecfr.gov/current/title-16/part-310/section-310.4), exemptions in [310.6](https://www.ecfr.gov/current/title-16/part-310/section-310.6).
- FCC TCPA rules, [47 CFR 64.1200](https://www.ecfr.gov/current/title-47/part-64/section-64.1200) on eCFR: consent for autodialed and prerecorded calls, calling hours and the national do-not-call registry.
- Callbrisk, [pricing](/pricing).`,
    relatedServices: [
      "inbound-call-center",
      "outbound-call-center",
      "telemarketing",
    ],
    faqs: [
      {
        q: "What is the main difference between inbound and outbound call centers?",
        a: "Who starts the call. An inbound call center answers calls customers place, usually for support, orders, billing or bookings, and is measured on service level, handle time and resolution. An outbound call center places calls to leads or customers for sales, appointments, renewals or surveys, and is measured on contact rate, conversion and cost per result.",
      },
      {
        q: "Which is better, inbound or outbound call center services?",
        a: "Neither is better in general because they solve different problems. Inbound captures and serves demand that already exists, so it fits support, ordering and ad response. Outbound creates new conversations, so it fits lead follow-up, sales, appointment setting and retention. Many businesses use both, starting with whichever gap costs them the most revenue or goodwill today.",
      },
      {
        q: "How much does an inbound or outbound call center cost?",
        a: "Dedicated outsourced programs in both directions are most often billed per agent hour. Callbrisk's published ranges are $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore per agent hour; these are ranges, not a quote, and the exact rate is set in a written proposal. Outbound programs can also be priced per qualified lead, appointment or transfer, or as a hybrid.",
      },
      {
        q: "Do Do Not Call rules apply to inbound calls?",
        a: "No. The Do Not Call rules restrict calls a seller places, not calls a customer makes. Other Telemarketing Sales Rule duties can still apply on an inbound call: its exemptions for customer-initiated calls do not cover upsells made on them, or calls answering ads for investment, debt relief, technical support, certain business opportunities and other listed categories. A callback you place later is an outbound call, so the Do Not Call rules apply to it.",
      },
    ],
  },
  {
    slug: "what-is-pay-per-call",
    title: "What Is Pay Per Call? How Pay-Per-Call Leads Work and What They Cost",
    metaTitle: "What Is Pay Per Call? Costs, Contracts and Rules",
    metaDescription:
      "Pay per call explained: how calls become billable, published price ranges, cost-per-sale math, a buyer's contract checklist, fraud signals and TSR/TCPA rules.",
    excerpt:
      "Pay per call means paying for qualified inbound phone calls instead of clicks or form leads. This buyer's guide covers how calls become billable, what they cost per sale, what to put in the contract, which fraud signals to watch and which federal rules apply.",
    date: "2026-12-05",
    updated: "2026-12-13",
    category: "Lead Generation",
    primaryKeyword: "pay per call",
    body: `Pay per call is a form of performance marketing where a business pays for each qualified inbound phone call, not each click or form lead. A call becomes billable when it meets written rules, usually a minimum connected duration, approved area and hours, and a new caller. Callbrisk is a call center whose agents can answer and qualify those calls.

The business that pays is the buyer, or advertiser. The calls come from publishers (affiliates who run the ads), often through a network that routes calls and settles payment. This guide is written for buyers: how a pay-per-call campaign works, what makes a call billable, what calls cost per sale, what to put in the contract, which fraud signals to watch and which federal rules apply.

## How does pay per call work?

A typical campaign has four parties:

| Party | Role | How it gets paid |
|---|---|---|
| Buyer (advertiser) | The business that wants the calls: an insurance agency, a law firm, a home services company, a debt relief provider. Sets the rules and answers the calls | Pays a price per billable call |
| Publisher (affiliate) | Generates calls with search, social, display, TV, radio, direct mail, websites or comparison content, each showing a tracking number | Earns a payout per billable call |
| Network | Recruits publishers, assigns tracking numbers, routes calls, enforces caps and handles payment both ways. Some buyers work with publishers directly instead | Keeps the difference between the buyer's price and the publisher's payout |
| Call tracking platform | Issues the numbers, records and routes calls, applies IVR filters, measures duration and can run real-time bidding between buyers | Software fees |

The price you pay and the payout a publisher earns are different numbers. A network's margin sits between them, so a publisher's advertised payout tells you little about your cost.

### The life of a pay-per-call lead

1. A consumer sees an ad or listing and calls the number on it.
2. The tracking platform attributes the call to its source and checks the caller ID against duplicates and blocked numbers.
3. An IVR may ask qualifying questions: zip code, age range, homeownership, whether the caller already has a policy or an attorney.
4. Calls that pass route to a buyer whose hours, area and caps match. Real-time bidding, where offered, lets several buyers bid for the call before it connects.
5. The call connects. If it lasts past the billable duration, the buyer is charged.
6. The buyer reports outcomes back by source, so weak sources can be cut.

## Is pay per call the same as a 900 number?

No. In federal rules, "pay-per-call services" means something else: services on a 900 number where the caller pays a per-call or per-time-interval charge greater than, or on top of, the charge for carrying the call ([47 CFR 64.1501(a)](https://www.ecfr.gov/current/title-47/part-64/section-64.1501)). The FTC's 900-number rule, [16 CFR part 308](https://www.ecfr.gov/current/title-16/part-308), takes its definition from the same statute, 47 U.S.C. 228. In pay-per-call marketing the caller dials a free or ordinary number and the business receiving the call pays. If you were searching for premium-rate information lines, those rules are the place to start; the rest of this guide is about the advertising model.

## How do you get a pay per call number?

As a buyer you usually do not need one. The publisher or network shows its own tracking number in the ad and forwards each call to the destination number you give it, so the call arrives on your existing line or call center queue.

If you run your own call ads, a call tracking platform issues local or toll-free tracking numbers. Invoca describes two methods: a unique tracking phone number assigned to each publisher or campaign, and dynamic tracking numbers that a code snippet on a landing page swaps in per visitor to capture the source, campaign and keyword ([Invoca](https://invoca.com/blog/pay-per-call-11-common-questions-answered), read 13 Dec 2026). Static numbers suit print, radio and TV; dynamic numbers suit websites.

## What makes a call billable?

The billable duration, often called the buffer, is the minimum call length that makes a call payable. It filters out misdials and hang-ups: a 10-second call rarely reaches a conversation, while a caller who stays on for a couple of minutes usually has. Buffers vary by vertical and offer. Simple offers qualify quickly and can use shorter buffers; offers that take longer to qualify need longer ones.

Duration is only one clause. Invoca notes that a call nobody answers is often billable too, even when it falls short of the duration requirement ([Invoca](https://invoca.com/blog/pay-per-call-11-common-questions-answered), read 13 Dec 2026), so read every billing term before the first call routes.

### Pay-per-call contract checklist

| Term | What to pin down in writing | Why it matters |
|---|---|---|
| Clock start | Does duration count from when a person answers, or from connection, including IVR and hold time? | Counting IVR and hold time can make calls billable that never reached a conversation |
| Billable duration | The buffer in seconds, per campaign or per call type | Too short and you pay for hang-ups; too long and good publishers leave |
| Unanswered and abandoned calls | Whether calls you miss, or that ring out after hours, are billed | You may pay for calls your team never took |
| Duplicate window | How many days before the same caller is billable again, and whether it applies across all sources | Without it, one consumer can be billed several times |
| Geography | Whether area is judged by caller number, IVR zip code or agent confirmation | Out-of-area calls are a common dispute |
| Hours, caps and concurrency | Time zones, daily and hourly caps, how many calls at once | Calls routed when you are closed or full should not bill |
| Returns and disputes | Which reasons qualify (wrong number, existing customer, out of area, fraud), the evidence required and the deadline | A 48-hour dispute window is worthless if you review recordings weekly |
| Recording access | Who records, how long recordings are kept, whether you can play any billed call | Recordings settle disputes and expose bad sources |
| Source transparency | Sub-ID or source reporting, and approval of every ad, script and landing page | You cannot cut a bad source you cannot see |
| Consent records | For any texts, prerecorded or autodialed calls that prompted the inbound call, the consent wording, date, number and the seller it names | The FCC's consent definition names the seller (see the rules section below) |
| Caller data | Whether the publisher or network may sell the same caller to another buyer | Determines whether the call is really exclusive |
| Price changes and payment | Notice period for price changes, invoicing, minimums | Avoids surprises when a campaign scales |

## How much does a pay-per-call lead cost?

There is no public price list, and prices vary by vertical, geography, buffer length and exclusivity. CallScaler, a call tracking vendor, publishes example ranges per call in its guide to pay per call ([CallScaler](https://callscaler.com/blog/what-is-pay-per-call), dated 5 January 2026, read 13 Dec 2026):

| Vertical (CallScaler's grouping) | Published example range per call |
|---|---|
| Home services (e.g. HVAC, plumbing, roofing, pest control) | $30–75 |
| Insurance | $20–150 |
| Automotive | $25–100 |
| Financial services | $40–200 |
| Healthcare | $50–200 |
| Legal | $100–500+ |

These are a vendor's examples with no stated method, not audited market data. Treat them as a sense of scale and price from your own numbers.

### From price per call to cost per sale

The number that matters is cost per sale, and it depends on three inputs: the price per billable call, the share of billable calls that close, and the cost of answering every routed call, billable or not. The figures below are placeholders chosen to show the arithmetic, not market data or Callbrisk results. The answering cost uses $30 per agent hour, a placeholder inside Callbrisk's published $25–$45 onshore range.

| Step | A: baseline | B: lower close rate | C: pricier calls, better close |
|---|---|---|---|
| Calls routed to you in a month | 200 | 200 | 200 |
| Share that pass the billable rules | 70% | 70% | 70% |
| Billable calls | 140 | 140 | 140 |
| Price per billable call | $40 | $40 | $80 |
| Call spend | $5,600 | $5,600 | $11,200 |
| Answering: 200 calls × 12 min = 40 agent hours × $30 | $1,200 | $1,200 | $1,200 |
| Close rate on billable calls | 25% | 10% | 20% |
| Sales | 35 | 14 | 28 |
| **Cost per sale** (total ÷ sales) | **$194** | **$486** | **$443** |

Three lessons from the table:

- **Close rate moves cost per sale more than price.** Dropping the close rate from 25% to 10% (A to B) makes each sale 2.5 times as expensive at the same price per call.
- **Cheap calls are not cheap sales.** C pays twice A's price per call yet costs less per sale than B, because more of its callers buy.
- **Unbilled calls still cost money.** Your team answers the 60 calls that never bill, so answering cost belongs in the total. The 40 hours here are handle time only; a dedicated team is staffed for the hours calls may arrive, which adds hours.

To find the most you can pay per call, work backwards: **maximum price per billable call = target cost per sale × close rate − answering cost per billable call.** With a $300 target, a 20% close rate and answering at $1,200 ÷ 140 ≈ $8.57 per billable call: $300 × 0.20 − $8.57 ≈ $51.

## Pay per call vs pay per lead vs live transfer vs an hourly calling team

| Model | What you pay for | Who reaches the consumer | Main risk | Fits when |
|---|---|---|---|---|
| Pay per click (your own call ads) | Each ad click or call from your ad | The consumer calls you | You carry all media risk | You can manage ads and answer every call |
| Pay per lead | Contact records, usually from web forms, often shared | Your team calls the lead | Stale or shared leads, low contact rates, consent quality | You have callers with time to work leads fast |
| Pay per call | Inbound calls past a billable duration | The consumer calls in | Low-quality or fraudulent traffic | Your product sells on the phone and you can answer live |
| Live transfer | A prospect qualified by an agent and connected to you live | A qualifying agent, then your closer | Over-promised qualification | Your closers are expensive and need screened conversations |
| Hourly calling team | Agent hours spent on your program | Agents you direct, inbound or outbound | Paying for hours that do not convert | You already have the leads or calls and need people to work them |

Pay per lead gives volume at a low unit price but leaves reaching and qualifying each lead to you. Pay per call removes the contact problem. [Live transfers](/services/live-transfers) add a human screen before your closer picks up. An hourly team, such as a Callbrisk [inbound call center](/services/inbound-call-center) program, prices the people rather than the result. Compare all of them on cost per sale or signed case, never on cost per unit.

## Which industries use pay per call?

Pay per call works where a phone conversation is a natural step in buying, a customer is worth a lot and the buyer can answer in real time:

- **Insurance.** Medicare, ACA health, final expense, auto, home and life, where licensed agents can quote and often enroll on the first call.
- **Home services.** HVAC, plumbing, roofing, water damage and pest control, where an urgent problem makes callers want a provider now.
- **Legal.** Personal injury, workers' compensation, mass tort and other case types where intake can screen a case quickly.
- **Debt and financial services.** Debt settlement, tax resolution and personal loans, which carry the extra rules covered below.

It is a weaker fit when the product is low-value, when buyers mostly self-serve online, or when you cannot staff phones during the hours traffic runs.

## How do you spot pay-per-call fraud?

Publishers are paid per billable call, so some traffic is built to look billable. Read your call log by source:

| Signal in your call log | What it can mean | Control |
|---|---|---|
| Many calls end a few seconds after the billable duration | Callers prompted or held to cross the buffer | Plot duration by source; review recordings near the threshold; pay on outcome for that source |
| The same caller ID across days or sources | Repeat callers or recycled traffic | One duplicate window across every source |
| Callers who do not know what they called about, or mention a different offer or a "government program" | Misleading ads | Approve every ad and page; code dispositions; cut the source |
| Calls from area codes or zip codes outside your area | Out-of-area traffic | Filter on caller location and IVR zip; dispute in the return window |
| Silence, recorded audio, or identical IVR inputs across calls | Automated calls | IVR challenge question, line-type checks, recording review |
| A high billable rate with a near-zero close rate | Traffic tuned to the billing rule, not the buyer | Cap the source, then cut it |
| Calls billed while you were closed or at cap | Routing set wrong | Hours and caps in the contract; credit for out-of-hours calls |

Start new sources with daily caps and raise them only as recordings and sales data prove quality. For how to screen a caller once connected, see the [lead qualification process](/blog/lead-qualification-process).

## Which federal rules apply to pay-per-call campaigns?

A consumer dials in, but that does not take a campaign outside telemarketing law. What follows summarizes federal rules as published on eCFR on 13 December 2026. It is general information, not legal advice; state laws can add to it, and your counsel should review your campaign.

### Telemarketing Sales Rule: most ad calls are exempt, some are not

- **Calls answering an ad.** Calls a consumer places in response to an ad in any medium other than direct mail are exempt from most of the TSR. The exemption does not reach ads for investment opportunities, debt relief, technical support, certain business opportunities or other listed categories; it never covers upsells made on the call; and the rule's bans on remotely created payment orders and cash-to-cash money transfers still apply ([16 CFR 310.6(b)(5)](https://www.ecfr.gov/current/title-16/part-310/section-310.6)).
- **Debt relief fees.** On calls the rule covers, a debt relief seller may not request or receive a fee until, among other conditions, at least one debt has been settled or otherwise changed under an agreement the customer signed and the customer has made at least one payment under it ([16 CFR 310.4(a)(5)](https://www.ecfr.gov/current/title-16/part-310/section-310.4)).
- **Records.** For covered calls, sellers and telemarketers must keep a record of each telemarketing call placed or received, including the numbers, date, time, duration and disposition, and where a transferred call went, for five years ([16 CFR 310.5(a)(2)](https://www.ecfr.gov/current/title-16/part-310/section-310.5)).
- **Everyone in the chain.** Substantially helping a seller or telemarketer is itself a violation when the helper knows, or deliberately avoids learning, that the seller or telemarketer is breaking the rule's bans on deceptive or abusive practices ([16 CFR 310.3(b)](https://www.ecfr.gov/current/title-16/part-310/section-310.3)). Ask how every call was generated.

### TCPA: the outreach that produced the call, and callbacks

- **Consent for outreach.** Prerecorded marketing calls, and marketing calls or texts to a cell phone from an autodialer, need the recipient's prior express written consent, which [47 CFR 64.1200(a)(2)-(3)](https://www.ecfr.gov/current/title-47/part-64/section-64.1200) requires. That consent has to be written and signed by the consumer, name the number, and clearly authorize the seller to make those calls, where "seller" means the company the calls are made for (64.1200(f)(9)-(10)). If a publisher texted or called consumers to prompt the inbound call, ask for that record.
- **One-to-one consent.** In [Insurance Marketing Coalition v. FCC](https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf) (January 24, 2025), the Eleventh Circuit struck down the FCC's "one-to-one" consent requirement, and the current 64.1200(f)(9) has no one-to-one wording.
- **Callbacks are outbound.** Calling back a caller who hung up is an outbound sales call, so the Do Not Call rules, and their exceptions such as a recent inquiry, apply ([16 CFR 310.4(b)(1)(iii)(B)](https://www.ecfr.gov/current/title-16/part-310/section-310.4); [47 CFR 64.1200(c)(2)](https://www.ecfr.gov/current/title-47/part-64/section-64.1200)), and the window for sales calls to a home opens at 8 a.m. and closes at 9 p.m., in the consumer's own time zone ([47 CFR 64.1200(c)(1)](https://www.ecfr.gov/current/title-47/part-64/section-64.1200)).

### Medicare Advantage calls

Medicare Advantage plans must make third-party marketing organizations (TPMOs) record every marketing and sales call from start to finish and retain the recordings for at least six years. A TPMO generating leads must also, where it applies, tell the beneficiary that the transfer is to a licensed agent who can enroll the beneficiary in a new plan. Both duties are in [42 CFR 422.2274(g)](https://www.ecfr.gov/current/title-42/part-422/section-422.2274). If you buy Medicare calls, ask how the publisher and network meet those terms.

Our [compliance page](/compliance) explains how Callbrisk approaches calling rules.

## How do you launch a pay-per-call campaign as a buyer?

1. **Define a qualified call.** Area, hours, caller criteria, buffer, duplicate window and return policy, using the checklist above.
2. **Set your maximum price.** Work backwards from your target cost per sale and close rate, as in the formula above.
3. **Make sure every call is answered.** Missed calls waste spend, may still bill and annoy publishers. Staff the hours you buy, or add an [after-hours and overflow team](/services/after-hours-overflow).
4. **Start small.** Test a few sources with daily caps and review recordings before raising them.
5. **Track to revenue.** Measure cost per sale, case or policy by source, not cost per call.
6. **Review weekly.** Adjust the buffer, IVR questions, hours and sources from recordings and sales data.

### Where Callbrisk fits

Callbrisk is an outsourced inbound and outbound call center. Its agents can answer the calls a campaign sends you, screen callers against your criteria, then transfer them to your closers or book the next step. Programs are priced per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore (ranges, not a quote; the exact price is set in a written proposal). The [pricing page](/pricing) also lists pay-per-call and live transfers billed past a billable duration as models to ask about; any price per call or threshold would be set in your proposal. See [how Callbrisk handles pay-per-call programs](/services/pay-per-call), or [tell us about your campaign](/contact).

## Sources

Read 13 December 2026.

- FTC Telemarketing Sales Rule, [16 CFR part 310](https://www.ecfr.gov/current/title-16/part-310) on eCFR (current through 10 December 2026): assisting and facilitating in [310.3(b)](https://www.ecfr.gov/current/title-16/part-310/section-310.3), debt relief fees, Do Not Call and calling hours in [310.4](https://www.ecfr.gov/current/title-16/part-310/section-310.4), recordkeeping in [310.5](https://www.ecfr.gov/current/title-16/part-310/section-310.5), exemptions in [310.6](https://www.ecfr.gov/current/title-16/part-310/section-310.6).
- FCC TCPA rules, [47 CFR 64.1200](https://www.ecfr.gov/current/title-47/part-64/section-64.1200), and the 900-number definition in [47 CFR 64.1501](https://www.ecfr.gov/current/title-47/part-64/section-64.1501), on eCFR.
- FTC 900-number rule, [16 CFR part 308](https://www.ecfr.gov/current/title-16/part-308), on eCFR.
- CMS Medicare Advantage marketing rules, [42 CFR 422.2274](https://www.ecfr.gov/current/title-42/part-422/section-422.2274), on eCFR.
- Eleventh Circuit, [Insurance Marketing Coalition v. FCC](https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf), No. 24-10277 (January 24, 2025).
- Invoca, [Pay-Per-Call: 14 Common Questions Answered](https://invoca.com/blog/pay-per-call-11-common-questions-answered) (June 10, 2025).
- CallScaler, [What Is Pay-Per-Call?](https://callscaler.com/blog/what-is-pay-per-call) (January 5, 2026).
- Callbrisk, [pricing](/pricing).`,
    relatedServices: ["pay-per-call", "live-transfers", "inbound-call-center"],
    faqs: [
      {
        q: "How does pay per call work?",
        a: "A consumer calls a tracking number shown in an ad or listing. A call tracking platform attributes the call to its source, applies filters such as geography, hours and IVR questions, and routes it to a matching buyer. If the call stays connected past an agreed duration threshold, the buyer pays the network or publisher for that call.",
      },
      {
        q: "What is a good billable duration for pay-per-call leads?",
        a: "There is no single right number. Buffers vary by vertical and offer complexity: simple offers can use shorter durations, while offers that take longer to qualify need longer ones. Clarify whether the clock starts when your agent answers or when the call enters the system, set a duplicate window, and adjust after reviewing recordings and conversion data by source.",
      },
      {
        q: "Is pay per call better than pay per lead?",
        a: "It depends on your sales motion. Pay-per-call leads usually cost more per unit but deliver live, high-intent conversations with no contact problem. Pay-per-lead is cheaper per record, but your team must reach and qualify each lead, and shared leads face competition from other buyers. Compare the two on cost per sale or signed case, not cost per call or per lead.",
      },
      {
        q: "Do pay-per-call campaigns need TCPA compliance?",
        a: "Often, yes. Inbound calls are consumer-initiated, but the marketing that generated them may involve calls or texts that require consent, and callbacks to people who hung up are outbound calls. Buyers should ask how consent was captured and stored, review publisher marketing, follow DNC rules and confirm current requirements with counsel. Industry rules such as CMS Medicare marketing rules can also apply.",
      },
    ],
  },
  {
    slug: "appointment-setting-cost",
    title:
      "Appointment Setting Services Cost: Pricing Models and What Drives Price",
    metaTitle: "Appointment Setting Services Cost: Pricing Guide",
    metaDescription:
      "Appointment setting prices from 10 vendors' own pages as of 24 Dec 2026: per appointment, per seat and retainer, converted to cost per held meeting.",
    excerpt:
      "Published appointment setting prices from 10 vendors' own pricing pages as of 24 December 2026, what each price includes and leaves out, seat and retainer prices converted to cost per held meeting, and the setup fees and minimum terms to ask about.",
    date: "2026-12-05",
    updated: "2026-12-24",
    category: "Pricing",
    primaryKeyword: "appointment setting services cost",
    body: `Appointment setting vendors' own pricing pages, opened on 24 December 2026, price pay-per-appointment B2B programs at $650–$1,500 per qualified meeting, and one managed SDR or campaign pod from $3,500 a month (plus $500 per held meeting) up to $11,950 per four-week engagement. Callbrisk bills per agent hour: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore (ranges, not a quote; exact price in a written proposal). Per-appointment and hybrid prices are also set in the proposal.

Those figures are hard to compare as they stand. One vendor quotes a price per meeting, another a monthly program fee, a third a fee per caller plus a bonus, and each one moves risk between you and the vendor in a different way. The number that matters is your cost per held, qualified appointment. This guide lists what vendors publish, converts seat, retainer and hourly prices into that number with the arithmetic shown, and covers the setup fees, minimum terms and questions that separate a reliable quote from an optimistic one.

## Published appointment setting prices as of 24 December 2026

Each row below was taken from the vendor's own pricing page on 24 December 2026, and the link in the last column is the page it came from. Prices are in US dollars, before tax. Rows are grouped by pricing model; the order is not a ranking. Callbrisk publishes this guide and appears in the last row.

| Vendor | Pricing model | Published price (as of 24 Dec 2026) | What the price includes | What it excludes or adds | Source |
|---|---|---|---|---|---|
| Belkins | Per appointment | From $750 per appointment, plus a $1,500 one-time setup fee; packages start at 10 appointments | Email and LinkedIn outreach run by one specialist, reply handling and booking into your calendar. No-shows and meetings that miss the agreed criteria go back into the package | No cold calling in this product. The setup fee is not refundable, and the package is delivered within six months of launch | [Pay-per-appointment page](https://belkins.io/pay-per-appointment) |
| Insource Leads, Cold Call Program | Per appointment | $650 per standard qualified appointment, plus $695 setup; 30-appointment pilot at $19,500 plus setup | Attended, qualified meetings from U.S.-based SDRs on a cold-call program | Stricter criteria (confirmed timeframe, budget or project) are quoted as add-ons | [Pricing](https://insourceleads.com/pricing) |
| Workava, 100% Performance | Per appointment | $1,500 per qualified attended meeting for the first 10 over the life of the engagement, then $1,000 | No monthly base and no setup fee | The $1,500 rate applies to the first 10 meetings in total, not each month | [Managed outbound pricing](https://workava.com/pricing/managed-outbound) |
| Workava, managed SDR | Per seat plus a fee per meeting | $3,500 a month for 1 SDR plus $500 per qualified attended meeting; $6,500 for 2 SDRs with 3 meetings included; $10,000 for 3 SDRs with 8 included | Recruiting, list building, verified direct-dial data, dialing technology, scripts, daily management and coaching, meeting booking and confirmation | The 4–6+ meetings a month per SDR it quotes are an operating target, not a guarantee | [Managed outbound pricing](https://workava.com/pricing/managed-outbound) |
| CIENCE | Per seat plus fixed monthly fees | $2,000 a month campaign team and $499 a month platform, plus from $1,750 per offshore SDR or $3,500 per U.S. or Europe SDR, per month | Campaign management, a platform with contact data, email and calling (75,000 credits a month), and a setup that builds the target list and four campaigns | A one-time setup fee whose amount is not published, and a bonus on top of the SDR fee once an SDR reaches 60% of a held-meeting target | [Pricing](https://www.cience.com/pricing) |
| Insource Leads, Managed GTM | Per seat (fractional BDR) | $4,950 per service period for the first BDR, labelled a Q4 promotion; $3,500 for each additional BDR; plus $695 setup | U.S.-based fractional BDRs, multichannel outreach, warm-handoff appointments and committed monthly appointment quotas | The length of a service period is not stated next to this price | [Pricing](https://insourceleads.com/pricing) |
| SalesRoads | Per seat, priced by team size | $11,950 per four-week engagement for 1 SDR; $16,750 for 2 SDRs ($8,375 each) | Dedicated SDRs not shared across accounts, a support team, playbook and data operations, work inside your CRM, call recording and coaching | Larger teams cost less per SDR on its scale; no long-term commitment, per the page | [Pricing](https://salesroads.com/pricing/) |
| Abstrakt | Monthly retainer | From $5,000 a month | U.S.-based BDR team, tools and data; phone, email, direct mail and LinkedIn; an appointment number agreed in writing before launch | Add-ons: Inbound SDR at $1,000 a month on a one-year agreement or $1,500 month to month, Brand Boost at $500. Enterprise teams are priced custom | [Outbound BDR](https://www.abstraktmg.com/outbound-bdr/) |
| Callbox | Monthly retainer per campaign pod | $7,667 a month for one pod, labelled an estimate; exact price after a consultation | One SDR plus a team of six, multichannel outreach, contact data, a campaign manager and weekly reporting | Its FAQ puts most programs on a six-month minimum term | [Pricing](https://www.callboxinc.com/lead-generation-pricing/), [FAQ](https://www.callboxinc.com/faqs/) |
| Martal | Monthly retainer (flat fee) | Calculator example: 2 fractional reps for $96,000 in year one, sized for up to 10 qualified leads a month; plans are quoted to your goal | Sales reps, hiring and ramp, an account manager, outbound tools and B2B data | Counts qualified leads, not held meetings; starts with a three-month pilot, then runs monthly | [Pricing](https://martal.ca/pricing/) |
| Leads at Scale | Monthly retainer | Says full-service programs start around $3,000 a month and can run past $10,000, and that its own programs fall in that range | U.S.-based callers; it plans on about one qualified appointment per 100 calls | A range, not a rate card; the price is confirmed in a written proposal | [Pricing](https://leadsatscale.com/pricing) |
| Smith.ai | Inbound calls, per call plus a booking fee | $300 a month for 30 calls ($11.50 per extra call); booking an appointment adds $1.50 per call | Live receptionists answering your inbound calls and booking them onto your calendar | No outbound prospecting | [Plans and pricing](https://smith.ai/pricing) |
| Callbrisk | Per agent hour; per appointment or hybrid on request | $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore per agent hour | Published ranges for the agent's time on your program | Not a quote. Any setup fee is itemized in the proposal, as are per-appointment and hybrid prices, which are not published | [Pricing](/pricing) |

How to read the table:

- **"From" prices are floors.** Belkins, CIENCE and Abstrakt publish starting prices, and Callbox labels its figure an estimate. Treat them as the lowest price you are likely to see, not the likely one.
- **The scope differs from row to row.** Belkins's pay-per-appointment product runs email and LinkedIn only; Insource Leads, Workava and SalesRoads describe calling programs; Martal counts qualified leads rather than meetings; Smith.ai books inbound callers and does no prospecting. A lower price can mean a narrower job.
- **One vendor's pages can disagree.** Callbox's own cost guide, updated 20 October 2026, cites $16,000 to $32,000 a month per pod on a minimum one-quarter contract, against the $7,667 estimate and the six-month FAQ answer. Workava's homepage advertises month-to-month work, while its pricing page sets a three-month initial term that renews in three-month blocks. Ask which figure goes into your contract.
- **Several vendors publish no number.** SalesHive, Leadium, SalesAR and Operatix ask for a call or a budget range instead, so they are not in the table.

## Monthly plans converted to a cost per held meeting

A seat or retainer price only compares with a per-appointment price once it is divided by the meetings it produces. The table assumes 6 or 10 held, qualified meetings in a month. Ten is the median monthly quota for in-house SDRs in The Bridge Group's 2025 research; six stands for a slower month. These are illustrations, not any vendor's forecast or result.

| Vendor and plan | Monthly cost used | At 6 held meetings | At 10 held meetings |
|---|---|---|---|
| Workava, 1 SDR ($3,500 plus $500 a meeting) | $6,500 at 6 meetings; $8,500 at 10 | $1,083.33 | $850.00 |
| CIENCE, 1 offshore SDR, before bonus and setup | $4,249 ($2,000 + $499 + $1,750) | $708.17 | $424.90 |
| CIENCE, 1 U.S. or Europe SDR, before bonus and setup | $5,999 ($2,000 + $499 + $3,500) | $999.83 | $599.90 |
| Abstrakt, starting price | $5,000 | $833.33 | $500.00 |
| Callbox, 1 pod at its estimate | $7,667 | $1,277.83 | $766.70 |
| Martal, calculator example (2 fractional reps) | $8,000 ($96,000 ÷ 12) | $1,333.33 | $800.00 |
| SalesRoads, 1 SDR | $12,945.83 ($11,950 × 13 ÷ 12) | $2,157.64 | $1,294.58 |

For comparison, the per-appointment rows cost $650 (Insource Leads), from $750 (Belkins) and $1,000–$1,500 (Workava) per meeting before setup fees. Insource Leads' Managed GTM row is left out of this table because its service period is not defined next to the price. Callbrisk's hourly ranges are converted the same way in the worked example further down.

### Method and date

- **How vendors were chosen.** The seven vendors in the 11 December 2026 version of this guide were re-read, and further appointment setting companies were found through a web search for appointment setting pricing on 24 December 2026. A vendor is listed only if its own pricing page shows a number.
- **What was excluded.** Vendors with no published figure (SalesHive, Leadium, SalesAR, Operatix); Upcall, whose published price is per lead called rather than per meeting; LinkedIn-only subscriptions; enterprise and custom tiers; and figures from directories, review sites and other vendors' guides, which appear only in the next section.
- **How figures were normalised.** Four-week prices become monthly by multiplying by 13 four-week periods and dividing by 12 months: $11,950 × 13 ÷ 12 = $12,945.83. Seat prices are added to the vendor's fixed monthly fees. Cost per meeting is the monthly cost divided by held meetings: $5,999 ÷ 10 = $599.90. Fees charged per meeting are added before dividing: $3,500 + 6 × $500 = $6,500, and $6,500 ÷ 6 = $1,083.33. Hourly rates are multiplied by 160 hours: 160 × $25 = $4,000, and $4,000 ÷ 10 = $400.
- **Setup fees spread over a package.** Belkins's starter package is 10 × $750 + $1,500 = $9,000, or $900 a meeting. Insource Leads' pilot is $19,500 + $695 = $20,195, or $673.17 a meeting across 30.
- **What the conversions leave out.** Bonuses (CIENCE pays one once an SDR reaches 60% of target, and the target is set per program), setup fees whose amount is not published, data you buy separately and your own team's time.
- **Callbrisk's row** comes only from the published per-agent-hour ranges on [our pricing page](/pricing).
- **Prices change.** This is a snapshot as of 24 December 2026; the previous version was read on 11 December 2026. Check the vendor's page before you buy.

## What published roundups say

Several vendor guides publish general ranges rather than their own rates. They are useful for orientation, not as quotes:

- SalesBread's guide, dated 19 November 2026, puts hourly programs at $16–$50+ an hour, monthly retainers at $3,000–$10,000+, pay per appointment at $100–$500, pay per qualified meeting at $300–$750+, and hybrids at a $2,000–$4,000 base plus $150–$400 per meeting.
- Belkins's guide to pricing models puts a basic retainer at about $2,000 a month and a comprehensive one at $5,000–$10,000, with hourly rates from about $25 for basic work to $60 or more for specialized industries.
- Callbox's guide, citing Hit Rate Solutions (2026), gives $25 to $75 an hour, or $2,000 to $10,000 a month, for hourly and retainer providers.

These guides are written about B2B meetings. If you book consumer appointments, such as in-home estimates or insurance reviews, ask each vendor for its price per held appointment against your lead source, and how it handles consent and Do Not Call rules.

## The four appointment setting pricing models

### Monthly retainer

A fixed monthly fee for a defined program, typically a set number of dedicated callers or SDRs plus management, data, tools and reporting. Retainers are predictable and fund a consistent effort, which suits complex B2B sales with long cycles. The risk sits with you: if the program underperforms, you still pay. Look for clear activity and outcome reporting and a defined review point.

### Per agent hour

You pay for each hour an appointment setter spends on your campaign. Hourly pricing is transparent and easy to scale up or down. Delivery model is a large factor: Callbrisk's published ranges are $25–$45 per agent hour onshore, $8–$18 nearshore and $6–$14 offshore. You carry the performance risk, so you need visibility into activity, conversations and conversion. Our [appointment setting service page](/services/appointment-setting) explains how an hourly program is scoped and reported.

### Pay per appointment

You pay only for appointments that meet an agreed definition. The vendor carries the risk, so the unit price is higher, and per-appointment fees vary widely: relatively modest for warm consumer consultations, and several hundred dollars or more for hard-to-reach enterprise decision-makers. Watch the incentives. A vendor paid per meeting may stretch the definition of "qualified" or chase easy-to-book prospects instead of your best-fit accounts. Solar installers who can buy pre-set appointments face the same trade-off; see [buying appointments vs setting your own](/blog/buying-solar-appointments-vs-setting-your-own) for the cost per kept appointment on each route.

### Hybrid

A lower base fee (retainer or hourly) plus a bonus per qualified or held appointment. Hybrids fund a consistent effort while rewarding results, and they are often the best balance for new or unproven programs.

| Model | How you pay | Who carries the risk | Best for | Watch out for |
|---|---|---|---|---|
| Retainer | Fixed monthly fee | Mostly you | Complex B2B, long-term programs | Paying for activity without results |
| Per agent hour | Each billable hour | You | Flexible or seasonal campaigns, message testing | Low productivity, unclear billable time |
| Pay per appointment | Each appointment that meets criteria | Mostly the vendor | Proven offers with clear criteria | Loose qualification, cherry-picking |
| Hybrid | Base fee plus per-appointment bonus | Shared | New programs, B2B and B2C | More complex reconciliation |

## What drives appointment setting cost

Pricing reflects how much effort it takes to produce one good meeting. These are the biggest drivers.

### ICP difficulty

Booking a meeting with a homeowner who requested a quote is very different from reaching a CFO at a 2,000-person company. Seniority, industry, company size, the size of your addressable market and how often your buyers are pitched all affect how many dials and touches each appointment takes.

### B2B vs B2C

B2C appointment setting, such as in-home consultations for solar, roofing, HVAC, walk-in tubs or home security, or insurance and financial reviews, usually involves warmer leads and faster cycles but demands strict consent and DNC compliance. B2B appointment setting involves colder outreach, gatekeepers, more research per account and fewer, more valuable meetings. Our [B2B appointment setting page](/services/b2b-appointment-setting) covers how meeting criteria and cost per meeting are set for business buyers.

### Data and list quality

Who supplies the data matters. If you provide clean, consented, recently engaged leads, the vendor's job is easier. If the vendor must build lists, verify contacts and source direct dials, expect higher fees or separate data charges. Poor data inflates cost through low contact rates and wasted dials.

### Qualification criteria

The stricter the definition of a qualified appointment (budget confirmed, decision-maker attending, timeline within 90 days, minimum company size), the fewer appointments each hour produces and the more each one costs. Strict criteria usually pay for themselves downstream in higher close rates.

### Show-rate guarantees and replacement policies

Many vendors replace no-shows or unqualified meetings. Guarantees cost money, so they are priced in. Ask whether you are paying for booked meetings or held meetings, and how disputes are resolved.

### Channels and tools

Phone-only programs cost less than multichannel sequences that combine calls, email, SMS and social outreach. Dialers, data enrichment, intent data and sequencing software are either bundled into the price or billed through.

### Agent skill and location

Experienced B2B SDRs who can hold a business conversation with senior buyers cost more than agents booking warm consumer appointments. Onshore, nearshore and offshore teams each fit different audiences and budgets, and many programs pair onshore SDRs for senior B2B targets with nearshore or offshore teams for list research, confirmations and warm consumer appointments.

### Confirmation and calendar management

Reminder calls, rescheduling, calendar coordination across several reps or territories, and pre-meeting briefs add effort but lift show rates.

## How to calculate your real cost per appointment

The only fair way to compare quotes is to translate each one into a cost per held, qualified appointment, and then into a cost per closed deal.

1. **Add up total program cost.** Monthly fees, hourly charges, setup, data and tools.
2. **Divide by held, qualified appointments,** not booked ones.
3. **Apply your downstream rates.** Use your appointment-to-opportunity and opportunity-to-close rates to estimate cost per new customer.
4. **Compare against customer value.** A high per-meeting cost can be excellent when deal sizes are large; a low one can be expensive when meetings rarely close.

A hypothetical example shows why this matters. A program costing $6,000 a month that produces 20 held, qualified meetings costs $300 per meeting. A program costing $4,000 a month that books 30 meetings looks cheaper at about $133 per booking, but if only 15 are held and 8 meet your criteria, the real cost is $500 per qualified, held meeting. Run the math on your own numbers before comparing headline prices.

## Worked example: an hourly rate as a cost per held appointment

Hourly and per-appointment quotes only become comparable once the hourly one is turned into a price per held appointment. Here is that conversion on Callbrisk's published hourly ranges.

**Assumptions (illustrative, not a forecast or a Callbrisk result):**

- One full-time agent for one month: 160 billable hours (40 hours a week for four weeks).
- The agent produces 6, 10 or 20 held, qualified appointments in those 160 hours. For reference, The Bridge Group's 2025 research on in-house B2B SDRs puts the median monthly quota at 10 held meetings, with 60% of reps reaching quota.
- The low and high ends of each published range.

Monthly cost for 160 hours: $4,000–$7,200 onshore ($25–$45), $1,280–$2,880 nearshore ($8–$18) and $960–$2,240 offshore ($6–$14).

| Held appointments in 160 hours | Onshore, $25–$45/hour | Nearshore, $8–$18/hour | Offshore, $6–$14/hour |
|---|---|---|---|
| 6 | $666.67–$1,200.00 | $213.33–$480.00 | $160.00–$373.33 |
| 10 | $400.00–$720.00 | $128.00–$288.00 | $96.00–$224.00 |
| 20 | $200.00–$360.00 | $64.00–$144.00 | $48.00–$112.00 |

Each cell is the monthly cost divided by held appointments. For example, $7,200 ÷ 6 = $1,200.00.

**Compared with a per-appointment quote.** Take Insource Leads' published $650 per attended appointment. The hourly program is cheaper only when it produces more held appointments than its monthly cost divided by $650:

- At $25 an hour: $4,000 ÷ $650 = 6.15, so the hourly program needs 7 or more held appointments in the month to come in under $650 each.
- At $45 an hour: $7,200 ÷ $650 = 11.08, so it needs 12 or more.
- Setup fees count too. Spread over Insource Leads' 30-appointment pilot, the $695 setup fee adds $23.17 per appointment ($695 ÷ 30), for $673.17 in total.

What the arithmetic does not show is who carries the risk. In a slow month the hourly bill stays the same while the per-appointment bill falls. New programs also take time to ramp: The Bridge Group reports an average ramp of 3.0 months for in-house SDRs, and an outsourced team still needs time to learn your market and refine the list. Ask any vendor what output to expect in months one, two and three, and price both models from the same assumptions. Callbrisk's own per-appointment and hybrid prices are not published; ask for them in the same proposal as the hourly rate so you can compare the two models on one page.

## Setup fees, minimums and contract terms

The headline price rarely shows the whole commitment. From the vendor pages in the table, as of 24 December 2026:

- **Setup fees** range from none (Workava's performance plan) to $695 (Insource Leads) and $1,500 (Belkins). CIENCE charges a setup fee but does not publish the amount.
- **Minimum purchases** include a 10-appointment starter package (Belkins) and a 30-appointment pilot (Insource Leads).
- **Minimum terms** run from month to month (CIENCE, Insource Leads, SalesRoads) through a three-month pilot (Martal) and a three-month initial term that renews in three-month blocks (Workava's contract terms) to a six-month minimum for most programs (Callbox's FAQ). Abstrakt offers 13-month, 7-month or 45-day-out terms, priced by commitment.

At Callbrisk, any setup fee depends on program scope and is itemized in your proposal before you commit, and contract length and notice are set per proposal. A pilot with its length, volume, KPIs and pricing agreed up front is available; see [how Callbrisk prices programs](/pricing).

## How the cost compares with an in-house SDR

Most buyers weigh an outsourced program against hiring. The Bridge Group's 2025 research puts median SDR on-target earnings at $80,000 a year ($55,000 base and $25,000 variable). That is $6,666.67 a month in pay alone ($80,000 ÷ 12). At the median quota of 10 held meetings a month, it works out to $666.67 per meeting before payroll taxes, benefits, recruiting, dialer and data subscriptions, management time and the ramp months. Only 60% of reps reach quota, so the real figure is often higher. Add those lines from your own payroll and software contracts before comparing them with an outsourced quote.

## How to lower your cost per appointment

Many of the levers that reduce cost per appointment sit on the client side as much as the vendor's.

- **Supply better data.** Recently engaged, consented leads and verified direct dials raise contact rates more than any script change.
- **Tighten the ICP, not just the criteria.** Removing low-fit segments from the list cuts wasted dials before they happen.
- **Approve messaging quickly.** Slow feedback on scripts and objection handling stretches ramp-up, and ramp-up is paid time.
- **Give feedback on every meeting.** Tell the team which appointments were strong and which were not, with reasons, so targeting improves each week.
- **Protect show rates.** Send calendar invites immediately, run reminder calls or texts where consent allows, and make sure your closers show up on time.
- **Follow up on near-misses.** Prospects who asked for a callback next quarter are often the cheapest appointments you will book.

## Questions to ask before signing

- What exactly counts as a qualified appointment, and is the definition written into the contract?
- Do you bill for booked meetings or held meetings? What happens with no-shows and reschedules?
- Who will make the calls, are they dedicated or shared, and where are they located? Do you subcontract?
- Who supplies the data, and who owns the data, notes and recordings after the contract ends?
- How long is ramp-up, and what should we expect in the first 30, 60 and 90 days?
- Can we listen to call recordings and see activity data in our CRM?
- How are scripts, messaging and objection handling approved?
- What compliance practices do you follow for DNC scrubbing, calling hours and consent?
- What is the minimum term, and what are the exit terms if results fall short?
- Which fees sit outside the headline price, such as setup, data, tools or reporting?

## Red flags in appointment setting proposals

- **Guaranteed appointment counts before discovery.** A vendor cannot know your numbers before understanding your ICP, offer and data.
- **Prices far below the market.** Unusually low per-appointment fees often mean loose qualification, shared callers or meetings that do not show.
- **No access to recordings or raw activity data.** You should be able to hear how your brand is represented.
- **Vague definitions.** "Interested prospect" is not a qualification standard.
- **Long lock-in contracts with no performance outs.** Reasonable vendors accept a pilot or a formal review point.
- **Counting booked, not held, meetings.** This hides no-show rates.
- **No compliance process.** Especially for B2C, a vendor that cannot explain its DNC, consent and calling-hour practices is a liability.
- **Undisclosed subcontracting.** You should know who is actually calling on your behalf.

## Choosing the right model for your program

If your offer, ICP and qualification criteria are proven, pay per appointment or a performance-heavy hybrid can work well. If you are entering a new market or testing messaging, an hourly or retainer program with transparent reporting usually produces better learning and better long-term results. Either way, start with a defined pilot, measure cost per held, qualified appointment and cost per closed deal, and scale what works.

## Sources

Every page below was opened on 24 December 2026. Pricing pages for Belkins, Insource Leads, Workava, CIENCE, Abstrakt, Callbox and Smith.ai were first read on 11 December 2026; SalesRoads, Martal and Leads at Scale were added on 24 December 2026.

- Belkins, [pay-per-appointment pricing](https://belkins.io/pay-per-appointment) and [B2B appointment setting costs and pricing models](https://belkins.io/blog/appointment-setting-costs-pricing-models).
- Insource Leads, [pricing](https://insourceleads.com/pricing) (Cold Call Program and Managed GTM).
- Workava, [managed outbound pricing](https://workava.com/pricing/managed-outbound) (plans, meeting fees and contract terms) and [homepage](https://workava.com/) (month-to-month claim).
- CIENCE, [pricing](https://www.cience.com/pricing) (fees, bonus rule and setup).
- Abstrakt, [Outbound BDR](https://www.abstraktmg.com/outbound-bdr/) (price, add-ons and terms).
- Callbox, [pricing](https://www.callboxinc.com/lead-generation-pricing/), [FAQ](https://www.callboxinc.com/faqs/) and [B2B appointment setting cost guide](https://www.callboxinc.com/lead-generation/b2b-appointment-setting-pricing/).
- SalesRoads, [pricing](https://salesroads.com/pricing/).
- Martal, [pricing](https://martal.ca/pricing/).
- Leads at Scale, [pricing](https://leadsatscale.com/pricing).
- Smith.ai, [plans and pricing](https://smith.ai/pricing).
- SalesBread, [appointment setting services cost](https://salesbread.com/appointment-setting-services-cost/).
- The Bridge Group, [SDR Models, Motions & Metrics: 2025 Research Report](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group).
- No published figure: SalesHive, [pricing](https://saleshive.com/pricing/); Leadium, [pricing](https://www.leadium.com/pricing); SalesAR, [packages](https://salesar.io/packages); Operatix, [pricing](https://operatix.net/pricing/). Per lead called, not per meeting: Upcall, [pricing](https://www.upcall.com/pricing).
- Callbrisk, [pricing](/pricing).`,
    relatedServices: [
      "appointment-setting",
      "cold-calling",
      "lead-qualification",
    ],
    faqs: [
      {
        q: "How much does appointment setting cost?",
        a: "Vendor pricing pages read on 24 December 2026 show $650–$1,500 per qualified meeting on pay-per-appointment plans, and one managed SDR or campaign pod from $3,500 a month plus $500 per held meeting up to $11,950 per four weeks, before setup fees. Callbrisk bills per agent hour at $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore; these are ranges, not a quote, and per-appointment or hybrid prices are set in a written proposal. Compare quotes on cost per held, qualified appointment.",
      },
      {
        q: "Is pay per appointment better than a retainer?",
        a: "Pay per appointment shifts risk to the vendor and works well when your offer and qualification criteria are proven. Retainers and hourly programs fund consistent effort and suit complex B2B sales, new markets and message testing. Many buyers choose a hybrid, a lower base fee plus a bonus per qualified, held appointment, which keeps incentives aligned on both sides.",
      },
      {
        q: "What is a qualified appointment?",
        a: "A qualified appointment is a meeting on your calendar with someone who meets criteria you set in advance, such as industry, company size or homeownership, decision-making authority, a real need and a realistic timeline. Put the definition in writing, decide whether the meeting must actually be held to count, and agree how disputed or no-show meetings are replaced or credited.",
      },
      {
        q: "Why do appointment setting prices vary so much?",
        a: "Prices reflect the effort needed to produce one good meeting. Senior or niche B2B buyers, strict qualification criteria, vendor-sourced data, multichannel outreach, show-rate guarantees and experienced onshore SDRs all raise cost. Warm, consented consumer leads with simple criteria cost less to convert. Agent location and contract structure also matter, so compare quotes on cost per held, qualified meeting.",
      },
    ],
  },
  {
    slug: "lead-qualification-process",
    title:
      "The Lead Qualification Process for Home Services and Mortgage Leads (By Phone)",
    metaTitle: "Lead Qualification Process: BANT for Phone Leads",
    metaDescription:
      "A phone lead qualification process for roofing, HVAC and mortgage teams: BANT and CHAMP questions, a scoring rubric, and when to book, transfer or disqualify.",
    excerpt:
      "Most lead qualification guides are written for software sales. This one is for roofing, HVAC and mortgage teams qualifying homeowners and borrowers by phone: BANT and CHAMP turned into call questions, a scoring rubric, hand-off and nurture rules, and the arithmetic for what an appointment is worth.",
    date: "2026-12-07",
    updated: "2026-12-14",
    category: "Lead Generation",
    primaryKeyword: "lead qualification process",
    body: `The lead qualification process for home-services and mortgage leads is a phone call that confirms who decides, whether the property or loan fits, whether the timing is real and whether you may call the number. Callbrisk runs these calls, billed per agent hour; each ends with an appointment booked, a call transferred live, a follow-up dated or a disqualification logged.

Most guides on this topic are written for software companies: website-behavior scoring, buying committees, demo calls. A roofer, HVAC shop or loan officer qualifies a homeowner or borrower in one regulated phone call. This guide covers the same ground (frameworks, MQL and SQL, scoring, disqualifying, hand-off) rewritten for that call.

## What is the lead qualification process, in plain terms?

Lead qualification is the step between getting a lead and spending a closer's time on it. On a phone program, a caller (the person qualifying the lead) checks four things:

1. **The decision-maker.** You are speaking with the person who decides, or you know who else must be there.
2. **Fit.** The property or loan is something you sell, in an area or state you serve.
3. **Timing.** There is a date by which the work or the closing has to happen.
4. **A basis to call.** Where the rules require consent, a record covers this number and the way you call it.

Every conversation then ends in one of four outcomes: book an appointment, transfer a live call, set a dated follow-up, or disqualify with a reason. Your closer (the estimator, comfort advisor or loan officer who takes the hand-off) agrees the criteria in writing first, because a caller can only apply rules someone has set.

## MQL, SQL or appointment-ready: which lead stage are you paying for?

Software teams split leads into marketing-qualified (MQL) and sales-qualified (SQL). A phone program needs one more rung, because the thing your closer actually wants is a confirmed next step.

| Stage | What it means on a phone program | Who decides it has been reached |
|---|---|---|
| Raw lead | A name and number: a web form, a missed call, a referral, a purchased record | Nobody yet |
| Marketing-qualified lead (MQL) | The person raised a hand: filled in a form, called about a price, answered an ad. For most roofers and lenders this is simply the inquiry | Your marketing rules, often automatically |
| Sales-qualified lead (SQL) | Reached by phone and passed every knockout question your closer signed off | The caller, against written criteria |
| Appointment-ready (or transfer-ready) | An SQL who has agreed a specific next step: a confirmed time with every decision-maker present, or staying on the line for a live transfer | The caller; confirmed when the closer accepts the hand-off |
| Opportunity | The closer has inspected, quoted or started an application | Your closer |

Write down which rung counts as a finished lead. It matters most if you pay per result: Callbrisk's pricing includes per-qualified-lead and per-appointment models as well as per agent hour, and under those models the written definition of "qualified" or "appointment" is effectively the price.

## How do BANT and CHAMP translate into phone questions for a roofer or a lender?

The frameworks the software guides compare were built for business purchases:

- **BANT**: budget, authority, need, timeline. The oldest of the three; it suits fast, simple sales.
- **CHAMP**: challenges, authority, money, prioritization. The same ground, but it opens with the problem before asking about money.
- **MEDDIC**: metrics, economic buyer, decision criteria, decision process, identify pain, champion. Built for large deals with many approvers; a homeowner has no procurement process, so it adds questions without adding information.

For a consumer phone call, CHAMP's order works better than BANT's: ask about the problem first, because a homeowner who has just described water coming through the ceiling is ready to answer the rest. Both frameworks miss one item every consumer call needs: a basis for calling the number.

| What you need to know | BANT | CHAMP | Roofing question | Mortgage question (screener, not a licensed loan officer) | Signal that ends or delays the call |
|---|---|---|---|---|---|
| The problem | Need | Challenges | "What are you seeing: a leak, missing shingles, storm damage, or a roof that is simply old?" | "Are you buying a home, or refinancing one you own?" | A job or loan type you do not offer: disqualify |
| Who decides | Authority | Authority | "Is anyone else on the title, and can they be at the inspection?" | "Will anyone else be on the loan with you?" | Renter with no owner reachable: disqualify. Co-owner or co-borrower unreachable today: follow-up |
| How it gets paid for | Budget | Money | "Is this going through your homeowner's insurance, or will you pay directly or finance it?" | Usually not asked. Income, credit and loan amount stay with the loan officer unless the lender approves the question in writing (see the mortgage section) | Roofing: "just want a number for later" with no claim and no date: follow-up |
| When, and how urgent | Timeline | Prioritization | "Is water coming in now? Has an adjuster been out yet?" | "Do you have an accepted offer? When do you need to close?" | No date, or a date many months away: dated follow-up |
| May we call this number? | (not covered) | (not covered) | Checked in the record before dialing, not asked on the call | Same | No consent record where one is needed, or a registered number outside any relationship window: hold, do not call |

## What are the steps in a phone lead qualification process?

This is a working order, not an industry standard: change the details for your trade, keep the sequence.

### 1. Write the criteria with the person who closes

Sit down with your estimator, comfort advisor or loan officer and write two lists. **Knockouts** end the call: outside the service area, a renter with no owner reachable, a job or loan type you do not offer. **Scored criteria** change priority but not eligibility: roof age known, an adjuster date set, an accepted offer. Keep the knockout list short, since it is asked on every call, and get the closer's sign-off. When the closer later rejects a hand-off, you can check whether the caller broke a written rule or the rule was never written.

### 2. Check the record before anyone dials

Four checks, done on the record rather than on the call:

- a consent record exists for this number, and covers how you plan to call it, where the rules require one;
- the number is not on your own do-not-call list, and, if it is on the National Do Not Call Registry, an exception such as an established business relationship covers it;
- nobody else on your team is already working the lead;
- it is currently between 8 in the morning and 9 at night where the lead lives.

Anything that fails goes to a hold queue, not the calling list. The rules behind each check are in the calling-rules section below.

### 3. Call while the inquiry is fresh

The response-time figures quoted most often come from InsideSales.com, a sales-software vendor. Its Lead Response Management Study, presented in 2007 and run with Dr. James Oldroyd, used three years of web leads from six companies; compared with a lead called within 5 minutes, one called at 30 minutes saw its qualification odds "drop 21 times" ([study PDF](https://25649.fs1.hubspotusercontent-na2.net/hub/25649/file-13535879-pdf/docs/mit_study.pdf)). A March 2011 Harvard Business Review article by Oldroyd, Kristina McElheran and David Elkington, InsideSales.com's chief executive, makes the same case: "most companies are not responding nearly fast enough" ([read it on hbr.org](https://hbr.org/2011/03/the-short-life-of-online-sales-leads)). Both looked at web inquiries, not roofing or mortgage leads, and both involve the vendor. The practical habit still holds: measure your own time from inquiry to first call, by lead source, and push it down.

### 4. Introduce the call, then ask the knockouts

Say who you are, which company you are calling for and why. On many outbound sales calls the Telemarketing Sales Rule requires those disclosures up front (16 CFR 310.4(d)); saying them costs nothing even when an exemption applies. Then go straight to the knockout questions. A "no" ends the call politely, with the reason logged, before anyone spends ten minutes describing an inspection you will never do.

### 5. Collect what the closer needs to prepare

Once the knockouts pass: the property address, what the person sees or wants, roof or equipment age if they know it, any insurance claim or adjuster date, the deadline, and who has to be present. On mortgage calls this step is deliberately thin, for reasons the mortgage section explains.

### 6. Score, choose the outcome and log a reason

Apply the scoring rubric below, pick the outcome from the hand-off table, and record a disposition code. "Not qualified: outside service area" tells you something about your ad targeting; "not qualified" on its own tells you nothing.

## Which qualification questions should roofing, HVAC and mortgage callers ask?

Use this table as a starting checklist. Your own criteria come from your closers.

| Criterion | Roofing | HVAC | Mortgage |
|---|---|---|---|
| Decision-maker | Owner on the title; co-owner or spouse available for the inspection | Homeowner, or the landlord or property manager for a rental; an adult home for the visit | Every borrower who will be on the loan; co-borrower reachable |
| Property or loan facts | Address in the service area; roof material and rough age; visible damage | Address in the service area; furnace, heat pump or central air; rough age | Property type and state; loan purpose; value and loan amount only if the lender has approved collecting them |
| Job or loan type | Repair, replacement, or storm damage with an insurance claim | Not working now, planned replacement, or maintenance plan | Purchase, refinance or another loan the lender offers in that state |
| Timeline | Preferred inspection date; adjuster visit if set | Today (no heat or cooling) or a planned date | Target closing date, or when they want to apply |
| Common knockouts | Renter with no owner reachable; outside the area; roof type you do not install | Renter without landlord approval; outside the area; equipment you do not service | State where the lender does not lend; loan type not offered; wants a rate quoted on this call |
| Usual outcome | Book an inspection | System down: live transfer to dispatch. Replacement: book an estimate | Live transfer to a licensed loan officer, or book the loan officer's call |

**Roofing questions** are in the framework table above: the problem, who is on the title, how the job gets paid for, and whether an adjuster has been out. Where the lead came from changes what you already know before the call; see [where roofing leads come from, and what each channel hands you](/blog/how-to-get-roofing-leads).

**HVAC questions** follow the roofing pattern: is the system down now or is this a planned replacement, what type and roughly how old, owner or tenant, and when an adult can be home. Repair calls and planned replacements shift through the year; see [how HVAC contractors get leads across the seasons](/blog/how-to-get-hvac-leads).

**Mortgage questions (for a screener who is not a licensed loan originator)**

- Are you buying a home or refinancing one you own?
- What type of property is it, and in which state?
- Do you have an accepted offer, or when are you hoping to close?
- Would you like a licensed loan officer to call you, or shall I connect you now?

Each mortgage lead source raises its own consent question; see [mortgage lead sources and the permission each one gives you to call](/blog/how-to-generate-mortgage-leads).

## How do you score phone leads without marketing-automation software?

Software guides score leads on email opens and page visits. A roofer or lender has a phone conversation instead, so score what the caller learns on it. Here is a rubric small enough to apply during the call. The weights are an example; set your own with your closer.

**Knockouts are pass or fail and are never scored.** A lead that fails one is disqualified, however high it would score.

| Criterion | 0 points | 1 point | 2 points |
|---|---|---|---|
| Timing | No date, or more than six months away | One to six months | Within 30 days, or an active problem (a leak, no heat) |
| Decision-makers | A required co-owner or co-borrower cannot be reached | Reachable, but not yet agreed to the next step | Everyone who decides can attend the appointment or join the call |
| Fit | At the edge of what you sell | A standard job or loan | The work you most want (for example, a full replacement) |
| Payment path or purchase stage | Unknown | Considering options | Roofing and HVAC: claim filed, cash or financing settled. Mortgage: accepted offer or a set refinance date |

**Example thresholds (out of 8):** 6 to 8, book or transfer now. 3 to 5, book if the closer has room this week, otherwise set a dated follow-up. 0 to 2, follow-up or nurture, if the calling rules allow it (see below).

### Worked example: three leads scored on the call

- **Roofing lead A.** Leak over the kitchen since last week's storm (timing 2). She and her husband own the house and both can be home Thursday evening (decision-makers 2). Shingle replacement, your main work (fit 2). Claim filed, adjuster due Monday (payment 2). **Score 8: book the inspection**, ideally after the adjuster's visit.
- **Roofing lead B.** Roof is about 22 years old, "maybe late next year" (timing 0). Sole owner (decision-makers 2). Full replacement (fit 2). Paying cash, "depends on the price" (payment 1). **Score 5: dated follow-up** unless the estimator has an open slot this week. A date that far out needs its own basis to call; see the nurture rules below.
- **Mortgage lead C.** Closing in 25 days (timing 2). Spouse will be co-borrower and is at work but reachable tonight (decision-makers 1). A purchase loan in a state the lender serves, the business it most wants (fit 2). Accepted offer (purchase stage 2). **Score 7: live transfer to a licensed loan officer now**, with a note that the co-borrower needs a call tonight.

The score orders the closer's day; it never overrides a knockout, and it changes when your closers' results say it should.

## When should a lead be disqualified, nurtured or handed off?

This table turns the knockouts and the score into rules a caller can follow without asking a manager.

| Condition | Outcome | What the hand-off note must say |
|---|---|---|
| Knockouts pass, closer free, person wants to talk now (no heat, active leak, ready to apply) | Transfer a live call | Name, address, the job or loan purpose, knockout answers and timing, so the person does not repeat themselves |
| Knockouts pass, the job needs a visit, or the closer is busy | Book an appointment on the closer's calendar | Date, time, address, who will attend, access notes, what the person described |
| Fits, but the timing is months away | Set a dated follow-up | Why they are waiting (claim decision, lease end, house hunt) and the agreed date |
| Fails a knockout | Disqualify with the reason | Which knockout failed, as a disposition code |
| Asks not to be called again | Stop and record the request | Date, time and number; add it to your do-not-call list |
| Mortgage borrower passes the screening questions | Live transfer to a licensed loan officer, or book the loan officer's call | Loan purpose, property type and state, timing; nothing that suggests a rate or an approval |

### Nurture rules: check the calling window before you set the date

"Call back next spring" is only a plan if you will be allowed to make that call. Before a caller sets a follow-up date, check what the follow-up will rest on:

- **A web inquiry to your company, with no written consent.** If the number is on the national registry, your sales call rests on the established business relationship that the inquiry created. An inquiry made to a lead seller or another company does not create one with you. That lasts three months under the FCC's rule and 90 days under the FTC's (table below). A follow-up set for six months out needs another basis, such as the person's written agreement to be called, or a fresh inquiry.
- **A number not on the registry.** The registry does not restrict the call, but your own do-not-call list, state rules and any consent limits for prerecorded or autodialed calls still apply.
- **A do-not-call request.** No follow-up. Under the FCC's rule, that request also cancels any established business relationship.

Keep nurture lists short and dated. A lead with no date and no basis to call is not in nurture; it is closed.

### Hand-off rules both sides sign

Agree three things with your closers, in writing, before the first call:

1. **What a hand-off contains** (the note column above).
2. **How fast the closer responds** to a booked appointment or a requested callback; you set the time, the caller tells the homeowner what to expect.
3. **How rejections are logged**: the closer names the written rule the hand-off broke. Rejections without a rule are a criteria problem, not a caller problem.

Keep the disposition list short enough that callers use it and specific enough to act on:

1. Booked appointment
2. Live transfer completed
3. Follow-up: date set, basis to call noted
4. Not qualified: outside service area
5. Not qualified: not the owner or decision-maker
6. Not qualified: job or loan type not offered
7. No contact: voicemail or wrong number
8. Do not call: request recorded

## What can you afford to spend per qualified appointment?

Money decides whether a qualification program is worth running. Work backward from what a booked appointment is worth to you. The inputs below are invented to show the arithmetic; they are not industry averages and not Callbrisk results.

**Step 1: value of a booked appointment.** Suppose your estimator closes 1 in 4 inspections that actually happen, a closed replacement leaves $3,000 after materials and labor, and 80% of booked appointments are kept.

- Value per kept appointment: 25% × $3,000 = **$750**
- Value per booked appointment: $750 × 80% = **$600**

**Step 2: subtract what the leads cost.** Suppose your lead spend works out to $320 per booked appointment (lead price × the number of leads it takes to book one). That leaves **$280** per booked appointment for calling, before overhead.

**Step 3: turn that into agent hours.** Divide $280 by the hourly rate to find the most agent time a booking can take before the program stops paying for itself. The rates below are the ends of Callbrisk's published per-agent-hour ranges: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. They are ranges, not a quote; your price is set in a written proposal.

| Rate per agent hour | Most agent hours per booked appointment ($280 ÷ rate) |
|---|---|
| $6 (offshore, low end) | 46.7 |
| $8 (nearshore, low end) | 35.0 |
| $14 (offshore, high end) | 20.0 |
| $18 (nearshore, high end) | 15.6 |
| $25 (onshore, low end) | 11.2 |
| $45 (onshore, high end) | 6.2 |

**Step 4: compare with a pilot.** Run a pilot and divide the agent hours used by the appointments booked. If the pilot needed 9 hours per booking at $25 an hour, calling cost $225 per booking, under the $280 ceiling, so on these inputs the program pays. At 14 hours per booking it would not. Callbrisk offers pilots with the length, volume, KPIs and pricing agreed before they start; see [how a pilot program is set up](/how-it-works).

Swap in your own close rate, job margin, show rate and lead cost. For mortgage, use revenue per funded loan and the loan officer's conversion from transferred call to funded loan. [How appointment-setting prices compare across pricing models](/blog/appointment-setting-cost) shows the same calculation for per-appointment pricing.

## Which calling rules apply to every qualification call?

These are record-by-record checks. Dialing equipment, list scrubbing and consent-form design belong to whoever runs the program, with counsel.

**Consent for automated or prerecorded calls.** Telemarketing calls to cell phones (and some other lines) made with an autodialer, or using a prerecorded or artificial voice, require the called person's prior express written consent, as do prerecorded telemarketing calls to home lines ([47 CFR 64.1200(a)(2)–(3)](https://www.ecfr.gov/current/title-47/section-64.1200)). The rule defines that consent as a signed written agreement that names the number and authorizes your company to make those calls (64.1200(f)(9)). The caller checks that the record covers this number and this way of calling; counsel decides whether your equipment is covered.

**Calling hours.** Both federal rules limit sales calls to a home to 8 in the morning through 9 at night, measured at the lead's location, not your office's (64.1200(c)(1); [16 CFR 310.4(c)](https://www.ecfr.gov/current/title-16/section-310.4)). The narrow exceptions, such as the person's prior consent, differ between the two rules; ask counsel before relying on one.

**Do Not Call.** Both rules restrict sales calls to registered numbers (64.1200(c)(2); 310.4(b)(1)(iii)(B)). One exception is an established business relationship, which the two agencies measure differently:

| Rule | After a purchase or transaction | After an inquiry or application |
|---|---|---|
| FCC, 47 CFR 64.1200(f)(5) | 18 months | three months |
| FTC, [16 CFR 310.2(q)](https://www.ecfr.gov/current/title-16/section-310.2) | 540 days | 90 days |

Track the two windows separately. Under the FCC's version, a person who asks your company to stop calling ends the relationship, even if they remain a customer.

**What the caller says first.** On outbound sales calls the Telemarketing Sales Rule requires the caller to state, truthfully and promptly, the seller's name, the fact that it is a sales call, and the goods or services on offer (310.4(d)). Calls where nothing is sold or paid for until an in-person sales presentation are exempt from most of the rule ([16 CFR 310.6(b)(3)](https://www.ecfr.gov/current/title-16/section-310.6)), though that exemption leaves several sections in force, among them the Do Not Call and calling-hours rules in 310.4(b) and (c).

**Opt-outs.** Under the FCC's current rule, a request to revoke consent has to be honored within a reasonable time of no more than ten business days (64.1200(a)(10)). The caller logs the request during the call.

State laws can add their own hours, registries and registration requirements. This is a summary of the federal rules, not legal advice; have counsel review your scripts, consent language and lead sources. For the program side, see [Callbrisk's compliance page](/compliance).

## Where does a mortgage screener have to stop?

Two federal lines shape the mortgage questions above.

**Licensing.** Under the SAFE Act and Regulation H, a person who takes a residential mortgage loan application and offers or negotiates its terms for compensation has to be a licensed or registered loan originator. "Offers or negotiates" includes steering a borrower to a particular lender because of an incentive from someone other than the borrower (12 U.S.C. 5102(4); 12 CFR 1008.103(c)(2)(i)(C)). [How a mortgage calling program stays on the screening side](/industries/mortgage) sets out the statute and the regulation.

**When an application exists.** Regulation Z treats six pieces of information as an application: the consumer's name, income, Social Security number (to pull credit), the property address, an estimate of the property's value, and the loan amount sought ([12 CFR 1026.2(a)(3)(ii)](https://www.ecfr.gov/current/title-12/section-1026.2)). Once the creditor receives an application, it must deliver or mail the Loan Estimate no later than the third business day after ([12 CFR 1026.19(e)(1)(iii)(A)](https://www.ecfr.gov/current/title-12/section-1026.19)).

That is why the lender, not the screener, decides in writing which of those six items a screener may collect, and why the budget row of the framework table says a mortgage screener usually does not ask. Ask counsel how information gathered on a screening call is treated.

In a Callbrisk mortgage program, screeners collect the agreed information and transfer the borrower; they do not quote rates, negotiate terms or steer borrowers to a lender. State definitions of a loan originator can reach further than the federal one, so have counsel confirm where your script stops.

## Which numbers show your qualification process is working?

Calculate these from your own records each week; this guide sets no targets.

| Metric | How to calculate it | What a bad number usually means |
|---|---|---|
| Time to first call | Minutes from inquiry to first dial, by lead source | Leads waiting in an inbox or a queue |
| Contact rate | Live conversations ÷ leads called | Bad numbers, wrong hours, or too few attempts |
| Qualified rate, by source | Leads passing every knockout ÷ leads reached | A targeting or lead-source problem, not a calling problem |
| Booked or transferred rate | (Appointments + live transfers) ÷ qualified leads | Closer calendar too full, or weak hand-off scripting |
| Show rate | Appointments kept ÷ appointments booked | Weak confirmation, or a decision-maker missing from the booking |
| Closer rejection rate, with the rule broken | Hand-offs rejected ÷ hand-offs made | Criteria that are unwritten or unclear |
| Cost per booked appointment | Calling spend ÷ appointments booked | Compare with your ceiling from the worked example |

When rejections rise, fix the written criteria or the questions before you change the callers.

## Should you qualify leads in-house or hire a calling team?

| Your situation | Better fit | Why |
|---|---|---|
| A handful of leads a week that the owner calls back the same day | Keep it in-house | Hours you would buy would sit idle |
| Leads arrive faster than the office can call them back | A calling team | Fresh inquiries stop waiting behind other work |
| Estimators or loan officers make the first call themselves | A calling team | Closer hours go back to inspecting, quoting and lending |
| Inquiries arrive evenings and weekends and wait until Monday | A team whose staffed hours cover when your leads arrive (confirm the hours in the proposal) | Response time is measured from the inquiry, not from your office opening |
| Nobody is free to take transfers or run appointments | Fix closer capacity first | Booked appointments with no one to run them are wasted |
| You need callers to quote loan terms or take applications | Your licensed loan officers | That work requires a loan originator license or registration |

Callbrisk agents make outbound calls and answer inbound calls on the leads you provide, qualify each person against the criteria you write, then book an appointment or transfer a live call to your team. That is the [outsourced lead qualification service](/services/lead-qualification); when the end goal is a closer's calendar, see [appointment setting by phone](/services/appointment-setting), and for hand-offs on the same call, [live call transfers to your closers](/services/live-transfers). A program can include nurture calls on the dates set above and notes with each booking and transfer; what yours includes is agreed in your proposal. Hourly programs are quoted per agent hour, and per-result models are also offered; compare the [onshore, nearshore and offshore per-agent-hour ranges](/pricing).

### A lead qualification checklist before you start

- [ ] Knockout list written and signed off by the closer
- [ ] Scored criteria and thresholds agreed (start with the rubric above)
- [ ] Which stage counts as a finished lead: SQL, booked appointment or live transfer
- [ ] Consent records and inquiry dates available for every lead source
- [ ] Do-not-call list shared, and a way to add requests in real time
- [ ] Closer calendar or transfer line available during calling hours
- [ ] Hand-off note template and closer response time agreed
- [ ] Disposition codes set, with a weekly review of rejections
- [ ] Mortgage only: the lender's written list of what a screener may collect
- [ ] Your break-even cost per booked appointment calculated

If an outside team should run this, [send us your criteria and lead sources](/contact) and we will scope a pilot around them.

*Last reviewed: 2026-12-14. Rule text checked against the eCFR as current on 2026-12-10. Not legal advice: this guide summarizes what the cited rules say; talk to your counsel about your program and the state laws that apply.*`,
    relatedServices: ["lead-qualification", "appointment-setting", "live-transfers"],
    faqs: [
      {
        q: "What is the 5-minute rule for new leads?",
        a: "It is the advice to call a new web lead within five minutes of the inquiry. It is usually traced to the Lead Response Management Study, presented in 2007 by InsideSales.com, a sales-software vendor, and run with Dr. James Oldroyd, using three years of web-lead data from six companies. Calling at 5 minutes rather than 30 was associated with roughly 100 times higher odds of reaching the lead and 21 times higher odds of qualifying it. Treat it as a small, vendor-backed study and track your own time to first call.",
      },
      {
        q: "What is the difference between an MQL and an SQL?",
        a: "A marketing-qualified lead (MQL) has shown interest: filled in a form, called about a price or answered an ad. A sales-qualified lead (SQL) has also been reached by phone and passed the knockout questions your closer signed off: the decision-maker, the fit of the property or loan, a real timeline and a basis for calling the number. Phone programs add a third stage, appointment-ready: an SQL with a confirmed appointment or on the line for a live transfer.",
      },
      {
        q: "Which lead qualification framework works best for home services and mortgage calls?",
        a: "CHAMP's order usually fits a consumer call better than BANT's, because it starts with the problem (a leak, a furnace that will not start, a home purchase) before money. MEDDIC is built for large business deals with many approvers and adds little on a homeowner call. Whichever you use, add the check neither includes: whether you may call this number, based on consent records and do-not-call status.",
      },
      {
        q: "Which comes first, a lead or an opportunity?",
        a: "The lead comes first. A lead is anyone who asked about your service or whose details you hold. It becomes an opportunity once it has been qualified and handed to the person who sells, as a booked appointment or a live transfer, and that closer has inspected, quoted or started an application. A lead that fails a knockout question never becomes an opportunity; it is closed with the reason recorded.",
      },
      {
        q: "How much does a qualified lead cost?",
        a: "It depends on the lead source, the hours you call and how strict your knockout questions are, and we found no market figure we could source. Work out your ceiling instead: the value of a booked appointment (close rate × margin per job × show rate) minus the lead spend per booking. The worked example in this guide shows the arithmetic. Callbrisk prices calling per agent hour at its published ranges, and also offers per-result models.",
      },
      {
        q: "Can leads be qualified automatically?",
        a: "Partly. Form fields and simple rules can sort leads before anyone calls, for example by flagging an address outside your service area or a loan type you do not offer. The facts that decide the hand-off, such as who the decision-maker is, whether the timeline is real and whether everyone who decides can attend, are still confirmed in a conversation.",
      },
    ],
  },
  {
    slug: "how-to-choose-call-center-outsourcing-company",
    title:
      "How to Choose a Call Center Outsourcing Company: 12 Questions to Ask",
    metaTitle: "How to Choose a Call Center Outsourcing Company",
    metaDescription:
      "Compare call center outsourcing companies with 12 key questions, an RFP checklist, a pilot plan, SLA definitions, compliance due diligence and red flags.",
    excerpt:
      "A practical framework for evaluating call center outsourcing companies: what to define first, 12 questions to ask, how to run an RFP and pilot, and the red flags that should end a conversation.",
    date: "2026-12-05",
    category: "Guides",
    primaryKeyword: "how to choose a call center outsourcing company",
    body: `To choose a call center outsourcing company, define your scope and success metrics first, then compare vendors on relevant experience, agent hiring and training, quality assurance, technology, compliance practices, reporting and pricing transparency. Validate their claims by listening to real calls and running a paid pilot with written success criteria before signing a long-term contract.

Call center outsourcing companies range from global BPOs with tens of thousands of seats to small specialist teams focused on one industry or channel, and their sales presentations tend to sound alike. The process below helps you get past the pitch and evaluate what each vendor will actually deliver for your program.

## Before you talk to vendors: define the program

Vendors give better answers, and more accurate prices, when you are specific. Document:

- **Scope:** inbound, outbound or blended; call types; channels such as voice, SMS, email and chat.
- **Volumes:** historical contacts by day and interval, seasonality and growth plans. For outbound, list sizes and lead flow.
- **Hours and languages:** business hours, extended hours or 24/7; English, Spanish or other languages.
- **Outcomes:** what success looks like, whether service level and CSAT or contact rate, qualified leads and cost per sale.
- **Systems:** whether agents will work in your CRM and phone system or the vendor's.
- **Compliance:** payment data, health information, consent requirements, licensing and state registration.
- **Budget and delivery model:** onshore, nearshore, offshore or a mix. Typical market rates run roughly $25–$45 per agent hour onshore in the U.S., $8–$18 nearshore and $6–$14 offshore.

## 12 questions to ask call center outsourcing companies

1. **What programs like ours do you run today?** Ask for specifics: industry, call types, channels and team size. Then ask to hear redacted sample calls from similar work.
2. **Who will actually handle our calls?** Dedicated or shared agents? Which site and country? Is any of the work subcontracted to another company?
3. **How do you recruit and screen agents?** Ask about language and skills assessments, background checks and the profile they would hire for your program.
4. **How long is training, what does it cover, and who pays for it?** Include initial training, nesting (supervised live calls) and training for replacement agents.
5. **How do you measure and manage attrition?** Ask how attrition is calculated, how backfills are handled and how program knowledge is retained when agents leave.
6. **What is the supervisor-to-agent ratio, and who is our day-to-day contact?** Know who runs the floor, who owns the account and how escalations work.
7. **How does quality assurance work?** How many calls per agent are reviewed, who builds the scorecard, and will they run calibration sessions with your team?
8. **What technology do you use?** Telephony, ACD or dialer, CRM integration, recording, speech analytics and AI tools, and whether they can work inside your systems.
9. **What reporting will we get?** Real-time dashboards, daily and weekly reports, which KPIs are included and whether you get raw data access.
10. **How do you handle compliance and data security?** DNC scrubbing, consent records, recording disclosures, payment card handling, HIPAA-aligned workflows, access controls and remote-work policies.
11. **How is pricing structured, and what is not included?** Billable time definitions, setup, training, technology, management, minimums and premiums.
12. **What are the contract terms?** Term length, minimum commitments, SLA remedies, termination rights, transition assistance and ownership of data and recordings.

A credible vendor will answer all twelve with specifics and documentation. We expect these questions from every prospective client, and you should expect clear answers from every vendor you evaluate.

## RFP checklist

If you run a formal request for proposal, ask every vendor to respond in the same structure so the answers are comparable.

- Company overview: locations, delivery models, languages and industries served
- Understanding of your scope and the proposed solution
- Staffing plan: headcount, schedules, supervisor and QA ratios
- Recruiting, training and nesting plan with timelines
- Quality assurance methodology and a sample scorecard
- Technology stack, integrations and data flows
- Information security controls and any third-party audit reports, with dates and scope
- Compliance policies relevant to your industry
- Sample reports and dashboard access
- Implementation plan with milestones and a go-live date
- Business continuity and disaster recovery approach
- Pricing on a standardized template that covers every fee
- Proposed SLAs, KPIs and remedies
- References from comparable programs
- Transition and exit plan

### Reference checks that reveal more

Vendors choose their own references, so ask questions that get past the obvious praise:

- How long have you worked together, and how has the team changed in that time?
- What went wrong, and how did the vendor respond?
- How closely did performance in month six match what was promised during the sale?
- Have prices or fees changed since you signed?
- How easy is it to get data, recordings and straight answers?
- Would you sign again on the same terms?

Ask for at least one reference from a program similar to yours in size, industry and call type.

## How to structure a pilot

A pilot is the best protection against a polished pitch. Treat it as a real test, not a courtesy.

- **Scope it tightly.** One queue, campaign or call type with enough volume to produce meaningful data.
- **Set a fixed duration.** Pilots commonly run 30 to 90 days, which leaves time for training, ramp-up and a period of stable performance.
- **Agree on success criteria in writing.** Targets for the KPIs that matter, measured the same way you measure them internally.
- **Establish a baseline.** Compare against your in-house team, an incumbent vendor or historical performance.
- **Meet weekly.** Review metrics, listen to calls together, calibrate QA scoring and adjust scripts.
- **Define the decision.** At the end, scale, extend, adjust or exit based on the criteria you agreed up front.

## SLA and KPI definitions to agree on

Many disputes between clients and vendors come from metrics defined differently on each side. Write the definitions into the contract.

| Metric | Definition | Clarify |
|---|---|---|
| Service level | Percentage of calls answered within a target time, such as 80% in 20 seconds | Measured per interval, day or month; whether short abandons are excluded |
| Average speed of answer | Average wait before an agent answers | Whether IVR time is included |
| Abandonment rate | Share of callers who hang up before reaching an agent | Threshold for excluding very short abandons |
| Average handle time | Talk time plus hold time plus after-call work | Target ranges by call type |
| First contact resolution | Share of issues resolved without a repeat contact | Measurement method and repeat window |
| Quality score | Result of QA evaluations against an agreed scorecard | Sample size and calibration process |
| CSAT | Customer satisfaction from post-contact surveys | Survey method and scale |
| Contact rate | Share of outbound dials that reach a live person | Right-party contact versus any live answer |
| Conversion rate | Share of contacts that produce the target outcome | What counts as a sale, lead or appointment |
| Schedule adherence | How closely agents follow their scheduled activities | Tolerance and exclusions |

Tie a small number of SLAs to remedies or service credits and track the rest as KPIs. Too many penalty-bearing metrics encourage gaming rather than good service.

## Compliance due diligence

A vendor's compliance failure can become your legal and reputational problem. Ask for documentation, not assurances. This is general guidance, not legal advice.

- **Outbound calling:** how lists are scrubbed against the National DNC Registry (the TSR requires using a version of the registry obtained no more than 31 days before calls are made), how internal DNC requests are captured, how consent records are stored, and how calling-hour and state rules are enforced.
- **Recording:** disclosures that work in all-party consent states, retention periods and secure storage.
- **Payments:** how card numbers are kept out of recordings and screens, and how the vendor approaches PCI DSS.
- **Health information:** HIPAA-aligned workflows, minimum-necessary access, and whether the vendor will sign a business associate agreement if you are a covered entity or business associate.
- **Financial and collections work:** GLBA safeguards for consumer financial data and FDCPA practices for debt collection.
- **Industry rules:** CMS marketing requirements for Medicare, state licensing for insurance agents and state telemarketing registrations.
- **Security:** background checks, access controls, multifactor authentication, clean-desk and remote-work policies, and incident response procedures.
- **Audit claims:** if a vendor cites an independent audit or certification, ask for the report or attestation and check its date and scope.

## Red flags

- They will not let you hear real calls or meet the team that would run your program.
- Pricing is a single hourly rate with no detail on what is included.
- They promise specific results before understanding your data, offer or volumes.
- They resist a pilot or require a long-term commitment upfront.
- They cannot explain how attrition is measured or what it has been on similar programs.
- Subcontracting is undisclosed or vague.
- Compliance answers are generic, or the documentation never arrives.
- Data ownership and exit terms are unclear.
- Your program would be a rounding error in their business, or so large it would overwhelm a small vendor's capacity.

## Making the final decision

Score each vendor against weighted criteria (experience, people, quality, technology, compliance, reporting, commercial terms and cultural fit) using evidence from calls, references and the pilot rather than from presentations. The right partner is the one whose answers are specific, whose pricing is transparent, and whose pilot results hold up when you listen to the calls.`,
    relatedServices: [
      "customer-service",
      "inbound-call-center",
      "outbound-call-center",
    ],
    faqs: [
      {
        q: "What should I look for in a call center outsourcing company?",
        a: "Look for relevant experience with your industry and call types, a clear recruiting and training process, strong quality assurance with calibration, technology that integrates with your systems, documented compliance and security practices, transparent reporting and pricing, and fair contract terms. Validate all of it by listening to real calls, checking references and running a pilot with written success criteria.",
      },
      {
        q: "How long should a call center outsourcing pilot last?",
        a: "Pilots commonly run 30 to 90 days. That window allows time for recruiting, training and nesting, a ramp period while agents learn your program, and enough weeks of stable performance to judge results. Simple inbound programs can be evaluated sooner, while complex sales or B2B programs with longer cycles need more time. Agree on success criteria before the pilot starts.",
      },
      {
        q: "What SLAs should be in a call center contract?",
        a: "Common SLAs include service level, average speed of answer, abandonment rate, quality score and, for outbound, contact or conversion targets. Define each metric precisely, including measurement intervals and exclusions, and attach remedies to only a few critical ones while tracking the rest as KPIs. Also cover reporting frequency, data ownership, security obligations and termination rights.",
      },
      {
        q: "Should I choose an onshore, nearshore or offshore call center?",
        a: "Choose based on audience, complexity and budget. Onshore U.S. teams typically cost roughly $25–$45 per agent hour and suit regulated or highly complex work. Nearshore Latin American teams, at roughly $8–$18, work in U.S.-aligned time zones. Offshore Philippine teams, at roughly $6–$14, offer strong English and around-the-clock coverage. Many programs blend models.",
      },
    ],
  },
  {
    slug: "how-to-generate-mortgage-leads",
    title:
      "How to Generate Mortgage Leads in 2026: Sources, Consent and the Call Workflow",
    metaTitle: "How to Generate Mortgage Leads: Sources, Consent",
    metaDescription:
      "How to get mortgage leads from referral partners, your own channels, purchased leads and past customers, and the consent check to run before each call.",
    excerpt:
      "A guide for loan officers and brokers: the four places mortgage leads come from, the consent and licensing question each one raises, and the call workflow that hands every qualified borrower to a licensed loan officer.",
    date: "2026-12-07",
    updated: "2026-12-18",
    category: "Lead Generation",
    primaryKeyword: "how to generate mortgage leads",
    body: 'To generate mortgage leads, work four sources: referral partners such as real estate agents, your own channels (website, local search, events), purchased leads, and past customers and applicants in your database. Each needs a permission check before anyone calls. Callbrisk\'s agents can call those leads for you, billed per agent hour, and hand qualified borrowers to your licensed loan officers.\n\nWhatever the source, the call does the same job: qualify the borrower, then book an appointment or transfer a live call to a licensed loan officer, who takes the application and handles any discussion of rates or terms.\n\nEach source also hands you a different permission to call. A borrower who was referred to you or who contacted you expects the call. A purchased lead is only as usable as the consent record behind it. A past customer whose number is on the National Do Not Call Registry can receive a live sales call without written consent only inside the established-business-relationship window: 18 months after a transaction or three months after an inquiry under the FCC\'s rule, 540 or 90 days under the FTC\'s Telemarketing Sales Rule. Prerecorded calls need written consent either way.\n\n## How do you generate mortgage leads? Four sources and what each lets you do on the phone\n\nBefore "will this borrower close?", every source answers two questions: may you call this person, and does getting the lead raise a licensing or payment issue?\n\n| Source | How you get it | What permits a phone call | Licensing or payment question | Call workflow that fits |\n|---|---|---|---|---|\n| Referral partner | Agents, planners, CPAs, insurance agents, builders | The borrower\'s prior express invitation or permission (47 CFR 64.1200(f)(15)(i)); for a registry number, a signed written agreement (64.1200(c)(2)(ii)) | Any payment for the referral (RESPA Section 8, 12 USC 2607) | The loan officer calls personally |\n| Your own channels | Inbound calls, web forms, local search, content, events | The inquiry: three months (FCC, 64.1200(f)(5)) or 90 days (TSR, 16 CFR 310.2(q)); prior express written consent for prerecorded marketing calls, and for marketing calls or texts to cell phones from an autodialer as the TCPA defines it (64.1200(a)(2)-(3)) | What ads and emails may say (12 CFR 1026.24; 15 USC 7704) | Call back inside the window, qualify, book or transfer |\n| Purchased leads (shared, exclusive or aged) | A lead seller\'s own forms | A consent record that authorizes your company (64.1200(f)(9); 16 CFR 310.4(b)(1)(iii)(B)) | Whether paying per lead is paying for a referral (12 CFR 1024.14) | Consent and do-not-call checks, qualify, transfer or book |\n| Past customers and past applicants | Your loan origination system and CRM | The established business relationship: 18 months or three months (FCC); 540 days or 90 days (TSR) | None new; a do-not-call request ends the relationship (64.1200(f)(5)(i)) | Sort by window, scrub, qualify, book or transfer |\n| Prescreened or trigger list (a credit-bureau feed, not a fifth source) | A credit bureau, after another lender\'s mortgage inquiry | Whether the bureau may furnish it to you at all (Public Law 119-36); then the usual checks | Whether you hold the consumer\'s authorization, mortgage or account | Only after counsel confirms you qualify |\n\nThe third column ranks the sources by who created the reason to call: referrals and your own inquiries carry one the borrower created; your database carries one that expires; purchased leads carry only what the lead seller\'s form says.\n\nThere is no free source of mortgage leads for loan officers. Referrals and your own channels cost time; purchased leads cost money and carry a consent risk the other sources do not, because someone else collected the permission; your database is cheapest to reach but limited by its windows. Judge every source by cost per funded loan, counting the hours spent calling it.\n\nAlready holding more leads than your loan officers can call? [See how Callbrisk\'s mortgage calling programs hand off qualified borrowers](/industries/mortgage) or [ask for a written quote](/contact).\n\n## How do you get mortgage referrals from real estate agents and other partners?\n\nA referral partner sees a client\'s need for financing before you do. Real estate agents are the obvious ones: most buyers they represent who are not paying cash need a lender. Financial planners, CPAs, insurance agents and home builders are worth approaching too. We found no neutral source that measures which type produces the most closed loans, so pick partners by how often their clients need financing and how well your loan products fit them.\n\nGive a partner reliability: same-day callbacks, a pre-approval the agent can attach to an offer, a status update before a closing date slips. Co-marketing (a joint open-house flyer, a first-time buyer class) gives the partner something to hand out, and a piece that promotes your loans can be an advertisement under Regulation Z (12 CFR 1026.2(a)(2)), so the line in the next section applies to it.\n\n### Paying partners: what RESPA Section 8 prohibits\n\nRegulation X puts the referral-fee ban plainly: "[A company may not pay any other company or the employees of any other company for the referral of settlement service business](https://www.ecfr.gov/current/title-12/section-1024.14)" (12 CFR 1024.14(b)). Section 8 does not bar payment "[for services actually performed](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap27-sec2607.htm)" (12 USC 2607(c)(2)), and whether a co-marketing cost split or any other partner arrangement falls on that side of the line is for your counsel to decide before money changes hands.\n\n### Calling a referred borrower\n\nUnder the FCC\'s TCPA rules, a "telephone solicitation" does not include a call made to a person "[with that person\'s prior express invitation or permission](https://www.ecfr.gov/current/title-47/section-64.1200)" (47 CFR 64.1200(f)(15)(i)). Whether a referral gives you that permission depends on what the borrower agreed to, so write down who referred them, when, and the number they said to use. That note documents the referral, but it is not a signed agreement: for a number on the National Do Not Call Registry, the FCC\'s rule accepts permission only when it is "evidenced by a signed, written agreement between the consumer and seller" (64.1200(c)(2)(ii)). Check the registry, or have the borrower contact you first, before a sales call.\n\nA phone team adds least here: the borrower expects the loan officer the partner named, and the partner will hear how that call went. Make it yourself.\n\n## How do you generate your own mortgage leads online and locally?\n\nYour own channels produce inquiries the borrower starts: a call from a search listing, a form on your site, a sign-up at a homebuyer class. Each opens an inquiry window: three months under the FCC\'s rule, 90 days under the Telemarketing Sales Rule (both cited in the past-customers section below). Once it closes, a number on the National Do Not Call Registry needs written consent before a sales call.\n\n### Build consent into your inquiry form\n\nPrerecorded marketing calls, and marketing calls or texts sent to a cell phone with an automatic telephone dialing system as the TCPA defines it, are allowed only "[with the prior express written consent of the called party](https://www.ecfr.gov/current/title-47/section-64.1200)" (64.1200(a)(2)-(3)): a signed agreement that "clearly authorizes the seller to deliver or cause to be delivered" them and names the number (64.1200(f)(9)). [Facebook v. Duguid](https://www.supremecourt.gov/opinions/20pdf/19-511_p86b.pdf) (2021) limits that dialing system to equipment that stores or produces telephone numbers with a random or sequential number generator. State laws and do-not-call rules can still require consent.\n\nPut the consent line next to the phone field, name your company in it, say which calls and texts it covers, and store each submission with its date, time and wording. The FCC\'s "one-to-one" consent rule is gone: the Eleventh Circuit vacated it in [Insurance Marketing Coalition v. FCC](https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf) (filed January 24, 2025: "One-to-one consent is not required"), and the current 64.1200(f)(9) has no one-to-one wording.\n\n### Ads, content and email\n\n- **Ads and content.** An advertisement that states specific credit terms "[shall state only those terms that actually are or will be arranged or offered by the creditor](https://www.ecfr.gov/current/title-12/section-1026.24)" (12 CFR 1026.24(a)). Mention a down payment, a repayment period, a payment amount or a finance charge, and extra disclosures become mandatory (1026.24(d)).\n- **Email.** Commercial email needs "[clear and conspicuous identification that the message is an advertisement or solicitation](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap103-sec7704.htm)" (not needed when the recipient gave prior affirmative consent to the message), a notice of how to opt out and "a valid physical postal address of the sender"; once someone opts out, sending them commercial email that falls within the scope of their request more than 10 business days later is unlawful (15 USC 7704(a)(4)).\n\nHave counsel approve the templates once, then reuse them. The workflow: answer inbound calls when they ring, call back each web inquiry while the borrower still remembers the form, qualify, then book an appointment or transfer a live call to a licensed loan officer.\n\n### Which local and online tactics should a loan officer start with?\n\nPick two or three you can keep up every week rather than trying all of them. Each one below produces inquiries the borrower starts, so each one opens the inquiry window described above.\n\n| Tactic | What you do | What it costs you | Inquiries it tends to bring | Rule to check first |\n|---|---|---|---|---|\n| Google Business Profile and reviews | Keep categories, hours and service area current; ask every closed borrower for a review | Time | Local "loan officer near me" style searches | Your company\'s policy on individual profiles; ad rules if posts state terms |\n| Loan-program pages | One page per program you actually close, such as FHA, VA, first-time buyer or refinance | Writing time, or a writer | Borrowers who already know which loan they want | Regulation Z: state only terms you actually offer (12 CFR 1026.24(a)) |\n| Homebuyer classes and events | Co-host with an agent or builder; collect contact details with a consent line | Time, venue, printing | First-time buyers months before they apply | RESPA Section 8 if a partner is paid anything |\n| Email to past inquiries | A monthly note with a single, useful topic per issue | An email tool | Borrowers who asked once and went quiet | CAN-SPAM opt-out and postal address (15 USC 7704) |\n| Paid search | Bid on program and local searches, sending clicks to your own page | Cost per click | Fast, high-intent inquiries | Regulation Z triggering terms in the ad text |\n| Social posts and short video | Explain one loan question per post | Time, or ad spend | Local followers who ask by message | A post that promotes your loans can be an advertisement under Regulation Z |\n\nTrack every inquiry to its tactic in your CRM, then judge each by cost per funded loan, counting your own hours.\n\n## Should you buy mortgage leads: shared, exclusive or aged?\n\nLead sellers collect inquiries on their own sites and sell them as shared, exclusive or aged leads. This guide quotes no lead prices. Measure a lead seller with your own numbers:\n\n**Cost per funded loan** = (lead spend + the cost of calling those leads) ÷ loans funded from that lead seller. Work out the same figure for referrals and your database, so every source sits on one scale.\n\n### Ask for the consent record before you dial\n\nThe borrower filled in the lead seller\'s form, not yours. Before anyone dials, get five answers from the lead seller for every lead:\n\n1. **What the person agreed to**: the exact consent wording. Prior express written consent must be an agreement that "clearly authorizes the seller to deliver or cause to be delivered" the calls (64.1200(f)(9)), and the FCC\'s "seller" is your company, the party "[on whose behalf a telephone call or message is initiated](https://www.ecfr.gov/current/title-47/section-64.1200)" (64.1200(f)(10)).\n2. **On which form**: the page where it was collected. The TSR\'s established business relationship rests on an inquiry about a good or service "offered by the seller" (16 CFR 310.2(q)), so whether the lead seller\'s form gives you a relationship of your own is a question for counsel.\n3. **When**: the date and time of the submission; every window runs from it.\n4. **Which number**: the number the consent covers. For a number on the National Do Not Call Registry, the TSR\'s written-agreement exception needs the person\'s authorization that "[calls made by or on behalf of a specific party may be placed to that person](https://www.ecfr.gov/current/title-16/section-310.4)", with the number and the person\'s signature (310.4(b)(1)(iii)(B)(1)).\n5. **Whether it names your company**: a consent that refers only to unnamed "marketing partners" gives you little evidence that it "clearly authorizes" your company (see question 1). A consent that names several companies, yours among them, is no longer barred, but whether a given form covers you is for counsel.\n\nThe FCC\'s rules also reach the company the calls are made for: the registry rule\'s safe harbor is written for anyone making telephone solicitations "or on whose behalf telephone solicitations are made" (64.1200(c)(2)), and under the company-specific do-not-call rule "the person or entity on whose behalf the call is made will be liable for any failures to honor the do-not-call request" (64.1200(d)(3)). Hiring a caller does not take the lender out of the rules.\n\nA lead seller who cannot produce the record has sold you a name and a number. Hold that lead until your counsel says how it may be called.\n\n### Paying per lead\n\nRegulation X defines a referral as an action that "[has the effect of affirmatively influencing the selection](https://www.ecfr.gov/current/title-12/section-1024.14)" of a settlement-service provider by a person who will pay for that service (12 CFR 1024.14(f)(1)). That is why a lead purchase agreement, above all one priced per borrower, goes to your counsel before you sign it. [Our guide to the laws on buying and calling mortgage leads](/blog/mortgage-lead-generation-laws) sets out how Section 8 treats per-lead, per-transfer and per-loan pricing and which states license lead generators.\n\nThe workflow: consent check, do-not-call check, a call within hours of delivery, qualify, then transfer a live call to a licensed loan officer or book an appointment.\n\n## How do you turn past customers and past applicants into new loans?\n\nHere you already hold the relationship. Under the FCC\'s rule, an established business relationship covers a borrower\'s purchase or transaction with you "[within the eighteen (18) months immediately preceding the date of the telephone call](https://www.ecfr.gov/current/title-47/section-64.1200)", and an inquiry or application "within the three months immediately preceding the date of the call" (47 CFR 64.1200(f)(5)). Under the Telemarketing Sales Rule the same windows are 540 days after a transaction and 90 days after an inquiry or application ([16 CFR 310.2(q)](https://www.ecfr.gov/current/title-16/section-310.2)). A past applicant who never closed sits in the inquiry window. A borrower\'s seller-specific do-not-call request "terminates an established business relationship" even if they keep doing business with you (64.1200(f)(5)(i)).\n\n### Put a date column in your database\n\nAdd four fields to the export: closing date, application date, last inquiry date and a do-not-call flag. Sort every record into three groups: inside a transaction window, inside an inquiry window, or outside both. A number in the third group can be called only if it is not on the National Do Not Call Registry or you hold written consent, and in every group, prerecorded marketing calls, and marketing calls or texts sent to a cell phone with an automatic telephone dialing system as the TCPA defines it, need prior express written consent (64.1200(a)(2)-(3)).\n\n### A workflow for the list\n\n1. **Export** the records with the four date fields.\n2. **Remove** anyone who asked you not to call. Under the TSR you may not call a person who "[previously has stated that he or she does not wish to receive an outbound telephone call](https://www.ecfr.gov/current/title-16/section-310.4)" made for you (16 CFR 310.4(b)(1)(iii)(A)).\n3. **Tag** each record with its relationship date and the window it sits in.\n4. **Scrub** every number outside a window against the National Do Not Call Registry. To use the FCC\'s and FTC\'s safe harbors, your scrub must rely on registry data pulled "no more than 31 days prior to the date any call is made", with records of the process (64.1200(c)(2)(i)(D); 310.4(b)(3)(iv)).\n5. **Call** between 8 a.m. and 9 p.m. in the called person\'s local time (64.1200(c)(1); 310.4(c)).\n6. **Qualify, then book an appointment or transfer a live call** to a licensed loan officer.\n7. **Record** the outcome and any do-not-call request, so the next export starts clean.\n\n## Can you still use trigger leads after the Homebuyers Privacy Protection Act?\n\nSince early March 2026, the [Homebuyers Privacy Protection Act](https://www.govinfo.gov/content/pkg/PLAW-119publ36/html/PLAW-119publ36.htm) (Public Law 119-36) has let a bureau pass you a report from another lender\'s mortgage inquiry only as a firm offer of credit, and only if you hold the borrower\'s authorization, originated or service their current mortgage, or are a bank or credit union holding a current account for them. If none of those describes you, a trigger list is not a source for you; build on the four sources above instead. Ask counsel before relying on one, and see [which lenders can still receive a trigger list, and under which route](/blog/mortgage-trigger-leads).\n\n## What happens on a mortgage lead call, step by step?\n\nEvery source ends in the same call:\n\n1. **Permission to call**: the consent record or the relationship date for this number.\n2. **Do-not-call check**: your own list, then the National Do Not Call Registry for numbers outside a window.\n3. **Calling hours**: 8 a.m. to 9 p.m. at the borrower\'s location.\n4. **Connection**: if a dialer places the call, connect the borrower to a person at once. The TSR treats a call as abandoned when no sales representative comes on the line "[within two (2) seconds of the person\'s completed greeting](https://www.ecfr.gov/current/title-16/section-310.4)" (16 CFR 310.4(b)(1)(iv)), and its abandoned-call safe harbor has strict conditions (310.4(b)(4)).\n5. **Qualify** the borrower, using [the questions that qualify a borrower by phone](/blog/lead-qualification-process).\n6. **Book an appointment or transfer a live call** to a licensed loan officer.\n7. **Record the outcome**, including any request to stop calling. The FCC requires a do-not-call request to be honored within a reasonable time that "[may not exceed ten (10) business days from the receipt of such request](https://www.ecfr.gov/current/title-47/section-64.1200)" (64.1200(d)(3)), and a borrower may revoke consent. The FCC lets the caller name the way to revoke (an opt-out key on the call, a reply word such as "stop" to a text, or a website or phone number) and requires that method to be disclosed on the call or in the text (64.1200(a)(10)).\n\n### What your callers may not discuss with a borrower\n\nUnder the SAFE Act, a person who takes a residential mortgage loan application and offers or negotiates its terms for pay is a loan originator (12 USC 5102(4)), and Regulation H counts steering a borrower to a particular lender for someone else\'s incentive as offering or negotiating terms (12 CFR 1008.103(c)(2)(i)(C)). [Our mortgage page quotes both and shows where a screening call stops](/industries/mortgage).\n\nKeep callers to collecting information and transferring the borrower: no rate quotes, no negotiating terms, no steering toward a lender. The Act also lists "collecting information on behalf of the consumer" as one way of assisting a consumer, and state definitions can be broader, so ask counsel where your callers\' questions sit in each state you lend in. Regulation Z\'s loan originator definition is broader still: it covers a person who, for compensation, "assists a consumer in obtaining or applying to obtain" credit, including a creditor\'s contractor (12 CFR 1026.36(a)(1)), so have counsel review the script and how callers are paid. Scripts should leave out the Regulation Z triggering terms (down payment, number of payments, payment amount, finance charge) unless your compliance team supplies the disclosures.\n\nThe compliance page lists [the consent and do-not-call steps a calling program can add](/compliance).\n\n## The rules this guide cites, in one table\n\nEvery rule below is quoted and cited in the sections above; this table is a quick index to them. State laws can add stricter calling, texting and licensing rules.\n\n| Rule | What it governs in lead generation | Where it bites |\n|---|---|---|\n| FCC TCPA rules, 47 CFR 64.1200 | Written consent for prerecorded marketing calls and for autodialed marketing calls or texts to cell phones; the National Do Not Call Registry; calling hours; company do-not-call lists | Every outbound call or text |\n| FTC Telemarketing Sales Rule, 16 CFR 310 | Registry and company do-not-call rules, relationship windows of 540 and 90 days, calling hours, abandoned calls | Sales calls to consumers |\n| RESPA Section 8, 12 USC 2607, and Regulation X, 12 CFR 1024.14 | Paying anyone for referring settlement-service business | Partner deals and lead purchase agreements |\n| Regulation Z advertising, 12 CFR 1026.24 | Advertised terms must be ones you actually offer; triggering terms require extra disclosures | Ads, social posts, flyers, call scripts |\n| CAN-SPAM Act, 15 USC 7704 | Ad identification, a working opt-out, a postal address, opt-outs honored within 10 business days | Commercial email |\n| SAFE Act, 12 USC 5102, and Regulation H, 12 CFR 1008.103 | Who counts as a loan originator and must be licensed or registered | What callers may say and do |\n| Homebuyers Privacy Protection Act, Public Law 119-36 | Who may receive trigger reports from another lender\'s mortgage inquiry | Trigger and prescreened lists |\n\nNot legal advice: use the table to find the question, then ask counsel how it applies to your program.\n\n## When should a loan officer hire help with the calls?\n\nA phone team is worth testing when you hold more leads, inquiries or records of past customers and past applicants than your loan officers have hours to call. In Callbrisk\'s phone-based lead generation programs, Callbrisk agents call the leads and lists you provide, answer your inbound calls, qualify each borrower against your criteria, then book an appointment or transfer a live call to a licensed loan officer on your team: see [mortgage lead programs that hand qualified borrowers to your loan officers](/industries/mortgage). Teams can be onshore, nearshore or offshore. Programs are priced per agent hour; [see the hourly ranges by team location](/pricing). Judge one by its cost per booked appointment, and start with a pilot ([what happens in a pilot](/how-it-works)).\n\n### Who should not hire a calling team\n\n- **Your pipeline is mostly warm referrals.** Those borrowers expect you; call them personally.\n- **Your leads carry no consent record and sit outside every relationship window.** If those numbers are on the registry, there may be no lawful sales call to make.\n- **You need callers to take applications and quote rates or negotiate terms.** Under the SAFE Act and state licensing laws, a person who takes a mortgage application and offers or negotiates loan terms for pay must be a licensed or registered loan originator, and state definitions can be broader. That work belongs with your licensed loan officers.\n- **Your pipeline is too small to fill agent hours.** A handful of calls a day is cheaper to make yourself.\n- **You want a promised number of appointments or loans.** A calling team supplies hours; borrowers decide whether to book.\n\nIf one of these fits, run both workflows above in-house. If none does, [tell us which lead sources you hold](/contact).\n\n*Legal citations last checked: 2026-12-07; guide updated 2026-12-18. Not legal advice: this guide states what the cited rules say. Talk to your counsel about your program and the state laws that apply to it.*',
    relatedServices: ["lead-generation"],
    faqs: [
      {
        q: "How can I get mortgage leads without buying them?",
        a: 'From three sources you control: referral partners such as real estate agents, financial planners and builders; your own channels, meaning your website, local search listings, content and events; and the past customers and past applicants already in your database. If you are a loan officer looking for leads without paying a lead seller, the catch is that "free" still costs your time: partner meetings, content, and someone to call the list inside its relationship window.',
      },
      {
        q: "How fast should I call a new mortgage lead?",
        a: "This guide gives no minute count, because none we found came from a neutral study. The rules set the outer limits instead: calls only between 8 a.m. and 9 p.m. at the borrower's location and, for a number on the National Do Not Call Registry with no written consent, inside the inquiry window, three months under the FCC rule or 90 days under the Telemarketing Sales Rule. Within those limits, call while the borrower still remembers asking.",
      },
      {
        q: "Can I text mortgage leads instead of calling?",
        a: 'The FCC\'s do-not-call rules apply to "telephone solicitations or telemarketing calls or text messages to wireless telephone numbers" (47 CFR 64.1200(e)), so texts raise the same consent question as calls. Marketing texts sent with an automatic telephone dialing system, as the TCPA defines one, need prior express written consent. A borrower can revoke consent. The caller may designate the revocation method, and texts that rely on reply words must recognize standard words such as "stop", "quit" or "unsubscribe" (47 CFR 64.1200(a)(10)). Keep the consent record behind every number you text, and ask counsel how state texting laws apply to your program.',
      },
      {
        q: "Do trigger leads still work for lenders?",
        a: "Only for a lender that meets one of the Homebuyers Privacy Protection Act's conditions, listed in the trigger-lead section above, and then only as a firm offer of credit. Every other lender builds on referral partners, its own channels and its past customers and past applicants. Ask counsel before relying on trigger data.",
      },
    ],
  },
  {
    slug: "how-to-get-hvac-leads",
    title:
      "How to Get HVAC Leads: New Demand, Existing Customers and the Calls That Book Them",
    metaTitle: "How to Get HVAC Leads: New and Existing Demand",
    metaDescription:
      "How to get HVAC leads from paid, local and referral sources, and how to book past customers, maintenance-agreement renewals and unsold estimates by phone.",
    excerpt:
      "A guide for HVAC owners: where new demand comes from, how to work the customers already on your books, and the phone work that turns both into booked appointments in peak weeks and the shoulder season.",
    date: "2026-12-07",
    category: "Lead Generation",
    primaryKeyword: "how to get hvac leads",
    body: 'HVAC leads come from two places: new demand from homeowners who reach you now, and existing demand from customers already on your books. How to get HVAC leads that turn into work comes down to your open technician slots and the season: paid, local and referral sources fill the phones in peak weeks, while past customers, maintenance-agreement renewals and unsold estimates fill open slots in the spring and fall shoulder season, but only if someone calls them within the federal calling-hour, Do Not Call and consent rules.\n\nNew demand means Google Local Services Ads, search ads, your Google Business Profile, referrals, trade partners and leads you buy. Existing demand means your past-customer list, maintenance-agreement holders and unsold estimates. This guide covers how to generate HVAC leads from each source, the call workflow for each list you already own, and when a phone team that can qualify, book an appointment or transfer a live call is worth testing.\n\n## How to get HVAC leads: start from your open technician slots\n\nAsking how to get more HVAC leads usually means asking how to fill next week\'s schedule. A lead that arrives when every technician is booked has to wait, and the homeowner may not. So count capacity before you pick a source.\n\n### Which slots are open: repair, tune-up or replacement consultation?\n\nSplit open time by the kind of work it can take, because each kind is filled from a different place:\n\n- **Repair slots** fill from new demand: inbound calls, ad and form leads, referrals.\n- **Tune-up slots** fill from existing demand: past customers and maintenance-agreement holders.\n- **Replacement consultation slots** (your comfort advisor\'s time) fill from both: replacement inquiries and unsold estimates.\n\nFill in this planner each week before you spend on a source:\n\n| Week of | Open repair slots | Open tune-up slots | Open consultation slots | Source to fill them |\n|---|---|---|---|---|\n| | | | | |\n| | | | | |\n\n*Illustrative example, not client data.* A shop with 4 technicians, each able to take 4 calls a day, has 4 × 4 × 5 = 80 technician slots in a five-day week. If 62 are already booked, 80 − 62 = 18 slots are open. If most of those 18 are midweek mornings, a past-customer tune-up list can be scheduled into those exact mornings; an ad campaign sends calls when homeowners call.\n\nThe best way to get HVAC leads for a given week is the source that fills the slot type you actually have open.\n\n## New demand: paid, local and referral sources\n\nNew demand is a homeowner who reaches you first. Each source hands you something different, and each needs its own phone work before it becomes a booked appointment.\n\n### Google Local Services Ads: what Google charges you for\n\nAs of December 2026, Google says: "You\'re charged for each valid lead you receive through your Local Services ad" ([Google Local Services Help](https://support.google.com/localservices/answer/7195435?hl=en)). There is no single price: "Lead prices may vary depending on your location, the job type, the type of lead, or your bidding mode." Poor leads can be reported in each lead\'s Feedback Survey. Missed calls during business hours can be charged too, so while the ads run the line has to be covered; [why paid HVAC leads go unbooked](/industries/hvac) sets out Google\'s missed-call rule.\n\n### Search ads and your Google Business Profile\n\nSearch ads and a Google Business Profile both send calls and web forms: calls need someone to pick up, forms need a call-back. Ask for reviews; never pay for them. Google\'s Maps policy bars offering "incentives – such as payment, discounts, free goods and/or services - in exchange for posting any review," and incentivized reviews "will be removed from Maps" ([Google Maps content policy](https://support.google.com/business/answer/2622994?hl=en)).\n\n### Referrals and trade partners\n\nReward past customers for referrals that become jobs, never for reviews. Plumbers, electricians, roofers and property managers can come across old furnaces and struggling air conditioners on their own jobs. A referral arrives as a name and a number, so call it back promptly.\n\n### Lead marketplaces: what to ask before you buy\n\nBefore you buy, ask in writing: is the lead shared with other contractors or sold to you alone, what did the homeowner ask for, and what consent record sits behind the number? [The five questions to put to any home improvement lead vendor](/industries/home-services) go further, and explain why the FTC\'s [2023 final order against HomeAdvisor](https://www.ftc.gov/news-events/news/press-releases/2023/04/ftc-approves-final-order-against-homeadvisor-inc-deceptively-marketing-its-leads-home-improvement) makes written answers worth having. The case says nothing about any marketplace today; it shows why the question is fair.\n\n| Source | What it hands you | Phone work it needs | What to measure |\n|---|---|---|---|\n| Local Services Ads | A call or a message | Answer in business hours, qualify, book an appointment | Cost per booked appointment |\n| Search ads and Google Business Profile | A call or a web form | Answer; call forms back; qualify; book an appointment | Cost per booked appointment |\n| Referrals and trade partners | A name and a number | Call back, qualify, book an appointment | Cost per booked appointment |\n| Lead marketplaces | A shared or sold-once lead | Call back, confirm the request, qualify, book an appointment | Cost per booked appointment |\n\nEvery row in this table ends with someone having to reach the homeowner. Cost per booked appointment is the source\'s spend plus the hours spent calling it, divided by the appointments it produced.\n\n## Existing demand: past customers, maintenance agreements and unsold estimates\n\nExisting demand costs no ad spend, but it is booked only if someone is assigned to call it. These homeowners already know your trucks, have equipment you have serviced, and are already in your field-service or accounting system. Three lists matter.\n\n### Your past-customer list: who to call first\n\nPull every customer with a service visit on record and sort by:\n\n1. **Last service date.** The longer since a visit, the stronger the reason to call.\n2. **Equipment type.** Call air-conditioner and heat-pump owners about cooling in spring, and furnace and heat-pump owners about heating in fall.\n3. **Equipment age.** Older systems give a reason to offer a check-up now and a replacement conversation later.\n\nThe reason to call is one homeowners can check for themselves. ENERGY STAR advises: "Keep your cooling and heating system at peak performance by having a contractor do annual pre-season check-ups," and "it\'s best to check the cooling system in the spring and the heating system in the fall" ([ENERGY STAR maintenance checklist](https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist)). Before anyone dials, remove every customer who asked not to be called.\n\n### Maintenance-agreement renewals by phone\n\nAn HVAC maintenance agreement that does not renew automatically renews only if someone asks. Call each agreement holder before the term ends, not after it lapses, and book the tune-up on the same call so the renewal and the visit happen in one conversation. A renewal call can follow an outline your office approves before anyone dials:\n\n1. **Who is calling**: the caller\'s name and your company\'s name.\n2. **Why now**: the agreement\'s end date and the tune-up the season calls for.\n3. **The terms**: price, visits included, length of term and how to cancel, read exactly as approved.\n4. **The booking**: two open tune-up slots offered, then the address and the equipment confirmed.\n5. **The outcome**: renewed, declined, call back on an agreed date, or a do-not-call request, recorded on the customer record.\n\nIf your agreements renew automatically, check your state\'s automatic-renewal rules with counsel before you script the call.\n\n### Unsold estimates: re-open the replacement conversation\n\nAn unsold estimate is a homeowner who already let a comfort advisor into the house and heard a price. Call to ask what stopped the decision, whether the old system is still running, and whether the people who decide can meet again. Book an appointment for your comfort advisor with every decision-maker present. When the homeowner wants to talk now, transfer a live call to the comfort advisor or the office rather than promising a call back.\n\n### The call workflow for any list you already own\n\n1. **Pull the list** from your field-service or accounting system, with last service date, equipment type, equipment age, phone number and agreement status.\n2. **Remove do-not-call requests** and check each record against the established business relationship window that applies to that call (see the rules section below).\n3. **Sort by season and equipment**: cooling equipment in spring, heating equipment in fall, oldest equipment and lapsing agreements first.\n4. **Approve the script and disclosures**: who is calling, for which company, why, and the exact renewal or offer terms.\n5. **Call within permitted hours**: 8 a.m. to 9 p.m. in the homeowner\'s local time under both federal rules.\n6. **Qualify** the homeowner with [the questions that qualify a homeowner on the phone](/blog/lead-qualification-process): the problem, the equipment, the decision-makers and the timing.\n7. **Book an appointment** into an open slot of the right type, or transfer a live call to the comfort advisor or office.\n8. **Record the outcome** on the customer record, including any do-not-call request, the same day.\n\nA list worked this way tells you, each week, how many open slots it filled and which records still need a call.\n\n## HVAC leads by season: peak weeks and the shoulder season\n\n### Why HVAC demand follows the weather\n\nThe U.S. Energy Information Administration reports that space heating and air conditioning take "more than half—52% in 2020—of a household\'s annual energy consumption" and are "mostly seasonal" ([EIA, Use of energy in homes](https://www.eia.gov/energyexplained/use-of-energy/homes.php)). If your own call history shows the same swing, the first hot or cold week is when answering matters most, and the weeks between are when your lists matter most. When those weeks bring more calls than your office can pick up, an [HVAC answering service](/services/answering-services/hvac) can take the overflow and the after-hours calls; [the best answering services for HVAC companies](/blog/best-answering-services-hvac) compares what each one charges for a heat-wave month.\n\n### Which lists to call in spring and fall\n\nIf spring and fall are your slow season, that shoulder season is when existing demand earns its place: ENERGY STAR\'s spring cooling check and fall heating check give every past customer a reason to book. In peak weeks the work is answering; in the shoulder season it is calling out. Check your own call history for the weeks when each starts.\n\n| Season | Demand that comes to you | List to call out | Outcome |\n|---|---|---|---|\n| Summer peak (cooling) | Inbound repair calls; ad and form leads | Call-backs on missed calls and forms | Book an appointment, or transfer a live call |\n| Fall shoulder | Fewer inbound calls | Heating tune-ups for past customers; maintenance-agreement renewals; unsold estimates | Book an appointment |\n| Winter peak (heating) | Inbound no-heat calls; ad and form leads | Call-backs on missed calls and forms | Book an appointment, or transfer a live call |\n| Spring shoulder | Fewer inbound calls | Cooling tune-ups for past customers; maintenance-agreement renewals; unsold estimates | Book an appointment |\n\nRegions with mild winters or long summers shift these weeks, so set the calendar from your own call history.\n\n## Calling and texting customers you already have: the federal rules\n\nThe established business relationship is an exception inside the Do Not Call rules, with different figures under the FCC and FTC rules.\n\n| Rule | FCC rule ([47 CFR 64.1200](https://www.law.cornell.edu/cfr/text/47/64.1200)) | FTC Telemarketing Sales Rule ([16 CFR 310.2](https://www.law.cornell.edu/cfr/text/16/310.2), [310.4](https://www.law.cornell.edu/cfr/text/16/310.4)) |\n|---|---|---|\n| Relationship after a purchase | "eighteen (18) months" before the call | "540 days" before the call |\n| Relationship after an inquiry | "three months" before the call | "90 days" before the call |\n| Calling hours | No calls "before the hour of 8 a.m. or after 9 p.m." local time | "between 8:00 a.m. and 9:00 p.m." local time |\n| Registered numbers | Registrations "must be honored indefinitely"; calls to a person "with whom the caller has an established business relationship" are not telephone solicitations (64.1200(f)(15)) | Callable only with "express agreement, in writing" or an "established business relationship" |\n| Seller-specific do-not-call request | Ends the relationship; currently honored within a period that "may not exceed ten (10) business days" | No call to a person who "previously has stated that he or she does not wish to receive an outbound telephone call" |\n\n### Does the established business relationship cover robocalls or automated texts?\n\nThe established business relationship does not cover prerecorded calls or texts sent with an autodialer as the TCPA defines it. The FTC\'s guide says sellers may place "live telemarketing calls from a sales agent (but not automated calls or robocalls)" to such customers, "provided the consumer has not asked to be on the seller\'s entity-specific Do Not Call list" ([FTC](https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule)). Prerecorded or artificial-voice marketing calls, and marketing calls or texts sent with an autodialer as the TCPA defines it, require the consumer\'s prior express written consent ([47 CFR 64.1200(a)(2)-(3)](https://www.law.cornell.edu/cfr/text/47/64.1200); [Facebook, Inc. v. Duguid](https://www.supremecourt.gov/opinions/20pdf/19-511_p86b.pdf), 2021). Whether your texting tool is an autodialer under Duguid is a question for your counsel.\n\nThis summarizes federal rules; it is not legal advice. State laws can add rules, so talk to your counsel, and see [which consent-record and Do Not Call steps a Callbrisk program can include](/compliance).\n\n## When to hand HVAC calls to a phone team\n\nHiring help makes sense when you have open slots and lists nobody has time to call. A Callbrisk phone-based lead generation program works your lists by outbound calls and answers inbound calls for your business. Agents qualify each homeowner against the criteria you set, then book an appointment with your team or transfer a live call. Teams are onshore, nearshore or offshore, and agents are background-checked. A program for your lists can include DNC scrubbing, consent-record keeping and call recording, agreed before the first list is called.\n\nIf that is your next step, see [HVAC lead generation programs built around your open slots](/industries/hvac). Programs are priced per agent hour; [Callbrisk\'s quoted ranges per agent hour](/pricing) are onshore $25-$45, nearshore $8-$18 and offshore $6-$14. Start with a pilot so you can count booked appointments against agent hours before committing: here is [what happens in a pilot](/how-it-works).\n\n### When to keep the calls in-house\n\n- **No open capacity.** If technicians and the comfort advisor are fully booked, more calls add nothing. Add capacity first.\n- **A list too small to fill agent hours.** A few dozen records are a job for your own office this week, using the workflow above.\n- **No history or consent record to call from.** Customers outside every established business relationship window, with no consent record, may not be callable at all if their numbers are on the Registry.\n- **You want a promised number of appointments.** A calling team works the hours; it cannot decide how many homeowners say yes. A pilot measures what your lists produce.\n\nIf any of these fits, work the list in-house with the eight steps above. If none does, [tell us your open slots and the lists you hold](/contact).\n',
    relatedServices: ["lead-generation"],
    faqs: [
      {
        q: "How much do HVAC leads cost?",
        a: 'Google, which sells Local Services leads, publishes no single price: it says lead prices "may vary depending on your location, the job type, the type of lead, or your bidding mode." Judge any source by cost per booked appointment instead: what you paid for the leads plus the calling time, divided by the appointments they produced. A cheap lead nobody reaches books nothing.',
      },
      {
        q: "How can I get HVAC leads for free?",
        a: "The sources with no ad spend are your Google Business Profile, referrals from customers and trade partners, and the lists you already hold: past customers, maintenance-agreement holders and unsold estimates. None of them is free to work. Someone in your office, or an agent paid per agent hour, still has to call them, qualify the homeowner and book an appointment, within the federal calling rules.",
      },
      {
        q: "What is the fastest way to get more HVAC leads?",
        a: "Paid sources such as Local Services Ads and search ads can send inquiries as soon as the ads run. Your own customer list can be called this week, within permitted hours and Do Not Call limits, with no new spend. Neither books anything if calls go unanswered or forms wait days for a call-back, so cover the phones before you add volume.",
      },
      {
        q: "Can I text past customers instead of calling them?",
        a: 'Texts face the same federal limits: the FCC applies its calling-hour and Do Not Call rules to "telemarketing calls or text messages to wireless telephone numbers" (47 CFR 64.1200(e)). What decides a text campaign is how your tool sends each message, measured against Facebook v. Duguid\'s autodialer definition, and whether you hold a consent record for that number. Log do-not-call requests sent by text on the same customer record as call requests, and ask counsel before any bulk send.',
      },
    ],
  },
  {
    slug: "how-to-get-roofing-leads",
    title:
      "How to Get Roofing Leads: Every Channel and the Phone Work Each One Needs",
    metaTitle: "How to Get Roofing Leads: Channels and Follow-Up",
    metaDescription:
      "How to get roofing leads by channel: which ring your phone, which leave a form or list, and call-back, qualifying and storm-week work that books inspections.",
    excerpt:
      "A guide to how to generate roofing leads, sorted by what each channel hands you (a call, a form or a list), and the phone work that turns each into an inspection appointment.",
    date: "2026-12-07",
    category: "Lead Generation",
    primaryKeyword: "how to get roofing leads",
    body: 'For a US residential roofer, roofing leads come from three kinds of channels, and each hands you something different. Referrals, past customers, a Google Business Profile and Local Services Ads make your phone ring. Your website, search ads and lead sites leave a form or message someone has to call back. Unsold estimates and canvassing notes give you a list to call. Each handoff needs its own phone work: answer every call, call forms back the same day, qualify the homeowner before a rep drives out, and book an appointment for the inspection.\n\nChannel lists are easy to find. This guide to how to get roofing leads sorts the channels by what they hand you, then covers the call-back, the first-call questions, a storm-week triage order and the federal calling rules for each handoff. Commercial roofing and insurance-claim conversations are outside its scope.\n\n## Roofing lead channels sorted by what they hand you: a call, a form or a list\n\nA **call** is a homeowner on the line now. A **form** is a request someone has to call back; a text, an email or a Local Services Ads message counts as a form here, because the phone work is the same. A **list** is names you already hold and call first. The channel decides which one arrives, and the handoff decides the phone work.\n\n| Channel | What it hands you | Phone work it needs | What it costs you |\n|---|---|---|---|\n| Referrals and past customers | A call, sometimes a text | Answer live, book an appointment | Your time |\n| Google Business Profile | A call | Answer in posted hours, return missed calls | Your time |\n| Local Services Ads | A call, a message or a booking request | Answer, call messages back | Pay per valid lead ([Google](https://support.google.com/localservices/answer/7195435?hl=en)) |\n| Search ads | A call or a form | Answer, call forms back the same day | Ad spend; $228.15 per lead in LocaliQ\'s roofing and gutters benchmark ([LocaliQ](https://www.localiq.com/blog/home-services-search-advertising-benchmarks/)) |\n| Website form | A form | Call back the same day, qualify on that call | Your time |\n| Social ads | A form | Call back, confirm homeowner and address | Ad spend |\n| Lead sites and bought leads | A form or a transferred call | Call back at once, check the consent record | Set by the seller |\n| Yard and truck signs | A call | Answer live | The signs |\n| Direct mail and door hangers | A call, then a list of non-bookers | Answer, call non-bookers back | Print and postage |\n| Door knocking and canvassing | A list of notes from the door | Call to confirm an inspection time | Canvasser time |\n| Unsold estimates | A list | Outbound call with a reason, outcome logged | Your time |\n\n### What homeowners and roofers say about channels\n\n![Two separate bar charts from Roofing Contractor\'s 2025 survey: how homeowners say they find a roofer, and where roofers say they advertise](/images/blog/how-to-get-roofing-leads-channels.svg)\n\n*Homeowner survey by [Roofing Contractor](https://www.roofingcontractor.com/articles/102121-the-homeowners-roofing-journey-in-2026) with research partner Owens Corning, gathered and analyzed by myClearInsights Hub Research, the research arm of RC\'s parent company; each homeowner participant received a $10 gift card; mean age 58. Contractor figures are from RC\'s contractor survey data. Both come from the 2025 Roofing Report and Homeowner study, completed in October 2025. The panels answer different questions asked of different groups, so they are not one ranking.*\n\nIn the survey, 74% of homeowners said they follow a recommendation from a neighbor, friend or family member, 62% would contact a roofer they\'ve worked with in the past and exactly half use internet search engines; among roofers, 70% advertise on social media, 55% rely on word-of-mouth referrals, 49% rely on Google Ads to generate calls, 42% use home services websites and 41% use local print.\n\nOn how homeowners make contact, the survey reports: "Most often, they prefer a phone call (56%) when reaching out to roofers" ([Roofing Contractor](https://www.roofingcontractor.com/articles/102121-the-homeowners-roofing-journey-in-2026)). Heating and cooling companies face the same call/form/list split; see [how to get HVAC leads](/blog/how-to-get-hvac-leads).\n\n## Channels that ring your phone: referrals, past customers, Google Business Profile and Local Services Ads\n\n**Referrals and past customers.** These are the channels homeowners in the survey say they use most. A referral caller already knows your name, so the risk is a call that goes to voicemail on a roof day. Whoever answers captures the name, the address, what is happening with the roof and a good time to look, then books an appointment before hanging up.\n\n**Google Business Profile.** Judge it by the calls it brings, using your own call log (calls in, calls answered, missed calls returned), since Google removed call history from Business Profile on July 31, 2024 ([Google](https://support.google.com/business/answer/14919056?hl=en)).\n\n**Local Services Ads.** Google\'s rule is short: "With Local Services Ads, you pay for valid leads" ([Google](https://support.google.com/localservices/answer/7195435?hl=en)), and roofers are one of the listed US categories ([Google](https://support.google.com/localservices/answer/6224841?hl=en)). The charge rules shape the phone work:\n\n- A missed call can be charged as a valid lead when "You missed a phone call during your business hours and the customer stays on the line for more than 20 seconds."\n- If a call goes to voicemail or an automated greeting during business hours, Google says "it\'s treated as a connected call and is charged if the caller stays on the line for more than 20 seconds, whether or not they leave a message."\n- "Once a lead is charged, any follow-up calls or messages with that customer are not charged again, provided there is interaction within 15 days and the contact comes from the same phone number or email address." ([Google](https://support.google.com/localservices/answer/7195435?hl=en))\n- "If you regularly fail to answer calls or respond to messages, your ad ranking may be affected." ([Google](https://support.google.com/localservices/answer/6224841?hl=en))\n\nSo a missed call during business hours can cost the lead price with no conversation at all. In our judgement, three habits prevent that: name who answers during business hours and who covers when that person is on a roof, give them a short capture list, and make it a rule that every missed call gets a call back the same day.\n\n**Yard signs and truck signs.** These ring the phone too. Treat those calls like referrals: answer live and book on the first call.\n\n## Channels that leave a form or message: your website, search ads and lead sites\n\nA form is a homeowner who raised a hand and went back to their day. This group covers website forms, search-ad conversions, Local Services message leads, social-ad forms, and forms from lead sites.\n\nGoogle says "Message leads are typically priced lower than the corresponding phone lead price, although that\'s not always the case" ([Google](https://support.google.com/localservices/answer/7195435?hl=en)). They still need a call back.\n\nSearch ads show the cost of an uncalled form most clearly. LocaliQ\'s home-services benchmarks list roofing and gutters campaigns at a **$228.15** cost per lead, a **$10.70** cost per click and a **3.70%** conversion rate, based on "a sample of 3,211 US-based search advertising campaigns from home services businesses running between April 1, 2024, and March 21, 2025"; its "averages" are medians ([LocaliQ](https://www.localiq.com/blog/home-services-search-advertising-benchmarks/)). A "lead" in that report is an ad conversion (LocaliQ also calls cost per lead "cost per conversion"), not an inspection appointment and not a job. At that median, each ad lead nobody calls back is roughly $228.15 of ad spend that produced no appointment.\n\nRoofers lean on paid search and lead sites: 49% of contractors in the Roofing Contractor survey said they rely on Google Ads to generate calls, and 42% rely on home services websites ([Roofing Contractor](https://www.roofingcontractor.com/articles/102121-the-homeowners-roofing-journey-in-2026)). Both can also deliver forms. A lead seller hands you forms or transferred calls, and you inherit whatever consent record it collected, so ask for it before you call.\n\n**What to check on the first call back, by form source (practitioner judgement):**\n\n- **Website or search-ad form.** Name the request and the page or ad it came from, confirm the address is inside your service area, then move to the first-call checklist below.\n- **Local Services Ads message.** Open with what the homeowner wrote, so they know you read it, then book or qualify on that call.\n- **Social-ad form.** Confirm the person owns the home, the address, and that they want a roof inspection before you book an estimator.\n- **Lead-site form or bought lead.** Check the consent record that came with it and whether the lead is exclusive to you, then call at once.\n\nWhat lead sellers charge, and how to compare channels on cost per booked appointment instead, is set out in [the roofing leads cost section of our roofing page](/industries/roofing).\n\n## Channels that give you a list to call: unsold estimates, past customers and canvassing notes\n\nLists are leads you already own. They need outbound calls, and each call needs a reason the homeowner will accept.\n\n- **Unsold estimates.** 66% of homeowners "said they\'d gather three quotes for roofing services" ([Roofing Contractor](https://www.roofingcontractor.com/articles/102121-the-homeowners-roofing-journey-in-2026)), so an estimate that did not close may still be undecided. Call with a reason: a storm nearby, a question left open at the estimate, a change of season.\n- **Past customers.** 62% of homeowners said they\'d contact a roofer they\'ve worked with in the past ([Roofing Contractor](https://www.roofingcontractor.com/articles/102121-the-homeowners-roofing-journey-in-2026)). A check-in call after a storm gives them the reason.\n- **Door-knocking and canvassing notes.** Call to confirm an inspection time or follow up on a "not today."\n- **Direct-mail responders who did not book.** Call back with the offer they responded to.\n\nLog every outcome (booked, call back on a date, not interested, wrong number) so the list gets shorter and cleaner.\n\nCalls to a list are usually outbound sales calls, so check each list against the calling rules below before anyone dials. Bought or aged lists carry the most risk, because you may not know where or how those homeowners agreed to be called. Insurance-claim conversations carry their own rules, covered on our roofing page.\n\n## What happens to inspection requests nobody calls back\n\nIf you are asking how to get more roofing leads, the cheapest answer is often to work the ones you already paid for. A form or missed call nobody returns is a lead you bought and then gave away. Fewer calls need a follow-up at all when someone answers the first time; a [contractor answering service](/services/answering-services/contractors) covers the line while you are on a roof.\n\nHomeowners in the Roofing Contractor survey set the bar: 56% "indicated an expectation to hear from a contractor within one to two days of initial contact. About 39% said they expected to hear from a roofer the same day, and two percent had an expectation to hear back within an hour." Roofers aim faster: "Roughly 45% said they strive for a same-day response, while 28% said they\'re ready to call back in under an hour. Another 14% said they\'d respond in under five minutes" ([Roofing Contractor](https://www.roofingcontractor.com/articles/102121-the-homeowners-roofing-journey-in-2026)). To hold that aim in a storm week or after the office closes, name who owns the form inbox and who returns after-hours calls.\n\nLocal Services Ads put a price on that gap: a missed business-hours call where the caller stays on the line more than 20 seconds can be charged as a valid lead ([Google](https://support.google.com/localservices/answer/7195435?hl=en)), whether or not anyone calls back.\n\n**A call-back sequence to adapt (practitioner judgement; adjust it to your rules and your states):**\n\n1. **First call the same business day** the form or missed call arrives. Say who you are and name the inspection request.\n2. **A text or email**, only where you hold consent to contact the homeowner that way, saying you called and how to reach you.\n3. **Second attempt** on a different day, at a different time of day, inside calling hours.\n4. **Third attempt** on another day and time, with a voicemail that names the request ("your roof inspection request from Tuesday") and a direct number.\n5. **Close the record with a reason**: booked, not interested, wrong number, hired someone else, or no answer after three attempts. Closed reasons show which channel is wasting money.\n\nMost homeowners gather three quotes (66%), so a request you have not called may already be comparing other roofers; that is reasoning, not a measured rate.\n\n## What to ask before a rep drives out to inspect the roof\n\nAn inspection costs an estimator a drive and time on the roof. A few first-call questions decide whether the trip is worth it. For the general method, see our guide to the [lead qualification process](/blog/lead-qualification-process).\n\n**First-call checklist, in the order a homeowner can answer it:**\n\n1. **Is this your home?** Confirm you have the owner or a decision maker. If not, ask who decides and whether they can attend.\n2. **What is the address?** Check it is inside your service area before going further.\n3. **What is happening?** A leak right now, storm damage, an older roof, or a planned replacement.\n4. **How old is the roof, and what is it made of?** Rough answers are fine ("about 20 years, shingles").\n5. **How many stories, and anything about access?** Steep pitch, locked gates, dogs.\n6. **Was there a storm, and when? Is an insurance claim filed or planned?** Record facts only; coverage questions go to your staff, not the person on the phone.\n7. **Who will be at the inspection?** Ideally every decision maker.\n8. **What times work?** Offer two windows, not an open question.\n\nClose one of two ways: book an appointment with a time window, or transfer a live call to the estimator when the homeowner wants to talk price now. This guide covers the first call only; what a full appointment record holds is covered on the roofing page.\n\nIf a calling team will make these calls, the qualification criteria should be written down and agreed before the first call; [how a program is set up, from scripts to pilot](/how-it-works) shows where that happens.\n\n## Storm weeks: a triage order for the calls that pile up\n\nA storm changes two things at once. Calls and forms can arrive faster than the office returns them, and crews lose days, because, as the Bureau of Labor Statistics puts it, "Roofers work outdoors in extreme temperatures, but they usually do not work during inclement weather" ([BLS](https://www.bls.gov/ooh/construction-and-extraction/roofers.htm)). The office line takes the load while the field waits on the weather.\n\n**A triage order (practitioner judgement; set your own before the season):**\n\n1. **Active leaks and water inside the home.** Book first, or route to whoever handles temporary repairs.\n2. **Homeowners with a claim filed or an adjuster date.** The inspection has a deadline attached.\n3. **Visible storm damage, no claim yet.** Book by area so an estimator can cover a street at a time.\n4. **General inspections and retail quotes.** Book further out, with a promised call-back date.\n\n**Phone tactics for the week:** answer every call with a short intake (checklist questions 1 to 4), book appointments in batches by area, and tell every caller when they will hear back.\n\nIf you run Local Services Ads, the account lets you "Pause your ad if you\'re too busy to accept new leads" ([Google](https://support.google.com/localservices/answer/6224841?hl=en)). Pausing is an option to weigh against the calls you would miss, not a recommendation.\n\nFor overflow, an office can add temporary staff or bring in a calling team for overflow and call-backs. With Callbrisk, a program can include overflow calling and call-backs in storm periods, planned with you before the season.\n\n## Calling rules that change with the handoff type\n\n**A call.** The homeowner called you, so that call needs no consent step; calling them back later is a call you place, and the rules below apply.\n\n**A form or message sent to your company.** An inquiry about your roofing services (a Local Services Ads message, a website inspection request, a search-ad form) starts an established business relationship window between you and that homeowner: "three months" under the FCC\'s TCPA rule ([47 CFR 64.1200(f)(5)](https://www.law.cornell.edu/cfr/text/47/64.1200)) and "90 days" under the FTC\'s Telemarketing Sales Rule ([16 CFR 310.2(q)](https://www.law.cornell.edu/cfr/text/16/310.2)). That relationship ends if the homeowner asks you to stop calling, and it does not replace the written consent needed for prerecorded calls (below). A form filled in on a lead seller\'s site is an inquiry to the seller, not to you, so rely on the consent record that comes with it.\n\n**A list.** Check unsold estimates past that window, canvassing notes and bought or aged lists against the National Do Not Call Registry. Calling a registered number needs the homeowner\'s "express agreement, in writing" or an established business relationship ([16 CFR 310.4(b)(1)(iii)(B)](https://www.law.cornell.edu/cfr/text/16/310.4)), and the safe harbor requires a registry version obtained "no more than thirty-one (31) days prior to the date any call is made" ([310.4(b)(3)(iv)](https://www.law.cornell.edu/cfr/text/16/310.4)). Also check your own do-not-call list: anyone who asked your company not to call cannot be called under the EBR ([16 CFR 310.4(b)(1)(iii)(A)](https://www.law.cornell.edu/cfr/text/16/310.4)).\n\n**Outbound telemarketing calls to a home.** Without the homeowner\'s prior consent, the FTC rule bars them before 8 a.m. or after 9 p.m. local time at the homeowner\'s location ([310.4(c)](https://www.law.cornell.edu/cfr/text/16/310.4)); the FCC rule sets the same hours for telephone solicitations ([64.1200(c)(1)](https://www.law.cornell.edu/cfr/text/47/64.1200)).\n\n**Prerecorded messages and autodialers.** Prerecorded or artificial-voice marketing calls, and marketing calls or texts sent to a cell phone with an autodialer as the TCPA defines it, require the consumer\'s prior express written consent ([64.1200(a)(2)](https://www.law.cornell.edu/cfr/text/47/64.1200); [64.1200(a)(3)](https://www.law.cornell.edu/cfr/text/47/64.1200) for prerecorded calls to residential lines; [Facebook v. Duguid](https://www.supremecourt.gov/opinions/20pdf/19-511_p86b.pdf)). Do-not-call and state telemarketing laws can require consent even when no autodialer is used.\n\nState rules can be stricter. This summarizes the federal rules and is not legal advice; have counsel review your scripts and consent language for each state you call. See [the consent-record checks and Do Not Call scrubbing a roofing program can include](/compliance).\n\n## Doing the phone work yourself or hiring a calling team\n\nKeeping the phone work in-house fits when calls are answered and forms are called back the same day, in normal weeks and storm weeks.\n\n**Who should not hire a calling team:**\n\n- Your office already calls every lead back.\n- You want a bought list of leads, not calling.\n- You want a promised number of appointments or jobs.\n- You have no estimator capacity for the inspection appointments a team would book.\n- You cannot show a consent record for the leads you want called.\n- You need emergency leak dispatch overnight.\n\nHiring help fits when forms wait days, missed calls go unreturned, or storm weeks bury the office line. In those weeks, a [calling team for roofing leads](/industries/roofing) can answer and call back while your estimators inspect.\n\nCallbrisk agents call, qualify, book an appointment or transfer a live call to your team. Teams are onshore, nearshore or offshore, and pilot programs are available. Callbrisk quotes $25-$45 per agent hour onshore, $8-$18 nearshore and $6-$14 offshore ([the per-agent-hour ranges Callbrisk quotes for each team location](/pricing); not a quote for your program).\n\nIf forms and missed calls are piling up, [ask about a pilot](/contact).',
    relatedServices: ["lead-generation"],
    faqs: [
      {
        q: "How much do roofing leads cost?",
        a: "It depends on the channel. LocaliQ's roofing and gutters search-ad benchmark is $228.15 per ad lead (median, April 2024 to March 2025 campaigns), and that lead is an ad conversion, not a booked inspection. Google charges Local Services Ads per valid lead and says prices vary by location, job type, lead type and bidding mode. Bought leads are priced by the seller. Compare channels on cost per booked appointment, not cost per lead; our roofing leads page shows that arithmetic.",
      },
      {
        q: "Can you get roofing leads for free?",
        a: "Some channels cost no ad spend: referrals, calls to past customers and a Google Business Profile. They cost time instead, and yard and truck signs cost only the signs. In Roofing Contractor's homeowner survey (completed October 2025, published May 2026), 74% of homeowners said they follow a recommendation from a neighbor, friend or family member, so asking finished-job customers for referrals is a sensible start. Free leads still need call-backs.",
      },
      {
        q: "What's the best way to get roofing leads when you're starting out?",
        a: "No single channel is the best way to get roofing leads in every market. In our judgement, start with channels that ring the phone and cost little: past jobs, referrals and a complete Google Business Profile. Answer every call and return every missed one before paying for forms, because each paid form adds a call-back your office must make the same day.",
      },
      {
        q: "Should I buy roofing leads or generate my own?",
        a: "Bought leads arrive as forms or transferred calls that someone still has to call, qualify and book. Before buying, ask the seller how many buyers receive each lead, whether it is exclusive to you, how old it is, and what consent record comes with it: where the homeowner opted in, when, and the wording they agreed to. Leads from your own site and ads can carry your own consent record, if your form captures one.",
      },
    ],
  },
  {
    slug: "mortgage-trigger-leads",
    title:
      "Mortgage Trigger Leads After the Homebuyers Privacy Protection Act: What Lenders Can Still Use",
    metaTitle: "Mortgage Trigger Leads: What Is Still Allowed",
    metaDescription:
      "Are trigger leads banned? Not quite. Who may still receive a mortgage trigger lead after the 2025 law, which calling rules still apply, and how to rebuild.",
    excerpt:
      "For loan officers and lenders: what the Homebuyers Privacy Protection Act changed about mortgage trigger leads, the four routes a credit bureau may still use, and the calls that replace bought trigger lists.",
    date: "2026-12-07",
    updated: "2026-12-18",
    category: "Lead Generation",
    primaryKeyword: "trigger leads",
    body: 'Mortgage trigger leads are not illegal to use, but since early March 2026 a credit bureau may furnish one only in a narrow case. Under the Homebuyers Privacy Protection Act (Public Law 119-36), which amended the Fair Credit Reporting Act, a bureau that receives a mortgage credit request may not furnish a report based on it to another company unless the transaction is a firm offer of credit or insurance and that company has the borrower\'s documented authorization, originated or services the borrower\'s current mortgage, or is an insured depository institution (such as a bank) or credit union holding a current account for the borrower. The Act does not decide who may call: the TCPA, the Do Not Call Registry and state rules still do.\n\nWhat follows is a plain reading of the statute and the calling rules, not legal advice; talk to your counsel before you change a program. For the rules on buying and calling mortgage leads beyond trigger lists, from RESPA Section 8 pricing to state lead generator licenses, see [mortgage lead generation laws for lenders that buy leads](/blog/mortgage-lead-generation-laws).\n\n## What are trigger leads, and what were they worth to lenders?\n\nA trigger lead, in mortgage lending, is a record on a prescreened list that a credit bureau (the FCRA calls it a consumer reporting agency) built in part from another lender\'s mortgage credit request. Before the Act, a bureau could furnish those lists to other lenders, brokers and marketers, who then contacted the borrower with offers. On this page the term means that list record only, not the Regulation Z "triggering terms" in [12 CFR 1026.24(d)(1)](https://www.ecfr.gov/current/title-12/section-1026.24) that govern advertising wording.\n\nThe prescreening rule also limits what a list may carry. Under [15 U.S.C. 1681b(c)(2)](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapIII-sec1681b.htm), a person receiving one may get only "the name and address of a consumer", an identifier used solely to verify identity, and other information that does not identify the consumer\'s relationship or experience with a particular creditor.\n\nThe Government Accountability Office estimated how often these offers turned into loans. In [GAO-27-108874](https://files.gao.gov/reports/GAO-27-108874/index.html), published Oct 06, 2026, it estimated that "at most, 3.5 percent of homebuyers may have obtained a loan through an offer based on a trigger lead" (point estimate 3.0 percent, plus or minus 0.5 percent). Borrowers paid in volume: according to CFPB, the messages a homebuyer received after applying could reach 30 or more (100 or more in some cases, according to a mortgage lender), and GAO identified more than 100 complaints likely prompted by mortgage trigger leads. Lenders paid in reputation: some industry associations told GAO that because the messages followed a lender\'s credit check, homebuyers often assumed their lender had sold their data.\n\nFor the lenders that bought them, the lists mattered unevenly. Praveen Chandramohan of Cotality Mortgage Data Solutions told [HousingWire](https://www.housingwire.com/articles/mortgage-lead-ban-impact/) in February 2026 that for direct-to-consumer and call-center operations, "trigger leads can represent anywhere from 10% to more than 30% of total lead volume", against less than 5% for distributed retail lenders and brokers. He also estimated that costs for internet leads on some platforms had risen about 45% year over year. These are one executive\'s estimates, not measured industry data, but they point to where the change lands hardest: phone operations that worked bought lists at volume.\n\n## Are trigger leads banned? What Public Law 119-36 changed\n\nNo. Trigger leads are not banned, and the Act does not make it illegal to use one a bureau lawfully furnished to you. It limits what a credit bureau may furnish after a mortgage credit request. The [Homebuyers Privacy Protection Act](https://www.govinfo.gov/content/pkg/PLAW-119publ36/html/PLAW-119publ36.htm) (H.R. 2808, 139 Stat. 493) added paragraph (4) to FCRA section 604(c), 15 U.S.C. 1681b(c):\n\n> If a person requests a consumer report from a consumer reporting agency in connection with a credit transaction involving a residential mortgage loan, that agency may not, based in whole or in part on that request, furnish a consumer report to another person under this subsection unless— (i) the transaction consists of a firm offer of credit or insurance; and (ii) that other person— (I) has submitted documentation to that agency certifying that such other person has, pursuant to paragraph (1)(A), the authorization of the consumer to whom the consumer report relates; or (II)(aa) has originated a current residential mortgage loan of the consumer ...; (bb) is the servicer of a current residential mortgage loan of the consumer ...; or (cc)(AA) is an insured depository institution or credit union; and (BB) holds a current account for the consumer to whom the consumer report relates.\n\nRead it as two tests that must both pass: a firm offer of credit or insurance, and one of four routes for the company receiving the report ("and" joins the two tests; "or" joins the routes). The FCRA also bars a company from obtaining or using a consumer report for a purpose the bureau may not furnish it for ([15 U.S.C. 1681b(f)](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapIII-sec1681b.htm)), so a lender that does not fit a route should not buy the list.\n\nEach route below also needs "a firm offer of credit or insurance":\n\n| Route | Statute words | Who fits | What the bureau needs |\n|---|---|---|---|\n| (I) Consumer authorization | "has submitted documentation to that agency certifying that such other person has ... the authorization of the consumer" | Any lender or broker the borrower has authorized | Documentation certifying the authorization |\n| (II)(aa) Originator | "has originated a current residential mortgage loan of the consumer" | The lender that made the borrower\'s current mortgage | No filing named; ask the bureau how it confirms the route |\n| (II)(bb) Servicer | "is the servicer of a current residential mortgage loan of the consumer" | The company servicing the current mortgage | As for (aa) |\n| (II)(cc) Bank or credit union | "is an insured depository institution or credit union; and ... holds a current account for the consumer" | A bank or credit union where the borrower has a current account | The institution type and a current account |\n\nThis Act is the FCRA amendment that took effect in early March 2026: passed by the House on June 23, 2025 and the Senate on August 2, 2025, approved September 5, 2025, and in force since early March 2026. Section 4 ordered the GAO study cited above, and the Act adds no penalty section of its own.\n\n### When did it take effect: March 4 or March 5, 2026?\n\nThe statute names no day. Section 3 says the Act takes effect "180 days after the date of enactment of this Act", and it was "Approved September 5, 2025", which counts forward to March 4, 2026. [NAMB](https://www.namb.org/understanding-the-trigger-leads-ban) and a [Brownstein Hyatt article of September 23, 2025](https://www.bhfs.com/wp-content/uploads/2025/09/Law360-How-Prohibiting-Trigger-Leads-May-Affect-Mortgage-Marketing-1.pdf) print March 5; GAO says only early March 2026. The gap matters only for reports furnished that week.\n\n### What counts as a "firm offer of credit"?\n\nThe FCRA defines it at [15 U.S.C. 1681a(l)](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapIII-sec1681a.htm): an offer "that will be honored if the consumer is determined, based on information in a consumer report on the consumer, to meet the specific criteria used to select the consumer for the offer". The only further conditions allowed are application-based criteria and required collateral, each set before selection (collateral disclosed in the offer), and verification that the consumer still meets the criteria or of the information in the application. Under [15 U.S.C. 1681m(d)](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapIII-sec1681m.htm), each written prescreened solicitation must also carry "a clear and conspicuous statement" that the report was used, that the consumer met the criteria, and that the consumer can opt out. How either carries over to a phone call is a question for counsel.\n\n## Who can still receive a mortgage trigger lead?\n\nFind your route, then the question your counsel needs to answer before you rely on it.\n\n| Route | Typical holder | What it is good for | Open question for counsel |\n|---|---|---|---|\n| Consumer authorization | Any lender or broker that collects the borrower\'s authorization | Prospects with no loan or account with you who said yes to you | Whether consent collected on your own form meets the bureau\'s "documentation" requirement |\n| Originator of the current loan | The lender that made the current mortgage | Hearing when a past borrower shops for a new mortgage | How affiliates of the originator qualify |\n| Servicer of the current loan | The company servicing the current mortgage | Retaining borrowers whose payments you collect | How affiliates qualify |\n| Bank or credit union with a current account | An insured depository institution, such as an insured bank, or a federal or state credit union | Depositors and members who apply for a mortgage elsewhere | What counts as a "current account" for a given product |\n\nRead from a credit union\'s side, route (cc) works this way: the Act defines "credit union" as a federal or state credit union, so a member who holds a current account with you can still appear on a trigger lead your credit union receives, as long as the transaction is a firm offer. Whether you may call that member is a separate check, in the next section.\n\nSome lenders have already moved to this retention use, GAO reports; industry participants told it that "some lenders or brokers now send lists of current customers to credit reporting agencies and pay the agencies to monitor and alert them when a customer applies for a new mortgage loan": a retention alert on your own book. GAO adds that "some lenders that previously bought trigger leads to send unsolicited mortgage loan offers can no longer do so because they do not meet the new criteria for purchasing trigger leads."\n\nOne category sits outside paragraph (4), which covers only reports furnished "based in whole or in part on" a mortgage credit request. A prescreened list not built on such a request reads as falling outside it, and stays under the general prescreening rule in [15 U.S.C. 1681b(c)(1)(B)](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapIII-sec1681b.htm): a firm offer, with consumers excluded who elected to have their "name and address excluded from any list provided by a consumer reporting agency". That is a reading of the text, not settled law; confirm it with counsel.\n\n## What the Act did not change: the rules for calling\n\nThe Act decides what a bureau may furnish. It does not make a call permitted: a trigger lead is never permission to call. Two FCC rules in [47 CFR 64.1200](https://www.ecfr.gov/current/title-47/section-64.1200) decide most trigger-lead calls:\n\n| Rule (47 CFR 64.1200) | What it says | What to check on each lead |\n|---|---|---|\n| Do Not Call Registry, (c)(2) | No telephone solicitation to a residential subscriber on the national Do Not Call Registry | Registry status before each campaign; exceptions are for counsel |\n| Established business relationship, (f)(5) | A purchase or transaction with you within the "eighteen (18) months" before the call, or an inquiry or application within "the three months" before it; a seller-specific do-not-call request "terminates an established business relationship" | Date of the last transaction or inquiry with you; any do-not-call request |\n\nThe same rule sets calling hours (8 a.m. to 9 p.m. at the called party\'s location), requires the called party\'s prior express written consent for prerecorded telemarketing to a residential line, and currently has revocations honored within ten business days at most; see [the consent-record and do-not-call checks a calling program can include](/compliance).\n\n### Does a mortgage application elsewhere let you call?\n\nNo. [Rosenberger + Kawabata](https://www.rosenberger.law/blog/mortgage-trigger-leads-tcpa-homebuyers-privacy-act/), a law firm that defends TCPA lawsuits, says: "An application to someone else creates no relationship with you." The firm adds that the tests can split: if you sold the loan and the servicing long ago, "you may pass the Act\'s test and still have no relationship under the TCPA." So tag each lead twice: its Act route (an existing relationship or authorization) and the basis you will call it on (we suggest an established business relationship or a consent record; what a given call legally needs depends on the Registry, the dialing method and state rules, so ask counsel).\n\n### State laws add disclosure rules\n\nGAO "identified 13 states with their own trigger lead restrictions" that require disclosures rather than bans.\n\n- **Arkansas (2025):** mortgage loan officers disclose, in their initial communication, how they got the consumer\'s contact and loan application information.\n- **Georgia (2025):** trigger-lead buyers state in the initial solicitation that they are not affiliated with the lender or broker the consumer applied to.\n- **Minnesota and New Jersey:** federal courts stopped the laws as "preempted by FCRA".\n\n### Who may talk loan terms on the call\n\nA call to a trigger-lead borrower is still a mortgage call. Under the SAFE Act ([12 U.S.C. 5102(4)](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap51-sec5102.htm), [5103](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap51-sec5103.htm)), an individual who takes a residential mortgage loan application and offers or negotiates its terms for pay must be a licensed or registered loan originator; Regulation H counts steering a borrower to a particular lender for someone else\'s incentive as offering or negotiating (12 CFR 1008.103(c)(2)(i)(C)), and state licensing laws can be broader. [Our mortgage page sets out where a screening call stops](/industries/mortgage). Whether a screening and transfer call needs a licensed person is a question for your counsel before anyone writes the script. None of this is legal advice.\n\n## How to rebuild a mortgage pipeline without bought trigger leads\n\nWork the sources in this order. Each needs a legal basis to receive it; we suggest also calling only from a consent record or an established business relationship, since what the law requires for a given call depends on the Registry, the dialing method and state rules (ask counsel). Each ends in the same phone work: qualify the borrower, then book an appointment with a loan officer or transfer a live call to one.\n\n1. **Your own book.** Current borrowers you originated or service, and depositors or members with a current account, fit routes (aa) to (cc), always with a firm offer: the retention alert GAO describes. GAO notes that "lenders that have an existing relationship with a homebuyer can still receive trigger leads and send mortgage solicitations". Check the calling basis per customer (a transaction within the FCC\'s 18-month window, or a consent record) and remove anyone who made a do-not-call request. When an alert fires, an agent can qualify the borrower and book an appointment with the loan officer who knows the file, or transfer a live call.\n2. **Consent on your own forms.** Route (I) needs documentation submitted to the bureau certifying the borrower\'s authorization, so the form\'s wording and record-keeping are your counsel\'s call. The same form can ask for calling consent; Rosenberger + Kawabata\'s shorthand is "One form, two statutes." Brownstein Hyatt predicted in 2025 that market participants without an existing relationship with the consumer "will likely attempt to receive consumer consent for mortgage trigger leads as part of their origination process"; that is a prediction, not a finding. Borrowers who sign are called from that consent record and qualified for an appointment.\n3. **Borrower-initiated inquiries.** Web forms, inbound calls and replies to your ads are not trigger leads; they are inquiries, called under the three-month inquiry window above. Agents answer them, call back missed ones and qualify each borrower.\n4. **Referral partners.** Real estate agents and builders send borrowers who expect your call. These are not bureau lists, and the calling basis depends on the borrower\'s own contact with you. Paying for referrals raises RESPA Section 8 questions under [12 U.S.C. 2607(a)](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap27-sec2607.htm), so put any partner agreement in front of counsel. An agent qualifies the referred borrower and books the appointment; for channel-by-channel detail, see [a source-by-source guide to mortgage leads for loan officers](/blog/how-to-generate-mortgage-leads).\n5. **Prescreened firm offers not based on a mortgage inquiry.** These stay under the general prescreening rule above: a firm offer, opt-outs honored, and the 1681m(d) statement on each written solicitation. Responders are called under the same rules as any other lead, and an agent qualifies them the same way before booking an appointment.\n\nOn opt-outs, many stakeholders told GAO that registration through OptOutPrescreen.com "can take several days to weeks to take effect". Whatever a list shows, record a borrower\'s do-not-call request the day your caller hears it.\n\n## Where a calling team fits, and who should not hire one\n\nSomeone still has to make the calls. Callbrisk runs phone-based lead generation programs: its agents call the lists you have a consent record or calling basis for, take inbound calls, qualify each borrower against criteria you set ([how agents qualify a borrower before a transfer](/blog/lead-qualification-process)), and book an appointment on a loan officer\'s calendar or transfer a live call to your team. Callbrisk does not give legal advice. A program can be scripted so agents collect information and transfer borrowers without quoting rates, negotiating terms or steering borrowers to a lender; whether your screening call needs a licensed loan originator is for your counsel.\n\nIf hiring help is your next step, start with our [mortgage lead programs that call consented and existing-customer lists](/industries/mortgage). A pilot ([how a pilot runs before a full program](/how-it-works)) is available; a program can start with one list, such as your retention-alert borrowers, priced per agent hour ([onshore, nearshore and offshore hourly ranges](/pricing)). A program can include a consent record check and do-not-call scrubbing before calls.\n\n### When a calling team cannot replace trigger leads\n\n- **A lender whose plan still depends on trigger lists it no longer qualifies for.** Callers cannot fix a list you may not receive; work out your route with counsel first.\n- **A lender with no licensed loan officer free to take transferred calls or booked appointments.** A transfer to an empty desk wastes the borrower\'s interest.\n- **A lender whose leads carry no consent record or established business relationship to call from.** Fix the source first, using the rebuild steps above.\n- **A lender that wants the vendor to sign off on legality.** No calling vendor can; your counsel decides what may be received and called.\n\nIf you have lists you may call and nobody free to call them, [tell us which lists you can call and who takes the transfers](/contact).\n',
    relatedServices: ["lead-generation"],
    faqs: [
      {
        q: "Is a web-form mortgage lead a trigger lead?",
        a: "No. A borrower who fills in your form or calls your line contacted you directly, and no credit bureau list is involved, so the Act's limits on what a bureau may furnish do not apply to that lead. The calling rules still do: under the FCC rule an inquiry with you creates an established business relationship for three months, and prerecorded telemarketing messages still need the called party's prior express written consent. Keep the form's consent record with the lead.",
      },
      {
        q: "Does the law stop competitors from contacting my applicants?",
        a: "It closes one channel. A competitor with no authorization, current loan or current account can no longer receive your applicant's details from a credit bureau list built on your credit request. The Act does not stop a borrower from shopping, answering other ads or applying to another lender, and other marketing is governed by other rules, such as the federal telemarketing rules and state disclosure laws.",
      },
      {
        q: "Who enforces the Homebuyers Privacy Protection Act?",
        a: 'The Act adds no penalty section of its own; it amends the Fair Credit Reporting Act, so FCRA enforcement applies. GAO\'s October 2026 report notes that "CFPB and FTC share enforcement authority over credit reporting agencies." Watch both agencies for any guidance on the new paragraph, and ask counsel how the FCRA applies to your program.',
      },
      {
        q: "Is buying mortgage leads still worth it after the Act?",
        a: "Judge each source by cost per booked appointment, not price per lead, and only after two answers. Since the Act took effect in early March 2026, ask any lead seller whether a list was built on a mortgage credit request and, if so, which route lets you receive it. Then ask what consent record covers the way you plan to call. A lead without both answers is one to set aside until counsel has looked at it.",
      },
    ],
  },
  {
    slug: "best-answering-services-small-business",
    title: "Best Answering Services for Small Business: Eight Compared on Published Prices",
    metaTitle: "Best Answering Services for Small Business",
    metaDescription:
      "Eight answering services for small business compared on their own published prices and billing rules, with one worked month and a fit guide. Read 8 Dec 2026.",
    excerpt:
      "Smith.ai, Posh, Abby Connect, PATLive, MAP Communications, Specialty Answering Service, AnswerMTI and AnswerFirst, compared on the prices and billing rules each one publishes, with the same 300-minute month priced on every plan.",
    date: "2026-12-08",
    category: "Buyer's guide",
    primaryKeyword: "best answering service for small business",
    body: `The best answering service for a small business is the one whose billing unit fits its calls. On prices each company publishes (read 8 December 2026), the same month of 100 three-minute calls costs about $458 to $946 across seven of the eight services below, depending mostly on the per-minute rate and what each one counts as billable time. This guide is published by Callbrisk, which sells answering lines per agent hour; Callbrisk is not ranked in the table, and the section on where it fits uses only its published facts.

## How these eight were chosen and compared

We included services that publish a price for live answering on their own website, so every number below can be checked. Each was read on 8 December 2026. We did not test call quality, so this guide does not rank services by how well they answer; it compares what each one charges and how.

Four things decide what you actually pay:

1. **The billing unit:** per minute, per call or shared minutes for people and AI.
2. **The entry price:** the monthly fee before any calls.
3. **Rounding and off-phone time:** whether a 20-second call is a full minute, and whether message-writing time is billed.
4. **Add-ons:** appointment booking, bilingual answering or integrations priced per call or per month.

## The eight services at a glance

| Service | Billing unit | Published entry price | Who answers | Billing notes published |
|---|---|---|---|---|
| Smith.ai | Per call | $300 a month for 30 calls; $11.50 per extra call | Live receptionists (AI plans sold separately) | Spam and sales calls not charged; booking is a $1.50 per-call add-on |
| Posh | Per minute | $65 a month plus $2.35 a minute | Live receptionists | Minutes include time completing a task for you; true monthly billing |
| Abby Connect | Shared minutes | $164 a month for 50 minutes | Live receptionists, AI, or both | An AI minute uses half a minute; free trial, no setup fee |
| PATLive | Per minute | $49 a month plus $2.99 a minute (pay as you go) | Live receptionists only, U.S.-based | Bills only time live on your calls; no night, weekend or bilingual fees; 14-day trial |
| MAP Communications | Per minute | $49 a month (no minutes); $179 for 125 minutes | Live receptionists | Every plan lists 24/7 coverage, English and Spanish, HIPAA, PCI-DSS, HITRUST and SOC 2 |
| Specialty Answering Service | Per minute | $44 a month plus $1.54 a minute (Economy) | Live receptionists | Billed by the second |
| AnswerMTI | Per minute | $47 a month plus $1.37 a minute (Business) | Live receptionists | — |
| AnswerFirst | Per minute | $30 a month plus $1.60–$1.95 a minute, by usage | Live receptionists | One-second billing; no night or holiday fee |

## The same month on every plan

**Assumption:** 100 calls a month averaging three minutes, so 300 billable minutes. This is arithmetic on published prices, before taxes, setup fees and add-ons.

| Service | Plan used | Monthly cost |
|---|---|---|
| AnswerMTI | $47 + 300 × $1.37 | $458 |
| Specialty Answering Service | $44 + 300 × $1.54 | $506 |
| AnswerFirst | $30 + 300 × $1.60–$1.95 | $510–$615 |
| Posh | 200-minute plan $435 + 100 × $2.15 | $650 |
| Abby Connect | 200-minute plan $599 + 100 extra minutes at the plan rate (about $3.00) | About $899 |
| Smith.ai | 90-call plan $810 + 10 × $10.50 | $915 |
| PATLive | Pay as you go: $49 + 300 × $2.99 | $946 |
| MAP Communications | 250-minute plan $339, plus 50 minutes at its overage rate | $339 plus overage (rate not shown on the pricing page) |

PATLive also lists minute bundles that would lower its figure; we used the one price shown in full on the page we read. Rounding changes these totals: a service that bills by the second charges less for short calls than one that rounds every call up to a whole minute.

## Which service fits which business

- **Lowest published per-minute rate:** AnswerMTI at $1.37 a minute on its Business plan.
- **Short calls and per-second billing:** Specialty Answering Service and AnswerFirst both publish second-by-second billing.
- **Long intake calls:** Smith.ai charges per call, so a ten-minute intake costs the same as a two-minute one.
- **A mix of AI and people on one bill:** Abby Connect counts an AI minute as half a minute.
- **Human-only, U.S.-based answering with no off-phone billing:** PATLive states all three on its pricing page.
- **A published compliance list on every plan:** MAP Communications lists HIPAA, PCI-DSS, HITRUST and SOC 2.
- **Predictable bundles:** Posh sells plans from 50 to 1,000 minutes with a published overage for each.

## Questions to ask any answering service before you sign

1. Is a call rounded up to the whole minute, or billed by the second?
2. Is time spent writing and sending your message billed?
3. Are spam calls, hang-ups and wrong numbers billed?
4. Are nights, weekends and holidays priced differently?
5. What does appointment booking, bilingual answering or a CRM integration add per call?
6. What notice does cancelling take, and is billing monthly or every 28 days?

Our [answering service cost guide](/blog/answering-service-cost) shows how each of these changes a bill. If the real choice is between one of these services and a receptionist on your payroll, [our in-house vs virtual receptionist cost comparison](/blog/in-house-receptionist-vs-virtual-receptionist-cost) prices the hire and the hours it covers. Heating and cooling companies can compare dispatch rules, ServiceTitan links and a heat-wave month in [the best answering services for HVAC companies](/blog/best-answering-services-hvac).

## Where Callbrisk fits

Callbrisk sells answering lines per agent hour rather than per minute or per call: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, as published on its [pricing page](/pricing). It bills handle time, the time agents spend on your calls, and your written proposal states any monthly minimum before you commit.

That model is built for lines with written call rules, such as trades that page an on-call technician at night: see the [plumbing](/services/answering-services/plumbing), [HVAC](/services/answering-services/hvac), [electrician](/services/answering-services/electrician) and [roofing](/services/answering-services/roofing) answering pages. It is not the cheapest choice for a business that gets a few calls a week; a per-minute plan from the table above will usually cost less for that. For front-desk work in business hours, see Callbrisk's [virtual receptionist service](/services/virtual-receptionist); for an AI first line with people behind it, see the [AI receptionist page](/services/ai-receptionist). Landlords and property managers with maintenance lines can start from [answering services for property management compared](/blog/best-answering-services-property-management), which prices a normal month and a cold-snap month of tenant calls on each plan.

## Sources

All read 8 December 2026 on each company's own website:

- Smith.ai, [receptionist pricing](https://smith.ai/pricing/receptionists)
- Posh, [pricing](https://posh.com/pricing/)
- Abby Connect, [AI Receptionist and plans](https://www.abby.com/products/ai-receptionist/)
- PATLive, [pricing](https://www.patlive.com/pricing/)
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/)
- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/)
- AnswerMTI, [pricing](https://www.answermti.com/pricing/)
- AnswerFirst, [pricing](https://answerfirst.com/pricing/)
- Callbrisk, [pricing](/pricing)`,
    relatedServices: ["answering-services", "virtual-receptionist", "ai-receptionist"],
    faqs: [],
  },  {
    slug: "best-answering-services-hvac",
    title: "Best Answering Service for HVAC Companies: Prices, Dispatch and Software Compared",
    metaTitle: "Best Answering Service for HVAC Companies",
    metaDescription:
      "HVAC answering prices from eight services' own pages as of 25 Dec 2026, with dispatch rules, ServiceTitan links and a normal and heat-wave month priced.",
    excerpt:
      "MAP Communications, Specialty Answering Service, AnswerForce, PATLive, AnswerFirst, Posh, Smith.ai, Abby Connect and Callbrisk, compared on prices and dispatch rules each publishes as of 25 December 2026, with the source page for every row and a normal and heat-wave month priced on every plan.",
    date: "2026-12-10",
    updated: "2026-12-25",
    category: "Buyer's guide",
    primaryKeyword: "best answering service for hvac companies",
    body: `The best answering service for HVAC companies is the one whose bill and dispatch rules match your call pattern: a steady flow of short booking calls, a heat wave that triples volume overnight, or no-heat emergencies that must reach an on-call technician at 2 a.m. Priced from each vendor's own pages on 25 December 2026, a month of 150 calls at four minutes each (600 minutes) costs $777 at MAP Communications, $783 at Specialty Answering Service, $854 at AnswerForce, $938 at PATLive, $990–$1,200 at AnswerFirst, $1,205 at Posh, $1,440 at Smith.ai and about $1,656 at Abby Connect. Callbrisk, which publishes this guide, bills handle time per agent hour; the same 600 minutes is 10 agent hours, or $60–$450 depending on agent location, before any minimum its proposal sets. Because those totals move with volume and with what each service counts, this guide matches services to call patterns instead of ranking them.

## How the services were chosen

Each service below publishes a price for live answering on its own website, and every page was opened on 25 December 2026. Services whose pages show no rate we could price a month with were left out; the method section at the end of the comparison names them. We placed no test calls, so nothing here measures answer quality.

For a heating and cooling business, four questions decide whether a service works:

1. **What a busy month costs.** HVAC calls follow the weather, so the overage rate matters more than the entry price.
2. **How an emergency reaches your on-call tech.** Paging, patching and the outbound calls to find a technician can be billed separately.
3. **Where the call ends up.** A booked job on your dispatch board, a customer record with a note, or an email someone has to retype.
4. **Whether nights and weekends cost more.** Most HVAC emergencies arrive outside office hours.

## Published HVAC answering prices as of 25 December 2026

Every figure in this table was copied from the page linked in its last column, opened on 25 December 2026. Prices are in US dollars before taxes. Rows are alphabetical, not ranked; Callbrisk publishes this guide and sits in the last row.

| Service | Billing unit | Published plans (as of 25 Dec 2026) | Counting rules as published | Source |
|---|---|---|---|---|
| Abby Connect | Abby Minutes: a human minute uses one, an AI minute half | 50 for $164; 100 for $329; 200 for $599; 500 for $1,380 a month | Usage past the plan billed at the plan's own Abby Minute rate; no setup fee; no weekend upcharge; month to month | [Pricing](https://www.abby.com/pricing) |
| AnswerFirst | Per minute | $30 a month plus $1.60–$1.95 a minute, the rate falling automatically as usage grows; no minute plans | One-second billing; no extra fee for nights, weekends or holidays; a one-time charge may apply to complex setups | [Pricing](https://answerfirst.com/pricing/) |
| AnswerForce | Per minute | 200 minutes $349 plus a $75 setup fee, then $2 a minute; 300 minutes $389, then $1.85; 500 minutes $669, then $1.85; larger plans not priced on the page | Every interaction rounded up to the whole minute; the first 30 interactions under 30 seconds in a billing cycle are free; after-hours answering included | [Plans](https://www.answerforce.com/plans-direct) |
| MAP Communications | Per minute | Pay as you go $49, then $1.37 a minute; 125 minutes $179, then $1.30; 250 minutes $339, then $1.28; 500 minutes $649, then $1.28 | Rounding not stated on the pricing page; no long-term contracts | [Pricing](https://www.mapcommunications.com/pricing/) |
| PATLive | Per minute | Pay as you go $49, then $2.99; 200 minutes $349, then $1.99; 300 minutes $479, then $1.89; 500 minutes $759, then $1.79; 1,000 minutes $1,499, then $1.69; 2,000 minutes $2,899, then $1.64; smaller and larger bundles also listed; plus government taxes and fees | Only time live on your calls is billed, with no charge for after-call notes or wrap-up; no night, weekend or bilingual fees; people only, no AI | [Pricing](https://www.patlive.com/pricing/) |
| Posh | Per receptionist minute | $65 a month plus $2.35 a minute; 100 minutes $220, then $2.20; 200 minutes $435, then $2.15; 350 minutes $725, then $2.05; 500 minutes $1,005, then $2.00; 1,000 minutes $1,955, then $1.95 | Minutes include time spent scheduling, following up or sending you a message; billed on a calendar month, not every 28 days; the page marks these prices "Effective 1/1/27" | [Pricing](https://posh.com/pricing/) |
| Smith.ai (human receptionists) | Per call | 30 calls $300, then $11.50 each; 90 calls $810, then $10.50; 300 calls $2,100, then $8.50 | Spam and unsolicited sales calls not charged on lines that pass caller ID; booking $1.50 a call; a plan change is billed from the next month | [Receptionist pricing](https://smith.ai/pricing/receptionists) |
| Specialty Answering Service | Per minute | $44 a month plus $1.54 a minute; 220 minutes $269, then $1.44; 500 minutes $649, then $1.34; 1,000 minutes $1,199, then $1.29; 2,500 minutes $2,929, then $1.19; a 100-minute plan and larger plans also listed | Billed by the second; patching to your technician $0.10 a minute; no setup fee | [Pricing](https://specialtyansweringservice.net/pricing/) |
| Callbrisk | Per agent hour of handle time | $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore per agent hour (ranges, not a quote) | Bills the time agents spend on your calls; spam and wrong-number calls are not billed; any minimum and night or holiday rate set in the written proposal | [Pricing](/pricing) |

## Dispatch and field service software, as each service describes it

| Service | Emergency dispatch, as published | HVAC software named | Source |
|---|---|---|---|
| Abby Connect | No-heat and no-cool calls are flagged urgent and your on-call contact is notified under your escalation list | ServiceTitan: the full job request goes to your office, which books it; Abby says it does not open ServiceTitan or add jobs to the dispatch board | [ServiceTitan page](https://www.abby.com/integration/servicetitan/) |
| AnswerFirst | Urgent requests flagged for immediate attention | ServiceTitan: each inquiry is converted into a job | [ServiceTitan page](https://answerfirst.com/answering-service-servicetitan/) |
| AnswerForce | Emergency details captured and an on-call technician dispatched | ServiceTitan, Housecall Pro, Workiz and Zapier named in the HVAC page's integrations section; Jobber also appears in the site's integrations menu | [HVAC page](https://www.answerforce.com/hvac-answering-service) |
| MAP Communications | Not described on its pricing page | None named on its pricing page | [Pricing](https://www.mapcommunications.com/pricing/) |
| PATLive | Urgent requests queued into your service management platform, or sent by email, text or app | Jobber and ServiceTitan named on its HVAC page | [HVAC page](https://www.patlive.com/industries/hvac/), [emergency dispatch](https://www.patlive.com/solutions/emergency-dispatch/) |
| Posh | Not described on its pricing page | None named; the page mentions integrations for scheduling and lead intake | [Pricing](https://posh.com/pricing/) |
| Smith.ai | Text or Slack alert when a caller qualifies for a transfer, $0.50 a call plus $0.25 for each extra person tried | ServiceTitan: creates or matches the customer and adds a note with the call details | [ServiceTitan page](https://smith.ai/integrates-with/servicetitan) |
| Specialty Answering Service | Technicians reached by phone, text, email or pager under your existing protocols | None named | [HVAC page](https://www.specialtyansweringservice.net/industries/construction/hvac-answering-service/) |
| Callbrisk | Calls ranked by your priority rules and the on-call technician paged | None named | [HVAC answering service](/services/answering-services/hvac) |

## A normal month and a heat-wave month, priced

**Assumptions**, chosen to show the arithmetic and not a forecast: a normal month brings 150 calls averaging four billable minutes (600 minutes); a heat-wave month triples that to 450 calls (1,800 minutes). Each figure uses the cheapest published plan for that volume, including overage, before taxes, setup fees and add-ons.

| Service | Normal month: plan and arithmetic | Normal month | Heat-wave month: plan and arithmetic | Heat-wave month |
|---|---|---|---|---|
| MAP Communications | 500 minutes $649 + 100 × $1.28 | $777 | 500 minutes $649 + 1,300 × $1.28 | $2,313 |
| Specialty Answering Service | 500 minutes $649 + 100 × $1.34 | $783 | 1,000 minutes $1,199 + 800 × $1.29 | $2,231 |
| AnswerForce | 500 minutes $669 + 100 × $1.85 | $854 | 500 minutes $669 + 1,300 × $1.85 | $3,074 |
| PATLive | 500 minutes $759 + 100 × $1.79 | $938 | 1,000 minutes $1,499 + 800 × $1.69 | $2,851 |
| AnswerFirst | $30 + 600 × $1.60–$1.95 | $990–$1,200 | $30 + 1,800 × $1.60–$1.95 | $2,910–$3,540 |
| Posh | 500 minutes $1,005 + 100 × $2.00 | $1,205 | 1,000 minutes $1,955 + 800 × $1.95 | $3,515 |
| Smith.ai | 90 calls $810 + 60 × $10.50 | $1,440 | 300 calls $2,100 + 150 × $8.50 | $3,375 |
| Abby Connect | 500 minutes $1,380 + 100 × about $2.76 | About $1,656 | 500 minutes $1,380 + 1,300 × about $2.76 | About $4,968 |
| Callbrisk onshore | 10 agent hours × $25–$45 | $250–$450 | 30 agent hours × $25–$45 | $750–$1,350 |
| Callbrisk nearshore | 10 × $8–$18 | $80–$180 | 30 × $8–$18 | $240–$540 |
| Callbrisk offshore | 10 × $6–$14 | $60–$140 | 30 × $6–$14 | $180–$420 |

Notes on the arithmetic:

- **Abby Connect** bills overage at the plan's own minute rate; we took that as the plan price divided by its minutes ($1,380 ÷ 500 = $2.76). All minutes are priced as human minutes; routing calls to its AI would lower the total.
- **Smith.ai** is priced per call, so call length does not change its figure. Booking every call into a calendar would add $1.50 a call: $225 in the normal month and $675 in the heat wave.
- **Specialty Answering Service** charges patching at $0.10 a minute on top, so every minute an agent stays on the line while connecting a caller to your technician adds to the bill.
- **AnswerForce** rounds each interaction up to the whole minute, so a 2-minute-10-second call counts as 3 minutes; the 4-minute average above is treated as already rounded.
- **MAP Communications, PATLive, Posh and Abby Connect** do not say on their pricing pages how calls are rounded, so their figures assume none; ask before comparing them with the per-second services.
- **Callbrisk** is handle time divided by 60, times the hourly rate: 600 minutes is 10 agent hours and 1,800 minutes is 30. These totals assume no rounding and come before any minimum; how time is counted and any minimum are set in Callbrisk's written proposal.

The heat wave changes the order. Specialty Answering Service's 1,000-minute plan moves it $82 below MAP, whose largest published plan is 500 minutes; PATLive's 1,000-minute bundle puts it ahead of AnswerFirst, AnswerForce and Smith.ai; and Abby Connect stays last with a wider gap, because 1,300 of its 1,800 minutes are billed past its largest plan. Smith.ai's page also says a plan change starts billing the following month, so a mid-month surge is billed at your current plan's overage rate.

### Method and date

- **As of:** every vendor page in the three tables above was opened on 25 December 2026. The first version of this guide used pages read on 10 December 2026.
- **How services were chosen:** the seven services priced in the 10 December version were re-read, and MAP Communications was added because its pricing page now shows a rate for minutes beyond each plan. A service is priced only if its own page shows enough to price a 600-minute month.
- **What was left out, and why:** AnswerConnect, whose pricing page is a quote request form; Ruby, whose page lists receptionist plans up to 500 minutes but no rate for minutes beyond a plan, with larger plans by request, so a 600-minute month cannot be priced from it; AI-only answering services, which are a different product and are compared in the [answering service cost guide](/blog/answering-service-cost); and any figure from directories, review sites or another company's comparison.
- **How figures were converted:** minutes are calls times four. Each month uses the cheapest published plan for that volume, plan fee plus overage, before taxes, setup fees and add-ons. Per-call plans are priced on calls. Abby Connect's overage is its plan price divided by its minutes. AnswerFirst publishes a range, not a schedule, so both ends are shown. Callbrisk is minutes ÷ 60 × its published hourly ranges.
- **How pages were read:** AnswerFirst and MAP Communications refused our scripted request, so those two pages were read the same day through a web-reading service; every other page was read directly.
- **What changed since 10 December:** PATLive's pricing page now shows its minute bundles, so it is priced on its 500- and 1,000-minute bundles instead of pay as you go ($1,843 and $5,431 in the first version); MAP Communications moved from "checked, not priced" to priced; AnswerForce's page lists a 300-minute plan the first version did not show, which is not the cheapest option at these volumes; and Abby Connect's ServiceTitan page now says its receptionist sends the job request to your office to book, where the first version said its AI booked onto the dispatch board.

## Which service fits which HVAC call pattern

- **Your board runs on ServiceTitan and you want overnight calls to arrive as jobs:** AnswerFirst says each inquiry it takes becomes a ServiceTitan job, and PATLive says its receptionists queue urgent requests into your service management platform and names ServiceTitan on its HVAC page. Smith.ai's ServiceTitan link adds a customer note rather than a job, and Abby Connect sends a complete request for your office to book.
- **You run Housecall Pro:** AnswerForce is the only service here whose pages we read name Housecall Pro.
- **You run Jobber:** PATLive names it on its HVAC page, and AnswerForce lists it in its site's integrations menu.
- **Mostly message-and-dispatch calls, priced as low as possible:** MAP Communications and Specialty Answering Service had the two lowest normal-month figures, $6 apart. Specialty Answering Service was lowest in the heat wave, bills by the second and lets you set usage alerts; MAP's page does not say how it rounds.
- **Long calls, such as maintenance-agreement members or estimate intake with many questions:** Smith.ai's per-call price does not rise with call length.
- **Short calls, people only, and no charge for writing up the message:** PATLive bills only live time on your calls and uses no AI, and its bundles now put it fourth in the normal month and third in the heat wave.
- **No-heat and no-cool calls that need judgment, written priority rules and agents working in your systems, at a bill that follows agent time:** Callbrisk bills handle time per agent hour; see how the line is set up on the [HVAC answering service](/services/answering-services/hvac) page.
- **A mix of AI for routine calls and people for emergencies on one bill:** on Abby Connect, an AI minute uses half an Abby Minute.

## What to ask before you forward your HVAC line

1. When the on-call tech does not answer, how many attempts are made, and is each outbound call or patch billed?
2. What exactly lands in your field service software: a booked job, a customer record, or a note?
3. If a cold snap doubles your calls mid-month, which rate applies to the extra minutes or calls, and when can you change plans?
4. Are hang-ups, short calls and spam counted, and how is each call rounded?
5. Is there a setup fee or a one-time charge for custom scripts?
6. Do nights, weekends and holidays cost the same as weekday afternoons?
7. Can you hear recordings of carbon monoxide and gas-smell calls to check the safety script was read first?

For the general version of this checklist across all trades, see [the best answering services for small business](/blog/best-answering-services-small-business); for how each billing unit changes a bill, see the [answering service cost guide](/blog/answering-service-cost).

## Where Callbrisk fits

Callbrisk bills an HVAC answering line per agent hour for handle time, the time agents spend on your calls, at its published ranges: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Spam and wrong-number calls are not billed. Any minimum, night or holiday rate and contract terms are set in your written proposal before you commit.

The line runs on rules you write once: which no-heat and no-cool calls page the on-call tech, which occupants move a call up the list, and what waits for the morning. The [HVAC answering service](/services/answering-services/hvac) page shows the priority rules, safety scripts and peak-week cost tables. Callbrisk does not name a field service software integration. If your line takes a few calls a week, a low-entry per-minute plan from the table may cost less once a proposal minimum is applied. For outbound work such as calling unsold estimates and renewing maintenance agreements, see [HVAC lead generation](/industries/hvac) and [how to get HVAC leads](/blog/how-to-get-hvac-leads).

## Sources

Every page below was opened on 25 December 2026; all but MAP Communications were first read on 10 December 2026.

- Abby Connect, [pricing](https://www.abby.com/pricing) and [ServiceTitan page](https://www.abby.com/integration/servicetitan/)
- AnswerFirst, [pricing](https://answerfirst.com/pricing/) and [ServiceTitan integration](https://answerfirst.com/answering-service-servicetitan/) (read through a web-reading service; the site refused a scripted request)
- AnswerForce, [plans](https://www.answerforce.com/plans-direct) and [HVAC answering service](https://www.answerforce.com/hvac-answering-service)
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/) (read through a web-reading service; the site refused a scripted request)
- PATLive, [pricing](https://www.patlive.com/pricing/), [HVAC answering service](https://www.patlive.com/industries/hvac/) and [emergency dispatch](https://www.patlive.com/solutions/emergency-dispatch/)
- Posh, [pricing](https://posh.com/pricing/)
- Smith.ai, [receptionist pricing](https://smith.ai/pricing/receptionists) and [ServiceTitan integration](https://smith.ai/integrates-with/servicetitan)
- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/) and [HVAC answering service](https://www.specialtyansweringservice.net/industries/construction/hvac-answering-service/)
- Checked and not priced: AnswerConnect, [pricing](https://www.answerconnect.com/view-pricing) (quote form); Ruby, [pricing](https://www.ruby.com/pricing/) (no overage rate published)
- Callbrisk, [pricing](/pricing) and [HVAC answering service](/services/answering-services/hvac)`,
    relatedServices: ["answering-services/hvac", "after-hours-overflow", "answering-services"],
    faqs: [],
  },
];

/**
 * "Keep reading" links at the end of each post: three same-topic guides per post, never the post itself.
 * Posts missing here (or with fewer than three valid slugs) are topped up by getRelatedPosts in ./index.ts.
 */
export const relatedPostSlugs: Record<string, string[]> = {
  "best-answering-services-hvac": [
    "best-answering-services-small-business",
    "answering-service-cost",
    "how-to-get-hvac-leads",
  ],
  "best-answering-services-small-business": [
    "answering-service-cost",
    "call-center-outsourcing-cost",
    "how-to-choose-call-center-outsourcing-company",
  ],
  "answering-service-cost": [
    "best-answering-services-small-business",
    "call-center-outsourcing-cost",
    "how-to-choose-call-center-outsourcing-company",
    "inbound-vs-outbound-call-center",
  ],
  "call-center-outsourcing-cost": [
    "how-to-choose-call-center-outsourcing-company",
    "appointment-setting-cost",
    "inbound-vs-outbound-call-center",
  ],
  "inbound-vs-outbound-call-center": [
    "how-to-choose-call-center-outsourcing-company",
    "call-center-outsourcing-cost",
    "what-is-pay-per-call",
  ],
  "what-is-pay-per-call": ["lead-qualification-process", "inbound-vs-outbound-call-center", "appointment-setting-cost"],
  "appointment-setting-cost": [
    "call-center-outsourcing-cost",
    "lead-qualification-process",
    "how-to-choose-call-center-outsourcing-company",
  ],
  "lead-qualification-process": ["appointment-setting-cost", "what-is-pay-per-call", "how-to-generate-mortgage-leads"],
  "how-to-choose-call-center-outsourcing-company": [
    "call-center-outsourcing-cost",
    "inbound-vs-outbound-call-center",
    "appointment-setting-cost",
  ],
  "how-to-generate-mortgage-leads": ["mortgage-lead-generation-laws", "mortgage-trigger-leads", "lead-qualification-process"],
  "how-to-get-hvac-leads": ["how-to-get-roofing-leads", "lead-qualification-process", "appointment-setting-cost"],
  "how-to-get-roofing-leads": ["how-to-get-hvac-leads", "lead-qualification-process", "appointment-setting-cost"],
  "mortgage-trigger-leads": ["mortgage-lead-generation-laws", "how-to-generate-mortgage-leads", "lead-qualification-process"],
};
