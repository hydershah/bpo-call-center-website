import type { Offering } from "@/lib/types";
import { b2bAppointmentSetting, telemarketing } from "./telemarketing-b2b";

export const services: Offering[] = [
  {
    slug: "outbound-call-center",
    name: "Outbound Call Center",
    category: "sales",
    icon: "phone-outgoing",
    shortDescription:
      "Trained outbound agents who run compliant calling campaigns for sales, lead follow-up, renewals and surveys, with transparent reporting on every dial.",
    metaTitle: "Outbound Call Center Services, Fully Managed",
    metaDescription:
      "Outbound call center services billed per agent hour: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. DNC-scrubbed lists, written scripts, daily reports.",
    primaryKeyword: "outbound call center services",
    secondaryKeywords: [
      "outbound calling services",
      "outsourced outbound call center",
      "outbound sales calls",
      "outbound telemarketing",
    ],
    h1: "Outbound Call Center Services Built Around Your Pipeline",
    heroSubtitle:
      "Dedicated or shared Callbrisk agents call your leads, customers and prospect lists with compliant scripts and daily reporting, billed per agent hour at published rates.",
    intro: [
      "Outbound call center services are outsourced teams that place calls on your behalf to prospects, leads or existing customers. Callbrisk bills them per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, with your exact rate in a written proposal. Agents work from your scripts and CRM to sell, qualify, book appointments, renew policies or gather feedback, while we manage hiring, training, dialer technology, quality assurance and compliance. Not sure outbound is the right fit? Our guide to [inbound vs outbound call centers](/blog/inbound-vs-outbound-call-center) sets out the differences.",
      "We run every outsourced outbound call center program around a specific outcome, such as sales closed, appointments kept or accounts reactivated, rather than raw dial volume. Lists are scrubbed against the National DNC Registry and your internal do-not-call list before any number is loaded, and dialer pacing is set to keep abandoned calls within Telemarketing Sales Rule limits.",
      "You choose the delivery model that fits your margins and buyer: onshore U.S. agents for regulated or high-ticket offers, nearshore teams in Latin America, or offshore teams in the Philippines for high-volume outbound telemarketing and outbound calling services. Pricing can be per agent hour, per result, or a hybrid of both.",
    ],
    benefits: [
      {
        title: "Outcome-based campaign design",
        text: "Scripts, list segments and dial strategy are planned backward from the result you pay for, whether that is a closed sale, a kept appointment or a renewed policy.",
      },
      {
        title: "Compliance built into the dialer",
        text: "DNC scrubbing, calling-hour windows by time zone, consent tracking and call recording are configured before launch, not patched in afterward.",
      },
      {
        title: "Faster ramp than hiring in-house",
        text: "We recruit, train and certify agents on your offer, so you avoid months of hiring, seat buildout and dialer contracts.",
      },
      {
        title: "Number reputation management",
        text: "We rotate and monitor caller IDs, register numbers with carrier analytics where available and watch for spam labels that suppress answer rates on outbound sales calls.",
      },
      {
        title: "Clear, daily visibility",
        text: "Dashboards show dials, contacts, conversions and cost per outcome by list, agent and hour, so you can see what is working and what is not.",
      },
    ],
    included: [
      "Dedicated campaign manager and team lead",
      "Agent recruiting, product training and certification on your offer",
      "Predictive, progressive or preview dialing matched to list type",
      "List hygiene: DNC scrubbing, known-litigator screening and reassigned-number checks",
      "Script development with objection-handling playbooks",
      "Call recording and QA scoring on a sample of every agent's calls",
      "CRM integration and disposition mapping",
      "Daily and weekly performance reports",
    ],
    process: [
      {
        title: "Discovery and targeting",
        text: "We review your offer, ideal customer, past call data and list sources, then agree on the outcome metric and target cost per result.",
      },
      {
        title: "Build and compliance setup",
        text: "We write scripts, configure the dialer and CRM integration, scrub lists and set calling windows, caller ID strategy and recording rules.",
      },
      {
        title: "Pilot launch",
        text: "A small team runs a two to four week pilot so we can test scripts, list segments and calling times against real conversion data.",
      },
      {
        title: "Scale and optimize",
        text: "Winning segments get more agent hours, underperforming lists are cut, and scripts are refined weekly from call recordings and QA findings.",
      },
    ],
    metrics: [
      "Contact rate (right-party contacts per dial)",
      "Conversion rate per contact",
      "Cost per sale or cost per appointment",
      "Calls per agent hour",
      "Abandoned call rate",
      "QA and compliance score",
    ],
    relatedIndustries: [
      "final-expense",
      "solar",
      "home-warranty",
      "b2b-technology",
      "nonprofit",
    ],
    guideTitle: "Outbound call center pricing: rate card, a monthly bill and billable time",
    guide: `## Callbrisk's outbound rate card

Outbound programs use the same per-agent-hour ranges as the rest of our work. They are ranges, not a quote: your proposal fixes one rate for your program.

| Delivery model | Rate per agent hour | One agent, 20 hours a week (80 hours) | Two agents, 40 hours a week each (320 hours) |
|---|---|---|---|
| [Onshore](/locations/united-states) | $25–$45 | $2,000–$3,600 | $8,000–$14,400 |
| [Nearshore](/locations/latin-america) | $8–$18 | $640–$1,440 | $2,560–$5,760 |
| [Offshore](/locations/philippines) | $6–$14 | $480–$1,120 | $1,920–$4,480 |

The hour totals assume four working weeks. A calendar month averages 4.33 weeks (52 ÷ 12), so a full month at 40 hours a week is about 173 hours per agent, roughly 8% more than the four-week figure. The totals leave out any setup fee or minimum, because both are set in your proposal; add them if your proposal includes them.

Where your rate lands inside a range depends on the drivers listed on our [pricing page](/pricing): delivery location and language, dedicated or shared agents and coverage hours, script complexity and licensing, the quality of the lead data you provide, integrations, and volume and program length.

## Turning an hourly bill into cost per result

An hourly bill only means something next to what the hours produced. After the pilot, divide the month's bill by the results it delivered:

- **Cost per appointment** = monthly bill ÷ appointments kept.
- **Cost per sale** = monthly bill ÷ closed sales attributed to the calls.
- **Cost per contact** = monthly bill ÷ right-party conversations.

Do the same with any per-appointment or per-lead quote you hold, then compare like for like. If a per-result price comes out lower than your hourly cost per result, a [per-appointment or hybrid model](/pricing) may suit the program better; if it comes out higher, hourly billing keeps more of the upside with you.

## What counts as a billable hour

Our pricing page describes the hourly model as paying for productive agent time on your program. The exact definition goes in your proposal, and we settle it with you on the scoping call so the invoice holds no surprises. These are the points that call covers:

1. **When the clock starts and stops.** Dialer login, first dial, or scheduled shift start and end.
2. **Training before go-live.** Whether time spent learning your offer and script before the first live call is billed, and at what rate.
3. **Coaching and QA.** Whether call reviews, coaching sessions and team meetings count as program time.
4. **Time agents cannot control.** How dialer or CRM outages, an exhausted list or a campaign paused for your approval are treated.
5. **Breaks and rounding.** How breaks are handled and how timesheet minutes are rounded.
6. **The report you check against.** Which hours report you receive each week, so you can match it to the invoice line by line.

## What you supply before the first dial

- The offer, pricing rules and the outcome you will measure (sale, kept appointment, renewal or reactivation).
- Your lead data or list source, with the consent language and source for each record where the program calls consumers.
- CRM access for logging dispositions, or an agreed file format if agents work outside your CRM.
- A named contact who approves scripts and answers product questions during the pilot.

## Sources

- Callbrisk rates, pricing models, cost drivers and setup-fee policy: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
`,
    relatedServices: ["telesales", "cold-calling", "appointment-setting"],
    faqs: [
      {
        q: "What do outbound call center services include?",
        a: "Most outbound call center services include agent recruiting and training, script development, dialer technology, list scrubbing, call recording, quality assurance and reporting. Our programs also include a dedicated campaign manager, CRM integration and weekly optimization reviews. You supply the offer, target audience and any lead data; we handle staffing, technology and day-to-day management of the calling floor.",
      },
      {
        q: "How much does an outbound call center cost?",
        a: "Pricing depends on location, campaign complexity and pricing model. Our rates run roughly $25 to $45 per agent hour for onshore U.S. agents, $8 to $18 nearshore and $6 to $14 offshore in the Philippines. Many programs also use per-appointment or per-sale pricing, or a hybrid with a lower hourly rate plus a performance bonus. Our [call center outsourcing cost guide](/blog/call-center-outsourcing-cost) breaks the full cost down.",
      },
      {
        q: "Is outbound calling legal under the TCPA?",
        a: "Yes, when it follows the rules. The TCPA, the Telemarketing Sales Rule and state mini-TCPA laws govern consent, calling hours, caller ID and do-not-call compliance. Marketing calls to cell phones using autodialers or prerecorded messages generally require prior express written consent. We scrub lists, honor opt-outs and record calls, but you should confirm your obligations with your own counsel.",
      },
      {
        q: "What is the difference between predictive and preview dialing?",
        a: "A predictive dialer calls several numbers per available agent and connects only answered calls, which maximizes talk time on large consumer lists. Preview dialing shows the agent the record first and lets them decide when to dial, which suits complex B2B accounts and warm follow-up. Progressive dialing sits in between, automatically dialing one number per available agent.",
      },
      {
        q: "How quickly can an outbound campaign launch?",
        a: "A typical outbound campaign launches in two to four weeks, depending on script complexity, licensing needs and integration work. Simple lead follow-up programs can move faster, while insurance or financial campaigns take longer because agents may need state licensing or carrier certification. We run a short pilot first so scaling decisions are based on real results.",
      },
    ],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    category: "sales",
    icon: "target",
    shortDescription:
      "Phone teams that call, qualify, book appointments and transfer live calls for US roofing, HVAC, home-services and mortgage companies, with a pilot available.",
    metaTitle: "Lead Generation Services: Roofing, HVAC, Lending",
    metaDescription:
      "Phone lead generation services for roofing, HVAC and mortgage companies: agents call, qualify, book and transfer. Quoted per agent hour; start with a pilot.",
    primaryKeyword: "lead generation services",
    secondaryKeywords: [
      "outsourced lead generation",
      "phone lead generation",
      "how much do lead generation services cost",
      "lead generation pricing",
      "are lead generation companies worth it",
      "pay per appointment",
      "pay per lead",
    ],
    h1: "Lead generation services for roofing, HVAC and mortgage companies",
    heroSubtitle:
      "Our agents call, qualify, book appointments and transfer live calls to your team. Onshore, nearshore or offshore, at Callbrisk's quoted $6-$45 per agent hour, with a pilot available.",
    intro: [
      "Lead generation services find people who may buy from you and turn them into sales conversations. Callbrisk's are phone-based and billed per agent hour, $6–$45 depending on team location (published ranges, not a quote): agents make and answer calls, qualify each prospect against your criteria, then book an appointment or transfer a live call to your team.",
      "If you only want a list of leads, this is the wrong purchase. What a phone program adds is a conversation before your own people spend their time. An estimator drives out, or a loan officer picks up, only after an agent has reached the prospect, confirmed what they asked for and checked them against your qualification criteria. Prospects who don't meet your criteria are not booked onto your calendar.",
      "Teams can be onshore, nearshore or offshore. Depending on your sale, a program can include scripts written for your offer, Do Not Call scrubbing and consent-record keeping, call recording, CRM or calendar integration, QA scoring and reporting.",
    ],
    benefits: [
      {
        title: "Pilot first",
        text: "Pilot programs are available, so you can see how your leads, scripts and calendar work with our team before you commit to a larger program.",
      },
      {
        title: "Prices published before you talk to us",
        text: "Callbrisk's quoted per-agent-hour ranges are public, so you can work out your cost per booked appointment before a sales call, not after one.",
      },
      {
        title: "Your choice of team location",
        text: "Pick an onshore, nearshore or offshore team to fit your budget and the people you call. Each location has its own quoted range.",
      },
      {
        title: "Criteria written before the first call",
        text: "Your team writes what a qualified prospect is before calling starts, and every booking or transfer is checked against it.",
      },
      {
        title: "Background-checked agents, reviewed access",
        text: "Agents are background-checked, and the systems that handle your data are covered by encryption and access reviews.",
      },
    ],
    included: [
      "Outbound calling for your program",
      "Inbound call handling",
      "Qualification against criteria you set",
      "Appointments booked on your team's calendar",
      "Live calls transferred to your team",
      "PCI DSS card payments when your program takes payments",
    ],
    process: [
      {
        title: "Agree what a qualified lead is",
        text: "You set the qualification criteria in writing: the jobs, loans and service areas you want, and what rules a prospect out. Agents qualify every call against that list.",
      },
      {
        title: "Write and approve the scripts",
        text: "A program can include scripts written for your offer. A program can also require your team to approve final scripts and required disclosures before any calls are made.",
      },
      {
        title: "Run a pilot",
        text: "Calls run on the scope, calling hours and team location agreed before the pilot starts, against the measures you set for the program.",
      },
      {
        title: "Decide whether to scale",
        text: "Work out your cost per booked appointment from the pilot's own numbers, compare it with what your leads cost now, then scale, change or stop.",
      },
    ],
    metrics: [
      "Contact rate on the leads we call",
      "Qualification rate by lead source",
      "Appointments booked",
      "Live calls transferred",
      "Cost per booked appointment",
      "Agent hours billed",
    ],
    benefitsTitle: "Why hire a phone team for lead generation?",
    processTitle: "How does a lead generation pilot run?",
    relatedIndustries: ["roofing", "hvac", "home-services"],
    relatedServices: [],
    faqs: [
      {
        q: "What is the difference between lead generation and lead qualification?",
        a: "Lead generation produces the contact: a form fill, an inbound call, a name on a list. Lead qualification decides whether that contact is worth your team's time, by checking it against your qualification criteria in a conversation. A Callbrisk program does the qualifying by phone, on inbound calls and on the calls our agents make, so your team spends its time on prospects who fit.",
      },
      {
        q: "Do you sell lead lists?",
        a: "No. Callbrisk runs calling programs billed per agent hour, not files of leads. If you want names and numbers to work yourself, a lead seller is the right vendor; put the vendor questions on our home-services page to them before you sign.",
      },
      {
        q: "What do we need to have ready before a pilot?",
        a: "Three things: your qualification criteria in writing (the jobs or loans you want, your service area, and what rules a prospect out), a list of your lead sources, and a rough count of the leads you get each month. The How it works page sets out each launch phase and what else we need from you.",
      },
      {
        q: "Who writes the scripts?",
        a: "A program can include scripts written for your offer, with the questions that test your qualification criteria built in. Whoever drafts them, nothing goes live until your team has signed off on the final wording, including any disclosures your counsel requires. If calls in the pilot show a question is confusing prospects, the script can be revised and approved again.",
      },
      {
        q: "Do you work outside roofing, HVAC and mortgage?",
        a: "Programs are built for US roofing companies, HVAC and other home-services companies, and mortgage lenders and brokers. If you sell a service to homeowners and book estimates or service calls by phone, the home-services page shows how a program fits. Outside those markets, ask through the contact form before you plan around us.",
      },
      {
        q: "How do I start a pilot?",
        a: "Use the contact form and tell us your vertical. We'll reply with a suggested program and its hourly range. From there, you agree the qualification criteria and can approve the scripts, and the pilot runs on the team location you choose.",
      },
    ],
    guide:
      "## What types of lead generation services are there, and where does a calling team fit?\n\nOutsourced lead generation means paying an outside company to produce sales conversations your own people would otherwise have to find. For a roofing, HVAC or mortgage business, the offers sort into three kinds: buying leads, buying appointments or calls, and hiring a calling team. What separates them is who picks up the phone, and when.\n\n| What you buy | What arrives | Pricing model | Who talks to the prospect first |\n|---|---|---|---|\n| Shared leads from a lead aggregator | A name, number and request that other buyers also receive | Pay per lead | Your team, racing the other buyers |\n| Exclusive leads | A name, number and request sold to you alone | Pay per lead | Your team |\n| Booked appointments or calls | A time on your calendar, or a caller put through to you | Pay per appointment or pay-per-call | The vendor's callers, then your team |\n| A calling team | Agents who answer your inbound calls and make outbound calls for your program | Per agent hour | The vendor's agents, who qualify, then book an appointment or transfer a live call |\n\nThe first two rows hand the conversation to you. A lead is a contact, not a customer: someone still has to reach the person, confirm what they asked for and decide whether the job or the loan fits. [The lead qualification process for phone leads](/blog/lead-qualification-process) sets out those checks call by call, from the knockout questions to the hand-off note. Rows three and four put that conversation before your team's time. Callbrisk works in the fourth row: a calling team billed per agent hour, so the qualifying conversation happens before your team's time is spent.\n\n## Inbound or outbound: which calls does a lead generation team make?\n\nA phone program can work in either direction, and most use both. The difference is who started the conversation, which changes the rules and what speed means.\n\n| Call type | Who started it | What the agent does | What decides results | Rules to check |\n|---|---|---|---|---|\n| Inbound | The prospect called your ad, listing or website number | Answers, qualifies against your criteria, books or transfers | How fast the phone is answered and whether a booking slot exists | Recording notices where your state requires them |\n| Outbound to inquiries | The prospect filled in a form or asked for a quote | Calls back, confirms the request, qualifies, books or transfers | How soon after the inquiry the first call happens | The inquiry window and the consent behind the lead |\n| Outbound to past customers | You did, through an earlier job or loan | Calls the list you approve about a new service, review or season | List hygiene and a reason to call that the customer will recognize | The established-business-relationship window and Do Not Call |\n\nAgents work the leads and lists you provide or approve. To see what a booked inquiry is worth before you start, run the numbers in the next section, or [ask about a pilot](/contact) with your own lead counts.\n\n## Are lead generation companies worth it?\n\nA phone lead generation program is worth it when three things are true: your team acts quickly on the booked appointments and live calls it produces, the margin on a closed job covers your cost per booked appointment, and the program is not your only source of work. If any one fails, the program is hard to make pay.\n\n### Work it out from your own numbers\n\nTwo formulas do most of the work:\n\n- **Cost per booked appointment** = hourly rate × hours billed ÷ appointments booked.\n- **What you pay today, on the same footing** = your cost per lead ÷ the share of those leads that become an estimate or a loan conversation.\n\n**Cost per closed job** is the number that decides whether a program pays: what you spent, divided by the jobs or loans that closed from it. A cheap appointment that never closes costs more than an expensive one that does.\n\n### Illustrative example, not client data\n\nInputs: a 40-hour pilot with an onshore team at the top of Callbrisk's quoted range, $45 per agent hour, and a close rate of one in four booked appointments. The close rate is a placeholder to show the arithmetic, not a result we expect or promise. M is your margin on one closed job.\n\n1. Pilot cost: 40 hours × $45 = $1,800.\n2. Cost per booked appointment: $1,800 ÷ A, where A is the appointments the pilot books (a placeholder, not an expected count).\n3. Break-even: the pilot pays for itself once the jobs it closes earn more than $1,800 in margin, which takes $1,800 ÷ M closed jobs.\n4. At one close in four, you need four times as many booked appointments: 4 × ($1,800 ÷ M).\n\nPut in your own margin for M and your own close rate. A large margin per job needs few closes to break even; a thin one needs many, so test it in a pilot before scaling.\n\n### Who should not hire a phone lead generation program\n\n- **You want a list, not a program.** If you want names and numbers to work yourself, buy leads from a lead seller and get its answers on exclusivity and consent in writing first (next section).\n- **Nobody can take the conversation.** Booked appointments need someone to run them, and a live transfer needs someone to answer.\n- **Your mortgage program needs agents to take applications and quote or negotiate loan terms.** Under the SAFE Act ([12 U.S.C. 5102](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap51-sec5102.htm) and 5103), someone who takes a residential mortgage loan application and offers or negotiates its terms for pay is a loan originator and must be licensed or registered; ask counsel about your state's law too. Our screeners collect information and transfer borrowers; they do not quote rates, negotiate terms or steer borrowers to a lender.\n- **You need guaranteed numbers.** Nobody knows appointment counts from leads not yet called. A pilot measures them.\n- **It would be your only source of work.** If the program pauses, so does your pipeline.\n\n## Exclusive or shared leads: what changes for a calling program?\n\nA **shared lead** is one person's request sold to several buyers. An **exclusive lead** is sold to one buyer only. The difference shows the moment the lead arrives: with a shared lead, every buyer who paid for it can dial the same homeowner or borrower, which turns the lead into a race to call first, and how fast your side calls matters more than the label. \"Exclusive\" means whatever the contract says it means, so get it in writing.\n\nFor contractors, [the five questions to put to any home improvement lead vendor](/industries/home-services) cover exclusivity, the consent record, bad-lead credits and who calls first. Mortgage leads raise their own consent checks, covered in our guide to [mortgage lead generation laws](/blog/mortgage-lead-generation-laws).\n\nThe one-to-one consent restriction in a 2023 FCC order is no longer in force. In [Insurance Marketing Coalition Ltd. v. FCC](https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf) (No. 24-10277, filed January 24, 2025), the Eleventh Circuit vacated that part of the order (Part III.D), writing that under the ordinary meaning of prior express consent, \"One-to-one consent is not required.\" The definition of prior express written consent in force today, [47 CFR 64.1200(f)(9)](https://www.ecfr.gov/current/title-47/section-64.1200), has no one-seller requirement. With no one-seller rule in force, whether a lead is shared is mostly a contract question; whether its consent record covers your company is a question for your counsel.\n\nWith Callbrisk, a program can include a written term that the leads and call records from your campaign go only to you. Ask for that in writing, as you would from anyone else.\n\n## How much do lead generation services cost: per agent hour, per lead, per appointment or retainer?\n\nEach pricing model moves risk to a different side of the table. The comparison below shows how the models compare, not market prices: it is our reading of where the risk sits in each, with no figures attached.\n\n| Model | You pay for | Who carries a no-answer or a no-show | What the contract must define |\n|---|---|---|---|\n| Per agent hour | Agent time, whether or not each call connects | You carry both: unanswered dials and missed appointments sit inside the hours you pay for | What counts as a billable hour, coverage hours, and the measures reported to you |\n| Per lead | Each lead delivered | The vendor carries no-answers before delivery; you carry every lead that never turns into a conversation | What \"qualified\" means, who else receives the lead, and how a bad lead is credited |\n| Per appointment | Each booked appointment | The vendor carries the calling time; a no-show falls on whichever side the contract names | What counts as a booked appointment, the no-show rule, and how disputes are settled |\n| Monthly retainer | A fixed monthly scope of work, usually set by an agency | You carry it: the fee is the same in a month with few results | What the fee buys each month, what is reported, and the minimum term |\n\nPer agent hour looks riskier on paper, because you pay for time rather than results. In exchange, if the contract requires the vendor to report them, you see contact rate, qualification rate by lead source and the hours behind each booked appointment, so you can calculate cost per booked appointment yourself. With per-lead and per-appointment pricing, the definitions in the right-hand column decide whether you are paying for a conversation or for a name.\n\nCallbrisk's published prices are per agent hour. The quoted ranges are:\n\n- Onshore: $25-$45\n- Nearshore: $8-$18\n- Offshore: $6-$14\n\nThese are our quoted ranges, not a quote. Your rate depends on location, language, script complexity, regulation, coverage hours and whether agents are dedicated or shared. As an example, 40 agent hours comes to $1,000-$1,800 onshore, $320-$720 nearshore or $240-$560 offshore. For the detail, see [Callbrisk's per-agent-hour ranges and what changes them](/pricing).\n\nSome programs use per-appointment, per-transfer or hybrid pricing; ask whether it fits yours. For mortgage programs, Callbrisk quotes per agent hour.\n\n### One agent for a month, and what others charge\n\nFor one dedicated agent at 40 hours a week for four weeks (160 hours), the quoted ranges come to $4,000-$7,200 onshore, $1,280-$2,880 nearshore and $960-$2,240 offshore, before any setup fee. That is arithmetic on the ranges, not a quote.\n\nPricing data that lead generation agencies shared with DesignRush puts home-services leads at $35 to $300 each and cold-calling leads at $100 to $2,000, with monthly retainers of $1,000 to $10,000 and setup fees of $1,000 to $5,000 ([DesignRush pricing guide](https://www.designrush.com/agency/digital-marketing/lead-generation/pricing), read 8 Dec 2026). Those are agency-reported ranges, and a \"lead\" in them is not the same unit as a booked appointment, so convert any quote to cost per booked appointment before comparing.\n\n### Questions to ask any lead generation company\n\n1. What exactly counts as a qualified lead or a booked appointment, in writing?\n2. How is a billable hour, lead or appointment counted, and how are disputes settled?\n3. Who keeps the call recordings, scripts and lead data when the program ends?\n4. Which numbers will you report each week: contacts, qualified leads, bookings and rejections?\n5. Can the work start as a pilot, and what decides whether it scales?\n\nSelling to businesses rather than homeowners? See [B2B lead generation services](/services/b2b-lead-generation) and [B2B appointment setting](/services/b2b-appointment-setting).\n\n## Which calling rules shape a phone lead program?\n\nFederal rules decide when a program may call, whom it may call and what consent some calls need.\n\n- **Calling hours.** The FTC's Telemarketing Sales Rule, [16 CFR 310.4(c)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4), makes it an abusive practice, without the person's prior consent, for a telemarketer to call \"a person's residence at any time other than between 8:00 a.m. and 9:00 p.m. local time at the called person's location.\" The FCC's rule, [47 CFR 64.1200(c)(1)](https://www.ecfr.gov/current/title-47/section-64.1200), bars telephone solicitation to a residential subscriber \"before the hour of 8 a.m. or after 9 p.m. (local time at the called party's location).\"\n- **The National Do Not Call Registry.** Under 47 CFR 64.1200(c)(2), no telephone solicitation may go to a residential subscriber whose number is on the national do-not-call registry. Its safe harbor for calls made in error requires, among other things, a registry version \"obtained from the administrator of the registry no more than 31 days prior to the date any call is made.\"\n- **Prior express written consent.** [47 CFR 64.1200(f)(9)](https://www.ecfr.gov/current/title-47/section-64.1200) defines it as \"an agreement, in writing, bearing the signature of the person called that clearly authorizes the seller to deliver or cause to be delivered to the person called advertisements or telemarketing messages using an automatic telephone dialing system or an artificial or prerecorded voice,\" plus the number it covers. It is required for telemarketing calls to a mobile number made with an autodialer or an artificial or prerecorded voice (64.1200(a)(2)), and for artificial or prerecorded voice telemarketing calls to a residential line (64.1200(a)(3)). The consent record is your proof that the agreement exists.\n- **What counts as an autodialer.** In [Facebook, Inc. v. Duguid](https://www.supremecourt.gov/opinions/20pdf/19-511_p86b.pdf) (No. 19-511, decided April 1, 2021), the Supreme Court held that a device \"must have the capacity either to store a telephone number using a random or sequential number generator, or to produce a telephone number using a random or sequential number generator\" to qualify. The FCC's definition in 64.1200(f)(2) uses the same random-or-sequential test. The calling-hour and Do Not Call rules apply whatever equipment is used.\n- **State laws.** Have your counsel check the telemarketing laws of each state you call into, as well as these federal rules.\n\nThis is what the rules say, not legal advice; have your counsel review scripts, consent language and lead sources. For the controls a program can run, see [how our programs can handle consent records and Do Not Call](/compliance).\n\n## Which lead generation program fits your business?\n\nIf you run a roofing company, start with [roofing lead generation](/industries/roofing): how a program fits storm and retail work, which questions qualify a homeowner, and how inspections get booked. Fit turns on whether your crews can run an inspection within the window the homeowner asked for.\n\nHeating and cooling contractors should read [HVAC lead generation](/industries/hvac), which covers seasonal swings in demand and the difference between booking a service call and a replacement estimate. Fit turns on whether you have technicians or comfort advisors free to take what gets booked in your busy months.\n\nLenders and brokers should read [the laws that govern mortgage lead deals and calls](/blog/mortgage-lead-generation-laws); for where the leads come from, see [where loan officers get mortgage leads and the permission each gives](/blog/how-to-generate-mortgage-leads). Fit turns on whether a licensed loan officer is free to take a transferred borrower while the call is live.\n\nIf you sell another service to homeowners, the home-services page covers other trades. Fit turns on whether your jobs are booked as an in-home estimate or a service visit that someone on your team can run.\n\nIf what you need is a calendar of booked meetings rather than qualified calls, compare [appointment setting services priced per hour or per appointment](/services/appointment-setting).\n\nWhichever page fits, you can start with a pilot program whose scope is agreed before any calls are made. The How it works page sets out each phase and what we need from you. When you are ready, [ask about a pilot](/contact).",
  },
  {
    slug: "lead-qualification",
    name: "Lead Qualification",
    category: "sales",
    icon: "filter",
    shortDescription:
      "Agents call your inbound and purchased leads quickly, confirm fit against your criteria and pass only sales-ready prospects to your closers.",
    metaTitle: "Lead Qualification Services for Sales Teams",
    metaDescription:
      "Lead qualification services that call every lead fast, confirm need, budget and timing, and route sales-ready prospects to your closers. Stop wasting rep time.",
    primaryKeyword: "lead qualification services",
    secondaryKeywords: [
      "lead qualification process",
      "outsourced lead qualification",
      "BANT qualification",
      "sales qualified leads",
      "lead scoring",
    ],
    h1: "Lead Qualification Services That Protect Your Closers' Time",
    heroSubtitle:
      "Our agents work your raw lead flow, separate real buyers from tire kickers, and send your sales team only the conversations worth having.",
    intro: [
      "Lead qualification services screen raw leads by phone to confirm that each prospect matches your buying criteria before a salesperson spends time on them. Agents verify contact details, need, budget, authority and timeline, then route qualified leads to closers, nurture the not-yet-ready, and disqualify the rest with a recorded reason.",
      "Most sales teams buy or generate more leads than their closers can call quickly, so good prospects go cold while reps chase bad numbers. A dedicated qualification layer fixes that. Our agents call new leads immediately, make repeated attempts on a set cadence, and apply the same lead qualification process every time instead of relying on each rep's judgment.",
      "We adapt the framework to your sale: BANT qualification for B2B, eligibility and coverage questions for insurance, credit and property details for lending, or roof age and homeownership for home improvement. Sales qualified leads can be warm transferred, booked onto a calendar or posted to your CRM with full notes and a lead score. A qualification desk can be billed per agent hour ($25–$45 onshore, $8–$18 nearshore, $6–$14 offshore), per qualified lead, or as a lower hourly base with a per-lead bonus; [compare the billing models and what each one counts](/pricing) before you choose.",
    ],
    benefits: [
      {
        title: "Speed to lead",
        text: "New leads are called as soon as they arrive, with a multi-attempt cadence across days and times so fewer prospects slip away uncontacted.",
      },
      {
        title: "Consistent criteria",
        text: "Every lead is measured against the same written qualification rubric, which makes pipeline forecasts more reliable and disputes with lead vendors easier to settle.",
      },
      {
        title: "Higher closer productivity",
        text: "Your licensed or senior reps spend their hours on qualified conversations instead of dialing disconnected numbers and unqualified inquiries.",
      },
      {
        title: "Better vendor accountability",
        text: "Disposition data by source shows which lead vendors deliver real buyers, giving you evidence for returns and budget shifts.",
      },
      {
        title: "Clean CRM data",
        text: "Agents correct contact details, add notes and set lead status, so marketing and sales work from accurate records.",
      },
    ],
    included: [
      "Qualification framework and lead scoring rubric design",
      "Immediate first call on new leads plus a multi-day attempt cadence",
      "SMS and email touchpoints where consent allows",
      "Warm transfer, calendar booking or CRM handoff options",
      "Disposition codes and disqualification reasons for every lead",
      "Lead source quality reporting",
      "Nurture list management for not-yet-ready prospects",
    ],
    process: [
      {
        title: "Map your sales criteria",
        text: "We interview your top closers and review won and lost deals to turn what they know into a written rubric of must-have and nice-to-have qualifiers.",
      },
      {
        title: "Configure routing",
        text: "We connect your lead sources and CRM, define dispositions, and decide which qualified leads get transferred live, booked or posted.",
      },
      {
        title: "Qualify at speed",
        text: "Agents call new leads right away, follow the attempt cadence and score each conversation against the rubric.",
      },
      {
        title: "Close the loop",
        text: "Closer feedback and sales outcomes feed back into the rubric each week, so qualification gets sharper over time.",
      },
    ],
    metrics: [
      "Speed to first contact attempt",
      "Contact rate within the attempt cadence",
      "Qualification rate by lead source",
      "Sales acceptance rate of qualified leads",
      "Qualified-lead-to-close rate",
      "Cost per sales-qualified lead",
    ],
    relatedIndustries: [
      "solar",
      "life-insurance",
      "b2b-technology",
    ],
    relatedServices: [
      "lead-generation",
      "live-transfers",
      "appointment-setting",
    ],
    faqs: [
      {
        q: "What is the lead qualification process?",
        a: "The lead qualification process confirms whether a lead is a real, reachable prospect who fits what you sell. It typically starts with contact verification, then checks need, budget or eligibility, decision authority and timeline. Qualified leads go to sales, leads that are interested but not ready go into nurture, and disqualified leads are closed out with a documented reason.",
      },
      {
        q: "What is BANT lead qualification?",
        a: "BANT stands for budget, authority, need and timeline. It is a classic B2B framework for deciding whether a prospect can and will buy soon. Many teams now adapt it, putting need first or adding fit criteria such as company size or current solution. We tailor the questions to your sale rather than applying the acronym rigidly.",
      },
      {
        q: "Why outsource lead qualification instead of letting sales reps do it?",
        a: "Closers are your most expensive talent, and qualification is high-volume, repetitive work. Outsourced lead qualification lets a dedicated team call every lead quickly and consistently, while your reps spend their time on conversations with real buyers. It also produces cleaner data on which lead sources perform, because every lead gets the same treatment and disposition codes.",
      },
      {
        q: "How fast should new leads be called?",
        a: "As fast as possible. Inbound and purchased leads lose intent quickly, and prospects who filled out several forms will often speak with whoever calls first. We aim to attempt contact within minutes of a lead arriving during calling hours, then follow a multi-day cadence that varies call times. Calling-hour and consent rules still apply to every attempt.",
      },
      {
        q: "What is the difference between a marketing qualified lead and a sales qualified lead?",
        a: "A marketing qualified lead has shown interest, such as downloading content or filling out a form, but has not been vetted. A sales qualified lead has been contacted and confirmed to meet your criteria for need, fit and timing. Our agents turn marketing qualified leads into sales qualified leads, or disqualify them, through a live conversation.",
      },
    ],
  },
  {
    slug: "appointment-setting",
    name: "Appointment Setting",
    category: "sales",
    icon: "calendar-check",
    shortDescription:
      "Trained appointment setters book qualified sales meetings directly on your reps' calendars, with confirmations and reminders that protect show rates.",
    metaTitle: "Appointment Setting Services for Sales Teams",
    metaDescription:
      "Appointment setting services that book qualified prospects on your reps' calendars, with confirmations and reminders to cut no-shows. Pay per appointment.",
    primaryKeyword: "appointment setting services",
    secondaryKeywords: [
      "appointment setting company",
      "outsourced appointment setting",
      "appointment setters",
      "sales appointment setting",
      "in-home appointment setting",
    ],
    h1: "Appointment Setting Services That Fill Your Calendar With Qualified Meetings",
    heroSubtitle:
      "From B2B discovery calls to in-home estimates, our appointment setters qualify, book and confirm meetings so your closers only show up to sell.",
    benefitsTitle: "What do appointment setting services give your sales team?",
    processTitle: "How does an appointment setting program start?",
    intro: [
      "Appointment setting services are outsourced teams that contact prospects, confirm they qualify and book meetings straight onto your salespeople's calendars, then confirm and remind so the meetings happen. Callbrisk prices appointment setting per agent hour ($25–$45 onshore, $8–$18 nearshore, $6–$14 offshore) or per qualified appointment under criteria agreed in writing.",
      "B2B appointment setting and consumer appointment setting look different on the phone. B2B setters navigate gatekeepers, research accounts and book video discovery calls with decision makers. Consumer setters handle in-home appointment setting for estimates, consultations or showroom visits and must confirm homeownership, the service address and that every decision maker can attend before the slot is locked.",
      "In both cases, sales appointment setting only creates value if the meeting actually happens. We send calendar invites, confirmation texts or emails where consent allows, and reminder calls before the meeting, then reschedule no-shows quickly. Outsourced appointment setting can be priced per agent hour or per qualified appointment, with clear written criteria for what counts as billable.",
    ],
    benefits: [
      {
        title: "Calendars, not spreadsheets",
        text: "Setters book directly into your reps' calendars or scheduling tool with territory and availability rules, so there is no manual handoff.",
      },
      {
        title: "Qualified before booked",
        text: "Each appointment meets written criteria, such as decision-maker role or homeownership, so closers are not driving to unqualified prospects.",
      },
      {
        title: "Show-rate protection",
        text: "Confirmation and reminder touchpoints, plus quick rescheduling of no-shows, protect the value of every booked slot.",
      },
      {
        title: "Detailed meeting notes",
        text: "Reps receive context on pain points, current provider, budget signals and objections raised, so the first meeting starts informed.",
      },
      {
        title: "Predictable pipeline",
        text: "A steady weekly appointment volume makes it easier to plan rep capacity, territory coverage and revenue forecasts.",
      },
    ],
    included: [
      "Dedicated appointment setters trained on your offer",
      "Account and contact research for B2B campaigns",
      "Calendar integration with territory, time zone and capacity rules",
      "Written qualification criteria for billable appointments",
      "Confirmation messages and reminder calls before each meeting",
      "No-show rescheduling and cancellation recovery",
      "Pre-meeting notes posted to your CRM",
      "Weekly reporting on set, held and closed appointments",
    ],
    process: [
      {
        title: "Define a qualified appointment",
        text: "We agree on the criteria, meeting type, length and calendar rules that make an appointment billable and useful to your closers.",
      },
      {
        title: "Load lists and messaging",
        text: "We load and clean the lists or leads you supply or approve, write talk tracks for each persona and connect your calendar and CRM.",
      },
      {
        title: "Book and confirm",
        text: "Setters reach prospects, qualify them, book the slot, send confirmations and run reminder calls before each meeting.",
      },
      {
        title: "Optimize toward held meetings",
        text: "We review show rates and closer feedback weekly, adjusting targeting and qualification so more booked meetings turn into real opportunities.",
      },
    ],
    metrics: [
      "Appointments set per agent hour",
      "Show rate (held vs. booked)",
      "Cost per held appointment",
      "Appointment-to-opportunity rate",
      "Reschedule recovery rate",
      "Close rate on held appointments",
    ],
    relatedIndustries: [
      "b2b-technology",
      "solar",
      "roofing",
      "walk-in-tubs",
      "cabinet-refacing",
      "legal",
    ],
    relatedServices: [
      "b2b-appointment-setting",
      "lead-qualification",
      "cold-calling",
    ],
    faqs: [
      {
        q: "What is B2B appointment setting?",
        a: "B2B appointment setting is the process of booking sales meetings between your account executives and qualified decision makers at target companies. Setters research accounts, get past gatekeepers, confirm fit and book a discovery or demo call on your calendar. It is common for SaaS, IT services, professional services and any business with a considered, multi-stakeholder sale.",
      },
      {
        q: "How much do appointment setting services cost?",
        a: "Most providers price appointment setting per agent hour, per qualified appointment or a hybrid. Per-appointment pricing varies widely by industry and difficulty, since a C-level B2B meeting is much harder to book than a home improvement estimate. Hourly pricing follows typical market ranges of roughly $25 to $45 onshore, $8 to $18 nearshore and $6 to $14 offshore. Our [appointment setting cost guide](/blog/appointment-setting-cost) goes into more detail.",
      },
      {
        q: "How do you reduce appointment no-shows?",
        a: "No-shows drop when the prospect is genuinely qualified, understands why the meeting matters and is reminded. We confirm the time and purpose on the call, send a calendar invite or confirmation message where consent allows, and make a reminder call before the meeting. If someone misses, we contact them quickly to reschedule rather than letting the opportunity go cold.",
      },
      {
        q: "What is the difference between appointment setting and lead generation?",
        a: "Lead generation delivers contact details of interested prospects, and your team still has to reach and qualify them. Appointment setting goes further: the prospect has already been contacted, qualified and committed to a specific meeting time with your rep. Appointments cost more per unit than raw leads, but they remove the follow-up work from your sales team.",
      },
      {
        q: "Can appointment setters book in-home sales appointments?",
        a: "Yes. For home improvement, solar, roofing and similar offers, setters confirm homeownership, the property address, project scope and whether all decision makers will be present, then book an estimate window that fits the rep's route. Requiring every decision maker at the appointment is a common practice for protecting close rates on in-home sales.",
      },
    ],
  },
  b2bAppointmentSetting,
  {
    slug: "live-transfers",
    name: "Live Transfers",
    category: "sales",
    icon: "phone-forwarded",
    shortDescription:
      "Pre-qualified prospects transferred live to your licensed agents or closers, with a warm introduction, verified details and billing tied to call duration.",
    metaTitle: "Live Transfer Leads, Warm and Verified by Phone",
    metaDescription:
      "Live transfer leads qualified by our agents and warm transferred to your closers in real time. Verified details, recorded consent and duration-based billing.",
    primaryKeyword: "live transfer leads",
    secondaryKeywords: [
      "warm transfer leads",
      "live transfer calls",
      "warm transfers",
      "cold transfers",
      "billable call duration",
      "insurance live transfers",
    ],
    h1: "Live Transfer Leads Delivered to Your Closers in Real Time",
    heroSubtitle:
      "Our agents qualify prospects on the phone, then connect them to your sales floor with a warm introduction, so your team picks up a buyer who is already engaged.",
    intro: [
      "Live transfer leads are prospects who have been contacted and qualified by a calling agent, then connected by phone to your sales team during the same call. Callbrisk bills transfers that pass a billable duration agreed in writing, or runs the program per agent hour at published rates, so your closer picks up a live, verified prospect instead of a name to chase.",
      "There are two transfer styles. In a warm transfer, our agent stays on the line, introduces the prospect, shares what was verified and then drops off. In a cold transfer, the call is routed straight into your queue without an introduction. Warm transfer leads cost more than cold transfers, but they give your closer context and give the prospect a smoother handoff.",
      "Live transfer calls are usually billed on billable call duration: a transfer counts once the connected call passes a threshold agreed per campaign. We verify each transfer with call recordings and dialer logs so both sides can audit what was billed, and we only transfer when your queue has an agent available to answer.",
    ],
    benefits: [
      {
        title: "Closers only talk to engaged prospects",
        text: "Your licensed agents skip dialing, voicemail and gatekeepers and spend their time presenting and closing.",
      },
      {
        title: "Context before hello",
        text: "With warm transfers, our agent introduces the prospect and summarizes verified details, so your closer does not repeat basic questions.",
      },
      {
        title: "Transfer verification",
        text: "Every transfer is logged with a recording, timestamp and connected duration, giving you an auditable record for billing and quality.",
      },
      {
        title: "Capacity-aware routing",
        text: "We monitor your queue or agent availability and pause transfers when nobody can pick up, which prevents dropped calls and wasted prospects.",
      },
      {
        title: "Compliance-minded scripting",
        text: "Scripts include consent capture and required disclosures, and insurance live transfers for Medicare follow CMS TPMO rules such as the required disclaimer and call recording.",
      },
    ],
    included: [
      "Qualification script built around your eligibility rules",
      "Warm or cold transfer configuration per campaign",
      "Real-time queue or agent availability checks before each transfer",
      "Call recordings of both the qualification and the transfer",
      "Billable duration tracking and transfer verification logs",
      "Consent capture and disclosure language in every script",
      "Hours-of-operation and concurrency caps matched to your floor",
      "Daily transfer reports with disposition and duration data",
    ],
    process: [
      {
        title: "Set buyer rules",
        text: "We agree on qualifiers, states or ZIP codes, hours, daily caps, concurrency limits and the billable call duration threshold.",
      },
      {
        title: "Connect your floor",
        text: "We set up the transfer number or SIP routing, test ring groups and confirm how your agents receive the warm introduction.",
      },
      {
        title: "Qualify and transfer",
        text: "Our agents verify each prospect, read required disclosures and transfer only when a closer is available to answer.",
      },
      {
        title: "Verify and reconcile",
        text: "Transfers are reconciled daily against recordings and call logs, and short or disputed calls are reviewed together before billing.",
      },
    ],
    metrics: [
      "Transfers delivered per hour and per day",
      "Billable transfer rate (calls passing the duration threshold)",
      "Average connected call duration",
      "Transfer-to-sale or transfer-to-application rate",
      "Cost per billable transfer",
      "Dropped or unanswered transfer rate",
    ],
    relatedIndustries: [
      "final-expense",
      "auto-insurance",
      "aca-health-insurance",
      "tax-resolution",
      "solar",
    ],
    relatedServices: ["pay-per-call", "lead-qualification", "lead-generation"],
    faqs: [
      {
        q: "What is a warm transfer vs. a cold transfer?",
        a: "In a warm transfer, the qualifying agent stays on the line, introduces the prospect to your closer and shares the verified details before leaving the call. In a cold transfer, the prospect is routed directly into your queue with no introduction. Warm transfers usually cost more but tend to reduce early hang-ups and repeated questions.",
      },
      {
        q: "How are live transfer leads billed?",
        a: "Most live transfer programs bill per transfer that reaches a minimum connected duration, called the billable call duration. Calls that disconnect before the threshold are not billed. The threshold, price, hours, caps and return rules are set in writing before launch, and each transfer is backed by a recording and call log so either side can verify it.",
      },
      {
        q: "What is a good billable call duration for live transfers?",
        a: "It depends on the vertical and how long your agents need to confirm a real conversation. Many programs set thresholds between 60 and 120 seconds, with longer thresholds for complex products such as Medicare or debt relief. The right number is long enough to filter out hang-ups and wrong numbers, but short enough to be fair to the qualifying agent.",
      },
      {
        q: "Are live transfer leads exclusive?",
        a: "Our live transfers are exclusive: each prospect is connected to one buyer on one call. That is different from some lead marketplaces that ping several buyers or resell the same consumer later. Exclusive transfers cost more than shared data, but your closer is the only company speaking with that prospect at that moment.",
      },
      {
        q: "Which industries use live transfer leads the most?",
        a: "Live transfers are most common in insurance, including Medicare, final expense, ACA and auto, and in financial products such as debt settlement, tax resolution and mortgage. Home services like solar also use them. These industries share a phone-based sale, licensed or specialized closers, and a high value per customer that justifies paying for a qualified live conversation.",
      },
    ],
  },
  {
    slug: "pay-per-call",
    name: "Pay-Per-Call",
    category: "sales",
    icon: "badge-dollar",
    shortDescription:
      "Performance-based inbound call campaigns where you pay only for qualified calls that meet your duration, geography and hours rules, tracked end to end.",
    metaTitle: "Pay Per Call Leads and Inbound Call Campaigns",
    metaDescription:
      "Pay per call campaigns that send qualified inbound calls to your sales floor, with billable duration rules, call tracking and caps you control. Start small.",
    primaryKeyword: "pay per call",
    secondaryKeywords: [
      "pay per call leads",
      "pay per call campaigns",
      "call tracking",
      "inbound calls",
      "call buyers",
      "pay per call publishers",
    ],
    h1: "Pay Per Call Leads: Qualified Inbound Calls, Billed on Results",
    heroSubtitle:
      "We generate and route inbound calls from consumers who are ready to talk, and you pay only for calls that meet the rules you set.",
    intro: [
      "Pay per call is a performance marketing model in which a business pays for each qualified inbound phone call rather than for clicks or form leads. A call qualifies when it meets agreed rules: minimum duration, approved geography, accepted hours and a non-duplicate caller. Callbrisk answers and screens campaign calls billed per qualifying call or per agent hour.",
      "The model has two sides. Call buyers are the businesses that answer and pay for calls, such as insurance agencies, law firms or home service companies. Pay per call publishers are the marketers that generate calls through search, social, TV, direct mail or call centers. Call tracking software sits between them, assigning numbers, routing calls in real time and recording whether each call converted.",
      "Callbrisk works both sides of a call program: we supply inbound calls, and we answer and qualify the calls your own campaigns produce. For buyers, we run pay per call campaigns that generate pay per call leads through compliant media and live agent screening, then route callers to your floor. Publishers can also send traffic to our agents for qualification before transfer. Every call carries tracking data on source, duration and caller ID, so billing questions are settled by data instead of debate.",
    ],
    benefits: [
      {
        title: "Pay for conversations, not clicks",
        text: "Your budget goes toward callers who stayed on the line past the billable threshold, not ad impressions or form fills that never answer.",
      },
      {
        title: "Rules you control",
        text: "Set billable duration, states, hours, daily and hourly caps, concurrency limits and duplicate windows for each campaign.",
      },
      {
        title: "Full call tracking",
        text: "Each call is logged with source, tracking number, caller ID, duration and recording, so you can audit quality and attribution.",
      },
      {
        title: "Pre-call filtering",
        text: "IVR prompts or live agent screening weed out wrong numbers, existing customers and unqualified callers before they reach your floor.",
      },
      {
        title: "Fast feedback loops",
        text: "Conversion data posted back from your CRM shows which sources produce sales, so traffic shifts toward the calls that pay off.",
      },
    ],
    included: [
      "Campaign setup with billable duration and buffer rules",
      "Dedicated tracking numbers per source and campaign",
      "IVR or live agent pre-qualification",
      "Real-time routing with caps, hours and concurrency controls",
      "Call recording and searchable call logs",
      "Duplicate caller filtering within an agreed window",
      "Conversion postback from your CRM for optimization",
      "Daily billing reconciliation and dispute review",
    ],
    process: [
      {
        title: "Define the billable call",
        text: "We set the call duration threshold, approved states, hours, caps, duplicate window and any must-ask qualifiers for your vertical.",
      },
      {
        title: "Set up tracking and routing",
        text: "We provision tracking numbers, connect routing to your sales floor or ring group, and test recordings, IVR paths and failover.",
      },
      {
        title: "Launch traffic",
        text: "Calls start on a capped test budget from vetted sources, and we review recordings for quality, compliance and caller intent.",
      },
      {
        title: "Scale what converts",
        text: "Using your conversion postbacks, we raise caps on sources that produce sales and pause sources that only produce billable minutes.",
      },
    ],
    metrics: [
      "Billable call rate",
      "Average call duration",
      "Cost per billable call",
      "Call-to-sale conversion rate",
      "Duplicate and invalid call rate",
      "Revenue per call by source",
    ],
    relatedIndustries: [
      "final-expense",
      "auto-insurance",
      "legal",
      "home-services",
      "tax-resolution",
    ],
    relatedServices: [
      "live-transfers",
      "inbound-call-center",
      "lead-generation",
    ],
    faqs: [
      {
        q: "How does pay per call work?",
        a: "A publisher generates inbound calls through ads, content or outbound qualification and sends them to a tracking number. Call tracking software routes each call to a buyer based on rules such as location, time and capacity. If the call meets the billable criteria, usually a minimum duration, the buyer pays the agreed rate. Calls that fall short are not billed. For the longer version, see [what pay per call is and how buyers are billed](/blog/what-is-pay-per-call).",
      },
      {
        q: "What is a call duration threshold in pay per call?",
        a: "The call duration threshold, also called the buffer, is the minimum length a call must reach before it becomes billable. Thresholds commonly range from about 60 to 120 seconds and can be longer for complex products. The timer is typically measured from the moment the buyer's line connects. A well-chosen threshold filters out misdials and hang-ups without penalizing quick sales.",
      },
      {
        q: "Are pay per call leads better than web leads?",
        a: "They serve different needs. Pay per call leads arrive as live conversations with consumers who chose to call, which often means higher intent and faster sales cycles. Web leads are cheaper per unit and easier to scale, but they must be contacted, and many never answer. Businesses with phone-based sales teams often use both, weighted by cost per sale.",
      },
      {
        q: "What industries use pay per call the most?",
        a: "Pay per call is most established in insurance, legal services, home services, financial services and travel. These industries sell high-value products over the phone and benefit from talking with consumers at the moment of need, such as after an accident, a home emergency or an insurance renewal notice. Any business with a sales or intake team can buy calls.",
      },
      {
        q: "What is the difference between a pay per call buyer and publisher?",
        a: "A buyer is the business that answers and pays for calls, such as an insurance agency or law firm. A publisher is the marketer that generates calls through media, content or a call center. Networks and platforms often sit in between, managing tracking, routing and payouts. We work with buyers directly and can also qualify publisher traffic before transfer.",
      },
      {
        q: "Is pay per call TCPA compliant?",
        a: "Inbound calls initiated by the consumer generally carry lower TCPA risk than outbound dialing, but compliance still matters. Ads must be truthful, any outbound component needs proper consent, and regulated verticals carry their own rules, such as CMS TPMO requirements for Medicare. We review traffic sources and record calls, and buyers should confirm requirements with their own counsel.",
      },
    ],
  },
  {
    slug: "telesales",
    name: "Telesales",
    category: "sales",
    icon: "megaphone",
    shortDescription:
      "Outsourced telesales teams that sell, renew and upgrade over the phone, with compliant scripts, verification recordings and payment handling built in.",
    metaTitle: "Outsourced Telesales Teams That Close by Phone",
    metaDescription:
      "Outsourced telesales teams that close, renew and upgrade customers by phone, with TSR-aware scripts, sale verification and PCI DSS-aligned payments.",
    primaryKeyword: "telesales outsourcing",
    secondaryKeywords: [
      "outsourced telesales",
      "phone sales outsourcing",
      "sales verification calls",
      "outbound telesales",
      "inbound telesales",
    ],
    h1: "Outsourced Telesales Teams That Close on the Call",
    heroSubtitle:
      "Our telesales agents sell your product start to finish over the phone, from pitch and objection handling to verification, payment and order entry.",
    intro: [
      "Telesales outsourcing means hiring an outside team whose agents sell by phone and close on the call: they present the offer, handle objections, take the order or payment and complete any required verification. Callbrisk runs telesales teams per agent hour ($25–$45 onshore, $8–$18 nearshore, $6–$14 offshore) or as a hybrid with a per-sale bonus.",
      "Outsourced telemarketing works best for offers that can be explained and closed in one or two conversations, such as subscriptions, memberships, warranties, donations, media, utilities and add-on products. Our agents follow your pitch but are trained to listen, ask questions and adapt, because people hang up quickly on reps who sound like they are reading.",
      "Phone sales are regulated, and any telemarketing company you hire should build compliance into the call flow rather than leave it to agents. Our scripts include the Telemarketing Sales Rule's required prompt disclosures, express verifiable authorization for payments where the rule requires it, and recorded confirmation of material terms. Card details are taken with PCI DSS-aligned controls such as pause-and-resume recording or secure keypad entry.",
    ],
    benefits: [
      {
        title: "Full-cycle phone sales",
        text: "Agents take a prospect from first hello to completed order, including payment capture and order entry in your system.",
      },
      {
        title: "Inbound and outbound coverage",
        text: "The same team can run outbound telesales campaigns and handle inbound telesales from ads, catalogs or renewal notices.",
      },
      {
        title: "Built-in verification",
        text: "Recorded verification of key terms and, where needed, third-party verification helps reduce cancellations, chargebacks and disputes.",
      },
      {
        title: "Secure payment handling",
        text: "PCI DSS-aligned call flows keep card numbers out of recordings and limit who can see payment data.",
      },
      {
        title: "Quality-aligned incentives",
        text: "Agent incentive plans can be tied to verified, non-cancelled sales, so the team is rewarded for sales that stick rather than raw volume.",
      },
    ],
    included: [
      "Sales script and rebuttal library tailored to your offer",
      "Outbound telesales and inbound sales line coverage",
      "TSR disclosure prompts and recorded confirmation of terms",
      "Third-party verification where required",
      "PCI DSS-aligned payment capture",
      "Order entry into your CRM, billing or ecommerce platform",
      "Cancellation and chargeback tracking by agent",
      "Daily sales, conversion and revenue reporting",
    ],
    process: [
      {
        title: "Offer and pitch review",
        text: "We study your product, pricing, current scripts and recorded calls to identify the strongest pitch and the most common objections.",
      },
      {
        title: "Script, compliance and systems",
        text: "We finalize scripts with required disclosures, set up payment and order entry flows, and configure verification steps.",
      },
      {
        title: "Train and certify agents",
        text: "Agents complete product training and role plays, and each must pass a certification call before taking live calls on your program.",
      },
      {
        title: "Coach to revenue",
        text: "QA reviews calls daily, top-performer techniques are shared across the team, and offers or scripts are tested against sales per hour.",
      },
    ],
    metrics: [
      "Sales per agent hour",
      "Conversion rate per contact",
      "Average order value",
      "Cancellation and chargeback rate",
      "Revenue per call",
      "QA and disclosure compliance score",
    ],
    relatedIndustries: [
      "home-warranty",
      "home-security",
      "nonprofit",
      "retail-ecommerce",
      "final-expense",
      "auto-insurance",
    ],
    relatedServices: [
      "telemarketing",
      "outbound-call-center",
      "upselling-cross-selling",
    ],
    faqs: [
      {
        q: "What is the difference between telemarketing and telesales?",
        a: "The terms overlap. Telemarketing is the broader umbrella of marketing by phone, including surveys, lead generation and appointment setting. Telesales refers specifically to selling and closing over the phone. A telesales outsourcing program measures success by completed sales and revenue, while many telemarketing programs measure leads or appointments that a separate team will close.",
      },
      {
        q: "How much do outsourced telemarketing services cost?",
        a: "Telemarketing is usually priced per agent hour, per sale or a hybrid. Our rates run roughly $25 to $45 per agent hour onshore, $8 to $18 nearshore and $6 to $14 offshore. Commission-only arrangements exist but are less common for complex offers. The right model depends on your margins, sales cycle and how predictable conversion rates are.",
      },
      {
        q: "Is telemarketing still effective?",
        a: "Telemarketing remains effective for offers that benefit from a conversation, such as subscriptions, insurance, warranties, donations and B2B services. It works best with targeted, consented lists, skilled agents and a clear offer. Effectiveness drops quickly with poor data or aggressive scripts, which is why list quality and compliance have become as important as the pitch itself.",
      },
      {
        q: "What rules apply to telemarketing calls?",
        a: "Key U.S. rules include the Telephone Consumer Protection Act, the FTC's Telemarketing Sales Rule, the National Do Not Call Registry and state telemarketing laws, some of which require registration or set stricter calling hours. Rules cover consent, disclosures, calling times, caller ID and payment authorization. We build these into scripts and systems, but this is not legal advice.",
      },
      {
        q: "Can telesales agents take payments over the phone?",
        a: "Yes. Agents can take card or bank payments during the call using PCI DSS-aligned processes, such as pausing recordings while card details are spoken or having customers enter numbers on their keypad. For payment methods the Telemarketing Sales Rule treats differently, agents capture express verifiable authorization. Order details are then entered directly into your billing or ecommerce system.",
      },
    ],
  },
  telemarketing,
  {
    slug: "cold-calling",
    name: "Cold Calling & Outsourced SDR",
    category: "sales",
    icon: "snowflake",
    shortDescription:
      "Outsourced SDRs who research accounts, cold call decision makers and book qualified meetings for your account executives, working inside your CRM.",
    metaTitle: "Cold Calling Services and Outsourced SDR Teams",
    metaDescription:
      "B2B cold calling services from outsourced SDR teams who research accounts, reach decision makers and book qualified meetings. Ramp in weeks, not quarters.",
    primaryKeyword: "cold calling services",
    secondaryKeywords: [
      "outsourced sdr",
      "b2b cold calling",
      "sdr as a service",
      "outbound prospecting",
      "sales development",
    ],
    h1: "Cold Calling Services and Outsourced SDR Teams for B2B Pipeline",
    heroSubtitle:
      "Sales development reps who prospect your target accounts by phone and email, handle gatekeepers and book meetings your account executives want to take.",
    intro: [
      "Cold calling services provide trained sales development representatives who phone prospects with no prior relationship to start sales conversations. An outsourced SDR team researches target accounts, finds the right contacts, calls and emails them in coordinated sequences, and books qualified meetings for your account executives, without you hiring and managing an in-house SDR team.",
      "B2B cold calling still works when outbound prospecting is targeted and well prepared. Our SDRs start from your ideal customer profile, build account lists with the right titles, and research each company before dialing so the opener references something relevant. They are trained to get past gatekeepers politely, earn 30 seconds of attention and ask for a specific next step.",
      "Hiring, ramping and retaining in-house SDRs is slow and expensive, and turnover in the role is high. SDR as a service gives you a managed team with a dedicated manager, call coaching and a working tech stack from day one. Your account executives keep closing, and the SDR team works inside your CRM so pipeline data stays yours.",
    ],
    benefits: [
      {
        title: "Faster ramp than hiring",
        text: "Skip recruiting, onboarding and tooling. A managed SDR pod can be calling your accounts within weeks of kickoff.",
      },
      {
        title: "Research-led conversations",
        text: "SDRs prepare account notes and personalized openers, which earns more conversations than reading a generic script.",
      },
      {
        title: "Multichannel sequences",
        text: "Calls are coordinated with email and social touches, so each prospect sees a consistent message across channels.",
      },
      {
        title: "Your CRM, your data",
        text: "SDRs log every call, email and meeting in your CRM, so activity and pipeline history stay with your company.",
      },
      {
        title: "Coached for quality",
        text: "Managers review recordings weekly and coach on openers, discovery questions and objection handling to raise meeting quality.",
      },
    ],
    included: [
      "Ideal customer profile and persona workshop",
      "Account and contact list building with direct dials",
      "Account research and personalized opener notes",
      "Multichannel sequences combining phone, email and social touches",
      "Gatekeeper and objection-handling playbooks",
      "Meeting booking on account executive calendars",
      "Call recording, coaching and weekly SDR performance reviews",
      "Pipeline reporting inside your CRM",
    ],
    process: [
      {
        title: "ICP and messaging workshop",
        text: "We define target industries, company sizes, titles and pain points, then draft talk tracks and email copy for each persona.",
      },
      {
        title: "List build and research",
        text: "We build and verify account and contact lists, prioritize tiers and prepare research notes on top accounts before the first dial.",
      },
      {
        title: "Sequenced outreach",
        text: "SDRs run call-led sequences on a set cadence, logging every touch and booking meetings that meet your qualification criteria.",
      },
      {
        title: "Pipeline reviews",
        text: "Weekly reviews with your sales leaders cover meetings held, opportunities created and account executive feedback on meeting quality.",
      },
    ],
    metrics: [
      "Dials and conversations per SDR per day",
      "Connect rate to decision makers",
      "Meetings booked and meetings held",
      "Meeting-to-opportunity conversion rate",
      "Pipeline value sourced",
      "Cost per held meeting",
    ],
    relatedIndustries: [
      "b2b-technology",
      "commercial-lending",
      "financial-services",
      "healthcare",
    ],
    guideTitle: "Outsourced SDR or an in-house hire: cost and fit",
    guide: `## How an outsourced SDR program works at Callbrisk

An outsourced SDR program puts Callbrisk callers on your target accounts to open conversations and book meetings for your account executives. It is the same cold calling work described on this page, sold under the name buyers often use for it. You can pay per agent hour, per appointment, or a hybrid of a lower hourly base plus a per-meeting bonus, the models on our [pricing page](/pricing). For meetings booked against a fixed qualification standard, see [B2B appointment setting](/services/b2b-appointment-setting).

You supply the ideal customer profile, the qualification criteria a meeting must meet, access to your account executives' calendars and a CRM login for each caller. We supply the callers, the research and sequences, call recording and coaching, and the weekly pipeline review.

## Hiring an SDR versus outsourcing: one month compared

The Bureau of Labor Statistics has no SDR job title. The closest national series is "sales representatives of services" (SOC 41-3091), whose May 2025 hourly wages were $22.92 at the 25th percentile and $33.65 at the median. Wages are 68.5% of what employers spend per hour worked on full-time private-industry staff; benefits make up the rest (BLS, September 2026). Dividing each wage by 0.685 gives the employer's hourly compensation cost.

| | Hourly cost | 160 hours |
|---|---|---|
| In-house SDR, wage at the 25th percentile | $22.92 wage; $33.46 with benefits | $5,354 |
| In-house SDR, median wage | $33.65 wage; $49.12 with benefits | $7,859 |
| Callbrisk caller, onshore | $25–$45 | $4,000–$7,200 |
| Callbrisk caller, nearshore | $8–$18 | $1,280–$2,880 |
| Callbrisk caller, offshore | $6–$14 | $960–$2,240 |

The two sides do not cover the same things:

- **The in-house figures leave out** recruiting, the weeks before a new hire books meetings, manager time, and the dialer, contact data and desk a caller needs. None of those appear in BLS compensation data, so the true in-house cost is higher than the table shows.
- **The Callbrisk figures leave out** any setup fee or minimum (itemized in your proposal), your account executives' time, and a CRM licence if your CRM charges per user.
- **Neither side is a cost per meeting.** Divide each month's cost by the meetings held to compare the two on what you actually buy.

Wages also vary by market and seniority: the 25th-to-median band is a starting point for an entry-level hire, not a quote for your city.

## When hiring in-house is the better call

Outsourcing is not always the right answer. Hire your own SDRs when the product takes months of technical training before a caller can hold a credible conversation, when you plan to promote SDRs into closing roles, or when calling volume is steady enough to keep a full-time seat busy all year. Outsource when you are testing a new segment or territory, covering the gap while you recruit, or want calling capacity without building a dialer, data and coaching setup first.

## Sources

Read 24 December 2026 (eCFR current to 22 December 2026).

- BLS wage survey: [OEWS May 2025, national estimates for SOC 41-3091](https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=410000&measure=01&occupation=413091): $22.92 an hour at the 25th percentile and $33.65 at the median. First read 8 December 2026; re-checked on [O*NET OnLine's wage page for 41-3091](https://www.onetonline.org/link/localwages/41-3091.00), which republishes the BLS 2025 figures, because bls.gov refuses automated page reads from our workspace.
- BLS compensation survey: [ECEC, September 2026, table 5](https://www.bls.gov/news.release/ecec.t05.htm) (USDL-26-1860, released 16 December 2026): wages and salaries are 68.5% of total compensation for full-time private-industry workers ($37.31 of $54.48 an hour).
- The Bridge Group, [SDR Models, Motions & Metrics: 2025 Research Report](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group): median annual SDR attrition of 40% in 2024, the basis for this page's point that turnover in the role is high.
- Federal Communications Commission, [47 CFR 64.1200](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200): paragraph (c)(2) protects residential subscribers on the national Do Not Call registry, (d) requires a company-specific do-not-call list for telemarketing calls to residential subscribers, and (e) applies both rules to wireless numbers.
- Federal Trade Commission, Telemarketing Sales Rule, [16 CFR 310.6(b)(7)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.6): business-to-business calls fall outside most of the rule, but not its misrepresentation provisions in 310.3(a)(2) and (a)(4), and not calls selling nondurable office or cleaning supplies.
- Texas Business and Commerce Code, [section 304.051](https://texas.public.law/statutes/tex._bus._and_com._code_section_304.051) (the Texas no-call list) and [section 304.052](https://texas.public.law/statutes/tex._bus._and_com._code_section_304.052) (a listed number may not be called once it has been on the current list for over 60 days).
- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing).
`,
    relatedServices: [
      "appointment-setting",
      "lead-qualification",
      "outbound-call-center",
    ],
    faqs: [
      {
        q: "What is an outsourced SDR?",
        a: "An outsourced SDR is a sales development representative employed and managed by a third party who prospects on your behalf. They research accounts, make cold calls, send outreach emails and book meetings for your account executives. You get the output of an SDR team without recruiting, training, tooling or managing the role internally, typically on a monthly retainer or per-meeting model.",
      },
      {
        q: "Does B2B cold calling still work?",
        a: "Yes, when it is targeted and prepared. Calling a well-defined list of decision makers with a relevant, researched opener still produces conversations that email alone often cannot. Cold calling performs poorly when lists are outdated, callers read rigid scripts or there is no clear reason for the prospect to talk. Pairing calls with email sequences usually improves reach.",
      },
      {
        q: "How much do cold calling services cost?",
        a: "Callbrisk prices cold calling per agent hour at $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, per appointment, or as a hybrid of a lower hourly base plus a per-meeting bonus. One dedicated caller for 160 hours a month comes to $4,000–$7,200 onshore. Per-appointment prices are set in your proposal, and our [pricing page](/pricing) explains each model.",
      },
      {
        q: "Are B2B cold calls subject to the Do Not Call Registry?",
        a: "The National Do Not Call Registry protects home and wireless numbers that people register, and the Telemarketing Sales Rule exempts most calls to businesses, apart from its rules against misrepresentation and calls selling nondurable office or cleaning supplies. Many professionals list a personal cell phone, though, and states can keep their own lists: in Texas, telemarketers may not call a number once it has been on the state no-call list for more than 60 days. We scrub numbers that could be personal lines and honor every do-not-call request, whether or not a rule requires it.",
      },
      {
        q: "How long does it take for an outsourced SDR team to ramp?",
        a: "Most outsourced SDR programs spend the first two to four weeks on onboarding, list building, messaging and tool setup, with calling starting during or right after that window. Meeting volume typically builds over the following weeks as messaging is refined and sequences mature. That is still much faster than recruiting, hiring and ramping an in-house SDR.",
      },
    ],
  },
  {
    slug: "customer-acquisition",
    name: "Customer Acquisition",
    category: "sales",
    icon: "user-plus",
    shortDescription:
      "End-to-end acquisition programs that combine lead sourcing, speed-to-lead calling, qualification and closing, built to lower your cost of winning each customer.",
    metaTitle: "Customer Acquisition Services, End to End",
    metaDescription:
      "Customer acquisition services that connect lead sourcing, fast follow-up, qualification and closing in one program. Track cost per customer, not just leads.",
    primaryKeyword: "customer acquisition services",
    secondaryKeywords: [
      "customer acquisition strategy",
      "customer acquisition cost",
      "new customer acquisition",
      "acquisition campaigns",
      "speed to lead",
    ],
    h1: "Customer Acquisition Services From First Touch to Signed Customer",
    heroSubtitle:
      "We run the phone-driven parts of your acquisition funnel as one managed program, so every stage is measured against the cost of winning a customer.",
    intro: [
      "Customer acquisition services are managed programs that find, engage and convert new customers, from sourcing and answering leads through qualification and closing. Callbrisk runs the phone stages of that funnel per agent hour at published rates, or per result where the model fits, with one team accountable for new customers at a target acquisition cost.",
      "Many companies optimize each funnel stage separately, then discover that cheap leads produced expensive customers. We work backward from customer acquisition cost. That means tracking every lead from source to signed customer, comparing contact, qualification and close rates by channel, and moving budget and agent time toward the paths that actually produce revenue.",
      "A typical new customer acquisition program combines several services we already run: inbound response for ads, speed-to-lead calls on web forms, outbound follow-up, qualification, appointment setting or live transfers, and a welcome call after the sale. The mix changes by industry, but the reporting always ends at the same number: what it cost to win each new customer.",
    ],
    benefits: [
      {
        title: "One owner for the funnel",
        text: "A single team runs response, qualification and closing support, which removes the finger-pointing between lead vendors and sales.",
      },
      {
        title: "CAC-first reporting",
        text: "Dashboards trace every customer back to its source, so you can see true cost per customer by channel, campaign and agent.",
      },
      {
        title: "Speed-to-lead coverage",
        text: "New inquiries are called quickly during business hours and after hours, so paid leads are not left waiting for a free rep.",
      },
      {
        title: "Funnel leak detection",
        text: "Stage-by-stage conversion data shows exactly where prospects drop out, whether at contact, qualification, appointment or close.",
      },
      {
        title: "Onboarding that sticks",
        text: "Welcome calls confirm details and set expectations, reducing the early cancellations that quietly raise acquisition cost.",
      },
    ],
    included: [
      "Funnel audit and customer acquisition cost baseline",
      "Inbound response lines for paid media and offline campaigns",
      "Speed-to-lead calling on web forms and inquiries",
      "Qualification, appointment setting or live transfer stages",
      "Closing support or full telesales where appropriate",
      "Welcome and onboarding calls for new customers",
      "Source-to-customer attribution reporting",
    ],
    process: [
      {
        title: "Audit the funnel",
        text: "We map every step from lead source to signed customer, establish baseline conversion rates and calculate your current acquisition cost by channel.",
      },
      {
        title: "Design the program",
        text: "We decide which stages our agents own, how handoffs to your team work, and which metrics define success at each stage.",
      },
      {
        title: "Launch and instrument",
        text: "Agents go live with tracking on every lead, so contact, qualification, conversion and early retention are measured from the first week.",
      },
      {
        title: "Reallocate monthly",
        text: "Each month we review cost per customer by source and shift agent hours, scripts and spend across acquisition campaigns toward the most efficient paths.",
      },
    ],
    metrics: [
      "Customer acquisition cost by channel",
      "Lead-to-customer conversion rate",
      "Speed to first contact",
      "Stage-by-stage funnel conversion",
      "Early cancellation rate (first 30 to 90 days)",
      "Revenue per acquired customer",
    ],
    relatedIndustries: [
      "solar",
      "home-security",
      "personal-lending",
      "retail-ecommerce",
      "aca-health-insurance",
    ],
    relatedServices: ["lead-generation", "telesales", "customer-retention"],
    faqs: [
      {
        q: "What are customer acquisition services?",
        a: "Customer acquisition services are outsourced programs that manage the work of turning prospects into paying customers. Depending on the provider, that can include lead generation, inbound response, follow-up calling, qualification, appointment setting, closing and onboarding. The defining feature is accountability for new customers and acquisition cost, rather than for leads or calls alone.",
      },
      {
        q: "How do you calculate customer acquisition cost?",
        a: "Customer acquisition cost, or CAC, is total sales and marketing spend for a period divided by the number of new customers won in that period. Spend should include media, lead purchases, agent or outsourcing fees, tools and sales compensation. Calculating CAC by channel, not just in aggregate, shows which sources are actually profitable and which only look cheap at the lead level.",
      },
      {
        q: "What is a good customer acquisition strategy for phone-based sales?",
        a: "A strong phone-based acquisition strategy pairs targeted lead sources with fast follow-up, consistent qualification and a clear handoff to closers. Measure every stage, from contact rate to close rate, by source. Invest in sources that produce customers at an acceptable cost, cut the rest, and add onboarding calls so new customers stay long enough to be profitable.",
      },
      {
        q: "Why does speed to lead matter for customer acquisition?",
        a: "Interest fades quickly after someone submits a form or responds to an ad, and many prospects contact several companies at once. Calling first often means being the company that sets expectations and earns the appointment. Slow follow-up wastes the money already spent generating the lead, which raises customer acquisition cost even when lead prices look reasonable.",
      },
      {
        q: "Should we outsource the whole funnel or only one stage?",
        a: "Either can work. Outsourcing a single stage, such as qualification, is a good starting point when your sales team is strong but overloaded. Outsourcing the full acquisition funnel makes sense when you lack internal capacity, want one accountable partner, or need to scale quickly into new markets. Many programs start with one stage and expand after results are proven.",
      },
    ],
  },
  {
    slug: "upselling-cross-selling",
    name: "Upselling & Cross-Selling",
    category: "sales",
    icon: "trending-up",
    shortDescription:
      "Agents who turn service calls and account reviews into relevant upgrades, add-ons and renewals, growing revenue per customer without pushy tactics.",
    metaTitle: "Upselling and Cross Selling Call Center Programs",
    metaDescription:
      "Upselling and cross selling programs that grow revenue per customer through service-to-sales calls, account reviews and renewal outreach customers welcome.",
    primaryKeyword: "upselling and cross selling",
    secondaryKeywords: [
      "upsell and cross-sell",
      "customer upsell program",
      "service to sales",
      "revenue per customer",
      "account expansion",
    ],
    h1: "Upselling and Cross Selling Programs That Grow Revenue per Customer",
    heroSubtitle:
      "We help you sell more to the customers you already have, with offers timed to real needs and agents trained to recommend, not pressure.",
    intro: [
      "Upselling moves an existing customer to a higher tier or premium version of what they buy; cross selling offers a related add-on, bundle or second policy. Callbrisk runs both as phone programs, on service calls or planned outreach, billed per agent hour at published ranges or as a hybrid with a bonus per accepted offer.",
      "Existing customers already trust you, and you already know what they own, which makes them the easiest revenue to win when offers are relevant. We run upsell and cross-sell programs in two ways: service to sales, where agents recognize opportunities during inbound support calls after the issue is resolved, and proactive outreach, such as account reviews, renewal calls and usage-based upgrade campaigns.",
      "The difference between helpful and annoying is timing and fit. We build offer rules from your customer data, such as product holdings, tenure, usage and recent interactions, so agents only present offers that make sense. Agents always resolve the reason for the call first, and every offer is tracked against later cancellations, not just immediate acceptance.",
    ],
    benefits: [
      {
        title: "Grow accounts you already won",
        text: "Account expansion improves customer lifetime value without adding new acquisition spend, because these customers already know and trust you.",
      },
      {
        title: "Offers that fit",
        text: "Rules based on holdings, usage and tenure make sure each customer hears an offer relevant to them, not a generic pitch.",
      },
      {
        title: "Service first, sale second",
        text: "Agents resolve the issue before presenting any offer, which protects satisfaction and keeps the sale from feeling forced.",
      },
      {
        title: "Careful handling of regulated products",
        text: "For insurance and financial products, interested customers are routed to licensed agents and offers follow required disclosures.",
      },
      {
        title: "Measured on net revenue",
        text: "Reporting tracks take rates alongside cancellations and complaints, so incentives reward sales that stick.",
      },
    ],
    included: [
      "Customer upsell program design with offer eligibility rules",
      "Service-to-sales training for inbound support agents",
      "Outbound account review and renewal campaigns",
      "Bundle and add-on talk tracks with objection handling",
      "Licensed-agent routing for regulated products",
      "Order entry and confirmation of new terms",
      "Take-rate, revenue and cancellation reporting by offer",
    ],
    process: [
      {
        title: "Analyze your base",
        text: "We segment customers by product holdings, tenure, usage and value to find the most natural upgrade and add-on paths.",
      },
      {
        title: "Design offers and triggers",
        text: "We define which offer each segment hears, when it is presented and what the agent must confirm before offering it.",
      },
      {
        title: "Train service-to-sales skills",
        text: "Agents practice moving from a resolved issue to a relevant recommendation, with clear rules on when not to make an offer.",
      },
      {
        title: "Measure net impact",
        text: "We compare take rates, revenue per call, satisfaction and later cancellations, so the program grows revenue without hurting retention.",
      },
    ],
    metrics: [
      "Offer rate (offers made per eligible contact)",
      "Take rate per offer",
      "Incremental revenue per call",
      "Average revenue per customer",
      "Post-sale cancellation rate",
      "Customer satisfaction on calls with an offer",
    ],
    relatedIndustries: [
      "auto-insurance",
      "home-security",
      "retail-ecommerce",
      "financial-services",
      "home-warranty",
    ],
    relatedServices: ["customer-service", "customer-retention", "telesales"],
    faqs: [
      {
        q: "What is the difference between upselling and cross selling?",
        a: "Upselling encourages a customer to buy a more expensive or upgraded version of the product they are considering or already own, such as a premium plan. Cross selling offers a different but related product, such as adding renters insurance to an auto policy. Both increase revenue per customer, and many programs use them together in the same conversation.",
      },
      {
        q: "How do you upsell without being pushy?",
        a: "Resolve the customer's issue first, then make one relevant recommendation tied to something they told you. Explain the benefit in their terms, give a clear price, and accept no gracefully. Offers based on real usage or holdings feel helpful, while scripted pitches to every caller feel pushy. Tracking satisfaction on calls with an offer helps keep the balance right.",
      },
      {
        q: "Can customer service agents also sell?",
        a: "Yes, with the right training and incentives. Service-to-sales programs teach support agents to recognize opportunities after the issue is solved and to present offers naturally. Not every agent excels at it, so we monitor offer and take rates, coach individually, and sometimes route interested customers to a dedicated sales specialist instead of asking every agent to close.",
      },
      {
        q: "Which industries benefit most from upselling and cross selling?",
        a: "Industries with multiple products and ongoing relationships benefit most. Insurance carriers and agencies bundle auto, home and life policies. Home security and home warranty companies offer upgraded plans and added coverage. Retailers and subscription businesses sell add-ons and higher tiers. Financial services firms cross sell accounts and cards, subject to disclosure and suitability rules.",
      },
      {
        q: "How do you measure an upsell program?",
        a: "Look beyond immediate take rate. Useful measures include offer rate, take rate, incremental revenue per call, average revenue per customer, and the cancellation rate of upsold customers over the following months. Customer satisfaction on calls where an offer was made matters too. A program that boosts take rates but drives cancellations or complaints is not really adding revenue.",
      },
    ],
  },
  {
    slug: "inbound-call-center",
    name: "Inbound Call Center",
    category: "cx",
    icon: "phone-incoming",
    shortDescription:
      "Trained agents who answer your inbound sales, support and order lines, with smart routing and staffing built around your real call patterns.",
    metaTitle: "Inbound Call Center Services for Sales and CX",
    metaDescription:
      "Inbound call center services for sales, support and order lines, with skills-based routing, forecast-driven staffing and real-time reporting on every queue.",
    primaryKeyword: "inbound call center services",
    secondaryKeywords: [
      "inbound call center outsourcing",
      "inbound customer support",
      "inbound sales calls",
      "skills-based routing",
      "order taking",
    ],
    h1: "Inbound Call Center Services Ready for Every Call You Receive",
    heroSubtitle:
      "We staff, train and manage agents who handle your inbound sales and support calls, with routing and forecasting built around when your customers actually call.",
    intro: [
      "Inbound call center services are outsourced teams that answer the calls customers and prospects make to you: sales inquiries, orders, support, billing and bookings. Callbrisk staffs inbound lines per agent hour, at published ranges of $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, with agents working from your scripts, knowledge base and service standards. Weighing both directions? Our guide to [inbound vs outbound call centers](/blog/inbound-vs-outbound-call-center) compares them.",
      "Inbound calls are expensive to generate and easy to lose. A prospect who calls from an ad and waits on hold may simply call a competitor. We build staffing plans from your historical call data, intraday patterns and marketing calendar, then use workforce management to match agents to forecast volume so service levels hold during peaks.",
      "Routing matters as much as headcount. We configure IVR menus and skills-based routing so inbound sales calls reach agents trained to convert and existing customers reach inbound customer support. Inbound call center outsourcing also gives you options for overflow, after-hours coverage and seasonal surges without hiring for your busiest week. If spikes are the main problem, [overflow call center coverage](/services/after-hours-overflow) may suit you better than a full team.",
    ],
    benefits: [
      {
        title: "Forecast-driven staffing",
        text: "Schedules are built from your interval-level call history and campaign calendar, so coverage matches demand instead of a fixed headcount.",
      },
      {
        title: "Skills-based routing",
        text: "Callers reach the right agent group the first time, whether that is sales, billing or technical support.",
      },
      {
        title: "Sales-ready inbound agents",
        text: "Agents handling marketing calls are trained to qualify, quote and close, so paid inbound calls are not treated like support tickets.",
      },
      {
        title: "Elastic capacity",
        text: "Add agents for launches, open enrollment or seasonal peaks and scale back afterward, without long hiring cycles.",
      },
      {
        title: "Complete call visibility",
        text: "Real-time dashboards and recordings show service level, abandonment, handle time and outcomes by queue.",
      },
    ],
    included: [
      "Dedicated or shared inbound agent teams",
      "IVR design and skills-based routing configuration",
      "Workforce management, forecasting and intraday staffing",
      "Inbound sales, order taking and support call handling",
      "CRM, help desk and order system integration",
      "Call recording and QA scorecards",
      "Real-time and historical reporting by queue",
    ],
    process: [
      {
        title: "Analyze call patterns",
        text: "We study your call volumes by interval, call types, handle times and current IVR paths to size the team and design routing.",
      },
      {
        title: "Build knowledge and routing",
        text: "We create call flows, a searchable knowledge base and routing rules, then integrate with your CRM or help desk.",
      },
      {
        title: "Train and go live",
        text: "Agents complete product and systems training plus supervised nesting calls before handling your queues independently.",
      },
      {
        title: "Manage service levels",
        text: "Workforce managers adjust staffing intraday, while QA and reporting drive weekly improvements to resolution and conversion.",
      },
    ],
    metrics: [
      "Service level (calls answered within target time)",
      "Average speed of answer",
      "Abandonment rate",
      "First call resolution",
      "Average handle time",
      "Inbound sales conversion rate",
    ],
    relatedIndustries: [
      "aca-health-insurance",
      "healthcare",
      "retail-ecommerce",
      "home-services",
    ],
    relatedServices: [
      "customer-service",
      "after-hours-overflow",
      "answering-services",
    ],
    faqs: [
      {
        q: "What is the difference between inbound and outbound call centers?",
        a: "An inbound call center answers calls that customers or prospects place, such as orders, support requests and sales inquiries. An outbound call center places calls to prospects or customers for sales, lead follow-up, renewals or surveys. Inbound work centers on service levels and resolution, while outbound work centers on contact rates and conversion. Many programs combine both.",
      },
      {
        q: "How much do inbound call center services cost?",
        a: "Inbound pricing is most often per agent hour for dedicated teams or per minute for shared agents handling lower volumes. Our rates run roughly $25 to $45 per agent hour onshore, $8 to $18 nearshore and $6 to $14 offshore. Cost also depends on call complexity, required languages, hours of coverage and the systems agents must use.",
      },
      {
        q: "What is a good service level for an inbound call center?",
        a: "A widely used benchmark is answering 80 percent of calls within 20 seconds, but the right target depends on your business. Sales lines and urgent support often justify faster answer times, while callback queues can tolerate longer waits. We set targets with you based on caller expectations, abandonment data and the cost of staffing to each level.",
      },
      {
        q: "What does an inbound call center agent do?",
        a: "Inbound agents answer incoming calls, identify the caller's need and resolve it using your systems and knowledge base. Depending on the program, that can mean taking orders, answering product questions, troubleshooting, updating accounts, processing payments, booking appointments or qualifying sales leads. They document each interaction in your CRM and escalate complex issues according to your rules.",
      },
      {
        q: "Can an inbound call center handle overflow and after-hours calls?",
        a: "Yes. Many companies keep a core team in-house and use an inbound call center for overflow during peaks, after-hours coverage or both. Calls route to us automatically when your queue exceeds a set wait time or outside your business hours. Agents use the same scripts and systems as your team, so callers get consistent answers.",
      },
    ],
  },
  {
    slug: "customer-service",
    name: "Customer Service Outsourcing",
    category: "cx",
    icon: "headset",
    shortDescription:
      "Outsourced customer service teams for phone, email, chat and SMS, trained on your brand voice and measured on resolution and customer satisfaction.",
    metaTitle: "Customer Service Outsourcing Across Channels",
    metaDescription:
      "Customer service outsourcing for phone, email, chat and SMS. Outsourced customer service agents trained on your brand and measured on CSAT and resolution.",
    primaryKeyword: "customer service outsourcing",
    secondaryKeywords: [
      "outsourced customer service",
      "customer support outsourcing",
      "omnichannel support",
      "outsourced help desk",
      "CSAT",
    ],
    h1: "Customer Service Outsourcing That Sounds Like Your Own Team",
    heroSubtitle:
      "Our agents learn your products, policies and tone of voice, then support your customers across phone, email, chat and SMS with clear quality standards.",
    intro: [
      "Customer service outsourcing is hiring a specialized partner to handle customer support for you across phone, email, chat and messaging. The partner recruits, trains and manages agents and resolves issues under your policies and service levels. Callbrisk bills support teams per agent hour: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore.",
      "Customers do not care who employs the agent; they care whether their problem gets solved quickly and politely. Our outsourced customer service teams are trained on your products and tone, given a well-organized knowledge base and clear escalation rules, so agents can resolve issues in the first interaction whenever your policies allow. If website chat is the channel you need covered first, see [live chat outsourcing](/services/live-chat-support).",
      "As an outsourced help desk, we handle tier 1 contacts such as order status, returns, billing questions, password resets and account changes, and can take on tier 2 troubleshooting with the right training. Managed service providers that only need after-hours ticket intake and on-call paging, not a staffed help desk, can use our [IT and MSP answering service](/services/answering-services/it-msp). For regulated industries we use PCI DSS-aligned payment handling, HIPAA-aligned workflows for health information and GLBA-aware handling of consumer financial data.",
    ],
    benefits: [
      {
        title: "Omnichannel coverage",
        text: "One team provides omnichannel support across voice, email, chat and SMS with shared context, so customers do not repeat themselves when they switch channels.",
      },
      {
        title: "Brand-true conversations",
        text: "Tone guides, approved phrasing and QA scorecards keep every interaction consistent with how your company wants to sound.",
      },
      {
        title: "Resolution over speed",
        text: "We balance handle time with first contact resolution, because a fast call that leads to a callback is not efficient.",
      },
      {
        title: "Scalable staffing",
        text: "Add agents for product launches, holiday peaks or growth without the hiring, training and attrition burden falling on your team.",
      },
      {
        title: "Voice of the customer insights",
        text: "Contact reasons and verbatims are tagged and reported, highlighting product, policy and website issues that drive avoidable contacts.",
      },
    ],
    included: [
      "Phone, email, live chat, SMS and social support",
      "Tier 1 support with optional tier 2 troubleshooting",
      "Knowledge base creation and maintenance",
      "Help desk and CRM integration",
      "QA scorecards aligned to your brand standards",
      "CSAT surveys and customer feedback tagging",
      "Escalation paths to your internal teams",
      "Weekly contact-reason and performance reporting",
    ],
    process: [
      {
        title: "Discovery and contact audit",
        text: "We review contact volumes, channels, top contact reasons, existing macros and policies to scope the team and identify quick wins.",
      },
      {
        title: "Knowledge and tooling setup",
        text: "We build or refresh the knowledge base, configure help desk access and agree on escalation paths and service levels.",
      },
      {
        title: "Training and nesting",
        text: "Agents learn your products, policies and tone, then handle live contacts under close supervision before working independently.",
      },
      {
        title: "Continuous improvement",
        text: "Weekly QA calibration, CSAT review and contact-reason analysis drive coaching and recommendations to reduce avoidable contacts.",
      },
    ],
    metrics: [
      "Customer satisfaction (CSAT)",
      "First contact resolution",
      "Average handle time",
      "First response time for email and chat",
      "Service level and abandonment rate",
      "Contacts per order or per customer",
    ],
    relatedIndustries: [
      "retail-ecommerce",
      "healthcare",
      "financial-services",
      "home-warranty",
      "b2b-technology",
    ],
    relatedServices: [
      "inbound-call-center",
      "customer-retention",
      "upselling-cross-selling",
    ],
    faqs: [
      {
        q: "What is outsourced customer service?",
        a: "Outsourced customer service means a third-party provider handles your customer support interactions, such as calls, emails, chats and messages, on your behalf. The provider hires and trains the agents, supplies technology and management, and works within your policies and systems. Companies outsource to scale quickly, extend hours, control costs or free internal teams to focus on complex issues.",
      },
      {
        q: "How much does customer service outsourcing cost?",
        a: "Most providers charge per agent hour for dedicated teams, while some price per contact or per minute for smaller or variable volumes. Our rates run roughly $25 to $45 per agent hour onshore, $8 to $18 nearshore and $6 to $14 offshore in the Philippines. Complexity, channel mix, language requirements and coverage hours all affect the final price.",
      },
      {
        q: "What customer service tasks can be outsourced?",
        a: "Most tier 1 work suits customer support outsourcing well: order status, returns and exchanges, billing questions, account updates, password resets, appointment changes and product questions. With proper training, tier 2 troubleshooting and technical support can be outsourced too. Many companies keep sensitive escalations, policy exceptions and VIP accounts in-house while a partner handles the high-volume, repeatable contacts.",
      },
      {
        q: "Will customers know they are talking to an outsourced team?",
        a: "Usually not, if the program is set up well. Agents use your company name, systems and approved language, and they are trained on your products and tone. Consistency comes from a strong knowledge base, regular QA calibration with your team and clear escalation paths. Choosing a delivery location that fits your customers' expectations also matters.",
      },
      {
        q: "How do you protect customer data in an outsourced contact center?",
        a: "Data protection relies on access controls, secure systems and process design. Agents receive only the system permissions they need, payment details are handled with PCI DSS-aligned methods, and health or financial information follows HIPAA-aligned or GLBA-aware workflows where relevant. Workstations, recordings and data retention follow agreed security policies, which we document during onboarding.",
      },
    ],
  },
  {
    slug: "live-chat-support",
    name: "Live Chat Support",
    category: "cx",
    icon: "message-text",
    shortDescription:
      "Trained agents answer your website chat inside your platform, resolve routine questions under your policies and hand the rest to your team with the transcript.",
    metaTitle: "Live Chat Outsourcing for Support and Sales",
    metaDescription:
      "Live chat outsourcing: trained agents answer your website chat in your platform, resolve routine questions, capture leads and hand off with the transcript.",
    primaryKeyword: "live chat outsourcing",
    secondaryKeywords: [
      "outsourced live chat",
      "live chat support outsourcing",
      "live chat outsourcing service",
      "outsourcing live chat out of hours",
      "live chat outsourcing for sales",
    ],
    h1: "Live Chat Outsourcing With Trained Agents on Your Website Chat",
    heroSubtitle:
      "Callbrisk agents work your chat queue inside the platform you already use, answer from your knowledge base, capture sales leads and pass anything outside policy to your team with the full transcript. Priced per agent hour at our published rates.",
    overviewTitle: "What is live chat outsourcing?",
    benefitsTitle: "Why teams hand their chat queue to Callbrisk",
    processTitle: "How a chat program is set up",
    guideTitle: "Live chat: scope, staffing math and cost",
    intro: [
      "Live chat outsourcing means a partner's trained agents answer the chat window on your website, working inside your chat platform with your knowledge base and escalation rules. Callbrisk staffs it per agent hour at the ranges on our [pricing page](/pricing): $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, with coverage hours set in your proposal.",
      "Chat is not a phone call typed out. Visitors expect a reply within moments, paste order numbers and screenshots, and leave the moment they feel ignored. An agent can hold more than one conversation at once, so the number of agents you need, and the cost of each chat, depends on how long your chats run and how many an agent can carry without the replies slowing down. We size the queue from your own chat history, not a rule of thumb.",
      "Agents resolve what your policies allow, such as order status, returns within the window, plan and feature questions and account updates, and they capture details from visitors who are ready to buy. Anything outside policy goes to your team with the transcript attached. The same team can also answer phone, email and SMS as part of [customer service outsourcing](/services/customer-service).",
    ],
    benefits: [
      {
        title: "Answers from your knowledge base",
        text: "Agents reply from approved articles and saved responses you sign off, so a returns question gets the same answer at 10 a.m. and 10 p.m.",
      },
      {
        title: "Sales chats treated as sales",
        text: "Visitors asking about pricing, fit or a demo are qualified with the questions you choose and routed to your sales contact while they are still interested.",
      },
      {
        title: "Handoffs with the whole conversation",
        text: "When a chat needs your team, it arrives with the transcript, the customer's details and what has been promised, so nobody asks the customer to start again.",
      },
      {
        title: "Cover when your team is offline",
        text: "Evenings, weekends or the busy hours when your own agents are full, on a schedule agreed in your proposal.",
      },
      {
        title: "Transcripts reviewed, not just counted",
        text: "QA scorecards are applied to sampled chats for accuracy, tone and policy, and the findings feed coaching and your knowledge base.",
      },
    ],
    included: [
      "Agents working in your chat platform or help desk with role-based access",
      "Saved responses and knowledge base built or refreshed with you",
      "Tier 1 resolution under your written policies",
      "Lead capture with the fields you choose, routed to your sales contact",
      "Escalation to your team with the full transcript",
      "Coverage for business hours, evenings, weekends or overflow, as agreed",
      "QA scorecards on sampled transcripts",
      "Weekly reporting on chat reasons, response times and outcomes",
    ],
    process: [
      {
        title: "Read your chat history",
        text: "We review 60 to 90 days of chats by hour, reason and length to size the queue and pick the coverage hours that matter.",
      },
      {
        title: "Build the answer library",
        text: "Saved responses, knowledge articles, policy limits and escalation contacts are written or refreshed with your team and approved before launch.",
      },
      {
        title: "Train and nest",
        text: "Agents learn your products and tone, then work live chats under close review before handling the queue on their own.",
      },
      {
        title: "Calibrate every week",
        text: "We score transcripts with you, update answers that confused visitors and report what customers keep asking, so you can fix the cause.",
      },
    ],
    metrics: [
      "First response time",
      "Chats resolved without a handoff",
      "Customer satisfaction after chat",
      "Sales leads captured from chat",
      "Chats handled per agent hour",
      "QA score on sampled transcripts",
    ],
    relatedIndustries: ["retail-ecommerce", "b2b-technology", "home-warranty"],
    relatedServices: ["customer-service", "after-hours-overflow", "ai-chatbots"],
    faqs: [
      {
        q: "How much does live chat outsourcing cost?",
        a: "Callbrisk prices chat programs per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Your proposal states the coverage hours, how agent time is counted and any minimum before you commit. The cost of each chat then depends on how many chats an agent handles in an hour; the guide on this page shows the arithmetic and compares published per-chat plans.",
      },
      {
        q: "How many conversations can one chat agent carry at a time?",
        a: "It depends on the chats. A short order-status question and a billing dispute are not the same load, and replies slow down when an agent carries too many. Some providers advertise two to four at once (sources in the guide on this page). We set the number from your transcripts during the pilot and watch response times, rather than promising a fixed figure up front.",
      },
      {
        q: "Can your agents work inside our chat software?",
        a: "Yes. Where you give agents logins with role-based permissions, they work in your chat platform or help desk, use your saved responses and tag chats the way your team does. Access is limited to what the work needs. We confirm the setup and run test chats before agents take live conversations.",
      },
      {
        q: "Can you cover chat outside business hours?",
        a: "Yes. Evenings, weekends and overflow during your busiest hours are common starting points, and the exact schedule is set in your proposal. Round-the-clock chat needs several agents per seat because one seat is staffed 168 hours a week, so many teams begin with the hours their chat history shows are missed and add more later.",
      },
      {
        q: "Should we use an AI chatbot instead of live chat agents?",
        a: "Often both. A chatbot can answer simple, repeatable questions at any hour, and live agents take complaints, edge cases and sales conversations that need judgment. If you combine them, agree the handoff rule so visitors are not stuck in a loop. See our [AI chatbot page](/technology/ai-chatbots) for how the two work together.",
      },
    ],
    guide: `## How chat differs from a phone queue

| | Phone | Live chat |
|---|---|---|
| Conversations per agent | One at a time | Can be more than one, depending on chat type |
| What the customer expects | Ring, then a person | A reply within moments, then steady replies |
| Record | Recording and notes | Full written transcript |
| What gets shared | Spoken details | Order numbers, links, screenshots |
| Where it goes wrong | Hold times | Slow replies, copy-paste answers, chats left hanging |

## Which chats the outsourced team should take

A typical split looks like this; your policies set the final version.

| Chat | Usually handled as | Note |
|---|---|---|
| Where is my order, delivery dates, tracking | Resolve | Needs read access to orders |
| Return or exchange within your policy window | Resolve | Agent follows the written policy |
| Refund or credit outside policy | Hand off with transcript | Your team decides exceptions |
| Product, plan or feature question | Resolve from the knowledge base | New questions are logged for an article |
| Pricing, quote, demo or fit question | Qualify and route to sales | Fields and destination you choose |
| Bug report or technical fault | Collect details and open a ticket | Steps, device, screenshots |
| Complaint, chargeback threat or legal language | Hand off immediately | Agent acknowledges and sets expectations |
| Request to change login details or payment method | Follow your verification rules, or hand off | No credential changes without your process |

## What chat agents may and may not do

| Agents may | Agents may not |
|---|---|
| Answer from approved articles and saved responses | Invent an answer when the library has none |
| Apply your written return and exchange policy | Grant exceptions, discounts or credits you have not authorized |
| Share links to your help pages and order tracking | Ask for full card numbers or passwords in chat |
| Qualify a sales lead with your questions | Quote custom pricing you have not published |
| Tell the visitor who will follow up and when, using your response times | Promise a time your team has not committed to |

## Staffing a chat queue: the arithmetic

Two numbers decide how many chats an agent handles in an hour: how long your chats last and how many an agent carries at once. As a formula:

**Chats per agent hour = 60 ÷ average chat minutes × chats carried at once × share of the hour with chats waiting**

The figures below are **illustrative assumptions** for the arithmetic, not a promise: 12-minute average chats and a queue that is busy for 80% of the hour.

| Chats carried at once | Chats per agent hour | Cost per chat, onshore ($25–$45) | Nearshore ($8–$18) | Offshore ($6–$14) |
|---|---|---|---|---|
| 1 | 60 ÷ 12 × 1 × 0.8 = 4 | $6.25–$11.25 | $2.00–$4.50 | $1.50–$3.50 |
| 2 | 60 ÷ 12 × 2 × 0.8 = 8 | $3.13–$5.63 | $1.00–$2.25 | $0.75–$1.75 |

Cost per chat is the hourly rate divided by chats per hour, for example $25 ÷ 4 = $6.25 and $45 ÷ 8 = $5.63. Quiet hours change the picture: if chats are waiting for only a quarter of the hour, the per-chat cost roughly triples. That is why chat coverage is usually scheduled around the hours your history shows are busy, and why overflow on peak hours often costs less per chat than covering a quiet overnight.

### Compared with per-chat plans

Some providers sell chat by the conversation instead. Published plans read on 8 December 2026:

| Provider | Plan | Price per chat |
|---|---|---|
| [Ruby](https://www.ruby.com/pricing/) | $143 for 10 chats; $335 for 30; $520 for 50 | $14.30; $11.17; $10.40 |
| [HelpSquad](https://helpsquad.com/pricing/) | $185 for 50 chats; $350 for 100; $600 for 200 | $3.70; $3.50; $3.00 |

An hourly program costs less than a per-chat plan once an agent handles more chats in each billed hour than the hourly rate divided by the per-chat price. Against $10.40 a chat, that is about 2.4 chats an hour at $25 and 4.3 at $45. Against $3.00 a chat, it is 2.7 chats an hour at $8 and 15 at $45. How your proposal counts billable time, and any minimum, belongs in the same sum.

### Round-the-clock cover

One seat open all week is 168 hours, about 4.2 times a 40-hour schedule, before leave and training. One Philippine provider that publishes its chat rates says true round-the-clock cover on a single queue ["takes at least 5 agents"](https://digitalmindsbpo.com/live-chat-support-outsourcing/). If your chat history shows few overnight chats, a chatbot overnight and live agents in busy hours may serve visitors better per dollar; our [AI chatbot page](/technology/ai-chatbots) covers the handoff.

## What you supply before launch

- Access to your chat platform, help desk and order or account lookup, with role-based permissions
- 60 to 90 days of chat exports, or your best estimate of volume by hour
- Your knowledge base, saved responses and tone guide, even if rough
- Written policies for returns, refunds, credits and discounts, including what agents may not grant
- Escalation contacts, their hours and response times
- The sales questions to ask and where qualified leads should go

## When outsourced chat is the wrong fit

- **Most chats need product engineers.** If nearly every chat ends in a technical investigation, staff it with your own specialists and use outsourced agents only for the front line.
- **Your policies are unwritten.** Agents can only apply rules that exist; write the refund and exception limits first.
- **Chat volume is tiny.** A handful of chats a week may be cheaper on a per-chat plan or an automated assistant than on agent hours.

[Tell us your chat volume, platform and coverage hours](/contact) and we will suggest a delivery option and schedule.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- Ruby, [plans and pricing](https://www.ruby.com/pricing/) (chat plans), read 8 Dec 2026.
- HelpSquad, [pricing](https://helpsquad.com/pricing/) (live chat plans), read 8 Dec 2026.
- Digital Minds BPO, [live chat support outsourcing](https://digitalmindsbpo.com/live-chat-support-outsourcing/) (round-the-clock staffing note), read 8 Dec 2026.
- Contact Center USA, [live chat outsourcing](https://contactcenterusa.com/services/live-chat-outsourcing) (two to four concurrent chats per agent advertised), read 8 Dec 2026.`,
  },
  {
    slug: "answering-services",
    name: "Answering Service",
    category: "cx",
    icon: "clock",
    shortDescription:
      "Live agents answer your business line in your company name, take complete messages, book appointments and reach on-call staff by your rules.",
    metaTitle: "Telephone Answering Service for Small Business",
    metaDescription:
      "Callbrisk's telephone answering service for small businesses: live agents take messages, book appointments and reach on-call staff. Priced per agent hour.",
    primaryKeyword: "telephone answering service",
    secondaryKeywords: [
      "answering service for small business",
      "phone answering service",
      "live answering service",
      "answering service",
      "call answering service",
      "message taking",
    ],
    h1: "Telephone Answering Service for Small Businesses, With Live Agents",
    heroSubtitle:
      "Real people answer when you can't, in your company name: they take accurate messages, book the work you allow, reach whoever is on call when your rules say so and leave the rest for business hours.",
    overviewTitle: "What does a telephone answering service do?",
    benefitsTitle: "Why use a live answering service instead of voicemail?",
    processTitle: "How do you set up a telephone answering service?",
    intro: [
      "A telephone answering service puts live agents on your business line: they answer in your company name, take complete messages, book appointments and reach on-call staff by your rules. Callbrisk bills the minutes agents spend on your calls per agent hour: $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore ([published ranges](/pricing), not a quote), plus any minimum your proposal sets.",
      "The value of a live answering service is in the call handling instructions. We document exactly how each call type is treated: which messages can wait until morning, which require an immediate call patch to the on-call technician or manager, who to try next if they do not answer, and how messages are delivered, whether by text, email or a call to your office. If you only need nights, weekends and busy periods covered, see our [after-hours and overflow coverage](/services/after-hours-overflow).",
      "Callbrisk builds answering lines for owner-run and small-team businesses where the people who answer the phone are also the people doing the work: plumbers, HVAC and electrical contractors, roofers, restoration and pest control companies, property managers, builders, real estate offices, IT providers, [tow operators](/services/answering-services/towing), [locksmiths who take lockout calls at night](/services/answering-services/locksmith), [garage door companies fielding broken-spring and stuck-door calls](/services/answering-services/garage-door), [snow removal contractors sorting storm-day calls by contract](/services/answering-services/snow-removal), [appliance repair shops that need the model number and payer on every ticket](/services/answering-services/appliance-repair) and [auto repair shops that need the VIN on every repair order](/services/answering-services/auto-repair). Each trade page below shows the call types, dispatch rules and setup for that business. To compare per-minute, per-call and hourly pricing before you talk to anyone, read our [answering service cost guide](/blog/answering-service-cost) or enter your own call count in the [answering service cost calculator](/tools/answering-service-cost-calculator).",
    ],
    benefits: [
      {
        title: "A live voice instead of voicemail",
        text: "Callers reach a trained person during the hours you choose to cover, which matters most when the call is urgent or the caller is ready to buy.",
      },
      {
        title: "Accurate message taking",
        text: "Structured message templates capture what your team needs, such as callback number, account or patient identifiers and the reason for the call.",
      },
      {
        title: "Reliable call patching",
        text: "Urgent calls are connected directly to your on-call staff, with an escalation ladder if the first contact does not answer.",
      },
      {
        title: "HIPAA-aligned medical intake",
        text: "Healthcare calls follow secure messaging, minimum-necessary data capture and clinician-defined escalation rules.",
      },
      {
        title: "Appointment booking",
        text: "Agents can schedule, reschedule and cancel appointments in your calendar or practice management system.",
      },
      {
        title: "Spam and sales call screening",
        text: "Solicitors and robocalls are filtered out, so your on-call staff are only woken for real issues.",
      },
    ],
    included: [
      "Custom greeting and call handling instructions by call type",
      "Message taking with structured templates",
      "Call patching and warm transfers to on-call staff",
      "On-call schedule management and escalation ladders",
      "Secure message delivery by text, email, portal or callback",
      "Appointment scheduling in your calendar or practice system",
      "HIPAA-aligned medical intake and triage routing",
      "Call recordings and time-stamped message logs",
    ],
    process: [
      {
        title: "Map your call types",
        text: "We list every reason people call you and agree on how each should be handled, from routine messages to emergencies.",
      },
      {
        title: "Build scripts and on-call rules",
        text: "We write the greeting and call scripts and load your on-call schedule, escalation ladder and message delivery preferences.",
      },
      {
        title: "Forward your lines",
        text: "You forward calls all the time, after hours or on no-answer, and we run test calls to confirm every path works.",
      },
      {
        title: "Review and refine",
        text: "We share message logs and call recordings, and update instructions as your staff, schedules and services change.",
      },
    ],
    metrics: [
      "Average speed of answer",
      "Message accuracy (QA audited)",
      "Urgent call patch time",
      "Escalation success on first contact",
      "Calls by type and hour",
      "Appointments booked by agents",
    ],
    relatedIndustries: [
      "healthcare",
      "legal",
      "hvac",
      "roofing",
      "home-services",
      "hearing-aids",
    ],
    relatedServices: [
      "after-hours-overflow",
      "virtual-receptionist",
      "ai-receptionist",
    ],
    faqs: [
      {
        q: "What does a telephone answering service do?",
        a: "A telephone answering service answers your calls with live agents who follow your instructions. Typical tasks include greeting callers in your company's name, taking messages, answering frequently asked questions, booking appointments, screening calls and connecting urgent callers to on-call staff. Messages are delivered by text, email or a secure portal according to your preferences.",
      },
      {
        q: "How much does an answering service cost?",
        a: "Answering services are usually sold by the minute or by the call, often as a monthly bundle. Callbrisk bills per agent hour for the time agents spend on your calls: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, with any minimum set in your proposal. Spam and wrong-number calls are not billed. Cost depends on call volume, call length, coverage hours and how much agents do on each call. Our [answering service cost guide](/blog/answering-service-cost) compares published prices by model.",
      },
      {
        q: "What is call patching in an answering service?",
        a: "Call patching connects a caller directly to someone on your team while the agent stays on the line or drops off after an introduction. It is used for urgent situations, such as a patient with worsening symptoms or a burst pipe, where a message is not enough. If the on-call person does not answer, agents follow your escalation ladder.",
      },
      {
        q: "Is a medical answering service HIPAA compliant?",
        a: "HIPAA compliance depends on how a service handles protected health information, not on a certificate. Look for HIPAA-aligned workflows such as secure message delivery, role-based access, minimum-necessary data capture, securely stored recordings and staff privacy training. Your practice remains responsible for its own HIPAA obligations, so review a provider's safeguards before sharing patient information.",
      },
      {
        q: "What is the difference between an answering service and a virtual receptionist?",
        a: "The terms overlap. An answering service traditionally focuses on taking messages and handling urgent calls, especially after hours. A virtual receptionist acts more like a front desk, transferring calls to staff, scheduling appointments and answering detailed questions during business hours. Many providers, including us, offer both through the same team with different instructions by time of day. See our [virtual receptionist service](/services/virtual-receptionist) for the front-desk version, or the [AI receptionist](/services/ai-receptionist) for an AI first line with people behind it.",
      },
    ],
  },
  {
    slug: "after-hours-overflow",
    name: "After-Hours & Overflow",
    category: "cx",
    icon: "moon",
    shortDescription:
      "Live agents answer nights, weekends, holidays and peak-hour spillover, page your on-call staff for real emergencies and book the rest.",
    metaTitle: "After Hours Answering Service at Published Rates",
    metaDescription:
      "After hours answering service and overflow: live agents triage night calls, page your on-call staff and book jobs. Billed per agent hour at published rates.",
    primaryKeyword: "after hours answering service",
    secondaryKeywords: [
      "after hours call answering service",
      "after hours phone answering service",
      "after hours answering service cost",
      "overflow call center",
      "call center overflow",
      "24/7 answering service",
    ],
    h1: "After Hours Answering Service and Overflow Call Center Coverage",
    heroSubtitle:
      "Live agents pick up when the office is closed or the queue is full, page whoever is on call for real emergencies and book the rest. You pay per agent hour for the time agents spend on your calls, at the rates on our pricing page.",
    intro: [
      "An after hours answering service is a group of live agents who answer your business line at night, on weekends and on holidays, sort emergencies from routine calls using your rules, and page whoever is on call. Callbrisk runs it for trades, property managers and small offices, billed per agent hour for handle time, the time agents spend on your calls, at the ranges on our [pricing page](/pricing).",
      "Call overflow routing works through rules in your phone system. Calls ring your team first, then roll to our agents when the queue passes a set wait time, when a set number of callers are waiting, or when no one is logged in. After-hours coverage uses a time-of-day schedule, with holiday call coverage and separate rules for unexpected closures such as storms or system outages.",
      "Unlike a message-only service, our overflow and after hours call center agents can be trained to do the same work as your team. They can book service calls, take orders, answer policy questions or start a claim, using your systems with limited permissions. That keeps the customer experience consistent at 2 p.m. on your busiest day and at 2 a.m. on a holiday.",
    ],
    benefits: [
      {
        title: "Capture calls outside business hours",
        text: "Buying and emergency calls do not stop at 5 p.m.; answering them live keeps those customers from dialing the next company on the list.",
      },
      {
        title: "Protect service levels during spikes",
        text: "Overflow call handling keeps hold times and abandonment in check during campaign launches, outages, storms and seasonal peaks.",
      },
      {
        title: "A bill that follows your call volume",
        text: "Quiet months cost little because you pay for agent time on your calls, not for a night shift sitting idle. Your proposal states any minimum and how time is measured.",
      },
      {
        title: "Consistent handling",
        text: "Overflow agents use your scripts, knowledge base and systems, so callers get the same answers regardless of who picks up.",
      },
      {
        title: "Event-ready surge plans",
        text: "We pre-build surge playbooks for predictable events, such as storm season for roofing and HVAC companies or open enrollment for insurers.",
      },
    ],
    included: [
      "Time-of-day, holiday and emergency routing schedules",
      "Overflow triggers based on wait time, queue depth or no agents available",
      "A written rules sheet: which calls page someone now, which wait for morning, which get booked",
      "Message taking, call patching and on-call escalation with a backup contact",
      "Full transactional handling such as booking, orders or claims intake",
      "Surge playbooks for storms, outages, launches and enrollment periods",
      "Next-morning summary reports for your team",
      "Test calls for each rule before your number is forwarded",
    ],
    process: [
      {
        title: "Find your coverage gaps",
        text: "We review interval-level call data to show when calls go unanswered, abandon or roll to voicemail, and size coverage accordingly.",
      },
      {
        title: "Set routing triggers",
        text: "We work with your phone system or carrier to configure after-hours schedules and overflow triggers, then test every path.",
      },
      {
        title: "Train and test",
        text: "Agents learn your call types and rules, then we place test calls for an emergency, a routine booking and an out-of-area caller before any real call is forwarded.",
      },
      {
        title: "Hand off cleanly",
        text: "Each morning your team receives a summary of calls, messages, bookings and escalations, with recordings available for review.",
      },
    ],
    metrics: [
      "Answer rate on overflow and after-hours calls",
      "Average speed of answer",
      "Abandonment rate before and after overflow",
      "Bookings or orders captured after hours",
      "Urgent escalation response time",
      "Calls handled by hour and trigger type",
    ],
    relatedIndustries: ["hvac", "roofing", "home-services", "home-warranty", "healthcare"],
    relatedServices: ["answering-services", "answering-services/property-management", "inbound-call-center"],
    faqs: [
      {
        q: "What is an overflow call center?",
        a: "An overflow call center is an outsourced team that answers calls your in-house agents cannot pick up in time. Your phone system routes calls to the overflow team when wait times, queue length or agent availability cross a set threshold. It protects service levels during peaks without forcing you to staff for your busiest hour every day.",
      },
      {
        q: "How does an after hours answering service work?",
        a: "You set a schedule in your phone system that forwards calls to the answering service outside business hours and on holidays. Agents answer in your company's name, follow your call handling instructions, take messages, book appointments where allowed and contact on-call staff for urgent issues. Your team receives a summary or individual messages before the next business day.",
      },
      {
        q: "What triggers should send calls to overflow?",
        a: "Common triggers include a caller waiting longer than a set number of seconds, more than a certain number of callers in queue, or no agents logged in. Some businesses also route specific call types, such as new sales inquiries, straight to overflow during peaks. The right triggers balance customer wait time against keeping calls with your own team when possible.",
      },
      {
        q: "How much does after-hours call answering cost?",
        a: "With Callbrisk you pay per agent hour for the time agents spend on your calls: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Sixty calls a month at four minutes each is four agent hours, about $100–$180 onshore. Your proposal states any minimum, how time is measured and whether nights or holidays are priced differently, before you commit. Compare per-minute and per-call plans in our [answering service cost guide](/blog/answering-service-cost).",
      },
      {
        q: "Can overflow agents use our CRM and scheduling software?",
        a: "Yes. Overflow and after-hours agents can work inside your CRM, help desk, field service or scheduling software with role-based access limited to what they need. This lets them book jobs, update records and create tickets instead of just taking messages. We align their training and knowledge base with your in-house team to keep answers consistent.",
      },
      {
        q: "Is an AI receptionist enough for after-hours calls?",
        a: "It can be for simple, repeatable calls such as hours, directions or booking a standard slot. Calls that need judgment, such as a caller describing water coming through a ceiling or a tenant who cannot tell whether a smell is gas, are better handled by a person who can follow your escalation rules and stay calm with a stressed caller. A hybrid line sends the first kind to AI and the second to people.",
      },
    ],
    guideTitle: "After-hours calls: triage, cost and setup",
    guide: `## After-hours calls by trade

Every after-hours line starts with one decision per call type: page someone now, call back first thing, or book. The examples below are typical starting points; you set the final rules, and each trade page has the full version.

| Business | Calls usually paged to on-call staff | Calls usually held for the morning or booked | Full rules |
|---|---|---|---|
| Plumbing | Water still running, sewage backing up into the home, the only toilet out of action (your rule) | Slow drains, dripping fixtures, water heater quotes | [Plumbing answering service](/services/answering-services/plumbing) |
| HVAC | No heat in freezing weather, no cooling where the occupant is elderly or unwell (your rule) | Tune-ups, filter questions, replacement quotes | [HVAC answering service](/services/answering-services/hvac) |
| Property management | Active leaks, no heat, lockouts you cover, fire or flood damage | Routine repair requests, noise complaints, leasing questions | [Property management answering service](/services/answering-services/property-management) |
| Contractors and builders | Storm damage needing a tarp or board-up, job-site emergencies you list | New project enquiries (booked as estimates), supplier calls | [Contractor and construction answering](/services/answering-services/contractors) |
| Real estate | Time-sensitive offers or showing changes you flag | New buyer and seller enquiries, general questions | [Real estate answering service](/services/answering-services/real-estate) |
| IT and managed service providers | Whole-office outages and security incidents that meet your P1 definition | Single-user problems, printers, how-to questions and access requests, logged as tickets | [IT and MSP answering service](/services/answering-services/it-msp) |
| Electrical contractors | Hot, sparking or burning-smell outlets and panels, water near electrics, a whole building out while neighbors have power | One circuit tripping with nothing hot, panel upgrade and EV charger quotes | [Electrician answering service](/services/answering-services/electrician) |
| Water, fire and mold restoration | Water still coming in, sewage backups, water reaching ceilings or outlets | Mold and odor inspections, adjuster and TPA calls routed to your coordinator | [Restoration answering service](/services/answering-services/restoration) |
| Roofing | Water coming inside during rain, a sagging ceiling, a failed tarp | Hail and wind inspections booked by area, replacement estimates | [Roofing answering service](/services/answering-services/roofing) |
| Pest control | Stinging-insect nests by a door, rodents in commercial kitchens you name (your rule) | Inspections and treatments booked on the route day, re-service requests | [Pest control answering service](/services/answering-services/pest-control) |
| Towing | Stranded drivers wanting a truck, police and crash-scene requests, an owner asking for a release from your lot after hours (your rule) | Auction and dealer transports booked in your slots, impound questions answered from your lot details | [Towing answering service](/services/answering-services/towing) |
| Locksmiths | Car, home and business lockouts, and a child or pet locked in a car (after the caller is told to ring 911) | Rekeys, lock changes, key and fob jobs booked for the next opening | [Locksmith answering service](/services/answering-services/locksmith) |
| Garage door companies | A car shut in behind a door with a broken spring, a door that will not close at night (your rule) | Opener and remote problems, tune-ups and new door estimates booked | [Garage door answering service](/services/answering-services/garage-door) |
| Snow removal contractors | A contract site not cleared before its opening time, a fall or injury report (911 first if someone is hurt) | One-time requests waitlisted or quoted by your rule, pre-season site visits booked | [Snow removal answering service](/services/answering-services/snow-removal) |
| Appliance repair shops | A washer or dishwasher leak that will not stop, a refrigerator that has stopped cooling (your rule); gas smells go to 911 first | Diagnostic visits booked with brand, model and payer recorded | [Appliance repair answering service](/services/answering-services/appliance-repair) |
| Auto repair shops | A breakdown where the driver wants a tow to your shop tonight (your rule); 911 first if anyone is hurt or the car is in a traffic lane | Diagnostic and maintenance visits booked with the VIN taken, after-hours drop-offs logged for the first advisor | [Auto repair answering service](/services/answering-services/auto-repair) |

Two calls never wait for your rules. A caller who smells gas is told to leave the building on foot and call 911 from a safe place, following [federal pipeline-safety guidance](https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do). A caller whose carbon monoxide alarm is sounding, or who has headache, dizziness or nausea at home, is told to get to fresh air and call 911, following [CPSC guidance](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center). Agents then page your on-call person or log the call, depending on your rules.

## How after-hours answering is priced

Answering services sell the same work in five different units. The unit decides who pays for long calls, short calls and spam.

| Billing unit | How it works | Published examples (read 8 Dec 2026) | Watch for |
|---|---|---|---|
| Per minute, bundled | A monthly fee includes a set number of minutes; extra minutes cost more | AnswerConnect sells monthly minute plans and counts after-call work as billable time; ThePricer lists live-service overage rates of about $1.85–$2.60 a minute | Rounding up to the full minute; message write-up counted as talk time |
| Per call | A monthly fee covers a set number of calls | Smith.ai human plans start at $300 including 30 calls, with each extra call at $11.50 (as listed by ThePricer) | Spam and wrong numbers counting as calls |
| Low-volume monthly plan | A small flat fee with limited details taken per call | AnsweringService.com plans from $25 a month; ReceptionHQ from $25–$50 a month | After-hours surcharges: ReceptionHQ adds one outside 5am–7pm MST on weekdays; AnsweringService.com says it has none |
| Per booked job | You pay only when a call becomes an appointment | PlumbLine Answers, a plumbing specialist, bills per booked call | Who decides what counts as booked |
| Per agent hour | You pay for agent time on your calls at an hourly rate | Callbrisk: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore ([full rates](/pricing)) | Minimums and how time is measured, which your proposal states |

## What Callbrisk's hourly billing works out to

Callbrisk bills an after-hours line per agent hour for handle time: the time agents spend on your calls, at the published ranges. Take a business that gets 60 calls a month after hours, averaging four minutes each including the message write-up. That is 240 minutes, or four agent hours.

| Agent location | Rate per agent hour | Four hours | Same rate per agent minute |
|---|---|---|---|
| Onshore | $25–$45 | $100–$180 | $0.42–$0.75 |
| Nearshore | $8–$18 | $32–$72 | $0.13–$0.30 |
| Offshore | $6–$14 | $24–$56 | $0.10–$0.23 |

These figures are illustrative and come before any minimum in your proposal. For comparison, the same 240 minutes at the $1.85–$2.60 overage rates ThePricer lists would come to $444–$624 before any plan allowance; bundled plans bring that effective rate down. Plan for your busiest month, not your average one: a cold snap or storm that triples calls to 180 also triples the hours, to 12, or $300–$540 onshore. To try your own night and weekend volumes, the [answering service cost calculator](/tools/answering-service-cost-calculator) shows what a per-minute plan's rounding, wrap-up time and overage do to the same calls, next to handle time per agent hour.

Before you commit, your written proposal sets out the agent location and hourly rate for your line, any monthly minimum, how time is measured, whether nights, weekends or holidays are priced differently, any one-time setup cost, and the length and success measures of a pilot if you start with one.

## Questions to settle before you forward your number

Get these answered in writing by any answering service you are considering, us included:

1. How is time or each call counted: by the second, rounded up to the minute, or per call? Is message write-up included?
2. Is there a monthly minimum, and what happens in a month you use less?
3. Do nights, weekends or holidays cost more?
4. Are spam, robocalls and wrong numbers billed?
5. Who updates the on-call schedule, how, and how quickly does a change take effect?
6. What happens when the on-call person does not answer: how long before the backup is tried, and then the owner?
7. How are messages delivered for urgent and non-urgent calls, and can you hear the recordings?
8. How much notice ends the service, and do you keep your call records?

When the answers check out, our step-by-step guide on [how to forward calls to an answering service](/blog/how-to-forward-calls-to-an-answering-service) lists the carrier forwarding codes and the test calls to place before the line goes live.

## Live agents, an AI receptionist or both

| | Live agents | AI receptionist | Both |
|---|---|---|---|
| Best at | Distressed callers, judgment calls, messy addresses, callers who ask for a person | High volumes of simple, repeatable requests | AI answers simple requests first, people take anything urgent or unclear |
| Weak at | Very large spikes unless overflow capacity is planned | Calls that do not fit the script; callers who refuse to talk to a machine | Needs clear hand-off rules so urgent callers are not stuck in a loop |
| Set up with | A rules sheet, on-call list and test calls | A script, a knowledge base and escalation triggers | Both, plus the hand-off rule |

If you are weighing a hybrid line, see our [conversational AI options](/technology/conversational-ai).

## Test the line before it goes live

Before your number forwards, place these calls yourself or have us place them while you listen:

- An emergency at 2 a.m. under your rules (a burst pipe, a no-heat call in a freeze, a tenant leak). Check that the right person is paged and that the backup is tried if they do not answer.
- A routine booking. Check that it lands in the right slot or message format.
- A caller outside your service area. Check that it is declined politely and not booked.
- A caller who asks "Am I talking to a real person?" Check that the answer is honest and the call continues.
- A wrong number or sales pitch. Check that it is ended quickly and not sent to you as a message.

Fix the rules sheet after each failed test, then repeat it. Go through the first two weeks of messages with us, and adjust any question that sent a page out unnecessarily.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- AnswerConnect, [after-hours answering service](https://www.answerconnect.com/services/answering-services/after-hours-answering) (monthly minute plans; after-call work counted), read 8 Dec 2026.
- ReceptionHQ, [after-hours virtual receptionist](https://www.receptionhq.com/service/live-call-answering/after-hours-virtual-receptionist/) (plans from $25 to $50 a month; surcharge outside 5am–7pm MST weekdays), read 8 Dec 2026.
- AnsweringService.com, [after-hours virtual reception](https://www.answeringservice.com/solutions/after-hours-virtual-reception/) (from $25 a month; "no after-hours surcharge"), read 8 Dec 2026.
- ThePricer, [How Much Does After Hours Answering Service Cost?](https://thepricer.org/how-much-does-after-hours-answering-service-cost/) (updated 22 Aug 2026; overage range and Smith.ai per-call plan), read 8 Dec 2026.
- PlumbLine Answers, [plumbing answering service](https://plumblineanswers.org/plumbing-answering-service/) (pay per booked call), read 8 Dec 2026.
- PHMSA, [Pipeline Leak Recognition and What to Do](https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do); CPSC, [Carbon Monoxide Information Center](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center); both read 8 Dec 2026.
`,
  },
  {
    slug: "customer-retention",
    name: "Customer Retention",
    category: "cx",
    icon: "handshake",
    shortDescription:
      "Save desks, proactive outreach and win-back campaigns that reduce cancellations and recover lapsed customers, measured on revenue actually retained.",
    metaTitle: "Customer Retention Services and Save Desks",
    metaDescription:
      "Customer retention services that reduce churn with trained save desk agents, proactive outreach and win-back campaigns, reported on revenue saved, not calls.",
    primaryKeyword: "customer retention services",
    secondaryKeywords: [
      "customer retention call center",
      "save desk",
      "churn reduction",
      "win-back campaigns",
      "retention outreach",
      "cancellation prevention",
    ],
    h1: "Customer Retention Services That Keep More of the Customers You Win",
    heroSubtitle:
      "We run save desks, proactive outreach and win-back calling that address why customers leave and give them a real reason to stay.",
    intro: [
      "Customer retention services are outsourced programs that reduce churn: a save desk for cancellation requests, proactive calls to at-risk customers, renewal and payment reminders, and win-back campaigns for former customers. Callbrisk staffs them per agent hour, at $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore, with offers limited to what your policy allows.",
      "Churn reduction starts with understanding why people leave. Our agents capture a structured cancellation reason on every call, so you can see whether churn is driven by price, service failures, competitor offers, life changes or confusion about the product. That data shapes the save offers agents can make and often points to fixes upstream in billing, onboarding or product.",
      "Good save desks listen first and offer second. Agents are trained to resolve the underlying problem, present an offer matched to the stated reason, such as a downgrade, pause or service fix, and accept a firm no respectfully. Cancellation must stay easy to complete, so we design save flows around applicable state automatic renewal laws and consumer protection rules.",
    ],
    benefits: [
      {
        title: "Revenue saved, not calls handled",
        text: "Programs are measured on saved accounts that are still active months later, so incentives reward durable saves.",
      },
      {
        title: "Reason-matched offers",
        text: "Cancellation prevention works best when agents use an offer matrix tied to cancellation reasons, so a price objection and a service complaint get different responses.",
      },
      {
        title: "Proactive risk outreach",
        text: "Using signals you share, such as declining usage, failed payments or expiring contracts, we contact at-risk customers before they call to cancel.",
      },
      {
        title: "Win-back campaigns",
        text: "Former customers are re-engaged with timed offers based on why they left and how long ago they cancelled.",
      },
      {
        title: "Churn intelligence",
        text: "Structured cancellation reasons and verbatims give your product, pricing and service teams evidence about what drives churn.",
      },
    ],
    included: [
      "Dedicated save desk for inbound cancellation requests",
      "Cancellation reason taxonomy and offer matrix",
      "Proactive retention outreach to at-risk customer segments",
      "Failed payment and renewal reminder calls",
      "Win-back calling to lapsed customers",
      "Save-flow review against applicable renewal and cancellation laws",
      "Saved-revenue and save durability reporting",
      "Monthly churn insight reviews with your team",
    ],
    process: [
      {
        title: "Diagnose churn",
        text: "We analyze cancellation data, call recordings and customer segments to find the biggest, most addressable reasons customers leave.",
      },
      {
        title: "Design the offer matrix",
        text: "We map each cancellation reason to approved responses and offers, with discount limits and clear rules for honoring a firm cancellation.",
      },
      {
        title: "Launch save and outreach teams",
        text: "Trained agents in our customer retention call center take inbound cancellation calls and run proactive and win-back campaigns on the segments you prioritize.",
      },
      {
        title: "Track durable saves",
        text: "We follow saved customers for months, not days, and refine offers and scripts based on which saves actually stick.",
      },
    ],
    metrics: [
      "Save rate on cancellation requests",
      "Save durability (still active at 30, 60 and 90 days)",
      "Revenue retained per agent hour",
      "Win-back reactivation rate",
      "Net churn rate",
      "Offer cost per saved account",
    ],
    relatedIndustries: [
      "home-security",
      "home-warranty",
      "auto-insurance",
      "retail-ecommerce",
      "nonprofit",
      "financial-services",
    ],
    relatedServices: [
      "customer-service",
      "upselling-cross-selling",
      "inbound-call-center",
    ],
    faqs: [
      {
        q: "What is a save desk?",
        a: "A save desk is a team of agents dedicated to handling customer cancellation requests. Instead of processing every cancellation immediately, agents learn why the customer wants to leave, try to solve the underlying issue and, where appropriate, present an offer such as a discount, downgrade or pause. If the customer still wants to cancel, the agent processes it promptly.",
      },
      {
        q: "How do customer retention services reduce churn?",
        a: "They reduce churn in three ways: saving customers who call to cancel, contacting at-risk customers before they decide to leave, and winning back customers who already left. Just as important, they capture structured reasons for every cancellation, which helps companies fix the pricing, billing, onboarding or service problems that caused customers to leave in the first place.",
      },
      {
        q: "What is a good customer retention rate?",
        a: "It varies widely by industry, contract type and price point, so benchmarks from other industries can mislead. Subscription businesses usually track monthly churn, while insurers and service contract companies focus on renewal rates. A more useful goal is improving your own baseline segment by segment, and measuring whether saved customers are still active months later.",
      },
      {
        q: "Is it legal to require customers to speak with a retention agent before cancelling?",
        a: "Rules vary. Several states have automatic renewal laws that require easy cancellation methods, and regulators have scrutinized cancellation flows that are hard to complete. A save offer is generally less risky when it does not obstruct or unreasonably delay a cancellation. We design save flows to respect a clear cancellation request, but your counsel should review your specific process.",
      },
      {
        q: "What is a win-back campaign?",
        a: "A win-back campaign contacts former customers to bring them back. Effective programs segment lapsed customers by why and when they left, then present an offer or update that addresses that reason, such as a new plan, improved service or a returning-customer price. Calls follow consent and do-not-call rules, including limits on how long an established business relationship lasts.",
      },
    ],
  },
  {
    slug: "data-annotation",
    name: "Data Annotation",
    category: "back-office",
    icon: "database",
    shortDescription:
      "Human-labeled training and evaluation data for AI models, including text, audio, image and LLM response annotation with consensus QA and rubric checks.",
    metaTitle: "Data Annotation Services for AI Training Data",
    metaDescription:
      "Data annotation services for text, audio, image and LLM data. Trained annotators, consensus QA and rubric adherence checks deliver consistent AI training data.",
    primaryKeyword: "data annotation services",
    secondaryKeywords: [
      "data labeling services",
      "AI training data",
      "text annotation",
      "audio transcription",
      "RLHF annotation",
      "human-in-the-loop",
    ],
    h1: "Data Annotation Services With Consensus QA and Rubric Discipline",
    heroSubtitle:
      "Trained, managed annotation teams that label, transcribe, rank and review data for machine learning and generative AI, with quality you can measure.",
    intro: [
      "Data annotation services provide trained people who label raw data so machine learning models can learn from it or be evaluated against it. Work includes tagging text, transcribing and labeling audio, drawing boxes or polygons on images, and rating or ranking AI-generated responses, all according to detailed guidelines and measured quality checks.",
      "Contact center operations translate naturally to data labeling services: both depend on recruiting at scale, training people on detailed procedures, measuring accuracy and running calibration sessions. Contact center experience is especially useful for conversational AI training data, such as call transcripts, intent tagging and chatbot evaluation, because annotators understand how real customers speak.",
      "Quality is the product. We use gold-standard test items, multi-annotator consensus and adjudication by senior reviewers to catch disagreements, and we track inter-annotator agreement over time. For generative AI work, reviewers score adherence to your rubric item by item, flag ambiguous guidelines and send edge cases back to you so the rubric itself improves.",
    ],
    benefits: [
      {
        title: "Broad labeling coverage",
        text: "Text classification, entity tagging, sentiment and intent labeling, audio transcription, image annotation and LLM response evaluation from one managed team.",
      },
      {
        title: "Measurable quality",
        text: "Gold-standard items, consensus scoring and inter-annotator agreement give you numbers, not just assurances, on label quality.",
      },
      {
        title: "Rubric adherence for generative AI",
        text: "Reviewers apply your scoring rubric consistently, document their rationale and escalate cases the rubric does not cover.",
      },
      {
        title: "Managed, scalable teams",
        text: "Dedicated pods with team leads support ongoing human-in-the-loop review and scale up or down by project phase without the turnover and inconsistency of open crowd platforms.",
      },
      {
        title: "Controlled data handling",
        text: "Work happens in your tools or ours with role-based access, restricted devices where required and agreed data retention and deletion.",
      },
    ],
    included: [
      "Guideline review and pilot batch to surface ambiguities",
      "Text annotation: classification, entity tagging, sentiment and intent",
      "Audio transcription, speaker labeling and timestamping",
      "Image annotation: bounding boxes, polygons and classification",
      "LLM evaluation: preference ranking, rubric scoring and response rewriting",
      "Gold-standard tasks, consensus labeling and senior adjudication",
      "Inter-annotator agreement and accuracy reporting",
      "Work in your labeling platform or ours",
    ],
    process: [
      {
        title: "Guidelines and pilot",
        text: "We review your guidelines, label a pilot batch, and return a list of ambiguous cases and suggested rule clarifications before scaling.",
      },
      {
        title: "Train and qualify annotators",
        text: "Annotators study the guidelines and must pass a qualification set scored against gold-standard answers before touching production data.",
      },
      {
        title: "Label with layered QA",
        text: "Production work runs with embedded gold items, overlapping assignments for consensus and senior review of every disagreement.",
      },
      {
        title: "Report and recalibrate",
        text: "Weekly reports cover throughput, accuracy and agreement, and calibration sessions realign the team whenever guidelines change.",
      },
    ],
    metrics: [
      "Label accuracy against gold-standard items",
      "Inter-annotator agreement",
      "Rubric adherence score on reviewed items",
      "Throughput per annotator hour",
      "Rework and adjudication rate",
      "Turnaround time per batch",
    ],
    relatedIndustries: [
      "b2b-technology",
      "healthcare",
      "financial-services",
      "retail-ecommerce",
      "legal",
    ],
    relatedServices: [
      "customer-service",
      "inbound-call-center",
      "outbound-call-center",
    ],
    faqs: [
      {
        q: "What is data annotation?",
        a: "Data annotation is the process of adding labels to raw data, such as text, audio, images or video, so machine learning models can learn patterns from it. Examples include tagging the intent of a customer message, transcribing speech, drawing a box around an object in a photo or ranking two chatbot answers by quality. Labeled data is used for both training and evaluation.",
      },
      {
        q: "What is the difference between data annotation and data labeling?",
        a: "The terms are mostly used interchangeably. Some teams use data labeling for simpler tasks, such as assigning a single category to an item, and data annotation for richer work, such as marking entities within text, segmenting images or adding timestamps to audio. In practice, data annotation services usually cover both, along with transcription and model output evaluation.",
      },
      {
        q: "How do you measure data annotation quality?",
        a: "Common quality measures include accuracy against gold-standard items with known correct answers, inter-annotator agreement when several people label the same item, and reviewer audit scores. Agreement statistics such as Cohen's or Fleiss' kappa adjust for chance agreement. Disagreements go to senior reviewers for adjudication, and recurring patterns usually reveal guideline gaps that need clarification.",
      },
      {
        q: "What is RLHF annotation?",
        a: "RLHF stands for reinforcement learning from human feedback. Annotators compare or rate AI model responses, typically choosing which of two answers is better or scoring responses against a rubric for helpfulness, accuracy, safety and tone. That human preference data helps train and evaluate generative models. The work requires careful reading, strong writing skills and consistent application of the rubric.",
      },
      {
        q: "How much do data annotation services cost?",
        a: "Pricing is usually per annotator hour or per labeled item. Per-item pricing suits simple, high-volume tasks with predictable effort, while hourly pricing fits complex work such as LLM evaluation, medical text or long-form audio. Cost also depends on required expertise, language, quality targets such as overlap and review levels, and the security environment the data requires.",
      },
    ],
  },
];
