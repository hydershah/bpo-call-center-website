import type { Offering } from "@/lib/types";

/**
 * Step 1 money pages added to the service model: /services/telemarketing and
 * /services/b2b-appointment-setting. Rates quoted here must match /pricing.
 */

const TSR_310_4 = "https://www.law.cornell.edu/cfr/text/16/310.4";
const TSR_310_6 = "https://www.law.cornell.edu/cfr/text/16/310.6";
const FTC_TSR_GUIDE = "https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule";
const FCC_64_1200 = "https://www.law.cornell.edu/cfr/text/47/64.1200";
const TSR_2024_FR = "https://www.federalregister.gov/documents/2024/04/16/2024-07180/telemarketing-sales-rule";
const FL_501_616 = "https://www.flsenate.gov/Laws/Statutes/2025/501.616";
const FL_501_059 = "https://www.flsenate.gov/Laws/Statutes/2025/501.059";

export const telemarketing: Offering = {
  slug: "telemarketing",
  name: "Telemarketing",
  category: "sales",
  icon: "phone-outgoing",
  shortDescription:
    "Outsourced B2B and B2C telemarketing programs: agents call your lists, qualify interest and book, transfer or close, inside federal and state calling rules.",
  metaTitle: "Telemarketing Services for B2B & B2C Programs",
  metaDescription:
    "Telemarketing services for B2B and B2C: what the TSR, TCPA and state rules allow, how per-hour pricing works, and a worked cost-per-conversation example.",
  primaryKeyword: "telemarketing services",
  secondaryKeywords: [
    "b2b telemarketing",
    "telemarketing companies",
    "outsourced telemarketing",
    "telemarketing call center",
    "telemarketing company",
    "b2b telemarketing services",
  ],
  h1: "Telemarketing Services for B2B and B2C Programs",
  heroSubtitle:
    "Callbrisk runs outsourced telemarketing for B2B and B2C sellers: trained agents call your lists, pitch your offer, qualify interest and then book, transfer or close, with Do Not Call scrubbing and calling-hour controls built in. Programs are billed per agent hour: $6–$14 offshore, $8–$18 nearshore, $25–$45 onshore.",
  overviewTitle: "What are telemarketing services?",
  benefitsTitle: "Why outsource telemarketing to Callbrisk",
  processTitle: "How a Callbrisk telemarketing program starts",
  guideTitle: "Telemarketing services: rules, pricing and fit",
  intro: [
    "Telemarketing services are outsourced phone programs in which agents call businesses or consumers to promote an offer and move each contact to a next step: a qualified lead, a booked meeting, a live transfer to your team or a completed sale. The seller supplies the offer and the list; the telemarketing company supplies trained agents, dialing, scripts, compliance controls and reporting.",
    "Two kinds of program run under the same name. B2B telemarketing calls companies, works past front desks and voicemail, and usually aims for a conversation with a named role. B2C telemarketing calls households, usually people who asked to hear from you or already buy from you, and is governed by stricter rules on hours, consent and Do Not Call.",
    "Callbrisk bills telemarketing per agent hour, the same model and ranges published on our pricing page. You can judge a program the way you judge any media spend: divide what you paid by the conversations, leads, meetings or sales it produced. The guide below works that division through with stated assumptions.",
  ],
  benefits: [
    {
      title: "One team for B2B and B2C lists",
      text: "Separate scripts, calling windows and qualification rules for business and consumer lists, so a B2B campaign is not run under consumer-call habits or the reverse.",
    },
    {
      title: "Rules built into the dialer, not the agent's memory",
      text: "Calling-hour limits by the called person's time zone, Do Not Call scrubbing and opt-out capture are set up in the system before the first dial.",
    },
    {
      title: "A defined next step for every call",
      text: "Each program names its outcome up front, whether a qualified lead, a booked meeting, a live transfer or a sale, and agents are coached against that outcome.",
    },
    {
      title: "Hourly billing you can audit",
      text: "You see the hours billed next to dials, conversations and outcomes, so cost per conversation and cost per result come straight from the report.",
    },
    {
      title: "Onshore, nearshore or offshore",
      text: "Choose the delivery location that fits your buyers, language needs and budget, or split a program across two locations.",
    },
  ],
  included: [
    "Campaign design: offer, target list segments and the outcome each call aims for",
    "Scripts with the disclosures your program needs, approved by your counsel",
    "List scrubbing against the National DNC Registry, state lists and your internal list",
    "Calling windows set to the called person's local time and state rules",
    "Opt-out capture and suppression across every list you give us",
    "Live transfer, booking or order capture into your CRM",
    "Call recording where permitted, with QA scoring against the script",
    "Reporting on hours, dials, conversations and outcomes per hour",
  ],
  process: [
    {
      title: "Agree the outcome and the list",
      text: "We agree what a successful call produces, which list segments are B2B or B2C, and where each number's consent or business relationship is recorded.",
    },
    {
      title: "Write scripts and set controls",
      text: "We draft the opening, qualifying questions and required disclosures for your counsel to approve, then load calling windows, scrubs and suppression lists.",
    },
    {
      title: "Run a measured pilot",
      text: "A small team calls a defined slice of the list for an agreed number of hours, so conversations and outcomes per hour are measured, not assumed.",
    },
    {
      title: "Decide on scale from the numbers",
      text: "We review cost per conversation and cost per result against your margin, then scale, change the list or offer, or stop.",
    },
  ],
  metrics: [
    "Conversations per agent hour",
    "Cost per conversation",
    "Cost per qualified lead, meeting or sale",
    "Opt-out and complaint rate",
    "Script and disclosure QA score",
    "Contact rate by list segment",
  ],
  relatedIndustries: ["b2b-technology", "nonprofit", "home-security", "home-warranty"],
  relatedServices: ["telesales", "cold-calling", "outbound-call-center"],
  faqs: [
    {
      q: "What is telemarketing?",
      a: "Telemarketing is selling, or setting up a sale, by phone. Under the FTC's Telemarketing Sales Rule, it means an organized calling effort, involving more than one interstate call, that aims to get people to buy something or give to charity. In practice it covers outbound calls to prospects and inbound calls prompted by ads. Callbrisk runs both, billed per agent hour.",
    },
    {
      q: "What is the difference between inbound and outbound telemarketing?",
      a: "In outbound telemarketing, agents place the calls to prospects or customers on a list. In inbound telemarketing, agents answer calls prompted by ads, mailers or a website, then qualify, sell or book. Outbound calls to consumers carry the strictest Do Not Call, calling-hour and consent rules. Our [inbound vs outbound guide](/blog/inbound-vs-outbound-call-center) covers when each fits.",
    },
    {
      q: "How much do outsourced telemarketing services cost?",
      a: "Callbrisk bills telemarketing per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Where a rate lands inside those ranges depends on language, script complexity, regulation, coverage hours and whether agents are dedicated. Compare vendors on cost per conversation and cost per result, not the hourly rate alone, because a cheaper hour that produces fewer conversations can cost more per sale.",
    },
    {
      q: "Is B2B telemarketing covered by the Telemarketing Sales Rule?",
      a: "Mostly not. The FTC's rule exempts most calls between a telemarketer and a business, but not calls to sell nondurable office or cleaning supplies, and not calls to employees at work about personal purchases. Separate FCC rules still apply when calls reach mobile phones, for example rules on autodialed and prerecorded calls. Your counsel decides how they apply to your list.",
    },
    {
      q: "If an outsourced telemarketing team breaks the rules, who is responsible?",
      a: "Do not assume the vendor carries it alone. The Telemarketing Sales Rule is written to cover both the seller and the telemarketer, and Do Not Call exceptions depend on the seller's own consent records or business relationship with the person called. Keep your consent records, approve scripts, and agree in the contract who scrubs, records and stores what.",
    },
    {
      q: "How often should a telemarketing list be scrubbed against Do Not Call?",
      a: "Before every campaign and on a rolling schedule while it runs. The TSR's safe harbor expects a registry download no more than 31 days old when a call is made, and some states keep their own lists. Opt-outs taken on your calls go onto your internal list at once; the FCC allows no more than 10 business days to honor a request.",
    },
    {
      q: "How many times can a telemarketer call the same person?",
      a: "Federal rules set calling hours rather than a single attempt cap, but some states set one. Florida, for example, limits commercial telephone solicitations to three calls to a person in 24 hours on the same subject, and only between 8 a.m. and 8 p.m. local time. Programs set attempt caps and windows per state before dialing.",
    },
    {
      q: "What is the difference between telemarketing and telesales?",
      a: "Telemarketing is the umbrella term for promoting an offer by phone, and the next step can be a lead, a meeting, a transfer or a sale. Telesales means the agent closes the sale on the call, including payment and verification. If you want orders taken on the call, see our telesales page; if your sales team closes, a telemarketing program feeds them.",
    },
  ],
  guide: `## Telemarketing or telesales: which program you need

The two words get used for the same thing, so start from the outcome you want from each call.

| You want each call to end in | Program to run | Who closes |
|---|---|---|
| A qualified lead your team calls back | Telemarketing for lead qualification | Your team |
| A meeting on a rep's calendar | Telemarketing for appointment setting | Your rep at the meeting |
| The prospect handed to your team on the same call | Telemarketing with live transfer | Your team, live |
| A completed order or payment | [Telesales](/services/telesales) | Our agent, on the call |

This page covers the first three. If you sell to companies and need meetings with a named role, our [B2B appointment setting](/services/b2b-appointment-setting) page goes further into meeting criteria and cost per meeting.

## B2B telemarketing programs

B2B telemarketing calls companies, not households. The work is mostly navigation: switchboards, voicemail, assistants and wrong departments come before the conversation you want. What a B2B program agrees before launch:

- **Target accounts.** Industry, company size, region and any accounts to exclude (current customers, open deals, competitors).
- **Target roles.** The titles that can say yes to a next step, and the titles that can only refer you.
- **What qualifies.** A short list of facts the agent must confirm, such as the system they use now, a renewal date or a named project.
- **The next step.** A meeting, a transfer to your inside sales team, or a callback scheduled for a better time.

Typical B2B uses: introducing a service to a defined account list, reaching companies that downloaded content, re-engaging lapsed accounts, inviting attendees to an event, and confirming data such as the right contact before a sales push.

## B2C telemarketing programs

B2C telemarketing calls people at home or on their personal phones. Most lawful B2C programs call people who gave consent or already have a relationship with you: inquiries that asked for a call, current customers, lapsed customers and members. Common programs:

- **Inquiry follow-up.** Calling people who requested a quote, brochure or callback, while they still remember asking.
- **Renewals and win-back.** Calling customers whose plan, membership or warranty is ending or has ended.
- **Offers to current customers.** Add-ons, upgrades and loyalty offers presented to people who already buy from you.
- **Charitable and membership calls.** Donor renewals and member drives, with their own disclosure rules.

A B2C program depends on its records: where each number came from, what the person agreed to, and when. If you cannot show that for a list, the list is the problem to solve before any calling starts.

## What is and isn't allowed on a telemarketing call

This is a plain-language summary of rules we build programs around. It is not legal advice; your counsel approves scripts, consent language and calling plans for each state you call.

| Topic | What the rule says | What the program does |
|---|---|---|
| Calling hours | The FTC's Telemarketing Sales Rule bars calls to a residence outside ["8:00 a.m. and 9:00 p.m. local time at the called person's location"](${TSR_310_4}) without consent; the FCC's rule sets the same window for residential subscribers ([47 CFR 64.1200(c)(1)](${FCC_64_1200})) | Dialing windows follow the called person's time zone, and narrower state windows override them |
| Stricter state hours | Florida bars commercial telephone solicitation calls ["before 8 a.m. or after 8 p.m."](${FL_501_616}) local time and more than three calls to a person in 24 hours on the same subject | State-level windows and attempt caps are loaded per state |
| National Do Not Call Registry | A number on the registry may not be called unless the seller holds the person's signed written agreement or an established business relationship and no request to stop ([16 CFR 310.4(b)(1)(iii)(B)](${TSR_310_4})) | Lists are scrubbed before dialing; consent and relationship records stay with you |
| State Do Not Call lists | Florida, for example, bars unsolicited sales calls to numbers on its own ["no sales solicitation calls"](${FL_501_059}) listing | State lists are added to the scrub where they apply |
| Your internal list | A request to stop must be honored within a reasonable time that ["may not exceed ten (10) business days"](${FCC_64_1200}) | Opt-outs are captured on the call and suppressed across every list you send |
| Opening disclosures | On outbound sales calls, the agent must promptly disclose the seller's identity, that the purpose is to sell, and the nature of the goods or services ([16 CFR 310.4(d)](${TSR_310_4})) | The opening lines of the script carry these, word for word |
| Caller ID | Telemarketers must transmit a telephone number, and a name where the carrier allows, to caller ID ([16 CFR 310.4(a)(8)](${TSR_310_4})) | Programs call from numbers that ring back to a line that is answered |
| Abandoned calls | The TSR's safe harbor allows abandonment of no more than 3% of calls answered by a person per campaign or 30-day period, where an abandoned call is one not connected to a rep within two seconds of the greeting ([16 CFR 310.4(b)(4)](${TSR_310_4})) | Dialer pacing is set to the rule, and abandonment is reported |
| Autodialed and prerecorded calls | Florida restricts unsolicited automated or recorded sales calls without prior express written consent ([501.059(8)(a)](${FL_501_059})); FCC rules also restrict these calls to mobile phones ([47 CFR 64.1200](${FCC_64_1200})) | Programs use live agents unless your consent records support another method |

### The B2B exception, and its limits

The TSR exempts most calls between a telemarketer and a business ([16 CFR 310.6(b)(7)](${TSR_310_6})). The FTC's [compliance guide](${FTC_TSR_GUIDE}) is explicit about what stays covered: calls to sell nondurable office or cleaning supplies, and calls to employees at work that try to sell them something for personal use. Even where the TSR does not apply, the FCC's rules apply to calls to wireless numbers ([47 CFR 64.1200(e)](${FCC_64_1200})), and many direct dials for business contacts are mobile phones. A B2B list still gets a scrub, still gets calling windows and still honors every request to stop.

### What agents will not do

- Call outside the window for the called person's location, even on request from the campaign owner.
- Call a number marked do-not-call, or argue with someone who asks not to be called.
- Misstate who is calling, why, or what the offer costs.
- Promise prizes, savings or results that your offer terms do not support.

## How telemarketing pricing per agent hour works

You pay for agent time spent on your program, dedicated or shared, at Callbrisk's [published per-agent-hour ranges](/pricing):

| Delivery | Callbrisk rate per agent hour | Often chosen for |
|---|---|---|
| Onshore (U.S.) | $25–$45 | Regulated offers, U.S. accents, complex B2B conversations |
| Nearshore (Latin America) | $8–$18 | Programs on U.S. business hours at a lower rate |
| Offshore (Philippines) | $6–$14 | High-volume, scripted programs |

What moves a rate inside its range: language, regulation and licensing, script complexity, coverage hours, dedicated versus shared agents, and integrations. Setup costs, if your program needs any, are itemized in the proposal. The pricing page also describes per-result and hybrid models; ask for those if you would rather share risk on the outcome.

### What one telemarketer costs per month

Arithmetic on the published ranges for one dedicated agent at 40 hours a week for four weeks (160 hours), before any setup fee in your proposal:

| Delivery | 160 hours | 80 hours (shared, half time) |
|---|---|---|
| Onshore | $4,000–$7,200 | $2,000–$3,600 |
| Nearshore | $1,280–$2,880 | $640–$1,440 |
| Offshore | $960–$2,240 | $480–$1,120 |

If the outcome you want is a qualified lead for B2B reps rather than a sale on the call, see [B2B lead generation services](/services/b2b-lead-generation), which works the same hours through to a cost per qualified lead.

## Worked example: cost per conversation

Hourly billing turns into cost per conversation with one division. The numbers below are **illustrative assumptions** for the arithmetic, not a forecast of what your list will do.

**Cost per conversation = rate per agent hour ÷ conversations per agent hour**

Assume a program where an agent reaches **5 decision-makers or adult household members per hour** after dials, voicemails and wrong numbers:

| Delivery | Rate per hour | Assumed conversations per hour | Cost per conversation |
|---|---|---|---|
| Onshore | $25–$45 | 5 | $5.00–$9.00 |
| Nearshore | $8–$18 | 5 | $1.60–$3.60 |
| Offshore | $6–$14 | 5 | $1.20–$2.80 |

Now carry it one step further. If **1 in 20 conversations** becomes the outcome you pay for (a qualified lead, a meeting or a sale), cost per result is the cost per conversation multiplied by 20: $100–$180 onshore, $32–$72 nearshore, $24–$56 offshore under these assumptions.

Two things change the answer more than the rate does. Conversations per hour depend on list quality: a fresh inquiry list and a five-year-old purchased list are different businesses. Conversion per conversation depends on the offer and the fit between the list and the offer. A pilot measures both for your program; until then, use your own numbers in the same two divisions.

## When telemarketing is the wrong tool

- **You cannot show consent or a relationship for a consumer list.** No script fixes the list. Build an inquiry source first.
- **The offer cannot carry the cost per result.** If the example above, worked with your own numbers, costs more per sale than the sale is worth, change the offer, the list or the channel before you add hours.
- **The buyer needs several meetings and a committee.** A single call will not close it. Use the phone to book the first meeting with the right role, as described on our [B2B appointment setting](/services/b2b-appointment-setting) page.
- **You need a guaranteed number of sales.** We do not promise outcomes we do not control; a pilot shows what your list and offer produce.
- **Your team cannot handle what the calls create.** Transfers nobody answers and meetings nobody attends waste the hours you paid for.

For how Callbrisk handles consent records, scrubbing and recording across programs, see [our compliance approach](/compliance). To scope a pilot, [tell us about your list and offer](/contact).`,
};

export const b2bAppointmentSetting: Offering = {
  slug: "b2b-appointment-setting",
  name: "B2B Appointment Setting",
  category: "sales",
  icon: "briefcase",
  shortDescription:
    "Callers book meetings with decision-makers at your target accounts, against written acceptance criteria, with show-rate follow-up and CRM handoff.",
  metaTitle: "B2B Appointment Setting Services & Pricing",
  metaDescription:
    "B2B appointment setting services billed per agent hour: ICP and qualification rules, meeting acceptance criteria, show rates and a worked cost per meeting.",
  primaryKeyword: "b2b appointment setting services",
  secondaryKeywords: [
    "b2b appointment setting",
    "b2b appointment setting companies",
    "b2b appointment setting pricing",
    "b2b appointment setting company",
    "business to business appointment setting",
  ],
  h1: "B2B Appointment Setting Services, Criteria and Pricing",
  heroSubtitle:
    "Callbrisk's B2B appointment setters call your target accounts, qualify the contact against your written criteria and book a meeting on your rep's calendar, then confirm it and chase no-shows. Programs are billed per agent hour, $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore, so cost per meeting is simple division.",
  overviewTitle: "What are B2B appointment setting services?",
  benefitsTitle: "Why outsource B2B appointment setting to Callbrisk",
  processTitle: "How a B2B appointment setting program starts",
  guideTitle: "B2B appointment setting: criteria, show rates and cost per meeting",
  intro: [
    "B2B appointment setting services are outsourced callers who contact people at target companies, confirm they match your ideal customer profile and buying criteria, and book a meeting between that person and your account executive. The deliverable is a held meeting with the right role, not a list of names or a count of dials.",
    "The work sits between lead generation and sales. Setters research accounts, get past switchboards and voicemail, earn a few minutes with the right person, ask the questions your criteria require and agree a time. Your account executive runs the meeting. Everything the setter learned goes into your CRM before the meeting starts.",
    "Most disputes about B2B appointment setting come from criteria nobody wrote down. This page shows how we define an ideal customer profile, which meetings count and which do not, how show rates are handled, and what a meeting costs when you pay by the agent hour.",
  ],
  benefits: [
    {
      title: "Written meeting criteria",
      text: "The account, role and qualification facts that make a meeting acceptable are agreed in writing before the first dial, with a dispute process for the ones that miss.",
    },
    {
      title: "Booked on the rep's real calendar",
      text: "Setters book into calendars with territory, time zone and capacity rules, so meetings land with the right rep at times they can attend.",
    },
    {
      title: "Show-rate follow-up included",
      text: "Confirmation, a reminder before the meeting and rescheduling after a no-show are part of the program, not an extra.",
    },
    {
      title: "Notes your rep can use",
      text: "Every booked meeting carries why the contact agreed, what they use now, their timing and who else is involved.",
    },
    {
      title: "Cost per meeting you can calculate",
      text: "Hourly billing plus a weekly count of booked and held meetings gives you cost per held meeting without a black box.",
    },
  ],
  included: [
    "ICP and qualification criteria workshop with your sales lead",
    "Account and contact research for your target list",
    "Talk tracks by persona, with objection handling",
    "Meetings booked into your reps' calendars with territory rules",
    "Confirmation, reminder and no-show rescheduling",
    "Pre-meeting notes and call recording linked in your CRM, where the program includes recording",
    "Weekly report: hours, conversations, meetings booked and held",
    "Rejected-meeting review against the written criteria",
  ],
  process: [
    {
      title: "Write the ICP and acceptance rules",
      text: "We agree the target accounts, roles, qualifying facts and what makes a meeting acceptable, unacceptable or disputed.",
    },
    {
      title: "Build the list and talk tracks",
      text: "We research or enrich your account list, find the right contacts and write talk tracks for each role.",
    },
    {
      title: "Book, confirm and hand off",
      text: "Setters book meetings on your reps' calendars, send confirmations, run reminders and log notes in your CRM.",
    },
    {
      title: "Review held meetings weekly",
      text: "We review held, no-show and rejected meetings with your reps and adjust targeting, questions and messaging.",
    },
  ],
  metrics: [
    "Conversations per agent hour",
    "Meetings booked per conversation",
    "Show rate (held vs. booked)",
    "Cost per held meeting",
    "Meetings accepted by your reps",
    "Meeting-to-opportunity rate",
  ],
  relatedIndustries: ["b2b-technology", "commercial-lending", "financial-services"],
  relatedServices: ["b2b-lead-generation", "cold-calling", "appointment-setting"],
  faqs: [
    {
      q: "How much does B2B appointment setting cost?",
      a: "Callbrisk bills per agent hour: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. Cost per meeting is the hours billed divided by meetings held. As an illustration only, if an onshore setter holds one meeting per 10 hours, a meeting costs $250–$450. Your target roles, list and offer set the real ratio, which a pilot measures. Per-appointment and hybrid pricing can be quoted on request.",
    },
    {
      q: "Retainer or pay-per-appointment: which is safer?",
      a: "Each moves risk differently. Hourly or retainer billing can pay for hours that produce few meetings, so you need weekly reporting and a pilot with an exit. Pay-per-appointment can reward booking anyone who says yes, so you need tight written acceptance criteria and a dispute process. Hybrid pricing, a lower hourly base plus a per-meeting fee, sits between the two.",
    },
    {
      q: "Who decides what counts as a qualified B2B meeting?",
      a: "You do, in writing, before calling starts. A useful definition names the target account profile, the roles that count, the facts the setter must confirm, the meeting length and format, and what happens when a meeting misses: who reviews it, within what time, and whether it is replaced, credited or counted. Without that, every disputed meeting becomes an argument.",
    },
    {
      q: "What show rate should B2B meetings have?",
      a: "Measure your own rather than relying on a vendor's benchmark: held meetings divided by booked meetings, by rep and by source. Show rates improve when the contact chose the time, knows why the meeting matters, received an invite and was reminded. We confirm on the booking call, send the invite, remind before the meeting and reschedule no-shows quickly.",
    },
    {
      q: "Do I get the recording of the call that booked each meeting?",
      a: "Where the program includes call recording and the law allows it, the recording or a link to it can be attached to the meeting record with the setter's notes. That lets your rep hear exactly what the contact agreed to before walking in, and it settles disputes about whether a meeting met the criteria.",
    },
    {
      q: "Should I hire an in-house SDR or outsource appointment setting?",
      a: "Compare fully loaded cost per held meeting, not salary against an hourly rate. An in-house SDR costs pay, commission, tools, data, management time and ramp, and you carry turnover. Outsourcing gives you trained callers and tools on hourly billing, but less day-to-day control. Many companies outsource to test a market or role, then hire once the message is proven.",
    },
  ],
  guide: `## Start with the ideal customer profile

An ideal customer profile (ICP) for appointment setting is the short set of facts that says which companies and which people are worth a meeting. We write it as a table your reps sign off on, because setters follow what is written, not what was said in a kickoff call.

| ICP element | Example of a usable rule | Example of a rule setters cannot use |
|---|---|---|
| Industry | Logistics companies and third-party warehouses | "Companies that need us" |
| Company size | 50–1,000 employees, or a revenue band you name | "Mid-market" with no numbers |
| Region | U.S. and Canada, excluding territories with no rep | "North America, mostly" |
| Role | VP or Director of Operations, Head of Supply Chain | "Decision-makers" |
| Trigger | Running a named legacy system, opening a new site, contract renewal within 12 months | "Growing companies" |
| Exclusions | Current customers, open opportunities, named competitors, partner accounts | None listed |

## Qualification rules for the call

Qualification is what the setter confirms on the call, beyond the ICP facts you could find before dialing. Keep it to what a contact will answer in a short first call. Asking for budget numbers on a cold call usually ends it; asking whether a project is planned this year usually does not.

- **Fit:** confirm the company and role match the ICP.
- **Need:** one or two questions that show the problem exists, for example how they handle the process today.
- **Timing:** whether anything is planned, renewing or under review in a time window you set.
- **Involvement:** whether the contact owns the decision, influences it, or can name who does. A meeting with an influencer can be acceptable if your criteria say so.

## Meeting acceptance criteria

Agree which meetings count before calling starts. A simple version:

| The meeting is | When |
|---|---|
| **Accepted** | Contact matches the ICP and role list, the qualifying facts are logged, the contact accepted the calendar invite, and the meeting length and format match what was agreed |
| **Rejected** | Wrong role or company outside the ICP, an existing customer or open deal, a competitor, or the contact says they never agreed to a sales conversation |
| **Disputed** | Your rep believes the meeting misses the criteria. The rep flags it within an agreed time (for example two business days after the meeting) with the reason, and the booking call recording settles it where one exists |

Decide in the contract what happens to rejected meetings: they are excluded from per-appointment billing, replaced, or simply reported, depending on the pricing model. Under hourly billing they still cost hours, which is why the weekly review below matters.

## How show rates are handled

A booked meeting is a promise; a held meeting is the product. Show-rate handling is part of every program:

1. **On the booking call:** the setter confirms the time, time zone, format, who will attend and why the meeting is worth their time, in the contact's words.
2. **Immediately after:** a calendar invite from your rep's calendar with a one-line agenda.
3. **Before the meeting:** a reminder by email, or a reminder call where your program includes one.
4. **After a no-show:** a call and an email to reschedule, normally within one business day, logged against the original booking.
5. **Weekly:** held, no-show, rescheduled and rejected meetings reviewed by rep and by list segment.

Show rate = meetings held ÷ meetings booked. Track it by rep as well as by setter: some no-shows come from meetings that were rescheduled by the rep's side.

## Cost per meeting, worked from the hourly rate

Callbrisk's [published rates](/pricing) are $25–$45 per agent hour onshore, $8–$18 nearshore and $6–$14 offshore. B2B programs calling senior roles often run onshore or nearshore, but the choice is yours. The numbers below are **illustrative assumptions** chosen to show the arithmetic, not a forecast.

**Cost per held meeting = (rate per hour × hours) ÷ meetings held**

Assume one full-time setter for a month (160 hours):

| Assumed productivity | Meetings held per month | Onshore cost per held meeting ($25–$45/hr) | Nearshore ($8–$18/hr) | Offshore ($6–$14/hr) |
|---|---|---|---|---|
| 1 held meeting per 5 hours | 32 | $125–$225 | $40–$90 | $30–$70 |
| 1 held meeting per 10 hours | 16 | $250–$450 | $80–$180 | $60–$140 |
| 1 held meeting per 20 hours | 8 | $500–$900 | $160–$360 | $120–$280 |

Show rate sits inside these numbers. If a setter books one meeting per 8 hours and 80% are held, the setter holds one meeting per 10 hours. To compare against a vendor that quotes per booked meeting, divide its price by your show rate to get its cost per held meeting.

Then compare the result to what a held meeting is worth: average first-year contract value × meeting-to-close rate. Our [appointment setting cost guide](/blog/appointment-setting-cost) walks through that comparison for per-appointment and hourly models.

## Tools and CRM handoff

A meeting only helps if your rep knows what was said. Handoff we set up during onboarding:

- **Calendar:** booking into each rep's calendar or scheduling link, with territory, time zone, buffer and daily-cap rules.
- **CRM record:** contact and account created or updated in your CRM, such as Salesforce or HubSpot, using seats or access you provide.
- **Meeting notes:** why the contact agreed, the qualifying answers, current tools, timing, other people involved and anything to avoid.
- **Recording link:** where the program includes call recording and the law allows it.
- **Status fields:** booked, confirmed, held, no-show, rescheduled, rejected, so the weekly report comes from your own system.

Agree in writing who owns lists, notes and recordings created on your program, and how they are handed back if the program ends.

## B2B calling rules in brief

Most business-to-business calls are exempt from the FTC's Telemarketing Sales Rule, with exceptions the [telemarketing page](/services/telemarketing) explains. Calls that reach mobile phones still fall under FCC rules, and requests to stop calling are honored. Our [compliance approach](/compliance) covers scrubbing and recording. This is not legal advice.

The federal text behind that summary, read on 31 December 2026:

| Situation on a B2B appointment call | What the federal text says | Section |
|---|---|---|
| A call asking a business to buy goods or services | Exempt from most of the Telemarketing Sales Rule, with two prohibitions that still apply: misrepresenting the material information the rule lists, such as total cost, restrictions or refund terms, and any false or misleading statement used to get the business to pay. Both have reached B2B calls since 16 May 2024 | [16 CFR 310.6(b)(7)(i)](${TSR_310_6}); [89 FR 26760](${TSR_2024_FR}) |
| A call selling nondurable office or cleaning supplies at retail | The business-to-business exemption does not apply, though the rule's do-not-call registry and recordkeeping provisions still do not reach these sellers | [16 CFR 310.6(b)(7)(ii)](${TSR_310_6}) |
| A prospect's number is a cell phone | A call made with an automatic telephone dialing system, or with a recorded or artificial voice, needs the called person's prior express consent, in writing when the call is telemarketing or includes an advertisement, with exceptions such as emergency calls. A call an agent dials by hand and speaks on live is outside that consent rule, but the calling-hours and do-not-call rules still reach wireless numbers | [47 CFR 64.1200(a)(1)(iii), (a)(2), (e)](${FCC_64_1200}) |
| The National Do Not Call Registry | Under the FCC's text, no telephone solicitation may go to a residential subscriber who has put the number on the registry, and paragraph (e) applies it to wireless numbers; the text does not reach business lines | [47 CFR 64.1200(c)(2), (e)](${FCC_64_1200}) |

The consent rule covers every mobile number, business or not, and an owner's personal mobile on a "business" list may be on the registry. Scrub and log those numbers as you would consumer numbers.

### Sources

- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.6(b)(7)](${TSR_310_6}) (Cornell LII text, amended through 89 FR 99075, 10 December 2024): the business-to-business exemption and its two exceptions.
- Federal Trade Commission, [final rule amending the Telemarketing Sales Rule, 89 FR 26760](${TSR_2024_FR}) (16 April 2024): the two prohibitions extended to B2B calls, in force from 16 May 2024.
- Federal Communications Commission, [47 CFR 64.1200](${FCC_64_1200}) (Cornell LII text): (a)(1)(iii) and (a)(2), consent for autodialed and prerecorded calls to cell phones; (c)(2), the national do-not-call registry rule; (e), wireless numbers.

## When B2B appointment setting is the wrong buy

- **You need qualified leads, not only meetings.** If finding and qualifying the right accounts is the bigger gap, start with [B2B lead generation services](/services/b2b-lead-generation).
- **Your ICP is still a guess.** Setters can test a hypothesis, but write it down and expect to change it.
- **Your reps have no room on their calendars.** Meetings nobody can take turn into no-shows on your side.
- **The sale is closed in one call.** A [telemarketing](/services/telemarketing) or [telesales](/services/telesales) program fits better than meetings.
- **You need a guaranteed meeting count.** We do not promise outcomes we do not control; a pilot shows what your market produces.

To scope a pilot, [send us your ICP and target roles](/contact).`,
};
