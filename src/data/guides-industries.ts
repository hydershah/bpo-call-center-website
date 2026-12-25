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
const MCD_438_104 = "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-438/subpart-C/section-438.104";
const MCD_435_916 = "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-435/subpart-J/section-435.916";
const MCD_431_10 = "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-431/subpart-A/section-431.10";
const MCD_438_10 = "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-438/subpart-A/section-438.10";
const PL_119_21 = "https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm";
const HIPAA_164_502 = "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.502";
const HIPAA_164_514 = "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514";
const HIPAA_164_308 = "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308";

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
    updated: "2026-12-25",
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

## Renewal deadlines a member line works to

| Rule | What it says | Where it comes from |
|---|---|---|
| Renewal frequency | Members whose eligibility uses MAGI income rules are renewed once every 12 months | [42 CFR 435.916(a)(1)](${MCD_435_916}) |
| Renewal form | If the state cannot renew from data it holds, it sends a pre-filled form and allows at least 30 days to respond | [42 CFR 435.916(a)(3)(i)](${MCD_435_916}) |
| After a procedural termination | A member terminated for not returning the form who sends it within 90 days (or a longer period the state sets) is reconsidered without a new application | [42 CFR 435.916(a)(3)(iii)](${MCD_435_916}) |
| Six-month renewals | For many adults in the ACA expansion group, renewals scheduled from the first quarter after 31 December 2026 happen every 6 months | [Public Law 119-21, section 71107](${PL_119_21}) |
| Community engagement | Expansion adults who are not exempt (exemptions include pregnant and postpartum women, parents and caregivers of a child 13 or under or of a disabled person, and people who are medically frail) must show community engagement, such as 80 hours a month of work, from no later than that quarter; a state that cannot verify it must give the member 30 calendar days after a notice to show compliance; a state granted a good-faith exemption can delay the requirement, but not past 31 December 2028 | [Public Law 119-21, section 71119](${PL_119_21}) |

Dates from your state notices come first: agents read the member's own due date from your system and never estimate one.

## Staffing arithmetic

As arithmetic only: a renewal campaign with 6 agents at 40 hours a week for 6 weeks is 1,440 agent hours: $36,000–$64,800 onshore, $11,520–$25,920 nearshore or $8,640–$20,160 offshore at the published ranges.

Calls to members follow consent and calling-hour rules ([47 CFR 64.1200](${TCPA_64_1200})) and your contract's outreach limits; see our [compliance page](/compliance). Inbound member lines run as an [inbound call center program](/services/inbound-call-center); see also [customer service outsourcing](/services/customer-service) and our [ACA Open Enrollment](/industries/aca-health-insurance) page.

## Sources

Read 25 December 2026 (eCFR current to 22 December 2026). The eCFR text was read through its public API, because the eCFR website refuses automated page reads from our workspace.

- Centers for Medicare & Medicaid Services, [42 CFR 438.104](${MCD_438_104}): paragraph (b)(1)(v) bars managed care plans, including their contractors, from door-to-door, telephone, email, texting or other cold-call marketing; paragraph (a) defines marketing as communication with a beneficiary not enrolled in that plan, which is why calls to a plan's own members are not cold-call marketing.
- CMS, [42 CFR 435.916](${MCD_435_916}): 12-month renewals for MAGI-based eligibility, the pre-filled renewal form with at least 30 days to respond, and the 90-day reconsideration period after a termination for not returning it.
- CMS, [42 CFR 431.10](${MCD_431_10}): paragraph (c) lets the Medicaid agency delegate eligibility determinations only to listed government agencies, such as the Exchange, never to a private contractor.
- CMS, [42 CFR 438.10](${MCD_438_10}): paragraph (d)(4) requires free oral interpretation in all non-English languages, and (d)(5) requires plans to tell enrollees it is available.
- Public Law 119-21, signed 4 July 2025, [enrolled text on GovInfo](${PL_119_21}): section 71107 (6-month redeterminations for the expansion group) and section 71119 (community engagement requirement, 30-day notice period, exemption ending no later than 31 December 2028).
- HHS (the federal health department), HIPAA Privacy and Security Rules: [45 CFR 164.502(b)](${HIPAA_164_502}) (minimum necessary), [45 CFR 164.514(h)](${HIPAA_164_514}) (verifying identity and authority before a disclosure) and [45 CFR 164.308(a)(4)](${HIPAA_164_308}) (information access management).
- Federal Communications Commission, [47 CFR 64.1200](${TCPA_64_1200}): paragraph (a)(1) requires prior express consent for autodialed or prerecorded-voice calls to cell phones, other than calls made for an emergency purpose.
- Callbrisk, [pricing](/pricing).`,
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
  "financial-services": {
    updated: "2026-12-08",
    guideTitle: "Lending lead generation: which program fits your firm",
    guide: `## Lending programs by type of firm

| Your firm | What callers want | What agents confirm before a hand-off | Page |
|---|---|---|---|
| Mortgage lender or broker | A purchase or refinance quote | Loan purpose, property type and state, timeline, consent | [Mortgage leads](/industries/mortgage) |
| Commercial lender or broker | Financing for a property or business | Property or business type, loan amount range, timing, decision-maker | [Commercial mortgage leads](/industries/commercial-lending) |
| Personal loan lender | A fast answer on a loan application | Application status, missing documents, consent to be contacted | [Personal loan leads](/industries/personal-lending) |
| Debt settlement firm | Relief from unsecured debt | Debt types and rough total, hardship, interest in a consultation | [Debt settlement leads](/industries/debt-settlement) |
| Tax resolution firm | Help with a tax balance or notice | Balance range, notice type, years affected | [Tax resolution leads](/industries/tax-resolution) |

Mortgage teams still deciding which lead sources to build can start with our guide on [how to generate mortgage leads, source by source](/blog/how-to-generate-mortgage-leads), including the permission each source gives you to call.

## Speed-to-contact arithmetic

Lending leads are usually shared with, or compared against, other lenders, so the first call matters. As arithmetic only: 2,000 new leads a month, each called up to 6 times at about 2 minutes per attempt, is 400 hours of dialling and talk; at an assumed 80% occupancy, 500 staffed hours. That is $12,500–$22,500 onshore, $4,000–$9,000 nearshore or $3,000–$7,000 offshore at the published ranges.

## Who does what

- Callbrisk agents confirm facts, record consent and book or transfer
- Your licensed loan officers or advisors discuss rates, terms, eligibility and fees
- Your counsel approves scripts and disclosures

The servicing side (authenticated account support for lenders and fintechs) is described in the sections below. Billing models are on the [pricing page](/pricing); hand-offs can run as [live transfers](/services/live-transfers) or [appointments](/services/appointment-setting).`,
  },

  mortgage: { updated: "2026-12-08" },
  roofing: { updated: "2026-12-15" },
  hvac: { updated: "2026-12-08" },
  "home-services": { updated: "2026-12-08" },

  "commercial-lending": {
    updated: "2026-12-08",
    guideTitle: "Commercial mortgage leads: qualifying by phone",
    guide: `## Commercial and residential leads are different calls

| | Residential mortgage lead | Commercial mortgage lead |
|---|---|---|
| Who you reach | A homeowner or buyer | A property owner, investor or business owner |
| What qualifies | Purpose, property, credit band, timeline | Property type, loan amount range, occupancy, timing |
| Decision | Usually one or two people | Often partners, a board or an accountant |
| Sales cycle | Days to weeks | Weeks to months |

## What a commercial loan conversation should capture

- Property type (multifamily, retail, office, industrial, mixed use) and location
- Purpose: purchase, refinance, cash-out or construction
- Loan amount range and the owner's target closing date
- Current lender and maturity date, if refinancing
- Who else signs off, and the best time for a call with your loan officer

## Appointment arithmetic

As arithmetic only: one onshore caller for a month (about 173 hours) costs $4,333–$7,800 at the published range. If that month books 12 qualified conversations with property owners, each costs $361–$650 to set. Compare that with what one funded loan earns your firm.

Business numbers still fall under federal calling rules when they are mobile phones; see our [compliance page](/compliance). Related: [B2B appointment setting](/services/b2b-appointment-setting), [cold calling services](/services/cold-calling) and the [lending lead generation hub](/industries/financial-services).`,
  },

  "personal-lending": {
    updated: "2026-12-08",
    guideTitle: "Personal loan leads: from application to funded loan",
    guide: `## Why personal loan leads need fast, careful follow-up

Many personal loan leads come through comparison sites and lead networks that may share an applicant's details with several lenders. The FTC examined that trade, including how consumer data moves between lead generators and buyers, in its [Follow the Lead workshop staff report](https://www.ftc.gov/system/files/documents/reports/staff-perspective-follow-lead/staff_perspective_follow_the_lead_workshop.pdf). Two lessons for buyers: know where each lead came from, and call promptly with a clear reason.

## Application follow-up timeline

| When | Call purpose |
|---|---|
| Within minutes of the application | Confirm the person applied, explain the next step |
| Same day | Request missing documents or verification steps |
| Day 2–3 | Second attempt on unreached applicants, by your approved channel |
| After approval | Walk the applicant to acceptance in your portal; licensed staff answer term questions |

## Consent checklist before a lead is called

- The consent language and the website where it was given
- The date and time of consent, and the phone number it covers
- Whether the lead was sold to other lenders
- Opt-outs from earlier contact, applied across your own lists

## Arithmetic

As arithmetic only: 3,000 applications a month at about 5 minutes of total calling each is 250 hours; at an assumed 80% occupancy, about 313 staffed hours: $7,813–$14,063 onshore or $1,875–$4,375 offshore at the published ranges.

Related: [lending lead generation hub](/industries/financial-services), [lead generation services](/services/lead-generation) and [live transfers](/services/live-transfers).`,
  },

  "debt-settlement": {
    updated: "2026-12-08",
    guideTitle: "Debt settlement leads: screening and the federal fee rule",
    guide: `## The fee rule every debt relief script must respect

Under the Telemarketing Sales Rule, a debt relief company may not ask for or collect a fee until it has settled or changed at least one of the customer's debts under a signed agreement and the customer has paid at least once under that agreement ([16 CFR 310.4(a)(5)](${TSR_310_4})). Agents never promise a result or a fee level; your counsel approves the script.

## Screening table

| Question | Why it matters |
|---|---|
| Which debts: credit cards, personal loans, medical bills, collections? | Most programs accept unsecured debt only |
| Rough total owed | Programs set a minimum balance |
| Is the caller behind, or about to be? | Indicates hardship and urgency |
| Any secured debts (mortgage, auto) the caller wants included? | These usually go to another option |
| Best time for a consultation | Sets up a transfer or an appointment |

## Arithmetic

As arithmetic only: two onshore agents for a month (about 347 hours) cost $8,667–$15,600 at the published range. If they produce 90 consultations held, each costs $96–$173 to set. Compare with your enrolment rate per consultation.

Related: [live transfer leads](/services/live-transfers), [tax resolution leads](/industries/tax-resolution) and our [compliance page](/compliance).`,
  },

  "tax-resolution": {
    updated: "2026-12-08",
    guideTitle: "Tax resolution leads: what to ask before a consultation",
    guide: `## Screening table

| Question | What it tells your team |
|---|---|
| Federal, state or both? | Which specialist takes the case |
| Rough balance owed | Fit with your minimum and fee model |
| Which notice or letter did you receive, and when? | How urgent the case is |
| Unfiled years? | Whether the work starts with returns |
| Wage garnishment or bank levy in place? | Same-day priority |

## Trust on the first call

Taxpayers are warned constantly about IRS impersonation calls, so a legitimate firm's agents should never threaten, never ask for payment to the IRS by gift card or wire, and should state the firm's name early. The IRS explains [how taxpayers can get help with tax debt](https://www.irs.gov/payments/get-help-with-tax-debt) directly; your licensed professionals decide which options to recommend.

## Arithmetic

As arithmetic only: one onshore agent for a month (about 173 hours) costs $4,333–$7,800 at the published range. If it produces 40 qualified consultations, each costs $108–$195. Inbound response calls from TV or radio can be staffed as an [inbound call center program](/services/inbound-call-center).

Related: [debt settlement leads](/industries/debt-settlement), [live transfer leads](/services/live-transfers) and the [lending lead generation hub](/industries/financial-services).`,
  },

  solar: {
    updated: "2026-12-08",
    guideTitle: "Solar leads: qualifying a homeowner by phone",
    guide: `## Solar qualification table

| Check | Usual reason it disqualifies |
|---|---|
| Owns the home | Renters cannot sign |
| Roof age and condition | A roof due for replacement first |
| Shade on the roof | Heavy shade cuts production |
| Average monthly electric bill | Low bills weaken the savings case |
| Utility and ZIP | Outside your service territory or a utility you do not serve |
| Every decision-maker at the appointment | Missing spouse or co-owner stalls the sale |

## Appointment arithmetic

As arithmetic only: one onshore setter for a month (about 173 hours) costs $4,333–$7,800 at the published range; nearshore $1,387–$3,120. If the month produces 30 held in-home or virtual consultations, each costs $144–$260 onshore or $46–$104 nearshore. Your proposal may also price per appointment instead.

## Before the first dial

- Where each lead came from and the consent text it was collected with
- Your territory by ZIP and utility
- Calendar rules: rep territories, drive time, virtual or in-home
- The questions your closers want answered before they arrive

Related: [appointment setting services](/services/appointment-setting), [roofing leads](/industries/roofing) and [home improvement leads](/industries/home-services).`,
  },

  gutters: {
    updated: "2026-12-08",
    guideTitle: "Gutter leads: what to book and when",
    guide: `## Gutter lead types

| Lead type | What the homeowner wants | What to book |
|---|---|---|
| Cleaning | A one-time or seasonal clean | A service visit, often a quick quote by phone |
| Gutter guards | To stop cleaning for good | An in-home estimate with every decision-maker present |
| Replacement or new install | New seamless gutters | An estimate; measurements on site |
| Repair after a storm | Fix sagging or detached runs | A prompt inspection; possibly a roofing referral |

## Seasonal timing

Calls cluster in fall leaf season and after heavy rain or storms. Programs add seats for those weeks rather than carrying them all year.

## Appointment arithmetic

As arithmetic only: 20 setter hours a week for a month (about 87 hours) cost $2,167–$3,900 onshore at the published range. If they book 25 held guard estimates, each costs $87–$156.

Related: [roofing leads](/industries/roofing), [appointment setting](/services/appointment-setting) and [home improvement leads](/industries/home-services).`,
  },

  "cabinet-refacing": {
    updated: "2026-12-08",
    guideTitle: "Cabinet refacing leads: booking design consultations",
    guide: `## Questions to ask before booking a design consultation

- Owns the home, and the kitchen is the one in the inquiry
- Refacing, refinishing or new cabinets: which the homeowner has in mind
- Rough cabinet count or kitchen size
- Timeline: this season or just researching
- Every decision-maker free for the consultation

## Refacing or something else?

| The homeowner says... | Likely fit |
|---|---|
| Cabinet boxes are solid; doors look dated | Refacing |
| Layout must change | A remodel, not refacing |
| Only the finish is worn | Refinishing |

## Arithmetic

As arithmetic only: one nearshore setter for a month (about 173 hours) costs $1,387–$3,120 at the published range. If it produces 24 held consultations, each costs $58–$130. Onshore, the same month costs $4,333–$7,800.

Related: [home improvement leads](/industries/home-services), [appointment setting services](/services/appointment-setting) and [walk-in tub leads](/industries/walk-in-tubs).`,
  },

  "walk-in-tubs": {
    updated: "2026-12-08",
    guideTitle: "Walk-in tub leads: calling older homeowners with care",
    guide: `## A call checklist for older callers

- Say who you are calling from and why, slowly and clearly
- Confirm who the tub is for, and whether they own the home
- Ask whether a family member helps with decisions, and invite them to the consultation
- Never pressure; offer a time and confirm it in writing where the caller agrees
- Record any request not to be called again and honor it across every list

## Questions that qualify a consultation

| Question | Why |
|---|---|
| Who will use the tub, and what makes bathing hard today? | Confirms a real need |
| Owner of the home? | Renters cannot approve the work |
| Current tub or shower, and bathroom size | Fit and installation scope |
| Who else should be at the visit? | Avoids a second trip |

## Arithmetic

As arithmetic only: one onshore setter for a month (about 173 hours) costs $4,333–$7,800 at the published range. If it produces 20 held consultations, each costs $217–$390.

Related: [hearing aid lead generation](/industries/hearing-aids) for another older-buyer program, [appointment setting](/services/appointment-setting) and [home improvement leads](/industries/home-services).`,
  },

  "home-warranty": {
    updated: "2026-12-08",
    guideTitle: "Home warranty calls: new sales, renewals and upgrades",
    guide: `## Where a phone team adds the most

| Program | Who agents call | When |
|---|---|---|
| New sales | Homeowners who requested a quote | Within minutes of the request |
| Renewals | Contract holders | In the weeks before the contract ends |
| Upgrades | Current contract holders | After a covered repair, or at renewal |
| Real estate closings | Buyers whose agent arranged coverage | Before and after closing |

## What agents must state accurately

- What the plan covers and excludes, read from your approved plan summary
- The service fee per claim and any caps
- Cancellation terms

States regulate home service contracts differently, so your counsel approves scripts per state.

## Arithmetic

As arithmetic only: a renewal team of 2 offshore agents for a month (about 347 hours) costs $2,080–$4,853 at the published range. If 5,000 contracts are due and the team reaches 3,000, the cost per contract reached is about $0.69–$1.62.

Related: [customer retention services](/services/customer-retention), [upselling and cross selling](/services/upselling-cross-selling) and [home security leads](/industries/home-security).`,
  },

  "home-security": {
    updated: "2026-12-22",
    guideTitle: "Home security leads: types, scripts and cost",
    guide: `## Lead types and what to book

| Lead type | The caller's situation | Next step |
|---|---|---|
| New mover | Just bought or rented a home | Consultation or install booking |
| Upgrade | Has a system, wants cameras or smart features | Upgrade quote |
| Monitoring switch | Unhappy with a current provider | Contract-end date captured; callback booked |
| Inbound ad response | Called from a TV, mail or web ad | Answered and booked on the call |

## Calling rules that apply

Outbound sales calls to consumers follow the federal calling-hour and Do Not Call rules ([47 CFR 64.1200](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200)), and many states add their own. Door-to-door style pressure tactics have no place on the phone; agents confirm the person asked to be contacted.

## Arithmetic

As arithmetic only: one onshore agent for a month (about 173 hours) costs $4,333–$7,800 at the published range. If it books 35 installs or consultations held, each costs $124–$223. The hourly ranges, and the per-appointment and hybrid options a dealer program can use instead, are set out on our [call center pricing page](/pricing).

Related: [home warranty leads](/industries/home-warranty), [appointment setting](/services/appointment-setting) and [inbound call center services](/services/inbound-call-center).

## Sources

Read 22 December 2026 (eCFR current to 18 December 2026).

- Federal Communications Commission, [47 CFR 64.1200](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200): calling hours (c)(1), Do Not Call registry and company lists (c)(2) and (d), the established business relationship definition (f)(5), (a)(2), which requires prior express written consent (a signed agreement, defined in (f)(9)) before autodialed or prerecorded-voice telemarketing calls to cell phones, and (a)(3), which requires the same consent before prerecorded-voice telemarketing calls to home landlines.
- Federal Trade Commission, [Cooling-Off Rule, 16 CFR 429.1](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-429/section-429.1) (the buyer's right to cancel a door-to-door sale until midnight of the third business day).
- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.4](${TSR_310_4}) (Do Not Call and calling-time provisions for sellers and telemarketers).
- Callbrisk, [pricing](/pricing).`,
  },
  healthcare: {
    updated: "2026-12-08",
    guideTitle: "Patient acquisition by phone: from inquiry to first visit",
    guide: `## Where new-patient inquiries leak

| Stage | Common leak | What the phone team does |
|---|---|---|
| Inquiry | Web forms and ad calls wait hours for a callback | Call back within minutes during staffed hours |
| Scheduling | Callers hang up while on hold | Book the first visit on the call, in your scheduling system |
| Pre-visit | New patients forget or cancel | Reminder call and confirmation |
| No-show | The slot is lost and nobody follows up | Same-day rebooking call |
| Recall | Lapsed patients drift away | Recall campaigns from your list, on your schedule |

## What agents do and do not do

- They book, confirm, remind and recall using your scripts and scheduling rules
- They never give medical advice, triage symptoms or discuss test results; those calls go to your licensed staff
- They work only in the systems and with the patient data your practice grants

## Arithmetic

As arithmetic only: 30 hours a week of outbound follow-up for a month (about 130 hours) costs $3,250–$5,850 onshore or $1,040–$2,340 nearshore at the published ranges. If it books 70 first visits that would otherwise have been lost, each costs $46–$84 onshore.

Related: [hearing aid lead generation](/industries/hearing-aids) for an older-patient program, [appointment setting services](/services/appointment-setting) and [after-hours coverage](/services/after-hours-overflow).`,
  },

  "hearing-aids": {
    updated: "2026-12-08",
    guideTitle: "Hearing aid lead generation: calls that book hearing tests",
    guide: `## Where hearing aid leads come from

| Source | What the person did | First call goal |
|---|---|---|
| Direct mail and newspaper ads | Called the number or returned a reply card | Book a hearing evaluation |
| Web forms and online hearing screeners | Asked for a test or more information | Call back the same day and book |
| Community events | Left details at a screening | Book a full evaluation |
| Past patients | Hearing aids nearing the end of their usual life | Book a check and upgrade consultation |

Since the FDA created a category of [over-the-counter hearing aids](https://www.fda.gov/medical-devices/hearing-aids/otc-hearing-aids-what-you-should-know) for adults with perceived mild to moderate hearing loss, some callers ask whether they need an appointment at all. Agents do not advise; they explain that a licensed provider can test their hearing and talk through options.

## A booking checklist

- Speak clearly and confirm the caller can hear you; offer to call a family member as well
- Confirm who the appointment is for and invite the family member who helps with decisions
- Book a time and location, and confirm by the method the caller prefers
- Reminder call the day before; rebook same day if missed

## Arithmetic

As arithmetic only: one onshore agent for a month (about 173 hours) costs $4,333–$7,800 at the published range. If it books 45 evaluations held, each costs $96–$173.

Related: [patient acquisition calls](/industries/healthcare), [walk-in tub leads](/industries/walk-in-tubs) and [appointment setting](/services/appointment-setting).`,
  },

  legal: {
    updated: "2026-12-08",
    guideTitle: "Law firm lead generation: the rules and the numbers",
    guide: `## Professional-conduct rules a phone program must respect

| ABA Model Rule | What it covers | What it means for calls |
|---|---|---|
| 7.3 Solicitation of clients | Live person-to-person solicitation for the lawyer's financial gain | Agents only call people who reached out first or requested a callback; no cold calls to prospects |
| 7.2 Communications concerning a lawyer's services | Paying others for recommendations | Fee structures need ethics review before launch |
| 5.3 Nonlawyer assistance | Supervising non-lawyers who work for the firm | The firm approves scripts and reviews calls |

These are the American Bar Association's model rules; each state adopts its own version, so your ethics counsel approves the program.

## Cost per signed case, worked through

As arithmetic only: two onshore agents for a month (about 347 hours) cost $8,667–$15,600 at the published range. If they screen 600 inquiries, of which 90 meet your criteria and 30 sign, the phone cost per signed case is $289–$520. Compare that with your average fee per case.

## What agents capture for attorney review

- Incident or exposure date, location and what happened, in the caller's words
- Injuries, treatment and providers seen
- Other parties, insurers and employers, for your conflict check
- Whether the caller already has a lawyer

Related: [lead qualification process](/blog/lead-qualification-process), [live transfers to your intake team](/services/live-transfers) and [after-hours coverage](/services/after-hours-overflow).`,
  },

  nonprofit: {
    updated: "2026-12-08",
    guideTitle: "Nonprofit fundraising calls: disclosures, pledges and cost",
    guide: `## What a charitable call must say

When a telemarketer calls on a charity's behalf, the Telemarketing Sales Rule requires two prompt disclosures: the name of the charitable organization, and that the caller is asking for a donation ([16 CFR 310.4(e)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4)). Donors who ask not to be called again by or for that charity are not called again. Many states also require professional fundraisers to register; check yours before launch.

## Programs and when to run them

| Program | Who agents call | Best timing |
|---|---|---|
| Thank-you calls | New and recent donors | Within days of the gift |
| Lapsed-donor reactivation | Donors who gave before but not this year | Before year-end appeals |
| Monthly-giving upgrades | Regular single-gift donors | After a thank-you call |
| Pledge fulfilment | Donors who pledged by phone or at an event | Soon after the pledge, with a reminder before the due date |

## Arithmetic

As arithmetic only: 160 nearshore agent hours cost $1,280–$2,880 at the published range. If they secure 120 pledges averaging $60 and 80% are fulfilled, that is $5,760 raised for that month's calling. Use your own pledge rate and average gift before deciding.

Related: [customer retention-style outreach](/services/customer-retention), [inbound lines for appeals](/services/inbound-call-center) and our [compliance page](/compliance).`,
  },

  "retail-ecommerce": {
    updated: "2026-12-22",
    guideTitle: "Retail and ecommerce support: peak-season staffing",
    guide: `## Contacts a retail program covers

| Contact | Channel | What agents need |
|---|---|---|
| Where is my order? | Phone, chat, email | Order lookup in your platform and carrier tracking |
| Returns and exchanges | Phone, chat, email | Your policy, label process and limits |
| Product questions before purchase | Chat, phone | Product data and approved answers |
| Phone orders | Phone | Your order process; payment handled as your proposal sets out |

## Peak-season arithmetic

As arithmetic only: if contacts double from 3,000 to 6,000 a month in November and December at 5 minutes each, the extra workload is 250 hours; at an assumed 80% occupancy, about 313 staffed hours, or $1,875–$4,375 offshore and $7,813–$14,063 onshore at the published ranges. Seats are released when volume falls in January. [Callbrisk's pricing page](/pricing) shows the hourly range for each delivery model and what a proposal itemizes beyond the rate.

## Before peak

- Last year's contacts by day and reason, from your help desk
- Return and refund limits agents can apply without approval
- Macros for the ten most common questions
- Escalation path for damaged, lost and fraud-flagged orders

Related: [live chat outsourcing](/services/live-chat-support), [customer service outsourcing](/services/customer-service) and [upselling and cross-selling](/services/upselling-cross-selling).

## Sources

Read 22 December 2026 (eCFR current to 18 December 2026).

- Federal Communications Commission, [47 CFR 64.1200](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200): paragraph (a)(2), which requires prior express written consent (a signed agreement, defined in (f)(9)) before autodialed or prerecorded-voice telemarketing calls to cell phones; (a)(3), which requires the same consent before prerecorded-voice telemarketing calls to home landlines; and (a)(10) on how a called party revokes consent.
- Callbrisk, [pricing](/pricing).`,
  },

  "b2b-technology": {
    updated: "2026-12-08",
    guideTitle: "SaaS sales outsourcing: when it works and how to run it",
    guide: `## Which part of the SaaS sales motion to outsource

| Motion | Outsource? | Why |
|---|---|---|
| Outbound SDR prospecting | Often | Repeatable research, calling and booking; easy to measure in held meetings |
| Inbound lead follow-up | Often | Speed matters and volume is uneven |
| Account executive demos and closing | Rarely | Needs deep product knowledge and owns the relationship |
| Customer success and renewals | Sometimes | Works for scripted renewal and expansion calls |

The step-by-step version of an outsourced SDR program, including pricing, is on our [B2B appointment setting services](/services/b2b-appointment-setting) page; earlier stages are covered under [customer acquisition services](/services/customer-acquisition).

## In-house SDR or outsourced?

Our [cold calling page](/services/cold-calling) compares the cost of an in-house SDR, using BLS wage data, with an outsourced caller at the published hourly ranges. The rule of thumb: outsource to test a segment or message quickly; hire once a repeatable playbook exists.

## Meeting arithmetic

As arithmetic only: one onshore SDR for a month (about 173 hours) costs $4,333–$7,800 at the published range. If that month produces 15 held discovery meetings, each costs $289–$520. Compare with your average first-year contract value and your AE close rate.

## What to give the team in week one

- Ideal customer profile: industries, company size, roles and disqualifiers
- Positioning and the three proof points reps actually use
- CRM access rules and how a meeting is logged
- Your definition of a held, qualified meeting`,
  },
};
