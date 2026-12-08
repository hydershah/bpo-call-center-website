import type { Industry } from "@/lib/types";

/**
 * Buyer guides and review dates for industry pages (December 2026 rank-readiness pass).
 * Merged onto ./industries-a and ./industries-b by ./index (guide, guideTitle, updated only).
 * Prices are arithmetic on the published per-agent-hour ranges; dates and rules link to the primary source.
 */

const MEDICARE_PERIODS = "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/joining-a-plan";
const HC_DATES = "https://www.healthcare.gov/quick-guide/dates-and-deadlines/";
const TSR_310_4 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4";
const TCPA_64_1200 = "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200";

export const industryGuides: Record<string, Partial<Industry>> = {
  medicare: {
    updated: "2026-12-08",
    guideTitle: "Planning Medicare call center capacity",
    guide: `## The Medicare calendar in one table

| Period | Dates | What callers can do | What it means for staffing |
|---|---|---|---|
| Annual Enrollment Period | October 15 – December 7 | Join, switch or drop Medicare Advantage and drug plans | Peak seats; ramp before October 15 |
| Medicare Advantage Open Enrollment | January 1 – March 31 | People already in Medicare Advantage can switch plans once or return to Original Medicare | Smaller, steadier queue |
| Initial enrollment | Around the 65th birthday | Join a plan when first eligible | Year-round turning-65 follow-up |
| Special Enrollment Periods | When a qualifying event happens | Change plans after a move, loss of coverage and other events | Screening for a valid election period matters most |

Dates are from [Medicare.gov's enrollment periods page](${MEDICARE_PERIODS}), read 8 December 2026.

## AEP seat arithmetic

As arithmetic only, not a quote: 10 screener seats at 50 hours a week for eight weeks, roughly the length of AEP, is 4,000 agent hours. At the published ranges that is $100,000–$180,000 onshore, $32,000–$72,000 nearshore or $24,000–$56,000 offshore. Because the seats are released after December 7, January carries none of that cost. Your proposal sets the real seat count from last year's call curve.

## Hand-off checklist for each call

1. TPMO disclaimer read within the first minute, on a recorded line
2. Part A and Part B status, ZIP and county, current coverage confirmed
3. Valid election period identified, or the caller logged and thanked
4. Licensed agent conferenced in; the screener stays until they answer
5. Lead source and outcome written to your CRM

Programs usually combine [inbound call center seats](/services/inbound-call-center) for response-ad lines with [live transfers](/services/live-transfers) to licensed agents and [after-hours overflow](/services/after-hours-overflow) for evening ad spots. See how consent and recording are handled on our [compliance page](/compliance).`,
  },

  "aca-health-insurance": {
    updated: "2026-12-08",
    guideTitle: "Planning for ACA Open Enrollment",
    guide: `## Marketplace dates that shape call volume

| Date | What happens | Call-center effect |
|---|---|---|
| November 1 | Open Enrollment starts for the coming plan year | Response-ad and renewal calls begin |
| December 15 | Last day to enroll for coverage starting January 1 | The heaviest days of the season |
| January 15 | Open Enrollment ends | Last surge, then volume drops to Special Enrollment Period callers |
| Rest of the year | Special Enrollment Periods after qualifying life events | Screening for a qualifying event decides every call |

Dates for plan year 2027 from [HealthCare.gov dates and deadlines](${HC_DATES}), read 8 December 2026. States running their own exchanges can set different dates; check yours.

## Seat arithmetic for an Open Enrollment season

As arithmetic only: 8 seats at 45 hours a week across the 11 weeks from November 1 to January 15 is 3,960 agent hours: $99,000–$178,200 onshore, $31,680–$71,280 nearshore or $23,760–$55,440 offshore at the published ranges. Most programs weight seats toward the first half of December.

## What screeners capture before a licensed hand-off

- Household size, ZIP and county, and estimated household income range
- Current coverage, and for Special Enrollment callers, the qualifying event and its date
- Consent to be transferred, recorded on the call
- Whether the caller wants Spanish-language help, so your team can route it

Licensed agents discuss plans and enroll. Related pages: [Medicare call center seats](/industries/medicare), [inbound call center services](/services/inbound-call-center) and [live transfer programs](/services/live-transfers).`,
  },

  medicaid: {
    updated: "2026-12-08",
    guideTitle: "Running Medicaid member outreach",
    guide: `## Which calls a Medicaid program covers

| Call type | Direction | What agents do |
|---|---|---|
| Application questions | Inbound | Explain steps and documents in plain language; route eligibility decisions to the state or plan |
| Renewal reminders | Outbound, approved lists | Remind members of due dates and missing documents |
| Member services | Inbound | ID cards, provider directory questions, address updates |
| New-member welcome | Outbound | Confirm contact details, explain how to use the plan |

## Renewal outreach, step by step

1. Your plan supplies the renewal list and the approved script.
2. Agents call in the window your state contract allows, leave approved voicemail where permitted and log every outcome.
3. Members who need help with documents are given the exact next step; eligibility questions go to the state or your eligibility team.
4. Weekly reports show reached, renewed and not-reached members so you can change channel for the last group.

## Staffing arithmetic

As arithmetic only: a renewal campaign with 6 agents at 40 hours a week for 6 weeks is 1,440 agent hours: $36,000–$64,800 onshore, $11,520–$25,920 nearshore or $8,640–$20,160 offshore at the published ranges.

Calls to members follow consent and calling-hour rules ([47 CFR 64.1200](${TCPA_64_1200})) and your contract's outreach limits; see our [compliance page](/compliance). Inbound member lines run as an [inbound call center program](/services/inbound-call-center); see also [customer service outsourcing](/services/customer-service) and our [ACA Open Enrollment](/industries/aca-health-insurance) page.`,
  },

  "final-expense": {
    updated: "2026-12-08",
    guideTitle: "Staffing a final expense response line",
    guide: `## Where final expense calls come from

| Source | When calls arrive | What the line needs |
|---|---|---|
| TV response ads | In bursts minutes after each spot airs | Enough seats at air times; short hold times |
| Direct mail | Spread over the weeks after a drop | Steady staffing; mail piece code captured |
| Digital forms | Any time; call-back within minutes | Fast outbound follow-up on consented leads |

## A senior-friendly call checklist

- Speak slowly, confirm the caller can hear clearly, and never rush a pause
- Confirm age range, state and whether the caller is looking for themselves or a family member
- Ask health questions only as your script and licensed partner allow
- Read any required disclosures in full and offer to repeat them
- Bring your licensed agent onto the call; never quote premiums or coverage

## Cost arithmetic

As arithmetic only: covering a TV schedule with 5 seats for 30 hours a week is 150 hours a week, about 650 a month: $16,250–$29,250 onshore, $5,200–$11,700 nearshore or $3,900–$9,100 offshore at the published ranges. Divide by licensed hand-offs to compare with a per-transfer price.

Outbound calls follow the Telemarketing Sales Rule's calling hours and disclosures ([16 CFR 310.4](${TSR_310_4})). Related: [live transfers to licensed agents](/services/live-transfers), [life insurance call center](/industries/life-insurance) and [inbound call center services](/services/inbound-call-center).`,
  },

  "life-insurance": {
    updated: "2026-12-08",
    guideTitle: "Life insurance call center programs: scope and set-up",
    guide: `## What non-licensed agents can and cannot do

| Task | Non-licensed call center agent | Your licensed agent |
|---|---|---|
| Answer quote-line calls and capture contact details | Yes | — |
| Ask your screening questions (age, state, tobacco use, coverage amount wanted) | Yes, from your script | — |
| Book a policy review or transfer the caller | Yes | Takes the call |
| Discuss products, premiums or underwriting | No | Yes |
| Take an application | No | Yes |

Exact boundaries depend on state licensing rules and your carrier contracts, so counsel signs off the script.

## Routing by product

Term, whole life and final expense callers want different conversations. Screeners tag the product interest so your router sends each caller to the right licensed team; final expense callers can go to a dedicated team described on our [final expense call center](/industries/final-expense) page.

## Seat arithmetic

As arithmetic only: 4 seats at 40 hours a week is about 693 hours a month: $17,333–$31,200 onshore, $5,547–$12,480 nearshore or $4,160–$9,707 offshore at the published ranges.

Related services: [appointment setting for policy reviews](/services/appointment-setting), [live transfers](/services/live-transfers) and [customer retention calls](/services/customer-retention) for lapse prevention.`,
  },

  "auto-insurance": {
    updated: "2026-12-08",
    guideTitle: "Auto insurance call center programs: intake and renewals",
    guide: `## Rater-ready intake checklist

Quote calls only save licensed time if the details arrive complete:

- Drivers: names, dates of birth, licence state, years licensed
- Vehicles: year, make, model, VIN where the caller has it, use and annual mileage
- Current carrier, renewal date and current limits
- Incidents and violations in the period your carriers ask about
- Preferred contact method and consent to be called back

## Where outside agents help a P&C agency

| Workload | What agents do | Service page |
|---|---|---|
| Quote line overflow | Answer, capture intake, transfer or book | [Inbound call center services](/services/inbound-call-center) |
| Renewal calls | Call ahead of renewal dates to book a policy review | [Customer retention](/services/customer-retention) |
| Cross-sell | Offer a home or umbrella quote review to auto-only clients | [Upselling and cross selling](/services/upselling-cross-selling) |
| After hours | Take first details and urgent messages | [After-hours answering](/services/after-hours-overflow) |

## Renewal-call arithmetic

As arithmetic only: 1,000 renewals a month at about 4 minutes of dialling and talk per policy is about 67 hours; at an assumed 80% occupancy, 83 staffed hours, or $2,083–$3,750 a month onshore at the published ranges. Compare with the premium kept when a review saves a policy.`,
  },

  "home-insurance": {
    updated: "2026-12-08",
    guideTitle: "Home insurance call center programs: closings, renewals and storms",
    guide: `## Three workloads and how each is staffed

| Workload | Timing | What agents do |
|---|---|---|
| Purchase and closing calls | Driven by closing dates from lenders and agents | Capture property details and the closing date so licensed staff bind on time |
| Renewals and non-renewals | 30–60 days before term end, or after a carrier non-renewal notice | Book remarket reviews; log the reason the client is shopping |
| Storm overflow | Hours after a severe weather event | Take first-notice details and messages, route claims calls to the carrier's line |

## Property intake checklist

- Address, year built, square footage, construction type
- Roof age and material, and any updates to plumbing, electrical or heating
- Prior claims, mortgagee and closing date
- Consent to be called back and best times

## Storm-day arithmetic

As arithmetic only: adding 6 overflow seats for 10 hours a day over 5 days is 300 agent hours: $7,500–$13,500 onshore, $2,400–$5,400 nearshore or $1,800–$4,200 offshore at the published ranges.

Related pages: [after-hours and overflow coverage](/services/after-hours-overflow), [auto insurance call center](/industries/auto-insurance) and [customer retention](/services/customer-retention).`,
  },
};
