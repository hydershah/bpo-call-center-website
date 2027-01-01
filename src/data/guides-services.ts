import type { Offering } from "@/lib/types";

/**
 * Buyer guides and review dates for service pages, added in the December 2026 rank-readiness pass.
 * Merged onto the records in ./services and ./services-b by ./index (guide, guideTitle, updated only).
 * Every price here is arithmetic on the published per-agent-hour ranges on /pricing; nothing else is quoted.
 */

const BLS_CSR = "https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm";
const BLS_ECEC_T5 = "https://www.bls.gov/news.release/ecec.t05.htm";
const TSR_310_4 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4";
const TSR_310_5 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.5";
const TSR_310_2 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.2";
const TSR_310_6 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.6";
const ROSCA_8403 = "https://www.law.cornell.edu/uscode/text/15/8403";
const REG_F_1006 = "https://www.ecfr.gov/current/title-12/chapter-X/part-1006";
const TCPA_64_1200 = "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200";

export const serviceGuides: Record<string, Partial<Offering>> = {
  "inbound-call-center": {
    updated: "2026-12-08",
    guideTitle: "Inbound call center services: scope, staffing and cost",
    guide: `## Which inbound lines a program can cover

Most inbound programs start with one line and add others once the first is stable. Each row links to the page that covers that line in depth.

| Line | What agents handle | Read more |
|---|---|---|
| Sales and order lines | Ad-response calls, quote requests and orders taken on your script | [Outsourced telesales](/services/telesales) |
| Customer service | Account questions, returns, scheduling and first-level troubleshooting from your knowledge base | [Customer service outsourcing](/services/customer-service) |
| After-hours and overflow | Calls your office misses at night, at weekends or when every line is busy | [After-hours and overflow coverage](/services/after-hours-overflow) |
| Website chat | The same rules, answered in writing | [Live chat agents](/services/live-chat-support) |
| Small-business front desk | Messages, screening and bookings for an owner-run business | [Telephone answering service](/services/answering-services) |

## From call volume to agent hours

Inbound cost follows staffed agent time, so the first number to work out is how many hours of agent time your calls need. A simple way to estimate it from your own phone reports:

1. **Workload.** Monthly calls × average handle time (talk + hold + after-call notes). Example: 1,200 calls × 6 minutes = 120 hours.
2. **Occupancy.** Agents cannot be on a call every minute they are staffed, or callers wait. Dividing by an assumed 80% occupancy gives 150 staffed hours.
3. **Coverage.** Check the result against the hours you need covered. One agent on Monday to Friday, 8 a.m. to 6 p.m. is 50 hours a week, about 217 hours a month.

Those figures are an illustration of the method, not a staffing promise; your proposal sets the plan from your real call patterns.

| One dedicated agent, 50 hours a week (about 217 hours a month) | Rate per agent hour | Monthly cost |
|---|---|---|
| Onshore | $25–$45 | $5,417–$9,750 |
| Nearshore | $8–$18 | $1,733–$3,900 |
| Offshore | $6–$14 | $1,300–$3,033 |

Lower volumes usually suit shared agents rather than a dedicated seat. How shared time is counted, and any minimum, is written into the proposal; the [pricing page](/pricing) shows what each billing model charges for.

## Measures to write into the agreement

| Measure | What it tells you | How it is calculated |
|---|---|---|
| Service level | How fast calls are answered | Share of calls answered within the target time you set |
| Abandonment rate | How many callers give up | Calls that hang up before an agent answers ÷ calls offered |
| Average handle time | Workload per call | (Talk + hold + after-call work) ÷ calls handled |
| First-contact resolution | Whether callers need to call back | Issues closed on the first call ÷ issues raised |
| Conversion rate (sales lines) | Revenue from the line | Orders or bookings ÷ sales calls handled |

## What to have ready before scoping

- Last month's call volume by hour of day and day of week, from your phone system
- Your average handle time, and the five most common reasons people call
- Scripts, FAQs or a knowledge base, plus the answers agents must never give
- The systems agents need (CRM, order or booking tool) and who grants access
- Escalation contacts and the rules for urgent calls
- The hours you need covered now, and the hours you want covered later

## Inbound call center or answering service?

| If your line... | Start with |
|---|---|
| Needs agents working inside your CRM or order system, with scripts per call type | An inbound program on this page |
| Mostly takes messages, screens callers and books simple appointments | A [small-business answering service](/services/answering-services) |
| Only needs cover when your own team is off or busy | [After-hours and overflow](/services/after-hours-overflow) |

For the difference between taking calls and making them, see [inbound vs outbound call centers](/blog/inbound-vs-outbound-call-center).`,
  },

  "appointment-setting": {
    updated: "2026-12-15",
    guideTitle: "Appointment setting services: what you pay for and what you get",
    guide: `## What counts as a billable appointment?

Arguments about appointment setting are almost always arguments about definitions. Agree these in writing before the first call.

| Term | Meaning | Why it matters |
|---|---|---|
| Booked | A prospect agreed to a time and it is on your rep's calendar | Easy to inflate; says nothing about fit |
| Confirmed | The prospect re-confirmed by message or reminder call | The first point where a slot is worth much |
| Held | The meeting took place with the right person | The number your pipeline depends on |
| Qualified | It met the written criteria, such as decision-maker role, homeownership or budget | Protects closers from wasted trips |
| Disputed | Your rep flags it as outside the criteria within the agreed window | Removes it from the bill under per-appointment pricing |

Callbrisk bills per-appointment programs on booked and confirmed appointments, less any excluded under the show-rate and dispute rules you agree; the [pricing page](/pricing) sets out exactly what each model charges for.

## Should you pay per agent hour or per appointment?

It depends on how many held meetings a setter's month produces. Above the break-even count in the table below, hourly costs less per meeting; below it, or while you cannot yet predict the count, per appointment usually does.

**Per agent hour.** One dedicated setter at 40 hours a week is about 173 hours a month: $4,333–$7,800 onshore, $1,387–$3,120 nearshore or $1,040–$2,427 offshore at Callbrisk's published rates. To compare with a per-appointment quote, divide the month's cost by held appointments. As arithmetic only, not a forecast: a $5,200 month that produces 26 held meetings costs $200 per meeting; the same month with 13 held costs $400.

**Per appointment.** You pay a set price for each appointment that meets the criteria. Callbrisk does not publish a per-appointment price because it depends on the market and the criteria; it is set in your proposal. For a sense of the market, Leadium's [2026 B2B pricing guide](https://www.leadium.com/blog/appointment-setting-services) (read 15 December 2026) puts per-meeting fees at roughly $50–$300 for small-business targets and $600–$1,500 or more for C-suite meetings.

### The break-even: how many held meetings make hourly cheaper?

Divide one setter's monthly cost by a per-appointment price and you get the number of held meetings at which both cost the same, rounded to the nearest meeting. The prices across the top are illustrative points inside Leadium's published band, not Callbrisk prices. These are **ranges, not a quote**.

| One full-time setter (173 hours) | Monthly cost | Break-even at $150 a meeting | at $300 | at $600 |
|---|---|---|---|---|
| Onshore, $25–$45 an hour | $4,333–$7,800 | 29–52 held | 14–26 held | 7–13 held |
| Nearshore, $8–$18 an hour | $1,387–$3,120 | 9–21 held | 5–10 held | 2–5 held |
| Offshore, $6–$14 an hour | $1,040–$2,427 | 7–16 held | 3–8 held | 2–4 held |

Worked line: $4,333 ÷ $150 = 28.9, so an onshore setter at the low rate matches a $150-per-meeting price at about 29 held meetings a month. If you do not know your likely held-meeting count, start per appointment or run a priced pilot, then switch once the numbers are real. Our [appointment setting cost guide](/blog/appointment-setting-cost) compares the models in more depth.

Ready to price your own program? [Tell Callbrisk your market, meeting type and monthly target](/contact) and the written proposal states the model, the rate and what counts as billable.

## Inbound, warm or outbound: which appointment setting do you need?

The phrase covers three different jobs, and each needs a different setup and source of contacts.

| Type | Who the setter talks to | Where the contacts come from | What decides results | Related page |
|---|---|---|---|---|
| Inbound booking | People who call your number to book | Your ads, website and existing customers | Answering fast, a clean calendar, clear booking rules | [Inbound call center](/services/inbound-call-center) |
| Warm follow-up | People who filled in a form or asked for a quote | Leads you generate or buy and hand over | How quickly the first call happens after the inquiry | [Lead qualification](/services/lead-qualification) |
| Outbound prospecting | Named contacts at target accounts with no prior inquiry | Lists you supply or approve | List fit, the opening line, gatekeeper handling | [Cold calling](/services/cold-calling) |

Callbrisk's setters work from the lists and leads you provide or approve, whichever of the three jobs the program covers.

## How do B2B and in-home appointment setting differ?

| | B2B meetings | In-home appointments |
|---|---|---|
| Who agents reach | A named role at a target company, often past a gatekeeper | A homeowner who asked about a project |
| What qualifies a booking | Role, company size, current tool or provider, timing | Ownership, address in your area, scope, every decision-maker present |
| Meeting format | Video or phone discovery call | Estimate or design visit at the home |
| Calling rules to plan around | Business hours in the prospect's time zone | Sales calls to a home start no earlier than 8 a.m. and end by 9 p.m. where the consumer is, unless they consented first, per section 310.4(c) of the FTC's [Telemarketing Sales Rule](${TSR_310_4}) |
| Detailed page | [B2B appointment setting](/services/b2b-appointment-setting) | [Roofing](/industries/roofing), [solar](/industries/solar) and [HVAC](/industries/hvac) lead pages |

On consumer sales calls, section 310.4(d) adds prompt disclosures: the seller's name, the sales purpose of the call and the nature of the product or service. Put all three in the first lines of an in-home setting script.

## How do you cut appointment no-shows?

- State the meeting's purpose and length on the booking call, not just the time
- Send a calendar invite or confirmation message where the prospect has agreed to receive one
- Make a reminder call the day before, and again on the morning of an in-home visit
- For in-home sales, confirm every decision-maker will be there before locking the slot
- Call no-shows the same day to rebook; a missed slot cools fast
- Review held-versus-booked weekly and tighten criteria where reps report poor fit

## What should you ask an appointment setting company before you sign?

- Is a billable meeting counted when it is booked, confirmed or held, and how are no-shows credited?
- Who writes the qualification criteria, and how long does your rep have to dispute a meeting?
- Whose lists are called, and are meetings, notes and recordings logged in your CRM?
- Is the setter dedicated to your program or shared across clients?
- What is the pilot length, and which numbers decide whether it continues?

Setters only book prospects who meet your criteria; how those criteria are written is covered in our guide to the [lead qualification process](/blog/lead-qualification-process).

## Sources

Read 15 December 2026.

- Federal Trade Commission, [Telemarketing Sales Rule, 16 CFR 310.4](${TSR_310_4}) (calling-time restrictions and required disclosures).
- Leadium, [B2B appointment setting services: 2026 pricing](https://www.leadium.com/blog/appointment-setting-services) (published per-meeting ranges).
- Callbrisk, [pricing](/pricing).`,
  },

  "live-transfers": {
    updated: "2026-12-27",
    guideTitle: "Live transfer leads: how transfers work and how they are billed",
    guide: `## How a live transfer works

1. **Reach.** An agent calls a consented lead or answers an inbound response call.
2. **Screen.** The agent asks your qualifying questions and confirms the person wants to speak with your team now.
3. **Warm introduction.** The agent dials your closer, gives the prospect's name and key answers, then connects all three parties.
4. **Hand-off.** Once your closer has the prospect, the agent drops off and logs the outcome.
5. **Billing check.** The transfer counts only if it lasts longer than the billable duration agreed in writing.

## Billable-transfer rules to agree before launch

| Rule | Question the agreement must answer |
|---|---|
| Billable duration | How many seconds must a connected transfer last before it is billable? |
| Duplicates | If the same person is transferred twice, within what window is the second one free? |
| Out of criteria | Which answers (wrong area, wrong product, no consent) make a transfer non-billable, and how quickly must you flag it? |
| Closer unavailable | What happens when no closer picks up: callback, voicemail, or the agent books a time? |
| Hours | Which hours will closers take transfers, so agents stop transferring when nobody can answer? |

Callbrisk bills transfers that pass the agreed billable duration; the price per transfer and the duration are set in your proposal, as the [pricing page](/pricing) explains.

## Live transfer, appointment or pay per call?

| You want... | Best fit | Why |
|---|---|---|
| Prospects on the phone with a closer now | Live transfers | Highest intent at the moment of contact, but needs closers waiting |
| Meetings your reps attend later | [Appointment setting](/services/appointment-setting) | Works when reps are in the field or on other calls |
| Calls from advertising, paid only when they qualify | [Pay per call](/services/pay-per-call) | The caller dialled in; you pay for qualifying calls |

## The arithmetic behind a per-transfer price

If you buy agent hours instead of transfers, divide the month's cost by billable transfers to compare. As arithmetic only, not a forecast: 160 onshore hours cost $4,000–$7,200; if they produce 120 billable transfers, each costs $33–$60.

## Debt relief transfers: what agents screen and which rules apply

For a debt settlement or other debt relief firm, agents confirm the basics before your specialist joins the call, and transfer only callers your program can serve.

| Question | Why it matters |
|---|---|
| Which debts: credit cards, personal loans, medical bills, collections? | Most programs accept unsecured debt only |
| Rough total owed | Programs set a minimum balance |
| Is the caller behind on payments, or about to be? | Shows hardship and urgency |
| Any secured debts, such as a mortgage or car loan, the caller wants included? | These usually go to another option |
| State of residence | Your state list decides who can be transferred |

Three parts of the FTC's Telemarketing Sales Rule shape these scripts:

- **No fee in advance.** A seller of debt relief services may not ask for or take a fee until at least one debt has been settled, reduced or otherwise changed under an agreement the customer signed, and the customer has made at least one payment under it ([16 CFR 310.4(a)(5)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4)).
- **Disclosures before the customer enrolls,** including how long the promised results will take and, where the service makes settlement offers, when each creditor will get one and how much the customer must save first ([16 CFR 310.3(a)(1)(viii)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.3); footnote 1 to 310.3(a)(1) sets the timing for debt relief).
- **Inbound calls are covered too.** The rule's exemption for calls that answer an advertisement does not reach advertising for debt relief ([16 CFR 310.6(b)(5)(i)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.6)), so response lines need the same scripts as outbound calls.

Agents never promise a result, a savings figure or a fee level; your specialists give the required disclosures from scripts your counsel approves. Rule text read on eCFR on 27 December 2026 (current to 22 December 2026). Tax debt callers follow a different screen, set out on our [tax resolution leads](/industries/tax-resolution) page.

Insurance agencies, carriers and IMOs can see how transfer programs run by line on our [final expense call center](/industries/final-expense) page. For the consent and calling-hour rules behind outbound transfer programs, see [our compliance approach](/compliance).`,
  },

  "pay-per-call": {
    updated: "2026-12-08",
    guideTitle: "Pay per call: how buyers are billed and how to protect a campaign",
    guide: `## Who is involved in a pay-per-call campaign

| Party | Role |
|---|---|
| Buyer (advertiser) | The business that wants phone calls and pays for each one that qualifies |
| Publisher or network | Runs the ads, listings or media that make the phone ring |
| Call tracking platform | Assigns tracking numbers, routes calls and records duration and caller ID |
| Call center | Answers, screens and transfers calls, or takes the sale itself |

Callbrisk works as the call center layer: agents answer campaign calls on your script, screen them against your rules and transfer or book the ones that qualify. If you are new to the model, start with our explainer [what is pay per call](/blog/what-is-pay-per-call).

Pay-per-call marketing is not the same as the "pay-per-call" 900-number information services that federal rules regulate separately; campaigns here use ordinary toll-free or local numbers and the buyer pays, not the caller.

## The rules that decide whether a call is billable

- **Minimum duration.** The call must last longer than an agreed number of seconds.
- **Geography.** The caller must be inside the areas you serve.
- **Hours.** Calls outside your accepted hours are not billable, or are routed elsewhere.
- **Duplicates.** A repeat caller inside the agreed window does not count twice.
- **Intent.** Wrong numbers, job seekers and existing-customer service calls are excluded.

Write every rule down before launch, and agree how disputed calls are reviewed, usually by listening to the recording.

## Per call or per agent hour?

| Your situation | Usually better |
|---|---|
| Steady, predictable call flow from your own ads | Per agent hour: you own the media, so pay only for the people answering |
| Calls bought from a network, quality uneven | Per call: cost follows qualifying calls, not total calls |
| New vertical, volume unknown | A pilot on either model, then compare cost per qualified call |

At published rates, 160 agent hours cost $4,000–$7,200 onshore, $1,280–$2,880 nearshore or $960–$2,240 offshore. Divide by qualifying calls handled to compare with a per-call price; the [pricing page](/pricing) shows how both models are billed.

## Fraud and quality checks

- Listen to a sample of short calls each week; a cluster just over the billable duration is a warning sign
- Watch repeat caller IDs across days, not just within the duplicate window
- Compare call times with ad schedules; calls when no ads ran need an explanation
- Track conversion by publisher, not just by campaign

Calls can also be turned into same-call hand-offs; see how [live transfers](/services/live-transfers) work.`,
  },

  telesales: {
    updated: "2026-12-29",
    guideTitle: "Telesales outsourcing: what agents do and what you must supply",
    guide: `## Telesales, telemarketing and appointment setting compared

| | Telesales | Telemarketing | Appointment setting |
|---|---|---|---|
| Goal of the call | Close the sale on the call | Promote an offer, generate interest or leads | Book a meeting for your rep |
| Who closes | The agent | Usually your team, later | Your rep, at the meeting |
| Typical offers | Renewals, subscriptions, simple products, add-ons | Broad outreach to lists | Considered purchases, B2B or in-home |
| Read more | This page | [Telemarketing services](/services/telemarketing) | [Appointment setting services](/services/appointment-setting) |

## Outsourced telesales: the daily work, the payment rules and what sets the price

An outsourced telesales team spends its shift on people who can buy during the call. A typical day mixes inbound calls from your ads or renewal notices, callbacks to people who asked for a quote or left an order unfinished, and calls to current customers about renewals and upgrades. Each sale ends the same way: the agent states the price and terms, takes payment, records the customer's agreement and enters the order in your system.

**How it differs from a consumer telemarketing program.** A B2C [outsourced telemarketing](/services/telemarketing) program is often judged on conversations, sign-ups or appointments that someone else turns into revenue. Telesales is judged on sales that stay sold, so the report to read is revenue per agent hour beside cancellations and chargebacks. And because the agent takes the money, the Telemarketing Sales Rule's payment provisions reach most consumer telesales calls, including outbound calls and any upsell. A call the consumer places in response to an ad is usually exempt from most of the rule, but not from the payment-method ban in the second point ([16 CFR 310.6(b)(4)–(6)](${TSR_310_6})):

- Before any charge, the customer must give express informed consent, both to paying and to the account that will be billed. If the seller can charge an account without getting the number from the customer on the call, and a free trial later converts to paid, the caller must collect at least the last four digits of that account and keep an audio recording of the whole transaction ([16 CFR 310.4(a)(7)](${TSR_310_4})).
- The seller or telemarketer may not create a remotely created check or other remotely created payment order as payment, or accept a cash-to-cash money transfer or a cash reload mechanism ([16 CFR 310.4(a)(9)–(10)](${TSR_310_4})).
- Calls selling to businesses are exempt from most of the rule, but not from its bans on misrepresenting material terms or making false statements to induce payment, and the exemption does not cover calls selling nondurable office or cleaning supplies ([16 CFR 310.6(b)(7)](${TSR_310_6})).

**What sets the price.** Telesales outsourcing companies price from the same inputs, so brief each one identically:

| Price driver | What to tell each vendor |
|---|---|
| Delivery location | Onshore, nearshore or offshore; Callbrisk's published ranges are $25–$45, $8–$18 and $6–$14 an agent hour (ranges, not a quote) |
| Dedicated or shared agents, and hours covered | Whether agents work only your offer, and which hours your lines are open |
| Offer complexity and regulation | Script length, licensed products, required disclosures and verification steps |
| Lead source | Whom agents will call or hear from: recent inquiries, current customers or an older list |
| Systems | Where orders and payments are entered, and what access agents will have |
| Volume and term | How many agents, and for how long, you can commit to |

**How Callbrisk runs it.** Billing is per agent hour, or the hybrid shown in the cost example below; any setup fee is itemized in your proposal before you commit. Calls are recorded. A program can open as a pilot whose length, call volume, KPIs and price are agreed before the first call, so sales per agent hour and the cancellation rate come from your own offer instead of an estimate.

## What a telesales agent needs from you

- A product sheet and price list agents can quote from, with the offers they may and may not make
- Approved answers to the ten most common objections
- How orders or payments are taken: your order system, a payment link, or transfer to your checkout team
- Verification steps for the sale, such as a recorded confirmation where your program uses one
- Refund, cancellation and delivery terms agents must state

Those items are the inputs to the script and training stage; our [step-by-step outline of a Callbrisk program](/how-it-works) shows where each one is used, from discovery to the pilot decision.

## Rules every outbound sales call follows

Under the FTC's Telemarketing Sales Rule, an outbound sales caller must tell the person, promptly, who the seller is, that the purpose is to sell, and what is on offer ([16 CFR 310.4(d)](${TSR_310_4})). Without prior consent, home calls are limited to the permitted window (from 8 in the morning until 9 at night in the called person's time zone), and listed numbers are removed using a Do Not Call download no older than 31 days ([47 CFR 64.1200](${TCPA_64_1200})). Call records must be kept for five years, and unless a written agreement assigns that duty to one of them, the seller and the telemarketer are both responsible ([16 CFR 310.5](${TSR_310_5})). Our [compliance page](/compliance) explains how programs are set up; your counsel approves the script.

## Cost per sale, worked through

At 40 hours a week, one agent works about 173 hours a month: $4,333–$7,800 onshore, $1,387–$3,120 nearshore or $1,040–$2,427 offshore. Cost per sale is that figure divided by closed sales. As arithmetic only: a $3,000 month with 60 sales is $50 a sale; with 30 sales it is $100. Programs can also be priced as a hybrid, a lower hourly base plus a per-sale bonus, as the [pricing page](/pricing) describes.

Inbound order lines are covered on our [inbound call center services](/services/inbound-call-center) page. To get a cost-per-sale estimate for your own offer, [tell us the product, price point and list size](/contact).

## Sources

Read 22 December 2026 (eCFR current to 18 December 2026).

- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.4(d)](${TSR_310_4}) (prompt oral disclosures on outbound sales calls and upsells).
- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.5](${TSR_310_5}) (records kept for 5 years; paragraph (e) on splitting the duty by written agreement).
- Federal Communications Commission, [47 CFR 64.1200](${TCPA_64_1200}) (the residential calling window and how recent the Do Not Call registry copy must be).
- Callbrisk, [pricing](/pricing).

Read 29 December 2026 (eCFR current to 23 December 2026).

- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.4(a)(7), (a)(9) and (a)(10)](${TSR_310_4}) (express informed consent to a charge; preacquired account information with a free-to-pay conversion; payment methods a telemarketer may not accept).
- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.6(b)(4)–(7)](${TSR_310_6}) (calls the customer starts, and which parts of the rule still apply; calls to businesses, and why 310.3(a)(2) and (a)(4), on misrepresentation and false statements, still reach them).
- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.2](${TSR_310_2}) (definitions of preacquired account information, free-to-pay conversion, remotely created payment order, cash-to-cash money transfer and cash reload mechanism).`,
  },

  "customer-acquisition": {
    updated: "2027-01-01",
    guideTitle: "Customer acquisition services: which stage to outsource",
    guide: `## The acquisition funnel, stage by stage

Few companies outsource the whole funnel on day one. Pick the stage where leads are leaking.

| Stage | What the phone team does | Sign it is your bottleneck | Service page |
|---|---|---|---|
| Find | Build and call target lists, reach decision-makers | Reps spend more time prospecting than selling | [Cold calling services](/services/cold-calling) |
| Respond | Call new form leads and ad responses within minutes | Leads sit uncalled for hours | [Lead generation services](/services/lead-generation) |
| Qualify | Ask the screening questions before a rep's time is spent | Reps complain about lead quality | [Lead qualification process](/blog/lead-qualification-process) |
| Convert | Book meetings or transfer live calls to closers | Interested leads never reach a closer | [Appointment setting](/services/appointment-setting), [live transfers](/services/live-transfers) |
| Close | Take the order on the call for simpler offers | Your offer can be bought without a meeting | [Telesales](/services/telesales) |

## Customer acquisition cost, worked through

Customer acquisition cost (CAC) is what you spend to win one customer. For the phone stage alone: monthly program cost ÷ new customers it produced. As arithmetic only: two onshore agents for a month (about 347 hours at $25–$45) cost $8,667–$15,600; if that program produces 40 customers, the phone stage adds $217–$390 to each customer's CAC. Add your media and sales costs to get the full figure, and compare it with what a customer is worth to you over time.

## Hand-off rules that keep accountability clear

- One written definition of a qualified lead and of a won customer, shared by both teams
- Every hand-off logged in your CRM with the answers that qualified it
- A named owner on your side for leads that come back as poor fit
- Weekly review of win rate by lead source, so the program can drop sources that do not convert

Agree these rules before the first dial; on Callbrisk programs they are settled in the discovery and set-up steps, and the [five steps from discovery to scale](/how-it-works) show when each one is signed off. Per-hour, per-result and hybrid options are compared on our [pricing page](/pricing).

## Outsourced customer acquisition and retention: how much to hand off

A company that outsources customer acquisition can choose from three scopes. The right one depends on where customers are lost: before the sale, at the hand-off, or in the first months after it.

| What you hand off | When it fits | What to settle first |
|---|---|---|
| One acquisition stage, such as speed-to-lead calls or qualification | Your closers convert well, but new leads wait hours for a first call | One written definition of a qualified lead, and a CRM log of every hand-off |
| The whole acquisition funnel, from first call to close | You have no phone team of your own, or need one quickly for a new market | A cost-per-customer target and source-to-customer tracking before launch |
| Acquisition plus retention: welcome calls, a save desk and win-back calls | Customers who leave early wipe out what each one cost to win | One customer record that both teams work from |

The third scope keeps one team answerable for whether a customer stays long enough to pay back the cost of winning them. Whatever the scope, a customer's request to stop calling covers your sales and win-back calls alike under the FCC's rule on company-specific do-not-call lists ([47 CFR 64.1200(d)](${TCPA_64_1200})). What save-desk, outreach and win-back programs involve is set out under [customer retention services](/services/customer-retention).

Whichever scope you choose, start with a pilot whose length, volume, KPIs and pricing are agreed up front, then widen the scope once the numbers are in.`,
  },

  "upselling-cross-selling": {
    updated: "2026-12-08",
    guideTitle: "Upselling and cross selling services: offers, timing and the rules",
    guide: `## Upsell or cross-sell?

| | Upsell | Cross-sell |
|---|---|---|
| What it offers | A higher tier, larger plan or premium version of what the customer already has | A related product: an add-on, accessory, bundle or second policy |
| Example | Moving from a basic to a premium service plan | Adding a maintenance plan to an equipment purchase |
| Works best when | The customer is outgrowing their current plan | The second product solves a problem the first creates |

## When an offer belongs on the call

- **Service calls that end well.** Offer only after the customer's reason for calling is resolved.
- **Renewal and anniversary dates.** A planned review call has a natural reason to discuss options.
- **Usage signals.** A customer near a plan limit, or buying the same add-on repeatedly.
- **Onboarding.** A short call after purchase to confirm setup, with one relevant add-on.

Never offer during a complaint, a cancellation request (that is a [save-desk](/services/customer-retention) conversation) or a billing dispute.

## The rules for calling existing customers

An existing business relationship can exempt calls from the Do Not Call Registry for a limited time, but once a customer asks for no more calls, that request goes onto your company-specific do-not-call list and is honored ([47 CFR 64.1200](${TCPA_64_1200})). If the upsell changes what the customer pays, the Telemarketing Sales Rule applies its prompt sales disclosures to upsells as well ([16 CFR 310.4(d)](${TSR_310_4})). See our [compliance page](/compliance) for how scripts are reviewed.

## Revenue per agent hour, worked through

The number that decides whether a program pays: added revenue ÷ agent hours. As arithmetic only: 173 onshore hours cost $4,333–$7,800 in a month. If agents make 600 offers and 9% are accepted, that is 54 upgrades. At $20 a month in added revenue each, that is $1,080 of new monthly revenue, about $12,960 over a year if the customers stay. Run the same sum with your own take rate and margin before you scale. Billing models are compared on the [pricing page](/pricing); inbound service teams that also make offers are covered under [customer service outsourcing](/services/customer-service).`,
  },

  "customer-retention": {
    updated: "2027-01-01",
    guideTitle: "Customer retention services: save desk, outreach and win-back",
    guide: `## Three retention programs and when to use each

| Program | Who agents call or answer | Trigger | Measure |
|---|---|---|---|
| Save desk | Customers who call or click to cancel | A cancellation request | Save rate: customers kept ÷ cancellation requests handled |
| Proactive outreach | Customers showing risk signals | Falling usage, failed payment, a complaint, a contract end date ahead | Churn rate in the contacted group vs. a group not contacted |
| Win-back | Former customers | Cancelled within a set window | Reactivations ÷ former customers reached |

## Save-desk staffing and cost, worked through

As an illustration of the method, not a forecast: 400 cancellation calls a month at 8 minutes each is about 53 hours of talk time. At an assumed 80% occupancy that is about 67 staffed hours, or $1,667–$3,000 a month at the published $25–$45 onshore rate. If the desk keeps 20% of those customers, that is 80 customers a month; at $50 a month each, $4,000 of monthly revenue retained. Replace each number with your own before deciding.

## Rules that protect the customer and you

- **Cancelling.** Never make cancelling harder than signing up; agents process a firm cancellation request. For anything sold online with automatic recurring charges, the Restore Online Shoppers' Confidence Act requires "simple mechanisms" for a consumer to stop those charges ([15 U.S.C. 8403](${ROSCA_8403})), and many states have automatic-renewal laws of their own, so have counsel review the cancellation path.
- **Offers.** Offer only what your policy allows, and record the offer and the answer.
- **Payment reminders.** Calls about a past-due debt can fall under the Fair Debt Collection Practices Act and the CFPB's Regulation F, which cover anyone collecting consumer debts owed to someone else, including an outsourced team calling on your behalf, and creditors collecting under another name ([12 CFR part 1006](${REG_F_1006})); some state laws also reach creditors. Tell us if your program involves them so counsel can review.
- **Win-back calls.** If a former customer has since joined the National Do Not Call Registry, they may still be called for 540 days after their last purchase or transaction under the Telemarketing Sales Rule of the FTC ([16 CFR 310.2](${TSR_310_2})), or 18 months under the FCC's version ([47 CFR 64.1200(f)(5)](${TCPA_64_1200})), unless the customer has asked your company not to call. This exception does not cover autodialed or prerecorded calls to mobile numbers, which need the customer's consent. Each call falls inside the 8 a.m.–9 p.m. federal window, counted in the customer's time zone, or inside any shorter window their state sets ([47 CFR 64.1200(c)(1)](${TCPA_64_1200}); [16 CFR 310.4(c)](${TSR_310_4})), and each do-not-call request is added to your own company list ([47 CFR 64.1200(d)](${TCPA_64_1200})). See our [compliance page](/compliance) for the steps a program can include.

## What to send before a retention program starts

- Cancellation reasons from the last three months, with counts
- The offers agents may make, in order, and their limits
- Your churn and save numbers today, so the program has a baseline
- The systems agents need to see plan, usage and billing history

Retention calls pair naturally with [upselling and cross-selling](/services/upselling-cross-selling) and with [customer service outsourcing](/services/customer-service). Pricing for each billing model is on the [pricing page](/pricing).

## Sources

Read 1 January 2027.

- Restore Online Shoppers' Confidence Act, [15 U.S.C. 8403](${ROSCA_8403}) (online sales with automatic recurring charges, and the simple way to stop them).
- Consumer Financial Protection Bureau, Regulation F, [12 CFR part 1006](${REG_F_1006}) (debt collection practices).
- FCC telephone consumer protection rules, [47 CFR 64.1200](${TCPA_64_1200}) (paragraph (c)(1), calling times; (d), company do-not-call lists; (f)(5), the established business relationship).
- The FTC's telemarketing rule, [16 CFR 310.2](${TSR_310_2}) (what counts as an established business relationship) and [16 CFR 310.4(c)](${TSR_310_4}) (permitted calling times).`,
  },

  "customer-service": {
    updated: "2026-12-22",
    guideTitle: "Customer service outsourcing: cost, channels and set-up",
    guide: `## What in-house customer service costs per hour

A fair comparison starts with what one in-house representative costs for each hour of work. The Bureau of Labor Statistics put the [median wage for customer service representatives](${BLS_CSR}) at $21.53 an hour in May 2025, with the lowest-paid tenth under $15.27 and the highest-paid tenth over $30.57. For full-time private-industry workers, wages are 68.5% of what employers spend per hour worked, and benefits make up the rest ([BLS employer costs, table 5, September 2026 data](${BLS_ECEC_T5})).

| In-house wage level (May 2025) | Wage + benefits per hour (÷ 0.685) | Per month, 173 hours |
|---|---|---|
| Lowest-paid tenth, $15.27 | $22.29 | $3,864 |
| Median, $21.53 | $31.43 | $5,448 |
| Highest-paid tenth, $30.57 | $44.63 | $7,735 |

Those figures leave out recruiting, training, supervision, quality checks, phones and software, desks and staff turnover. An outsourced rate covers the items your proposal includes from the list on our [pricing page](/pricing): $25–$45 per agent hour onshore, $8–$18 nearshore, $6–$14 offshore.

## Channels and what each needs

| Channel | What agents need from you | Read more |
|---|---|---|
| Phone | Call types, scripts, escalation rules, CRM access | [Inbound call center services](/services/inbound-call-center) |
| Website chat | Approved replies, hand-off rules, chat tool access | [Live chat outsourcing](/services/live-chat-support) |
| Email and messaging | Macros, response-time targets, refund limits | Scoped in your proposal |
| After hours | Which issues wait and which escalate | [After-hours coverage](/services/after-hours-overflow) |

## First four weeks, step by step

1. **Discovery.** Contact reasons, volumes by hour, current response times and the systems involved.
2. **Knowledge transfer.** Your knowledge base, policies and the answers agents must never give.
3. **Pilot.** A defined slice of contacts, with targets agreed before it starts. Our page on [how a Callbrisk pilot is scoped, trained and reviewed](/how-it-works) lists what you supply at each step.
4. **Review.** Pilot results against targets, then a decision to expand, adjust or stop.

Agreements usually track first-contact resolution, response time by channel and customer satisfaction; the measures are listed above this guide. For retention calls and offers on service contacts, see [customer retention services](/services/customer-retention). If you already know your monthly contacts by channel and your busiest hours, [send them with your quote request](/contact) and the proposal will be sized to them.

## Sources

Read 22 December 2026.

- Pay for customer service representatives in May 2025 (median and the 10th and 90th percentile hourly wage): [BLS Occupational Outlook Handbook](${BLS_CSR}).
- Wage share of total compensation for full-time private-industry workers in September 2026: [BLS ECEC, table 5](${BLS_ECEC_T5}).
- Callbrisk, [pricing](/pricing).`,
  },

  "data-annotation": {
    updated: "2026-12-08",
    guideTitle: "Data annotation services: task types, quality and a pilot",
    guide: `## Annotation task types

| Data | Common tasks | What a guideline must define |
|---|---|---|
| Text | Classification, entity tagging, intent labels, sentiment | Every label, with examples of edge cases and what to do when unsure |
| Audio | Transcription, speaker labels, call-outcome tagging | Spelling rules, how to mark noise and overlap, time-stamp format |
| Images | Boxes, polygons, key points, image-level tags | Minimum object size, occlusion rules, class hierarchy |
| AI responses | Rating, ranking and rewriting model answers (RLHF-style feedback) | The rubric, with scored examples for each point on the scale |

## How quality is measured

- **Gold questions.** Items with known answers mixed into the work; accuracy on them is tracked per annotator.
- **Consensus.** The same item labelled by two or more people; disagreements go to a reviewer.
- **Agreement scores.** Inter-annotator agreement by label shows which parts of the guideline are unclear.
- **Calibration.** Short sessions where annotators score the same examples and discuss differences, repeated when guidelines change.

## What you supply

- Written guidelines, or the raw notes we turn into them for your approval
- A sample of 100–200 items you have labelled yourself, to use as the first gold set
- The tool: your platform with accounts for our annotators, or an agreed export format
- Data-handling rules: what may leave your systems, retention and deletion

## A pilot that tells you something

Run a fixed batch with a measured gold set and agree three numbers before it starts: accuracy on gold items, agreement between annotators and items completed per annotator hour. At the end, compare the batch with your own labels, then decide whether to scale, rewrite the guideline or stop. Pricing for annotation is set per project in your proposal, per annotator hour or per item; the [pricing page](/pricing) explains how hourly programs are billed. Teams that also need human review of AI conversations can read how we apply [AI quality assurance](/technology/qa-automation) and [conversational AI with live agents](/technology/conversational-ai).`,
  },

  "outbound-call-center": {
    updated: "2026-12-08",
  },

  "lead-qualification": {
    updated: "2026-12-08",
  },

  "live-chat-support": {
    updated: "2026-12-08",
  },

  "cold-calling": {
    updated: "2026-12-24",
  },

  "b2b-lead-generation": {
    updated: "2026-12-08",
  },

  "b2b-appointment-setting": {
    updated: "2026-12-08",
  },

  "lead-generation": {
    updated: "2026-12-15",
  },

  "telemarketing": {
    updated: "2026-12-08",
  },

  "virtual-receptionist": {
    updated: "2026-12-08",
  },

  "ai-receptionist": {
    updated: "2026-12-08",
  },

  "after-hours-overflow": {
    updated: "2026-12-10",
  },
};

/**
 * Answering hub and trade pages: review dates (batch 2). Owner confirmed on 2026-12-10 that answering lines are
 * billed per agent hour for handle time (time spent on the client's calls); minimums, night rates and contract
 * terms are set per proposal. The five original trade pages already state this; it-msp was updated to match.
 */
export const tradeReviews: Record<string, Partial<Offering>> = Object.fromEntries(
  ["plumbing", "hvac", "property-management", "contractors", "real-estate", "it-msp", "electrician", "restoration", "pest-control", "roofing", "towing", "locksmith", "garage-door", "snow-removal", "appliance-repair", "auto-repair"].map(
    (slug) => [
      slug,
      { updated: slug === "property-management" ? "2026-12-28" : slug === "auto-repair" ? "2026-12-26" : slug === "appliance-repair" ? "2026-12-25" : slug === "snow-removal" ? "2027-01-01" : slug === "garage-door" ? "2026-12-23" : slug === "locksmith" ? "2026-12-22" : slug === "towing" ? "2026-12-21" : slug === "real-estate" ? "2026-12-17" : slug === "it-msp" ? "2026-12-10" : "2026-12-08" },
    ],
  ),
);

const BLS_RECEPTIONISTS = "https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm";

export const answeringHubGuide: Partial<Offering> = {
  updated: "2026-12-15",
  guideTitle: "How to choose a telephone answering service",
  guide: `## Which do you need: answering service, virtual receptionist, AI receptionist or after-hours line?

The names overlap, so start from what you need the person on the phone to do.

| You need someone to... | Best fit | Read more |
|---|---|---|
| Answer in your company name, take full messages and reach on-call staff by your rules | A telephone answering service | This page |
| Also do front-desk work: greet, transfer to staff, manage a calendar, handle routine questions | A virtual receptionist | [Virtual receptionist services](/services/virtual-receptionist) |
| Handle routine calls automatically, with a person taking over when needed | An AI receptionist with live agents behind it | [AI receptionist service](/services/ai-receptionist) |
| Cover only nights, weekends and the calls your team misses at peak | An after-hours and overflow line | [After-hours answering service](/services/after-hours-overflow) |
| Run a full inbound sales or support queue inside your systems | An inbound call center program | [Inbound call center services](/services/inbound-call-center) |

## Is a message-taking service enough, or do you need full call handling?

Most small businesses start by asking for "someone to take messages" and then find that half their calls need more than a name and number. Decide the level per call type, because the level sets how long each call takes, and on Callbrisk's hourly billing, handle time is what you pay for.

| Level | What the agent does | What makes calls longer | Usually right for |
|---|---|---|---|
| Message taking | Answers in your name, records caller, callback number and reason, sends the message by text or email | More required fields, spelling out addresses | Solo owners and offices that return every call themselves |
| Messages plus patching | Everything above, then connects urgent callers to the on-call person and works down your escalation list if nobody picks up | Retrying the on-call list, staying on the line during the connect | Trades, property managers and IT providers with emergency calls |
| Full call handling | Answers routine questions from your approved answers, books or reschedules appointments, logs jobs or tickets in your software where access is provided | Lookups in your calendar or job system, confirming details back to the caller | Businesses whose callers expect the work to be booked on the first call |

A message answering service is the cheapest level per call but can cost you the caller who wanted an appointment now. A call handling service costs more per call but removes the callback. Many lines mix the two: messages at night, full handling during the day.

## What does a telephone answering service cost per month?

Callbrisk bills the agent time spent on your calls at $25–$45 an hour onshore, $8–$18 nearshore and $6–$14 offshore. The table converts that into monthly figures for three illustrative lines. These are **ranges, not a quote**: they assume the call counts and average handle times shown, and they come before any monthly minimum, which your proposal sets along with whether nights or holidays are priced differently.

| Line (illustrative) | Handle time per month | Agent hours | Onshore ($25–$45) | Nearshore ($8–$18) | Offshore ($6–$14) |
|---|---|---|---|---|---|
| 120 calls at 2.5 minutes (mostly messages) | 300 minutes | 5 | $125–$225 | $40–$90 | $30–$70 |
| 300 calls at 3 minutes (messages and patching) | 900 minutes | 15 | $375–$675 | $120–$270 | $90–$210 |
| 600 calls at 4 minutes (booking and job entry) | 2,400 minutes | 40 | $1,000–$1,800 | $320–$720 | $240–$560 |

The arithmetic is handle minutes ÷ 60 × the hourly rate: 900 minutes is 15 hours, and 15 × $25 = $375 while 15 × $45 = $675. Your own call log gives better inputs than these examples: count last month's answered calls and multiply by a realistic average length.

For comparison, the US Bureau of Labor Statistics puts the 2025 median pay for receptionists at [$18.27 an hour, or $38,010 a year](${BLS_RECEPTIONISTS}). That is about $3,170 a month in wages alone, before payroll taxes, benefits and cover for breaks and leave, and one full-time person is at the desk for roughly 40 of the 168 hours in a week; the [in-house vs virtual receptionist cost comparison](/blog/in-house-receptionist-vs-virtual-receptionist-cost) adds benefits and the hires needed for longer hours. To compare per-minute, per-call and flat-rate AI plans from other vendors on the same calls, see [what an answering service costs per month by pricing model](/blog/answering-service-cost).

Want the same table built from your own numbers? [Send Callbrisk your monthly call count and average call length](/contact) and you get a written proposal with the rate, any minimum and how handle time is measured.

## Which calls are urgent in your trade?

Every answering line runs on a written list of what gets patched through now and what waits for morning. These are the usual starting points; your own rules replace them.

| Trade | Usually urgent | Usually waits | Trade page |
|---|---|---|---|
| Plumbing | Burst pipe, sewage backup, no water | Quotes, routine fixture work | [Plumbing answering service](/services/answering-services/plumbing) |
| HVAC | No heat in freezing weather, no cooling in extreme heat | Maintenance visits, replacement quotes | [HVAC answering service](/services/answering-services/hvac) |
| Electrical | Sparking, burning smell, partial power loss | Panel upgrades, new circuits | [Electrician answering service](/services/answering-services/electrician) |
| Roofing | Active leak, storm damage | Inspections and estimates | [Roofing answering service](/services/answering-services/roofing) |
| Restoration | Water, fire or mold loss in progress | Follow-up on open jobs | [Restoration answering service](/services/answering-services/restoration) |
| Pest control | Stinging insects near people, rodents inside | Recurring service, quotes | [Pest control answering service](/services/answering-services/pest-control) |
| Property management | Leaks, no heat, lockouts, safety issues | Routine repair requests, leasing questions | [Property management answering service](/services/answering-services/property-management) |
| Construction | Site problems from active customers | New project inquiries | [Contractor answering service](/services/answering-services/contractors) |
| Real estate | Hot buyer calls on a listing | Showing reschedules, general questions | [Realtor virtual receptionist](/services/answering-services/real-estate) |
| IT and MSPs | Outage for a contracted client | Password resets, new requests | [IT answering service](/services/answering-services/it-msp) |
| Garage doors | Car shut in by a broken spring, door stuck open overnight | Opener tune-ups, new door estimates | [Garage door answering service](/services/answering-services/garage-door) |
| Snow removal | A contract site still uncleared before its opening time, an injury or damage report | One-time requests, pre-season quotes | [Snow removal answering service](/services/answering-services/snow-removal) |
| Appliance repair | A gas smell near a range or dryer (911 first), a washer or dishwasher leak that will not stop | Diagnostic visits with the model number taken, warranty and home warranty claims | [Appliance repair answering service](/services/answering-services/appliance-repair) |
| Auto repair | A driver broken down and asking for a tow to you, a customer phoning back to approve added work (to your advisor) | Diagnostic and maintenance bookings with the VIN taken, status questions | [Auto repair answering service](/services/answering-services/auto-repair) |

## How do you forward your calls to an answering service?

You keep your number. Business phone systems and carriers generally offer three ways to send calls on, and the choice changes how many calls the service answers.

| Forwarding mode | How it works | Fits when | Test before go-live |
|---|---|---|---|
| All calls | Every call rings the service first | Nobody in the business can answer during the day | Call from a mobile and from a landline; check the greeting and the message delivery |
| Scheduled (after hours) | A time-of-day rule switches forwarding on at closing and off at opening | The office answers its own calls in business hours | Call one minute after closing and one minute before opening |
| No-answer or busy (overflow) | Calls go to the service after a set number of rings, or when every line is busy | Staff answer most calls but miss some at peak | Let a call ring out, and call while another line is in use |

The [after-hours and overflow page](/services/after-hours-overflow) covers overflow triggers such as queue length and wait time in more detail.

## What should you ask an answering service before you sign?

Vendors count billable time differently, so get these answers in writing. Pricing pages re-read on 15 December 2026 show how far apart the rules are: [AnswerFirst](https://answerfirst.com/pricing/) bills by the second; [Moneypenny's US plans](https://www.moneypenny.com/us/pricing) bill receptionist time plus up to 180 seconds of wrap-up per call, rounded up to the next 30 seconds, and count spam and silent calls; [Smith.ai](https://smith.ai/pricing) bills per call and does not charge for spam on forwarded lines that pass caller ID.

- **Billing unit and rounding.** Per second, per 30 seconds, per minute or per call? Is after-call work, such as writing the message, billed?
- **Which calls count.** Spam, robocalls, wrong numbers, hang-ups.
- **Extras.** Patching, transfers, bookings, extra intake questions and extra numbers.
- **Minimums and surcharges.** A monthly minimum, a setup fee, and any night, weekend or holiday rate.
- **Hours actually staffed.** Which hours and days live agents answer, and what callers hear outside them.
- **Records and exit.** Who keeps recordings and message logs, and how much notice ends the agreement.

Callbrisk's billing unit is agent time on your calls at the hourly rate. The written proposal states the rate, any minimum, how handle time is measured and whether nights or holidays cost more; raise anything else on this list before you commit.

## What should you prepare before the line goes live?

- The greeting, and how agents should describe your business in one sentence
- Your call types, with what to ask on each and whether it is urgent
- The on-call list in order, with how long to wait before trying the next person
- How messages reach you: text, email, a call, or entries in your job or CRM system
- Hours the service covers, and what callers hear when the office is open but busy
- Any questions agents must never answer, such as prices or diagnoses

The [after-hours page](/services/after-hours-overflow) also includes a test-call checklist for switching providers.

## Sources

Read 15 December 2026.

- US Bureau of Labor Statistics, [Occupational Outlook Handbook: Receptionists](${BLS_RECEPTIONISTS}) (2025 median pay).
- AnswerFirst, [pricing](https://answerfirst.com/pricing/) (one-second billing).
- Moneypenny, [US pricing](https://www.moneypenny.com/us/pricing) (how live receptionist minutes are counted).
- Smith.ai, [plans and pricing](https://smith.ai/pricing) (per-call billing, spam not charged).
- Callbrisk, [pricing](/pricing).`,
};

const FCC_AI_VOICE = "https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf";
const SOUNDBOARD_CASE = "https://law.justia.com/cases/federal/district-courts/district-of-columbia/dcdce/1:2017cv00150/184003/19";

/** Technology pages (batch 5). Capability wording stays at what these pages already state (facts B9). */
export const technologyGuides: Record<string, Partial<Offering>> = {
  "conversational-ai": {
    updated: "2026-12-08",
    guideTitle: "Conversational AI for call centers: where it fits",
    guide: `## AI voice agent or live agent, call by call

| Call type | Better handled by | Why |
|---|---|---|
| Hours, directions, order status, simple FAQs | AI voice agent | Short, repetitive, answer is in your data |
| Booking or rescheduling with clear rules | AI voice agent with a live agent on standby | Works until the caller's request falls outside the rules |
| Complaints, cancellations, billing disputes | Live agent | Needs judgment and empathy |
| Sales conversations and anything regulated | Live agent | Consent, disclosures and persuasion need a person |
| Caller asks for a person | Live agent, immediately | Trust drops fast when a bot blocks the way |

## Rules for AI-voiced outbound calls

In February 2024 the FCC ruled that the TCPA's "artificial voice" rules cover voices generated by AI ([FCC 24-17 declaratory ruling](${FCC_AI_VOICE})), so AI-voiced calls to consumers need the same prior consent as prerecorded calls, and written consent for telemarketing. Inbound calls answered by an AI agent are a different case; disclosure that the caller is speaking with an automated assistant is still good practice.

## A pilot plan

1. Pick two or three call types from the first rows of the table above.
2. Write the hand-off triggers: keywords, failed attempts, or a request for a person.
3. Run on a slice of calls and compare containment, transfer rate and customer satisfaction with the live-agent baseline.
4. Expand only the call types that hold up.

Related: [AI receptionist service](/services/ai-receptionist), [AI chatbots with live agents](/technology/ai-chatbots) and [inbound call center services](/services/inbound-call-center).`,
  },

  "accent-harmonizer": {
    updated: "2026-12-08",
    guideTitle: "Accent harmonization: how it works and when to use it",
    guide: `## What changes and what does not

| Changes | Stays the same |
|---|---|
| The pronunciation the customer hears, processed in real time | The agent's words, knowledge and judgment |
| Some background noise, depending on the tool | Who the agent is; nothing claims the agent is someone else |

## When it helps, and when it does not

| Situation | Use it? |
|---|---|
| Offshore or nearshore agents on calls where understanding drives outcomes, such as order details or account numbers | Often helpful |
| Customers who struggle with unfamiliar accents, such as older callers on poor lines | Often helpful |
| Calls where any added delay hurts the conversation | Test first; latency matters |
| As a substitute for language skill or product training | No |

## Questions to ask before switching it on

- How much delay does the tool add, measured on your own calls?
- Does it change the agent's voice beyond pronunciation?
- How is audio processed and stored, and under whose contract?
- Will you tell customers it is in use? Many teams choose to, to avoid any sense of deception.

Related: [offshore delivery from the Philippines](/locations/philippines), [nearshore delivery](/locations/latin-america) and [AI quality assurance](/technology/qa-automation).`,
  },

  "agent-soundboard": {
    updated: "2026-12-08",
    guideTitle: "Agent soundboards: the rules and the right uses",
    guide: `## How regulators treat soundboard calls

FTC staff said in November 2016 that outbound telemarketing calls using soundboard technology deliver prerecorded messages under the Telemarketing Sales Rule, even with a live agent choosing each clip, so they generally need the consumer's prior written agreement. The industry's court challenge did not overturn that view ([Soundboard Association v. FTC, D.D.C. 2017](${SOUNDBOARD_CASE})). TCPA consent rules can apply too.

## Where a soundboard can fit

| Use | Fit |
|---|---|
| Inbound calls, where the customer called you | Possible, with an easy switch to the agent's own voice |
| Outbound calls to people who gave prior written agreement | Possible, within the TSR's prerecorded-message rules |
| Cold outbound telemarketing without that agreement | No |
| Required disclosures read word for word | Useful: recorded clips do not drift |

## Agent rules

- The agent stays on the line for the whole call and can speak live at any moment
- Any question the clips cannot answer is answered live, not with the nearest clip
- Recordings are reviewed for clip choice, not just outcomes

Related: [conversational AI](/technology/conversational-ai), [telemarketing services](/services/telemarketing) and our [compliance page](/compliance).`,
  },

  "qa-automation": {
    updated: "2026-12-08",
    guideTitle: "Automated call QA: what it adds to manual review",
    guide: `## Manual review vs automated scoring

| | Manual QA | Automated QA |
|---|---|---|
| Coverage | A small sample of calls per agent each week | Every recorded call can be scored |
| Strength | Judgment on tone, empathy and edge cases | Consistency on checklist items: disclosures, required questions, banned phrases |
| Weakness | Small samples miss patterns | Can misread context; needs calibration |
| Best use | Coaching and disputed cases | Finding which calls a person should review |

## A scorecard both can share

| Item | Type |
|---|---|
| Required disclosure read in full | Yes/no |
| Identity or consent confirmed before details are discussed | Yes/no |
| Qualification questions asked | Count |
| Correct outcome recorded in the CRM | Yes/no |
| Tone and clarity | Reviewer score |

## Calibration steps

1. A reviewer and the automated model score the same 50 calls.
2. Items where they disagree are rewritten or retrained.
3. Repeat monthly, and whenever the script changes.

Related: [outbound call center services](/services/outbound-call-center), [customer service outsourcing](/services/customer-service) and [data annotation](/services/data-annotation) for teams labeling their own AI training data.`,
  },

  "ai-chatbots": {
    updated: "2026-12-08",
    guideTitle: "AI chatbots with live agents: routing and hand-off",
    guide: `## Bot or agent, by request

| Request | Route |
|---|---|
| Order status, store hours, shipping times | Chatbot, from your data |
| Password resets and account steps with clear instructions | Chatbot, with a link to a live agent |
| Returns inside policy | Chatbot collects details; agent approves exceptions |
| Complaints and anything emotional | Live agent |
| Buying questions on high-value items | Live agent, quickly |

## Hand-off triggers to write before launch

- The customer types "agent", "human" or "person", in any phrasing
- Two failed answers in a row on the same question
- Negative sentiment or words such as cancel, refund dispute or complaint
- Any request touching payment details or personal data beyond what the bot may handle
- Business rules you set, such as order value over a threshold

## What the agent receives at hand-off

The full chat transcript, the customer's identity as verified, and the bot's last attempted answer, so the customer never repeats themselves.

Related: [live chat outsourcing](/services/live-chat-support), [conversational AI for calls](/technology/conversational-ai) and [retail and ecommerce support](/industries/retail-ecommerce).`,
  },
};
