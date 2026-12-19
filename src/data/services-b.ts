import type { Offering } from "@/lib/types";

/**
 * Owner pages for hard head terms, added 8 Dec 2026 ("target now, rank later, get cited sooner").
 * Claims are limited to what the live site already states: AI capability as on /technology/conversational-ai
 * and /technology/ai-chatbots; per-agent-hour ranges from /pricing; B2B research and talk tracks as on
 * /services/b2b-appointment-setting. Billing wording for answering-type work is the neutral hub wording.
 * Competitor prices are as published on the named pages, read 8 Dec 2026.
 */

const RATES = "$25–$45 onshore, $8–$18 nearshore and $6–$14 offshore";

export const servicesB: Offering[] = [
  // ---------------------------------------------------------------------------
  // AI receptionist
  // ---------------------------------------------------------------------------
  {
    slug: "ai-receptionist",
    name: "AI Receptionist",
    category: "cx",
    icon: "bot",
    shortDescription:
      "An AI voice agent answers first, collects what the caller needs and applies your rules, then hands the caller to a live Callbrisk agent when judgment is needed.",
    metaTitle: "AI Receptionist Service With Live Agent Backup",
    metaDescription:
      "Callbrisk's AI receptionist answers inbound calls, collects intent and details, and hands complex callers to a live agent with a summary. Costs compared.",
    primaryKeyword: "ai receptionist",
    secondaryKeywords: [
      "ai receptionist for small business",
      "ai phone receptionist",
      "ai receptionist with human backup",
      "ai receptionist cost",
      "hybrid ai receptionist",
    ],
    h1: "AI Receptionist Service With Live Agents Behind It",
    heroSubtitle:
      "Callbrisk puts an AI voice agent on the first ring and trained people behind it: the AI answers, collects intent and details and applies the rules you set; a live agent takes over, with a summary on screen, when a caller needs judgment, empathy or a closer.",
    overviewTitle: "What is an AI receptionist?",
    benefitsTitle: "Why pair an AI receptionist with live agents",
    processTitle: "How an AI receptionist line is set up",
    guideTitle: "AI receptionist: what it handles, what it costs, where it fails",
    intro: [
      "An AI receptionist is software that answers a business's phone calls in natural speech, works out what the caller wants, collects details and completes simple tasks such as booking or routing. Callbrisk deploys it as a first layer in front of live agents, who take any call that needs a person; agents are priced per agent hour at our published [rates](/pricing).",
      "The setup Callbrisk describes on its [conversational AI page](/technology/conversational-ai) is the one used here: the AI answers inbound calls straight away, collects intent and qualifying details, applies the eligibility rules you define, and warm-transfers qualified or complex callers to an agent with a summary on screen. After hours, it captures details and schedules callbacks so no caller waits until morning.",
      "What decides whether that works for you is the share of your calls that are routine. Hours, directions, booking and simple status questions suit an AI. Upset customers, emergencies, sales conversations and anything your rules mark as human-only go to a person.",
    ],
    benefits: [
      {
        title: "No caller waits for a free line",
        text: "The AI picks up straight away, so peak-hour callers are not held in a queue while agents finish other calls.",
      },
      {
        title: "A person when it matters",
        text: "Complex, high-value or distressed callers are passed to a live agent, who sees what the AI collected instead of starting over.",
      },
      {
        title: "Your rules, applied the same way",
        text: "Eligibility and routing rules you write are applied on every call, so the decision to transfer, book or log does not drift.",
      },
      {
        title: "After-hours calls captured",
        text: "Outside staffed hours the AI takes details and schedules a callback, so night and weekend callers are not left on voicemail.",
      },
      {
        title: "Consent built in for outbound",
        text: "AI-voiced outbound calls are scoped around consent records, disclosures and opt-outs before launch, as the FCC's 2024 ruling requires.",
      },
    ],
    included: [
      "AI voice agent answering inbound calls in your company name",
      "Intent and qualifying details collected on every call",
      "Your eligibility and routing rules applied before any transfer",
      "Warm transfer to a live agent with a call summary on screen",
      "After-hours detail capture and scheduled callbacks",
      "Human-only call types you define, routed straight to a person",
      "Consent, disclosure and opt-out handling for any outbound use",
      "Call recordings and reporting where your program includes them",
    ],
    process: [
      {
        title: "Sort your call types",
        text: "We list why people call you and mark each type as AI can finish it, AI collects then transfers, or person only.",
      },
      {
        title: "Write the rules and answers",
        text: "Your FAQs, booking rules, eligibility rules and the wording for human-only calls become the AI's instructions.",
      },
      {
        title: "Test with real call types",
        text: "Routine questions, a booking, an upset caller and an emergency are tested before your number forwards.",
      },
      {
        title: "Review transfers weekly",
        text: "We read transcripts of calls the AI transferred or mishandled and adjust the rules, so fewer calls need rework.",
      },
    ],
    metrics: [
      "Calls finished by the AI without a transfer",
      "Calls transferred to a live agent, by reason",
      "Time to answer",
      "Callbacks scheduled after hours",
      "Callers who asked for a person",
      "Transcript QA findings",
    ],
    relatedIndustries: ["home-services", "retail-ecommerce", "b2b-technology"],
    relatedServices: ["answering-services", "virtual-receptionist", "after-hours-overflow"],
    faqs: [
      {
        q: "How much does an AI receptionist cost?",
        a: `Published AI receptionist plans start from about $39 a month for a basic license, with per-call or per-minute charges as volume grows; the guide on this page lists them with sources. At Callbrisk, live agents are priced per agent hour (${RATES}), and your written proposal prices the AI layer and the live-agent backup together before you commit.`,
      },
      {
        q: "Will callers be told the receptionist is an AI?",
        a: "You decide how the greeting introduces the AI, and we recommend saying so plainly. For outbound calls the law matters more than preference: a 2024 FCC ruling treats calls made with AI-generated voices as artificial-voice calls for TCPA purposes, so AI-voiced calls to consumers generally need prior express consent.",
      },
      {
        q: "What happens when the AI cannot help a caller?",
        a: "It transfers the call to a live agent along with what it has collected, so the caller does not repeat themselves. Calls you mark as human-only, such as complaints or emergencies, go to a person without the AI attempting them. After hours, the AI captures details and schedules a callback instead.",
      },
      {
        q: "Is an AI receptionist better than an answering service?",
        a: "Neither is better for every call. An AI handles many routine calls at once without a queue; people handle judgment, emotion and sales better. Most small businesses that adopt an AI keep a person behind it. The comparison table on this page sets out where each one tends to win.",
      },
      {
        q: "Can the AI book appointments?",
        a: "Booking is one of the defined tasks a conversational AI can complete, using the booking rules you set. Where a calendar or scheduling system is connected for your program, the AI books into it; otherwise the request is captured with the details and confirmed by an agent.",
      },
    ],
    guide: `## AI, live agents or both: where each one wins

| | AI receptionist | Live receptionist | AI first, live agent behind it |
|---|---|---|---|
| Answers without a queue | Yes, several calls at once | Only as many calls as agents on shift | Yes |
| Routine questions and booking | Strong, if the answers are written down | Strong | AI handles them |
| Upset, confused or distressed callers | Weak; can misread tone | Strong | Transferred to a person |
| Emergencies and judgment calls | Should not decide alone | Strong | Marked human-only |
| Sales conversations | Collects details | Can persuade and close | Transferred to a closer |
| After hours | Captures details, schedules callbacks | Needs staffed hours | AI captures, people call back |
| Consistency of rules | Same every call | Depends on training and QA | Same rules, QA on transfers |
| Outbound calling | Needs prior express consent (TCPA) | Standard telemarketing rules | Consent scoped before launch |

## What it costs: published prices and a worked month

Vendors price AI receptionists three ways: a flat monthly license, per call, or per minute. Prices below are as published on each vendor's own page, read 8 Dec 2026.

| Vendor | Model | Published price |
|---|---|---|
| RingCentral AI Receptionist | Monthly license | Plans start at $39 a month |
| Smith.ai AI Receptionist | Per call | $50 monthly with 25 calls included, $3.00 per extra call (Basic); live-agent involvement is a per-call add-on |
| Abby Connect | Shared minutes | $164 for 50 "Abby Minutes"; an AI minute uses half a minute, a human minute a full one |
| Fusion Calling | Minutes | Plans start at $149 a month with 500 included minutes |
| PATLive (live only, for contrast) | Per minute | $49 a month plus $2.99 a minute on pay-as-you-go |

**Worked month, as arithmetic only:** 200 calls averaging three minutes is 600 minutes.

- On Smith.ai's Basic AI plan: $50 for the first 25 calls plus 175 × $3.00 = $575.
- On Abby Connect, 600 AI minutes use 300 Abby Minutes: the $599 Professional plan includes 200, and overage is billed at the plan's own minute rate (about $3.00), so about $899.
- With live receptionists only, on PATLive's pay-as-you-go plan: $49 + 600 × $2.99 = $1,843.

Callbrisk's live agents are billed per agent hour at ${RATES}. How agent time on an AI-first line is counted, and what the AI layer costs, are set in your written proposal before you commit; compare that total with the figures above for your own call volume.

## Where an AI receptionist goes wrong

- **Unwritten answers.** The AI can only give answers you have written down. Missing prices, policies or service areas turn into vague replies.
- **Callers who will not talk to a bot.** Some hang up. Track how many callers ask for a person, and make that request easy to grant.
- **Emergencies.** An AI should never be the only thing between a caller and help. Mark emergency call types human-only, and keep 911 wording in your script.
- **Outbound without consent.** AI-voiced calls to consumers need prior express consent, and telemarketing calls need prior express written consent. No AI setting fixes a list without it.

## Who it suits

An AI-first line suits businesses with many short, repetitive calls, a clear booking process and written answers. It suits less well when most calls are complaints, sensitive conversations or complex sales. For a line where every call needs a person, see our [telephone answering service](/services/answering-services) or [virtual receptionist service](/services/virtual-receptionist); for chat, see [AI chatbots with live agents](/technology/ai-chatbots). If you are weighing all of these against a front-desk hire, start with [the cost of an in-house receptionist vs a virtual receptionist](/blog/in-house-receptionist-vs-virtual-receptionist-cost).

[Tell us how many calls you get and why people call](/contact), and the proposal will show which calls an AI can take.

## Sources

- Callbrisk, [conversational AI](/technology/conversational-ai) and [pricing](/pricing), read 8 Dec 2026.
- RingCentral, [AI Receptionist](https://www.ringcentral.com/ai-receptionist.html), read 8 Dec 2026.
- Smith.ai, [AI Receptionist](https://smith.ai/ai-receptionist), read 8 Dec 2026.
- Abby Connect, [AI Receptionist](https://www.abby.com/products/ai-receptionist/), read 8 Dec 2026.
- Fusion Calling, [AI receptionist](https://www.fusioncalling.com/ai-receptionist), read 8 Dec 2026.
- PATLive, [pricing](https://www.patlive.com/pricing/), read 8 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Virtual receptionist
  // ---------------------------------------------------------------------------
  {
    slug: "virtual-receptionist",
    name: "Virtual Receptionist",
    category: "cx",
    icon: "headset",
    shortDescription:
      "Remote receptionists greet callers in your name, transfer them to the right person, book appointments, take intake details and messages, billed per agent hour.",
    metaTitle: "Virtual Receptionist Services for Small Business",
    metaDescription:
      "Callbrisk virtual receptionist services: live agents greet callers, transfer to your staff, book appointments and take intake, billed per agent hour.",
    primaryKeyword: "virtual receptionist",
    secondaryKeywords: [
      "virtual receptionist services",
      "virtual receptionist answering service",
      "virtual receptionist for small business",
      "remote receptionist",
      "virtual receptionist cost",
    ],
    h1: "Virtual Receptionist Services Priced per Agent Hour",
    heroSubtitle:
      "Callbrisk receptionists work your front desk from outside your office: they greet every caller in your company name, put them through to the right person, book appointments, take intake details and pass messages, following the rules you set.",
    overviewTitle: "What does a virtual receptionist do?",
    benefitsTitle: "Why businesses use Callbrisk as their front desk",
    processTitle: "How a virtual receptionist line is set up",
    guideTitle: "Virtual receptionist: tasks, pricing and fit",
    intro: [
      "A virtual receptionist is a live person who answers a business's phone remotely and does front-desk work: greeting callers, transferring them to staff, booking appointments, taking intake details and messages. Callbrisk provides virtual receptionists priced per agent hour at the ranges on our [pricing page](/pricing); your proposal states how time is counted and any monthly minimum.",
      "The difference from an answering service is the job. An [answering service](/services/answering-services) mostly takes messages and reaches on-call staff, often after hours. A virtual receptionist acts like the person at your front desk during the day: it knows who handles what, checks whether they are free, books into the right calendar and answers the questions you have written answers for. The same team can do both, with different instructions by time of day.",
      "It works best when your instructions are specific: a staff directory with who takes which calls, the calendars agents may book into, the intake questions for new customers and the questions agents should never answer.",
    ],
    benefits: [
      {
        title: "Calls put through, not just logged",
        text: "Receptionists transfer callers to the person you name for each call type, and take a message when that person is busy.",
      },
      {
        title: "Appointments booked by your rules",
        text: "Agents book, move and cancel appointments in the calendar or scheduling system you give them access to.",
      },
      {
        title: "New-customer intake done once",
        text: "Your intake questions are asked on every first call, so your team starts the conversation with the details in hand.",
      },
      {
        title: "Your greeting and your answers",
        text: "Callers hear your company name and the answers you approve for hours, services, service area and common questions.",
      },
      {
        title: "Spam and sales calls screened",
        text: "Solicitors and robocalls are filtered out so your staff are only interrupted by real callers.",
      },
    ],
    included: [
      "Custom greeting in your company name",
      "Transfers to staff by call type, with a message when they are unavailable",
      "Appointment booking, rescheduling and cancellation in your calendar",
      "New-customer intake questions you write",
      "Answers to common questions from your approved wording",
      "Message delivery by text, email or call, by urgency",
      "Spam and solicitor screening",
      "Call recordings and a daily log of calls, transfers and bookings",
    ],
    process: [
      {
        title: "Build the staff directory",
        text: "Who takes which calls, when they are available, and what happens when they are not.",
      },
      {
        title: "Write answers and intake",
        text: "Your common questions, the answers agents may give, and the intake questions for each type of caller.",
      },
      {
        title: "Connect calendars and forward lines",
        text: "Agents get access to the calendars they book into, and your calls forward all day, at set hours or on no-answer.",
      },
      {
        title: "Review and adjust",
        text: "We review recordings and the call log with you and update the directory and answers as your business changes.",
      },
    ],
    metrics: [
      "Calls answered and average speed of answer",
      "Transfers completed by department or person",
      "Appointments booked, moved and cancelled",
      "Intake forms completed in full (QA audited)",
      "Messages delivered by urgency",
      "Spam and solicitor calls screened",
    ],
    relatedIndustries: ["home-services", "legal", "b2b-technology"],
    relatedServices: ["answering-services", "ai-receptionist", "inbound-call-center"],
    faqs: [
      {
        q: "How much does a virtual receptionist cost?",
        a: `Callbrisk prices programs per agent hour: ${RATES}. For a receptionist line, your written proposal states how time is counted, any monthly minimum and whether nights or holidays are priced differently, before you commit. Services billed by the minute publish plans from about $49 a month plus a per-minute rate; the guide on this page lists them.`,
      },
      {
        q: "What is the difference between a virtual receptionist and an answering service?",
        a: "A virtual receptionist acts like your front desk: it transfers callers to staff, books appointments and answers detailed questions, usually during business hours. An answering service mainly takes messages and reaches on-call staff, often after hours. Callbrisk can run both through the same team with different instructions by time of day.",
      },
      {
        q: "Can a virtual receptionist transfer calls to my staff?",
        a: "Yes. You give us a directory of who takes which calls and when they are available. Receptionists announce the caller, transfer them, and take a message if the person does not pick up, following the order you set for backups.",
      },
      {
        q: "Is a virtual receptionist the same as an AI receptionist?",
        a: "No. A virtual receptionist here is a live person. An [AI receptionist](/services/ai-receptionist) is software that answers first and hands complex calls to a person. Some businesses use the AI for routine calls and live receptionists for everything that needs judgment.",
      },
      {
        q: "What do I need to give you before launch?",
        a: "A staff directory with call types and availability, access to the calendars agents will book into, your intake questions, the answers you want given to common questions, and the questions agents should refer to you. With those, the line can be tested before your calls forward.",
      },
    ],
    guide: `## Front-desk tasks a virtual receptionist handles

| Task | What the receptionist does | What you supply |
|---|---|---|
| Greeting | Answers in your company name with your greeting | The greeting wording |
| Routing | Transfers the caller to the right person, or takes a message | Staff directory by call type and availability |
| Scheduling | Books, moves and cancels appointments | Calendar access and booking rules |
| Intake | Asks your questions of new customers | Intake questions by caller type |
| Common questions | Answers hours, services and service area | Approved answers |
| Messages | Sends messages by text, email or call, by urgency | Who gets which messages |
| Screening | Filters solicitors and robocalls | Any callers you never want put through |

## What virtual receptionists cost: published prices

Most virtual receptionist services publish monthly plans with included minutes or calls. As published on each vendor's own pricing page, read 8 Dec 2026:

| Service | Billing unit | Published price |
|---|---|---|
| PATLive | Per minute | $49 a month plus $2.99 a minute (pay as you go); minute bundles listed |
| MAP Communications | Per minute | $49 a month (no minutes), $179 for 125 minutes, $339 for 250, $649 for 500 |
| Posh | Per minute | $65 a month plus $2.35 a minute; $220 for 100 minutes; $435 for 200 |
| Abby Connect | Shared minutes | $164 for 50 minutes; $329 for 100; $599 for 200 |
| Smith.ai | Per call | $300 for 30 calls; $810 for 90; $2,100 for 300 |

Billing rules matter as much as the headline price. PATLive says it bills only the time receptionists are live on your calls. Posh counts time spent completing an activity for your account as well as time on the phone. Smith.ai charges by the call, with extra per-call fees for add-ons such as appointment booking. For eight services side by side, each with its billing unit and entry price, see [our comparison of answering services for small business](/blog/best-answering-services-small-business).

## How Callbrisk prices a receptionist line

Callbrisk prices programs per agent hour: ${RATES}. For a receptionist line, your written proposal states how time is counted, any monthly minimum and whether nights or holidays are priced differently, before you commit. See [what the proposal states](/services/after-hours-overflow) and the [answering service cost guide](/blog/answering-service-cost), which works through the same month priced per minute, per call and per agent hour. If the alternative is hiring your own front-desk employee, [what an in-house receptionist costs next to a virtual receptionist](/blog/in-house-receptionist-vs-virtual-receptionist-cost) prices the hire from BLS wage and benefit data and counts the hours one person can cover.

## When a virtual receptionist is the wrong fit

- **You get a handful of calls a week.** A voicemail with a same-day callback promise may serve callers as well.
- **Calls need licensed or clinical judgment.** Receptionists take details and route; they do not advise.
- **Your calls are mostly routine and repetitive.** An [AI receptionist](/services/ai-receptionist) with a person behind it may cost less.

[Tell us how many calls you get and what your front desk does](/contact), and the proposal will recommend coverage hours and a delivery option.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- PATLive, [pricing](https://www.patlive.com/pricing/), read 8 Dec 2026.
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/), read 8 Dec 2026.
- Posh, [pricing](https://posh.com/pricing/), read 8 Dec 2026.
- Abby Connect, [AI Receptionist plans](https://www.abby.com/products/ai-receptionist/), read 8 Dec 2026.
- Smith.ai, [receptionist pricing](https://smith.ai/pricing/receptionists), read 8 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // B2B lead generation
  // ---------------------------------------------------------------------------
  {
    slug: "b2b-lead-generation",
    name: "B2B Lead Generation",
    category: "sales",
    icon: "briefcase",
    shortDescription:
      "Phone-led B2B lead generation: account and contact research for your target list, calls to the roles you name and qualified leads or meetings for your reps, per agent hour.",
    metaTitle: "B2B Lead Generation Services by Phone, Per Hour",
    metaDescription:
      "Callbrisk B2B lead generation services: agents research your target accounts, call the roles you name and hand over qualified leads. Billed per agent hour.",
    primaryKeyword: "b2b lead generation services",
    secondaryKeywords: [
      "b2b lead generation company",
      "outsourced b2b lead generation",
      "b2b lead generation pricing",
      "b2b telemarketing lead generation",
      "outbound b2b lead generation",
    ],
    h1: "B2B Lead Generation Services Run by Phone, Billed per Agent Hour",
    heroSubtitle:
      "Callbrisk agents research the accounts on your target list, find the right contacts, call the roles you name and hand your reps leads that meet your written criteria, or book the meeting. You pay per agent hour at published rates.",
    overviewTitle: "What are B2B lead generation services?",
    benefitsTitle: "Why B2B teams outsource lead generation to Callbrisk",
    processTitle: "How a B2B lead generation program runs",
    guideTitle: "B2B lead generation: criteria, cost and fit",
    intro: [
      "B2B lead generation services find companies that match your ideal customer profile, reach the people who buy, and hand your sales team qualified leads or meetings. Callbrisk runs it by phone: agents research your target accounts, call the roles you name and qualify each conversation against your criteria. Programs are billed per agent hour at the ranges on our [pricing page](/pricing).",
      "The output you buy is a sales conversation your reps agree is worth having, not a spreadsheet. Callbrisk does not sell lead lists. If a held meeting is the only outcome you want, our [B2B appointment setting service](/services/b2b-appointment-setting) covers meeting acceptance rules and show rates; this page covers the wider job of finding, reaching and qualifying the right accounts.",
      "Results depend on three things you control as much as we do: how precise your ideal customer profile is, how clearly your sales team defines a qualified lead, and whether the offer is worth a decision-maker's time. A pilot measures all three before you scale.",
    ],
    benefits: [
      {
        title: "Prices published before the first call",
        text: "Per-agent-hour ranges are public, so you can work out a cost per qualified lead from your own numbers before you talk to us.",
      },
      {
        title: "Criteria in writing",
        text: "Your sales team defines a qualified lead before calling starts, and every handoff is checked against that definition.",
      },
      {
        title: "Research before dialing",
        text: "Agents research or enrich your account list and find the right contacts, so calls go to the roles you sell to.",
      },
      {
        title: "Talk tracks by role",
        text: "Talk tracks are written for each persona you target, with objection handling your team approves.",
      },
      {
        title: "Your choice of team location",
        text: "Onshore, nearshore or offshore teams, each with its own published hourly range.",
      },
    ],
    included: [
      "Ideal customer profile and qualification criteria workshop with your sales lead",
      "Account and contact research for your target list",
      "Talk tracks by persona, with objection handling",
      "Outbound calls to the roles you name",
      "Qualified leads handed to your reps with the qualifying facts logged",
      "Meetings booked into your reps' calendars where your program includes it",
      "Call recordings where your program includes them",
      "Weekly reporting on conversations, qualified leads and rejections",
    ],
    process: [
      {
        title: "Write the ICP and the lead definition",
        text: "Industries, company size, regions, roles and the facts a lead must have before your reps accept it.",
      },
      {
        title: "Research the list and write talk tracks",
        text: "Agents research or enrich your account list, find contacts for each role and prepare talk tracks per persona.",
      },
      {
        title: "Run a pilot",
        text: "Calling runs on the hours, team location and targets agreed before the pilot, with every handoff logged.",
      },
      {
        title: "Review rejections and scale",
        text: "Your reps' accepted and rejected leads show whether the list, the criteria or the offer needs to change before you add hours.",
      },
    ],
    metrics: [
      "Conversations with target roles per agent hour",
      "Qualified leads handed over",
      "Leads accepted and rejected by your reps, with reasons",
      "Meetings booked and held, where included",
      "Cost per accepted lead",
      "Agent hours billed",
    ],
    relatedIndustries: ["b2b-technology"],
    relatedServices: ["b2b-appointment-setting", "lead-generation", "cold-calling"],
    faqs: [
      {
        q: "How much do B2B lead generation services cost?",
        a: `Callbrisk bills per agent hour: ${RATES}. One dedicated agent for 160 hours costs $960–$2,240 offshore, $1,280–$2,880 nearshore or $4,000–$7,200 onshore, before any setup fee in your proposal. Agencies that publish monthly programs list from about $2,000 to $12,000 a month; the guide on this page shows them with sources.`,
      },
      {
        q: "Do you sell B2B lead lists?",
        a: "No. Callbrisk runs calling programs billed per agent hour. Agents research or enrich the account list for your program and find contacts for the roles you sell to, but the deliverable is a qualified conversation or meeting, not a file of names.",
      },
      {
        q: "What counts as a qualified B2B lead?",
        a: "Whatever your sales team writes down before calling starts. A usable definition names the company fit (industry, size, region), the role, and the facts the contact confirmed on the call, such as a current problem, a timeline or the system they use today. Leads that miss the definition are logged with the reason, not handed over.",
      },
      {
        q: "How is this different from B2B appointment setting?",
        a: "Appointment setting ends with a held meeting on a rep's calendar, with acceptance and show-rate rules. Lead generation is wider: finding and researching accounts, reaching the right roles and qualifying them, with a meeting as one possible outcome. Many programs do both.",
      },
      {
        q: "Should I hire an SDR or outsource lead generation?",
        a: "Compare fully loaded cost per accepted lead, not salary against an hourly rate. An in-house SDR costs pay, commission, tools, data, management time and ramp. An outsourced program costs agent hours plus any setup fee. Work out both with your own numbers; a pilot gives you the outsourced side.",
      },
    ],
    guide: `## What a B2B lead needs before your reps accept it

Write the definition with whoever will take the handoff. A typical version:

| Element | Usable rule | Rule agents cannot use |
|---|---|---|
| Company fit | Logistics companies with 50–1,000 employees in the U.S. | "Growing companies" |
| Role | Operations or supply chain leader who owns the budget | "Decision-makers" |
| Confirmed on the call | A current problem your product solves, in the contact's words | "Interested" |
| Timing | A project, renewal or review within a period you name | "Sometime" |
| Next step | Agreed to a call with a rep, or to receive a follow-up | None stated |

Leads that miss any element are logged with the reason. The weekly review of rejected leads is where lists and criteria get better.

## What B2B lead generation costs

**Callbrisk:** billed per agent hour at ${RATES}. One dedicated agent for 160 hours (40 a week for four weeks):

| Team location | Rate per agent hour | 160 hours |
|---|---|---|
| Onshore | $25–$45 | $4,000–$7,200 |
| Nearshore | $8–$18 | $1,280–$2,880 |
| Offshore | $6–$14 | $960–$2,240 |

These totals come before any setup fee in your proposal. They are arithmetic on the published ranges, not a quote.

**Published prices elsewhere,** as stated on each provider's own page, read 8 Dec 2026:

| Provider | Model | Published price |
|---|---|---|
| SalesRoads | Program per four weeks | $11,950 for one SDR |
| CIENCE | Per SDR seat plus fixed fees | SDRs from $1,750 a month offshore or $3,500 U.S./Europe, plus $2,000 campaign team and $499 platform |
| Callbox | Per campaign pod | Estimated $7,334 a month for one pod |
| Leadium | Retainer | $3,500 a month for cold calling; $4,000–$5,000 multichannel |
| Belkins (guide) | Retainer or per appointment | Basic retainers around $2,000 a month; $50–$500 per appointment |

The models differ in what they include: data, email and LinkedIn outreach, tools and management. Compare total cost per accepted lead, not the headline fee.

## Cost per qualified lead, worked from the hourly rate

The figures below are **illustrative assumptions** for the arithmetic, not a forecast.

**Cost per qualified lead = (rate per agent hour × hours) ÷ qualified leads**

Assume an agent reaches 3 people in a target role per hour, and 1 in 15 of those conversations meets your definition. That is 160 hours × 3 = 480 conversations and 32 qualified leads a month. Cost per qualified lead: $125–$225 onshore, $40–$90 nearshore, $30–$70 offshore under these assumptions.

Your list, roles and offer set the real ratios. A pilot measures them; until then, use your own numbers in the same formula.

## When B2B lead generation is the wrong buy

- **Your ideal customer profile is still a guess.** Calls will test it expensively. Write it down first.
- **Nobody will work the leads.** Qualified leads go cold if reps do not call back within days.
- **You need email and LinkedIn sequences as the main channel.** Callbrisk's programs are phone-led.
- **One deal does not cover the cost per accepted lead.** Change the offer, the list or the channel before adding hours.

Related: [outbound cold calling and SDR outsourcing](/services/cold-calling), [telemarketing services](/services/telemarketing), [lead generation for home services and mortgage](/services/lead-generation).

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing); B2B research and talk tracks: [B2B appointment setting](/services/b2b-appointment-setting), read 8 Dec 2026.
- SalesRoads, CIENCE and Leadium prices as listed in BizDev Labs, [How Much Does an Outsourced SDR Agency Cost in 2026?](https://www.bizdevlabs.com/blog/outsourced-sdr-agency-cost) (checked against each agency's own pages in November 2026), read 8 Dec 2026.
- Callbox, [pricing and plans](https://www.callboxinc.com/lead-generation-pricing/), read 8 Dec 2026.
- Leadium, [Lead Generation Services in 2026](https://www.leadium.com/blog/lead-generation-services), read 8 Dec 2026.
- Belkins, [B2B appointment setting costs and pricing models](https://belkins.io/blog/appointment-setting-costs-pricing-models), read 8 Dec 2026.`,
  },
];
