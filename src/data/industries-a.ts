import type { Industry } from "@/lib/types";

export const industriesA: Industry[] = [
  // ---------------------------------------------------------------------------
  // Medicare
  // ---------------------------------------------------------------------------
  {
    slug: "medicare",
    name: "Medicare",
    group: "insurance",
    icon: "shield-plus",
    shortDescription: "Medicare call center seats for carriers, FMOs and agencies: AEP ramp, beneficiary screening, response-ad calls and member follow-up, billed per agent hour.",
    metaTitle: "Medicare Call Center Outsourcing for AEP",
    metaDescription: "Callbrisk staffs Medicare call center programs for AEP, OEP and SEP volume: TPMO-scripted screening and handoffs to licensed agents, billed per agent hour.",
    primaryKeyword: "medicare call center",
    secondaryKeywords: [
      "aep call center",
      "medicare call center outsourcing",
      "medicare enrollment call center",
      "medicare inbound call center",
      "tpmo call center",
    ],
    h1: "Medicare Call Center Outsourcing for AEP and Year-Round Volume",
    heroSubtitle: "Callbrisk adds trained screeners and service agents to your Medicare operation for the Annual Enrollment Period and the months around it, billed per agent hour, with your TPMO disclaimer and licensed handoff written into every call flow.",
    introTitle: "What a Medicare call center program covers",
    challengesTitle: "Why Medicare teams add outside seats for AEP",
    approachTitle: "What Callbrisk agents do on a Medicare program",
    servicesTitle: "Call center services Medicare programs use",
    intro: [
      "Callbrisk runs Medicare call center programs for carriers, FMOs, agencies and call centers that need more seats than their own floor can staff. Agents answer response-ad calls, screen beneficiaries for Parts A and B, ZIP and enrollment period, and hand eligible callers to your licensed agents. Programs are billed per agent hour at the ranges on our [pricing page](/pricing).",
      "Medicare volume follows the calendar. The Annual Enrollment Period (October 15 to December 7) compresses much of the year's sales into about eight weeks, the Medicare Advantage Open Enrollment Period runs January 1 to March 31, and Special Enrollment Periods and turning-65 prospects fill the rest of the year. A program is planned to that curve: seats added and trained before October 15, scheduled by interval through December 7, then reduced to the year-round team you need.",
      "Plan conversations stay with your licensed agents. Callbrisk agents never discuss benefits or enroll anyone; they read your disclaimer on a recorded line, confirm eligibility facts and bring your licensed agent onto the call.",
    ],
    challenges: [
      {
        title: "AEP capacity whiplash",
        text: "Call volume can multiply during the Annual Enrollment Period, then drop sharply in January. In-house teams either miss calls in the fall or carry idle agents the rest of the year.",
      },
      {
        title: "Strict CMS marketing rules",
        text: "TPMO disclaimers, full call recording, scope-of-appointment documentation and limits on unsolicited contact leave no room for improvised scripts or loosely sourced lists.",
      },
      {
        title: "Licensed time spent on unqualified callers",
        text: "Agents lose hours to callers without Part B, outside your plan service areas or with no valid election period, which drags down enrollments per agent hour.",
      },
    ],
    solutions: [
      {
        title: "Eligibility screening",
        text: "Screeners confirm Part A and Part B status, ZIP and county, current plan, Medicaid or Extra Help status, and which enrollment period applies before any handoff.",
      },
      {
        title: "TPMO-ready scripting",
        text: "Your disclaimer, consent language and recording notice open every call, and QA reviews check each agent's adherence on an ongoing basis.",
      },
      {
        title: "Response-ad call handling",
        text: "TV, mail and digital response calls are answered in your name, with the lead source captured and callers who have no valid election period logged rather than passed on.",
      },
      {
        title: "Handoff to your licensed agents",
        text: "Screeners never discuss plan benefits. They introduce the beneficiary, pass captured data to your CRM and remain on the call until your licensed agent picks up.",
      },
      {
        title: "AEP seat ramp",
        text: "Trained screeners are added before October 15, scheduled by interval and day of week, and released after December 7 so you are not paying for idle seats in January.",
      },
      {
        title: "Turning-65 and SEP follow-up",
        text: "Between peaks, agents work turning-65 requests, SEP inquiries and post-enrollment welcome calls for beneficiaries who asked to be contacted.",
      },
    ],
    compliance: [
      "CMS requires third-party marketing organizations (TPMOs) to state a standardized disclaimer within the first minute of a sales call; we script it verbatim with your current organization and plan counts.",
      "TPMO marketing, sales and enrollment calls must be recorded in their entirety, and recordings are retained according to CMS record-retention requirements.",
      "A documented scope of appointment is required before a personal marketing appointment, and a 48-hour waiting period applies in many cases; we schedule follow-ups with those timing rules in mind.",
      "CMS restricts unsolicited contact with beneficiaries, so we call only consumers who requested contact and scrub every list against the National DNC Registry, internal DNC lists and applicable state rules.",
    ],
    relatedServices: [
      "inbound-call-center",
      "after-hours-overflow",
      "lead-qualification",
      "appointment-setting",
      "customer-service",
    ],
    faqs: [
      {
        q: "How is a Medicare call center program priced?",
        a: "Callbrisk prices Medicare programs per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, as published on our [pricing page](/pricing). Your written proposal sets the seat count, hours and AEP ramp dates. Licensing, recording and script complexity move a program within those ranges, and any setup fee is itemized in the proposal before you commit.",
      },
      {
        q: "How do you keep Medicare calls within CMS marketing rules?",
        a: "Every call starts from permission-based contact: an inbound call, a web form with clear consent language or a direct request for information. Agents read your TPMO disclaimer, the full call is recorded, and plan discussion waits for your licensed agent. Lists are scrubbed against DNC databases, and scripts are reviewed with your compliance team before the first call.",
      },
      {
        q: "When is the busiest time for Medicare call centers?",
        a: "The Annual Enrollment Period, October 15 through December 7, is the peak, because beneficiaries can switch Medicare Advantage and Part D plans. Volume stays elevated during the Medicare Advantage Open Enrollment Period from January 1 to March 31. Turning-65 prospects and Special Enrollment Periods, such as a move or loss of coverage, create steadier demand the rest of the year.",
      },
      {
        q: "Can unlicensed call center agents talk to Medicare beneficiaries?",
        a: "Unlicensed screeners can typically handle non-sales tasks such as confirming interest, collecting basic eligibility information and scheduling. Discussing specific plan benefits or enrolling a beneficiary requires a licensed, appointed agent. Exact boundaries vary by state and carrier, so we build scripts with your compliance team and hand off to a licensed agent before any plan conversation begins.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // ACA Health Insurance
  // ---------------------------------------------------------------------------
  {
    slug: "aca-health-insurance",
    name: "ACA Health Insurance",
    group: "insurance",
    icon: "heart-pulse",
    shortDescription: "Open Enrollment and SEP call center seats for health agencies and carriers: household screening, overflow coverage and licensed handoffs, billed per agent hour.",
    metaTitle: "ACA Open Enrollment Call Center Outsourcing",
    metaDescription: "Callbrisk staffs ACA Open Enrollment and SEP call center programs: household and income screening, overflow and handoffs to licensed agents, per agent hour.",
    primaryKeyword: "open enrollment call center",
    secondaryKeywords: [
      "aca call center",
      "health insurance call center outsourcing",
      "marketplace enrollment call center",
      "special enrollment period call center",
      "health insurance overflow calls",
    ],
    h1: "ACA Open Enrollment Call Center Outsourcing",
    heroSubtitle: "Callbrisk adds screeners and overflow agents to your health insurance operation for Open Enrollment and Special Enrollment Periods, billed per agent hour, so your Marketplace-registered agents spend their time on enrollable shoppers.",
    introTitle: "What an ACA enrollment call center program covers",
    challengesTitle: "Why health agencies add seats for Open Enrollment",
    approachTitle: "What Callbrisk agents do during enrollment season",
    servicesTitle: "Call center services ACA programs use",
    intro: [
      "Callbrisk runs ACA call center programs for health insurance agencies, carriers and call centers that need extra seats for Open Enrollment and Special Enrollment Periods. Agents answer and place calls in your name, screen household size, income range, ZIP and coverage status, and hand enrollable shoppers to your licensed agents. Programs are billed per agent hour at our published [rates](/pricing).",
      "Marketplace sales run on two clocks. Open Enrollment each fall brings the bulk of new business in a few weeks, while Special Enrollment Periods triggered by job loss, a move, marriage or a new baby create year-round opportunities with short deadlines. Seats are planned for both: a larger team ahead of November 1 with evening and weekend shifts, and a smaller team for SEP calls the rest of the year.",
      "Plan recommendations, applications and consent capture stay with your registered agents. Callbrisk screeners gather the facts those agents need and never quote a premium.",
    ],
    challenges: [
      {
        title: "Open Enrollment compression",
        text: "Most annual volume lands in a short fall window, and every missed or abandoned call is a household that may enroll elsewhere or stay uninsured.",
      },
      {
        title: "Subsidy and eligibility confusion",
        text: "Shoppers rarely know whether they qualify for premium tax credits, Medicaid or a Special Enrollment Period, so agents burn time on callers who can't enroll yet.",
      },
      {
        title: "Scrutiny of unauthorized enrollments",
        text: "CMS has tightened oversight of enrollments and plan switches made without documented consumer consent, raising the stakes on lead sourcing and call documentation.",
      },
    ],
    solutions: [
      {
        title: "Subsidy pre-screening",
        text: "Agents gather household size, projected annual income and any employer coverage offer so your licensed team can quickly estimate tax credit or Medicaid eligibility.",
      },
      {
        title: "SEP qualification",
        text: "Agents ask about qualifying life events and their dates, such as lost coverage, a move or a new child, and flag shoppers whose window is about to close.",
      },
      {
        title: "Open Enrollment seat ramp",
        text: "Trained screeners are added before November 1, with extended evening and weekend hours and overflow routing when your own queue backs up.",
      },
      {
        title: "Licensed agent handoff",
        text: "Handoffs include a verbal introduction and a CRM data pass, so your Marketplace-registered agents never re-ask screening questions.",
      },
      {
        title: "Retention and document follow-up",
        text: "Off-season, agents run renewal reminders, data-matching document follow-ups and payment reminders that help enrolled members keep coverage active.",
      },
    ],
    compliance: [
      "Plan recommendations and enrollment stay with your licensed agents, who must be registered with CMS to sell on the federal Marketplace; our screeners don't complete applications.",
      "CMS requires agents and brokers to document consumer consent before helping with a Marketplace application, so transfers are structured for your agent to capture that consent on a recorded line.",
      "Outbound calls follow the TCPA, the Telemarketing Sales Rule and state mini-TCPA laws; we dial only consented records and scrub against the National DNC Registry.",
      "Scripts avoid promises such as guaranteed $0 premiums; any price conversation belongs to your licensed agent after eligibility is reviewed.",
    ],
    relatedServices: [
      "inbound-call-center",
      "after-hours-overflow",
      "lead-qualification",
      "customer-retention",
      "customer-service",
    ],
    faqs: [
      {
        q: "What does an ACA open enrollment call center do?",
        a: "It answers and places calls for a health insurance agency or carrier during Open Enrollment and Special Enrollment Periods. Agents screen household size, income range, ZIP and current coverage, handle overflow when your queue backs up, and pass enrollable shoppers to licensed, Marketplace-registered agents. Callbrisk staffs these programs per agent hour and plans seats around the enrollment calendar.",
      },
      {
        q: "Can you sell ACA plans outside Open Enrollment?",
        a: "Yes, if the consumer qualifies for a Special Enrollment Period. Common qualifying events include losing other health coverage, moving to a new area, getting married, or having or adopting a child, and the window is usually 60 days from the event. People eligible for Medicaid or CHIP can apply any time. Our screeners ask about these events and dates before a handoff.",
      },
      {
        q: "How do you pre-screen for ACA subsidy eligibility?",
        a: "Premium tax credits depend mainly on household size, projected annual income and whether the person has access to affordable employer coverage. Our agents collect those details, plus ZIP code and current coverage, without quoting plans or prices. Your licensed agent then runs the official eligibility estimate, which speeds up the conversation and avoids passing on shoppers who can't enroll.",
      },
      {
        q: "How is an ACA call center program priced?",
        a: "Callbrisk bills enrollment-season programs per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, the ranges on our [pricing page](/pricing). Your proposal sets the seat count, shift pattern and ramp dates for Open Enrollment. Coverage hours, licensing needs and integrations move the rate within those ranges, and any setup fee is itemized before you commit.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Medicaid
  // ---------------------------------------------------------------------------
  {
    slug: "medicaid",
    name: "Medicaid",
    group: "insurance",
    icon: "clipboard-check",
    shortDescription:
      "Inbound and outreach support for Medicaid managed care plans and program partners, from application questions to renewal reminders and member services.",
    metaTitle: "Medicaid Call Center Outsourcing for MCOs",
    metaDescription:
      "Medicaid call center outsourcing for managed care plans: application help, renewal outreach and member services, billed per agent hour at published rates.",
    primaryKeyword: "medicaid call center outsourcing",
    secondaryKeywords: [
      "medicaid enrollment call center",
      "medicaid call center",
      "medicaid renewal outreach",
      "medicaid member services outsourcing",
      "medicaid managed care call center",
      "medicaid redetermination outreach",
    ],
    h1: "Medicaid Call Center Outsourcing for Managed Care Plans",
    heroSubtitle:
      "Agents help applicants and members with applications, renewals and plan questions, using HIPAA-aligned workflows and the scripts your program approves.",
    introTitle: "What a Medicaid call center program handles",
    challengesTitle: "What makes Medicaid member outreach hard",
    approachTitle: "How Callbrisk supports Medicaid programs",
    servicesTitle: "Call center services Medicaid programs use",
    intro: [
      "Medicaid call center outsourcing gives managed care plans and program partners extra trained agents for application help, renewals and member questions. Callbrisk staffs these programs per agent hour, at $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore, handling inbound calls and approved outreach with HIPAA-aligned workflows and the scripts your state contract requires.",
      "Medicaid volume is driven by renewals as much as new applications. When a state cannot renew a member from data it already holds, it sends a pre-filled renewal form with at least 30 days to respond, and a member who never sends it back can be terminated for that reason alone (42 CFR 435.916). A federal law signed on 4 July 2025 (Public Law 119-21) adds two changes for many adults in the ACA expansion group, starting no later than the first quarter after 31 December 2026: eligibility renewed every 6 months instead of every 12, and a community engagement requirement, such as 80 hours a month of work, as a condition of coverage. Plain-language outreach before each deadline helps eligible people stay covered.",
    ],
    challenges: [
      {
        title: "Procedural disenrollment",
        text: "Eligible members lose coverage when renewal packets go to old addresses or document requests go unanswered, costing plans revenue and members continuity of care.",
      },
      {
        title: "Unpredictable surge volume",
        text: "Renewal cycles, policy changes and state notice mailings create call spikes that in-house member services teams can't absorb without long hold times.",
      },
      {
        title: "Strict marketing and privacy limits",
        text: "Managed care plans can't cold-call potential enrollees, and member calls involve protected health information, so outreach needs tight scripting and access controls.",
      },
    ],
    solutions: [
      {
        title: "Renewal outreach campaigns",
        text: "Agents contact members ahead of renewal dates to confirm addresses, explain required documents and point them to the state's submission channels.",
      },
      {
        title: "Inbound member services",
        text: "We answer questions about ID cards, covered benefits, provider search, transportation benefits and PCP changes using your knowledge base and escalation paths.",
      },
      {
        title: "Application assistance",
        text: "Trained agents walk applicants through application steps and document checklists, while eligibility determinations stay with the state agency.",
      },
      {
        title: "Language access",
        text: "The languages agents handle directly, and how calls in other languages are routed, are written into your proposal against your contract's language-access terms.",
      },
      {
        title: "Surge and overflow coverage",
        text: "We absorb renewal-cycle peaks and after-hours overflow so answer times and service levels stay within your contract targets.",
      },
    ],
    compliance: [
      "Federal Medicaid managed care rules bar plans, and the contractors working for them, from door-to-door, telephone, email, texting or other cold-call marketing to potential enrollees (42 CFR 438.104), so our outbound work focuses on current members and applicants as your contract allows.",
      "Member calls involve protected health information; we use HIPAA-aligned workflows, including identity verification, role-based access and minimum-necessary data handling. Those are the safeguards named in HIPAA's minimum-necessary, verification and access-management standards (45 CFR 164.502(b), 164.514(h) and 164.308(a)(4)).",
      "Autodialed or prerecorded-voice calls to cell phones need the called person's prior express consent unless made for an emergency purpose (47 CFR 64.1200(a)(1)), so we follow the consent rules and calling windows your program's counsel defines.",
      "Federal rules require free oral interpretation in every non-English language, not only the ones a state lists as prevalent (42 CFR 438.10(d)); state contracts can add recording and reporting standards, and we configure scripts, QA and reports to match them.",
    ],
    relatedServices: [
      "inbound-call-center",
      "customer-service",
      "customer-retention",
      "after-hours-overflow",
      "outbound-call-center",
    ],
    faqs: [
      {
        q: "What does a Medicaid enrollment call center do?",
        a: "A Medicaid enrollment call center answers applicant and member questions, explains which documents the state needs, reminds members about upcoming renewals and resolves plan issues such as ID cards or provider changes. Final eligibility decisions are made by the state Medicaid agency, or by another government agency it delegates them to, never by a call center (42 CFR 431.10). Outsourced teams typically support managed care plans, community partners and program administrators during busy renewal cycles.",
      },
      {
        q: "Can Medicaid managed care plans make outbound calls?",
        a: "Plans can generally contact their own members about renewals, care programs and benefits, but federal rules prohibit cold-call marketing to potential enrollees by phone, text, email or door-to-door. State contracts may add restrictions on scripts, timing and materials. We build outreach programs around the member lists and approved scripts your compliance team provides, never purchased prospect lists.",
      },
      {
        q: "How can a call center reduce Medicaid procedural disenrollment?",
        a: "A procedural termination is one made because the renewal form or requested information never came back, not because the member was found ineligible; a member who returns the form within 90 days of the termination, or a longer period the state sets, must be reconsidered without a new application (42 CFR 435.916). Outreach calls before the renewal date confirm addresses, explain which documents are needed and direct members to the fastest submission channel. Follow-up calls after packets are mailed reach members who haven't responded, giving them a chance to complete renewal before their coverage ends.",
      },
      {
        q: "Which languages can Medicaid member services cover?",
        a: "Tell us during scoping which languages your state contract requires. The proposal states which languages agents handle directly and how calls in any other language are routed, and scripts are prepared for each language the program covers.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Final Expense
  // ---------------------------------------------------------------------------
  {
    slug: "final-expense",
    name: "Final Expense",
    group: "insurance",
    icon: "handshake",
    shortDescription: "Final expense call center teams for carriers, agencies and IMOs: TV and mail response lines, senior-paced screening and policyholder calls, billed per agent hour.",
    metaTitle: "Final Expense Call Center for TV and Mail Ads",
    metaDescription: "Callbrisk runs final expense call center programs: TV and mail response lines, senior-paced screening and handoffs to licensed agents, billed per agent hour.",
    primaryKeyword: "final expense call center",
    secondaryKeywords: [
      "final expense call center outsourcing",
      "final expense inbound calls",
      "burial insurance call center",
      "final expense telemarketing",
      "senior insurance call center",
    ],
    h1: "Final Expense Call Center for Response Lines and Outbound Programs",
    heroSubtitle: "Callbrisk answers your final expense response lines and runs outbound programs on consented requests, billed per agent hour, with agents coached to talk with seniors at their pace and to hand off before any product talk.",
    introTitle: "What a final expense call center program covers",
    challengesTitle: "Why final expense calls need a dedicated team",
    approachTitle: "What Callbrisk agents do on a final expense program",
    servicesTitle: "Call center services final expense programs use",
    intro: [
      "Callbrisk staffs final expense call center programs for carriers, agencies and IMOs that advertise on TV, radio, mail or the web. Agents answer response calls in your name, confirm age, key health answers, coverage goal and payment method, and bring your licensed agent onto the line. Programs are billed per agent hour at the ranges on our [pricing page](/pricing).",
      "Final expense buyers are typically 50 to 85 and rarely buy when they feel rushed. Agents speak at a comfortable pace, check for understanding and find out who decides, the insured or an adult child, before the handoff. When a mail drop or TV flight lands, seats are scheduled to the expected call curve so callers are not left on hold.",
    ],
    challenges: [
      {
        title: "Underwriting surprises mid-pitch",
        text: "Agents build rapport for twenty minutes, then discover a condition that pushes the prospect into a graded or guaranteed-issue product, or out of budget entirely.",
      },
      {
        title: "Reaching older consumers",
        text: "Seniors screen unknown numbers, live on fixed incomes and are wary of scams, so aged or shared leads convert poorly without patient follow-up.",
      },
      {
        title: "Heightened regulatory sensitivity",
        text: "Telemarketing to seniors draws regulator attention, and pressure tactics, government-program claims or unclear consent create serious exposure.",
      },
    ],
    solutions: [
      {
        title: "Response-line answering",
        text: "TV, radio and mail response calls are answered quickly in your name, the ad or mail code is captured, and overflow seats cover campaign drops.",
      },
      {
        title: "Health and age screening",
        text: "Screeners ask your carrier-informed knockout questions, such as recent hospitalizations, oxygen use or cancer treatment, so agents know which product tier to expect.",
      },
      {
        title: "Payment readiness checks",
        text: "Agents confirm a checking or savings account or other payment method for monthly premiums and a realistic coverage budget before the handoff.",
      },
      {
        title: "Senior-friendly call handling",
        text: "Agents are coached to slow down, repeat key points, avoid jargon and welcome adult children or caregivers onto the call.",
      },
      {
        title: "Policyholder service calls",
        text: "Welcome calls, draft-date questions and lapse-prevention reminders run from your approved scripts, with anything about coverage routed to a licensed agent.",
      },
    ],
    compliance: [
      "Only licensed agents should discuss specific products, premiums or carrier underwriting; our screeners gather information and transfer without quoting.",
      "Outbound programs follow the TCPA, the Telemarketing Sales Rule, the National DNC Registry and state DNC lists, and stop requests are honored immediately.",
      "Several states require all-party consent to record calls, so a recording disclosure is part of every script opening.",
      "Scripts never imply government affiliation or a 'free' burial benefit, and agents escalate calls where a senior seems confused or pressured.",
    ],
    relatedServices: [
      "inbound-call-center",
      "outbound-call-center",
      "lead-qualification",
      "customer-retention",
      "after-hours-overflow",
    ],
    faqs: [
      {
        q: "What does a final expense call center do?",
        a: "A final expense call center answers the calls that TV, radio and mail campaigns generate, screens older callers on age, health questions, coverage goal and payment method, and connects them to licensed agents who quote and write the policy. It can also run outbound calls to consumers who requested information and service calls to new policyholders. Callbrisk staffs these programs per agent hour.",
      },
      {
        q: "How is a final expense call center program priced?",
        a: "Callbrisk prices final expense programs per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, as listed on our [pricing page](/pricing). Your proposal sets seats, hours and how the team scales around campaign drops. Licensing requirements, script length and integrations move a program within those ranges, and any setup fee is itemized before you commit.",
      },
      {
        q: "What health questions pre-qualify final expense prospects?",
        a: "Screening usually covers age, tobacco use and a short list of knockout conditions your carriers care about, such as recent hospital stays, oxygen use, cancer treatment, kidney dialysis or heart failure. The goal isn't underwriting; it's helping your agent anticipate whether a level, graded or guaranteed-issue product fits. We use only the questions your team approves.",
      },
      {
        q: "Can a final expense program run on inbound calls?",
        a: "Yes. Many carriers and agencies run TV, radio and direct mail that prompt seniors to call a toll-free number. Inbound callers often show strong intent, but they need a fast, patient answer. Agents handle those calls in real time, qualify them and bring in your licensed agent, or schedule a callback when no licensed agent is available.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Life Insurance
  // ---------------------------------------------------------------------------
  {
    slug: "life-insurance",
    name: "Life Insurance",
    group: "insurance",
    icon: "shield-check",
    shortDescription: "Life insurance call center teams for carriers, agencies and IMOs: quote-line coverage, underwriting-aware screening, appointments and policy reviews, per agent hour.",
    metaTitle: "Life Insurance Call Center for Agencies & IMOs",
    metaDescription: "Callbrisk staffs life insurance call center teams: quote-line answering, underwriting-aware screening, appointments and policy reviews, billed per agent hour.",
    primaryKeyword: "life insurance call center",
    secondaryKeywords: [
      "life insurance call center outsourcing",
      "life insurance appointment setting",
      "life insurance telemarketing",
      "mortgage protection call center",
      "policy review calls",
    ],
    h1: "Life Insurance Call Center Teams for Carriers, Agencies and IMOs",
    heroSubtitle: "Callbrisk answers your quote lines, screens term, whole life and mortgage protection prospects and fills your producers' calendars, billed per agent hour, with every product conversation left to your licensed team.",
    introTitle: "What a life insurance call center team handles",
    challengesTitle: "Why life insurance producers hand off the phone work",
    approachTitle: "What Callbrisk agents do on a life insurance program",
    servicesTitle: "Call center services life insurance programs use",
    intro: [
      "Callbrisk staffs life insurance call center teams for carriers, agencies and IMOs that want producers selling instead of dialing and answering. Agents take quote-line and response calls, confirm age, tobacco use, health basics, coverage amount and budget, then bring in a licensed agent or book a confirmed appointment. Programs are billed per agent hour at our published [rates](/pricing).",
      "Life insurance is rarely urgent until a trigger appears: a new baby, a home purchase, a marriage or a health scare. Buyers procrastinate, so the team works each consented request through the cadence you set and records the trigger event, so your producer opens the conversation with context instead of a cold question.",
    ],
    challenges: [
      {
        title: "Procrastinating buyers",
        text: "Prospects request quotes, then go quiet. Without a structured multi-touch cadence, much of that interest fades before an agent ever reaches them.",
      },
      {
        title: "Underwriting surprises",
        text: "Build, tobacco use and medical history can change rate class or eligibility, so unscreened leads waste agent time on quotes that never hold.",
      },
      {
        title: "Mixed product intent",
        text: "A term shopper, a mortgage protection prospect and a whole life buyer need different conversations, and generic scripts send them to the wrong agent.",
      },
    ],
    solutions: [
      {
        title: "Quote-line coverage",
        text: "Quote requests and response-ad calls are answered in your name during the hours you choose, with product interest and trigger event recorded before the handoff.",
      },
      {
        title: "Underwriting-aware screening",
        text: "Agents capture height and weight, tobacco use, major conditions, medications and coverage amount so your agent can anticipate likely rate classes.",
      },
      {
        title: "Product-based routing",
        text: "Each prospect is tagged as term, permanent, final expense or mortgage protection and routed to the right agent or team.",
      },
      {
        title: "Appointments for field and virtual agents",
        text: "Agents book phone, video or in-home appointments with confirmations and reminders, and reschedule no-shows.",
      },
      {
        title: "Policy review campaigns",
        text: "The team calls your existing clients about annual reviews, beneficiary updates and coverage gaps, then books licensed follow-ups.",
      },
    ],
    compliance: [
      "Discussing specific policies, rates or carriers requires a state insurance license, so our screeners collect information and hand off to your producers.",
      "We dial only records with documented consent, scrub against the National DNC Registry and state DNC lists, and honor internal opt-outs under the TCPA and state laws.",
      "Health and financial details are collected only as needed for quoting and protected with access controls and GLBA-aligned data handling.",
      "A recording disclosure opens every call to account for states that require all-party consent.",
    ],
    relatedServices: [
      "inbound-call-center",
      "appointment-setting",
      "outbound-call-center",
      "customer-retention",
      "upselling-cross-selling",
    ],
    faqs: [
      {
        q: "What does a life insurance call center team handle?",
        a: "The work around the sale: answering quote lines and response calls, screening prospects on age, state, tobacco use, health basics, coverage amount and budget, routing by product, booking and confirming appointments, and calling existing clients for policy reviews. Licensed producers keep recommendations, quotes and applications. Callbrisk staffs that team per agent hour, with seats and hours set in your proposal.",
      },
      {
        q: "What is the difference between term and mortgage protection prospects?",
        a: "Term life prospects are shopping for coverage over a set period, usually for income replacement. Mortgage protection prospects are homeowners, often recent buyers, who want coverage sized to pay off their mortgage if they die, commonly sold as term or return-of-premium term with optional riders. The two respond to different scripts and often to different agents.",
      },
      {
        q: "Live handoff or booked appointment: which fits your producers?",
        a: "Live handoffs suit agents who sell by phone and can take calls during set hours. Booked appointments suit field agents or anyone who prefers scheduled video or in-home meetings, and they give more scheduling flexibility. Many agencies use both. A Callbrisk team can run either flow and confirms every appointment with reminders to reduce no-shows.",
      },
      {
        q: "Can a call center sell life insurance?",
        a: "Only licensed, appointed agents can recommend specific policies, quote rates or take applications. An outsourced call center typically handles the work around the sale: contacting prospects, pre-qualifying, setting appointments, connecting calls and following up. That division of labor frees your licensed producers to spend their hours on sales conversations instead of dialing.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Auto Insurance
  // ---------------------------------------------------------------------------
  {
    slug: "auto-insurance",
    name: "Auto Insurance",
    group: "insurance",
    icon: "car",
    shortDescription: "Auto insurance call center support for agencies and carriers: quote and service lines, rater-ready intake, risk-tier routing and renewal calls, billed per agent hour.",
    metaTitle: "Auto Insurance Call Center for P&C Agencies",
    metaDescription: "Callbrisk staffs auto insurance call center teams: quote and service lines, rater-ready intake, renewal and retention calls, billed per agent hour.",
    primaryKeyword: "auto insurance call center",
    secondaryKeywords: [
      "auto insurance call center outsourcing",
      "p&c insurance call center",
      "insurance agency answering",
      "auto insurance renewal calls",
      "sr-22 call handling",
    ],
    h1: "Auto Insurance Call Center Support for Agencies and Carriers",
    heroSubtitle: "Callbrisk answers your quote and service lines, collects what your rater needs and runs renewal calls, billed per agent hour, while your licensed producers quote, bind and advise.",
    introTitle: "What an auto insurance call center team handles",
    challengesTitle: "Why P&C agencies outsource auto call volume",
    approachTitle: "What Callbrisk agents do on an auto insurance program",
    servicesTitle: "Call center services auto insurance programs use",
    intro: [
      "Callbrisk staffs auto insurance call center teams for captive agencies, independent agencies and carriers. Agents answer quote and service lines in your name, collect drivers, vehicles, current carrier, limits and driving history in the order your rater expects, and pass quote-ready callers to licensed producers. Programs are billed per agent hour at the ranges on our [pricing page](/pricing).",
      "Auto shoppers request several quotes at once, so the first agent with an accurate number has the edge, and service calls about ID cards, billing and policy changes keep arriving while producers are quoting. One team can take both: quote intake routed to producers by risk tier, and routine service calls handled from your scripts or logged for your staff.",
    ],
    challenges: [
      {
        title: "Shoppers compare multiple carriers",
        text: "Leads are often sold to several agencies, and a few minutes of delay can mean the shopper has already bound a policy elsewhere.",
      },
      {
        title: "Incomplete rating data",
        text: "Agents spend the opening minutes of every call chasing VINs, license dates and accident history before they can run a single quote.",
      },
      {
        title: "Mismatched risks",
        text: "Drivers who need SR-22 filings or have coverage lapses land with agents who can't write them, while preferred risks wait in the queue.",
      },
    ],
    solutions: [
      {
        title: "Quote and service lines",
        text: "Quote requests, ID-card, billing and policy-change calls are answered in your name, with anything that needs a licensed producer handed off or booked.",
      },
      {
        title: "Rater-ready data capture",
        text: "Agents collect every driver, dates of birth, license status, year, make and model or VIN, current carrier, limits, continuous coverage and incidents.",
      },
      {
        title: "Risk-tier routing",
        text: "Standard, preferred and non-standard callers, including SR-22 needs, go to the agents or carriers best positioned to write them.",
      },
      {
        title: "Bundle identification",
        text: "Agents ask about homeownership and renters coverage so your producers can quote auto with home or renters in one conversation.",
      },
      {
        title: "Renewal and retention outreach",
        text: "The team contacts policyholders before renewal, answers billing questions from your scripts and routes rate-shopping customers to a retention specialist.",
      },
    ],
    compliance: [
      "Quoting, binding and coverage advice stay with your licensed producers; our screeners collect information and transfer.",
      "We dial only consented records, scrub against the National DNC Registry and state lists, and follow TCPA and state mini-TCPA rules on calling hours and call frequency.",
      "Driver and vehicle details are nonpublic personal information, so access is limited and data is handled in GLBA-aligned workflows.",
      "A recording disclosure opens every call to account for states that require all-party consent.",
    ],
    relatedServices: [
      "inbound-call-center",
      "customer-retention",
      "customer-service",
      "after-hours-overflow",
      "upselling-cross-selling",
    ],
    faqs: [
      {
        q: "What details should reach your producer before an auto quote?",
        a: "Everything a comparative rater needs: each driver's date of birth and license status, each vehicle's year, make and model or VIN, current carrier and limits, continuous coverage history and recent accidents or violations. When that data arrives with the handoff, a licensed agent can quote in minutes instead of spending the call on data entry.",
      },
      {
        q: "How is an auto insurance call center team priced?",
        a: "Callbrisk prices auto insurance programs per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, as published on our [pricing page](/pricing). Your proposal sets seats, coverage hours and which calls the team takes. Licensing needs, system access and integrations move a program within those ranges, and any setup fee is itemized before you commit.",
      },
      {
        q: "Can the same team cover renewals and service calls?",
        a: "Yes. Many agencies pair quote intake with renewal outreach and routine service: ID cards, payment questions, mailing-address changes and requests for a policy change, which agents log for a licensed producer to complete. Scripts mark the point where a question turns into coverage advice, and agents hand off there.",
      },
      {
        q: "Can you handle SR-22 and non-standard auto insurance calls?",
        a: "Yes. Agents ask whether the driver needs an SR-22 or FR-44 filing, has a lapse in coverage or has recent violations, then route the call to agents or carriers that write non-standard risks. That keeps preferred-risk agents focused and gives high-risk drivers a faster path to someone who can actually help them.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Home Insurance
  // ---------------------------------------------------------------------------
  {
    slug: "home-insurance",
    name: "Home Insurance",
    group: "insurance",
    icon: "home",
    shortDescription: "Home insurance call center teams for agencies and carriers: property intake, closing-date priority, renewal calls and storm or non-renewal overflow, per agent hour.",
    metaTitle: "Home Insurance Call Center and Storm Overflow",
    metaDescription: "Callbrisk staffs home insurance call center teams: property intake, closing-date priority, renewal calls and storm or non-renewal overflow, per agent hour.",
    primaryKeyword: "home insurance call center",
    secondaryKeywords: [
      "homeowners insurance call center",
      "property insurance call center",
      "insurance storm overflow calls",
      "non-renewal call handling",
      "home insurance renewal calls",
    ],
    h1: "Home Insurance Call Center for Closings, Renewals and Storm Overflow",
    heroSubtitle: "Callbrisk takes your homeowners quote, renewal and overflow calls, captures the property details underwriters ask for and puts closing-date callers first, billed per agent hour.",
    introTitle: "What a home insurance call center team handles",
    challengesTitle: "Why property insurance teams need surge capacity",
    approachTitle: "What Callbrisk agents do on a home insurance program",
    servicesTitle: "Call center services home insurance programs use",
    intro: [
      "Callbrisk staffs home insurance call center teams for agencies and carriers. Agents answer homeowners, condo, landlord and renters calls in your name, collect property type, year built, roof age, claims history and closing date, and pass quote-ready callers to your licensed agents or book a callback before the deadline. Programs are billed per agent hour at our published [rates](/pricing).",
      "Homeowners insurance demand has two engines: purchase transactions, where lenders require proof of coverage before closing, and renewal shoppers reacting to premium increases or non-renewal notices. In catastrophe-exposed markets, carrier appetite and binding restrictions can change week to week, so routing rules change with them, and overflow seats can be added when a storm or a carrier exit sends a wave of calls.",
    ],
    challenges: [
      {
        title: "Shifting carrier appetite",
        text: "Carriers tighten guidelines on roof age, wildfire or wind exposure and prior claims, so leads that were writable last quarter may not be today.",
      },
      {
        title: "Closing-date pressure",
        text: "Buyers need proof of insurance before closing, and a slow quote can delay the transaction and strain your relationships with lenders and real estate agents.",
      },
      {
        title: "Non-renewal surges",
        text: "When carriers exit or shrink in a state, waves of policyholders call at once, overwhelming agency phone lines exactly when service matters most.",
      },
    ],
    solutions: [
      {
        title: "Property pre-screening",
        text: "Agents collect address, dwelling type, year built, square footage, roof age and material, system updates and prior claims for your rater.",
      },
      {
        title: "Closing-date prioritization",
        text: "Purchase leads are flagged by closing date and routed first, with lender and real estate agent contacts captured for your team.",
      },
      {
        title: "Appetite-based routing",
        text: "Routing rules by ZIP, roof age and risk factors update when you change carrier appetite, and transfers pause in areas under a binding moratorium during named storms.",
      },
      {
        title: "Bundle and cross-sell discovery",
        text: "Screeners identify auto, umbrella, flood and valuables needs so agents can quote the whole household account.",
      },
      {
        title: "Non-renewal and storm overflow",
        text: "We take overflow and after-hours calls during non-renewal waves and storm events, log details and schedule licensed callbacks by priority.",
      },
    ],
    compliance: [
      "Only licensed producers can quote, bind or advise on coverage; our screeners gather property facts and transfer.",
      "Outbound calling follows the TCPA, the Telemarketing Sales Rule, the National DNC Registry, state DNC lists and state calling-hour rules.",
      "Property, mortgage and personal details are treated as nonpublic personal information and handled in GLBA-aligned, access-controlled workflows.",
      "After declared disasters, some states issue emergency orders affecting cancellations and non-renewals; we follow the guidance your compliance team provides for affected areas.",
    ],
    relatedServices: [
      "inbound-call-center",
      "after-hours-overflow",
      "customer-retention",
      "customer-service",
      "upselling-cross-selling",
    ],
    faqs: [
      {
        q: "What information do agents collect on a home insurance call?",
        a: "The property address, dwelling type, year built, approximate square footage, roof age and material, updates to plumbing, electrical and heating, prior claims, current carrier and premium, mortgage closing date and interest in bundling auto. That gives your licensed agent enough to run a quote immediately and see whether the property fits carrier appetite.",
      },
      {
        q: "How do new homeowners differ from renewal shoppers on the phone?",
        a: "New homeowners are driven by a closing date, since lenders require proof of coverage before funding, so speed and reliability matter more than price shopping. Renewal shoppers are usually reacting to a premium increase or non-renewal notice and compare several options. Agents tag each caller type and route purchase calls first so no closing deadline is missed.",
      },
      {
        q: "Can a call center help during homeowners insurance non-renewal waves?",
        a: "Yes. When a carrier non-renews policies across a region, agencies can be flooded with calls. An overflow team answers quickly, gathers property and policy details, explains next steps from your approved script and schedules licensed callbacks by priority. That keeps customers informed and lets your producers focus on remarketing accounts instead of answering phones.",
      },
      {
        q: "How is a home insurance call center team priced?",
        a: "Callbrisk prices home insurance programs per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, the ranges on our [pricing page](/pricing). Your proposal sets seats, hours and how overflow capacity is added for storms or non-renewal waves. Licensing needs and system access move a program within those ranges, and any setup fee is itemized before you commit.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Mortgage
  // ---------------------------------------------------------------------------
  {
    slug: "mortgage",
    name: "Mortgage",
    group: "financial",
    icon: "landmark",
    shortDescription:
      "Mortgage leads and borrower inquiries called and qualified by phone, then booked or transferred to your licensed loan officers.",
    metaTitle: "Mortgage Leads: Calling Rules, Costs, Qualifying",
    metaDescription:
      "Mortgage leads worked by phone: which leads you may call, purchase vs refinance calls, TCPA and DNC rules, RESPA and SAFE Act limits, per-agent-hour pricing.",
    primaryKeyword: "mortgage leads",
    secondaryKeywords: [
      "mortgage lead generation",
      "purchase mortgage leads",
      "refinance leads",
      "exclusive vs shared mortgage leads",
    ],
    h1: "Mortgage Leads Called, Qualified and Handed to Your Loan Officers",
    heroSubtitle:
      "Callbrisk agents call the mortgage leads and inquiries you provide, qualify each borrower against your criteria, then book an appointment or transfer a live call to your licensed loan officers. Start with a pilot.",
    introTitle: "Mortgage lead generation by phone",
    intro: [
      "Mortgage leads are people who have asked about, or may want, a home purchase loan, a refinance or a home-equity loan. A lead is worth what your team can lawfully and quickly do with it: whether you hold a consent record for the way you call, whether the borrower is buying or refinancing, and whether a licensed loan officer gets the conversation. Callbrisk agents call the lead lists and inbound inquiries you provide, qualify each borrower against your criteria, then book an appointment or transfer a live call to your licensed loan officers. They collect information and transfer a live call; they do not take applications, quote rates, negotiate terms or steer borrowers to a lender.",
      "This fits lenders and brokers who already have leads or inquiry volume and licensed loan officers to receive appointments and transfers. It does not fit a program that needs the calling team to take applications, quote rates or negotiate terms, or a buyer who wants a list of leads without a calling program. To start, we need your qualifying criteria, your lead lists or inbound call routing, your compliance team's approval of the scripts and disclosures, and access to your loan officers' calendars. Programs are priced per agent hour, and you can start with a pilot.",
    ],
    challenges: [
      {
        title: "Leads you cannot prove you may call",
        text: "A purchased or aged lead on the Do Not Call registry, or one you plan to call with a prerecorded voice or an autodialer as the TCPA defines it, is only as usable as its consent record, and the federal rules reach the company a call is made for, not only the caller.",
      },
      {
        title: "Licensed time spent screening",
        text: "Every call a licensed loan officer spends finding out whether a borrower has a property, a timeline or a reason to talk is time not spent with borrowers ready for an application.",
      },
      {
        title: "Calls that drift into origination or referral pay",
        text: "A caller who quotes rates, negotiates terms or steers a borrower to a lender drifts toward loan-originator work under the SAFE Act and state licensing laws, and a lead deal paid by the referral creates exposure under RESPA Section 8.",
      },
    ],
    solutions: [
      {
        title: "Purchase and refinance call flows",
        text: "Separate qualifying questions for purchase, refinance and home-equity borrowers. A program can include scripts written for your program.",
      },
      {
        title: "Qualify against your criteria",
        text: "Agents check each borrower against the criteria you set, such as loan purpose, property, timeline and agent status, so the borrowers passed to your loan officers are the ones who meet those criteria.",
      },
      {
        title: "Book an appointment on your loan officers' calendars",
        text: "Qualified borrowers who want a later conversation get a set time on the calendar of the loan officer you choose.",
      },
      {
        title: "Transfer a live call to a licensed loan officer",
        text: "For borrowers ready to talk now, the agent transfers a live call to your loan officer and passes the qualifying answers on the handoff. A program can include posting notes to your CRM.",
      },
      {
        title: "Inbound inquiry handling",
        text: "Agents answer calls from your ads, website and mailers, qualify the caller and route them the same way as outbound leads.",
      },
      {
        title: "Onshore, nearshore or offshore teams",
        text: "Teams can sit onshore, nearshore or offshore. Every agent is background-checked.",
      },
    ],
    compliance: [
      "Under the SAFE Act and state licensing laws, anyone who takes a mortgage application and offers or negotiates loan terms for pay must be a licensed or registered loan originator; our screeners collect information and transfer borrowers, and do not quote rates, negotiate terms or steer borrowers to a lender.",
      "A program can require your approval of scripts and disclosures before any calls are made.",
      "A program's scripts can leave out Regulation Z triggering terms, such as payment amounts or down payment figures, unless your compliance team supplies the required disclosures.",
      "Callbrisk prices programs per agent hour, and we recommend your counsel review the agreement under RESPA Section 8 before launch.",
      "A program can ask every borrower the same qualifying questions, with no questions on a prohibited basis.",
    ],
    relatedServices: ["lead-generation"],
    faqs: [
      {
        q: "Is buying mortgage leads worth it?",
        a: "Only if two things hold. First, you can show a consent record that covers the way you call each lead, and either the number is off the Do Not Call registry or you hold a written agreement that covers it. Second, the source's cost per funded loan beats your other sources: divide what you spend on the leads and the calling by the loans funded from them. Run the same sum for your own inquiries and past clients.",
      },
      {
        q: "What does a mortgage calling program cost?",
        a: "Callbrisk's quoted ranges are $25-$45 per agent hour onshore, $8-$18 nearshore and $6-$14 offshore; they are ranges, not a quote. Callbrisk prices programs per agent hour, and we recommend your counsel review any mortgage lead or calling agreement under RESPA Section 8 before launch.",
      },
      {
        q: "Can you call the inquiries and past clients we already have?",
        a: "Yes, a program can work the leads you already own: inquiries from your website, ads and phone line, and your past clients. The established business relationship windows exempt them from the Do Not Call registry for a limited time, which makes them the simplest leads to call by hand. Our guide to generating mortgage leads covers how to build each source.",
      },
      {
        q: "Do you sell mortgage lead lists?",
        a: "No. Callbrisk runs calling programs on the leads and inquiries you provide: our agents call, qualify, book appointments and transfer live calls to your licensed loan officers. A lender who only wants records to work in-house should look to a lead seller instead.",
      },
      {
        q: "What happens after I ask about a pilot?",
        a: "Tell us your lead sources, how many leads you get each month and what makes a borrower qualified for your team. We reply with a suggested program and its per-agent-hour range. We agree the pilot's scope with you before it starts, and calls begin after your compliance team signs off.",
      },
    ],
    guide:
      '## What counts as a mortgage lead\n\nA mortgage lead is a person who has asked about, or may want, a home purchase loan, a refinance or a home-equity loan, together with the contact details that let your team call them. Here "lead" never means a RESPA "referral", which is a separate legal term with its own section below.\n\nMortgage leads arrive in five forms, each with a different permission to call:\n\n- **An inbound call** to your number.\n- **A web inquiry to you** from your own site or landing page.\n- **A past client** whose loan you funded or whose application you handled.\n- **A purchased lead** bought from a lead seller, as the inquiry happens or later as an aged lead.\n- **A prescreened, or "trigger", list** a credit bureau furnishes after a consumer\'s mortgage credit inquiry, now narrowed by federal law (last section).\n\nThe first three are your own; the last two come from someone else, and that split decides most of what follows. [Where loan officers find mortgage leads](/blog/how-to-generate-mortgage-leads) covers how to build the first three sources.\n\n## Aged, real-time, shared or exclusive: which leads a phone team can work\n\nLead sellers label purchased mortgage leads on two axes. **Real-time** leads arrive as the borrower submits the inquiry; **aged** leads are sold days or months later. **Exclusive** leads go to one buyer; **shared** leads are sold to more than one buyer, so several lenders may call the same borrower. These labels say how many buyers get the lead and when, not whether you may call the number. Check that first.\n\n| Lead source | Where the permission to call comes from | What to check before the first call | Rule |\n|---|---|---|---|\n| Inbound call | The borrower placed the call | A later callback rests on the inquiry window or written consent | 47 CFR 64.1200(f)(5) |\n| Your own web inquiry | The borrower\'s inquiry to you, plus the consent wording on your form | Inquiry date: 3 months (FCC), 90 days (TSR). Whether your form\'s consent covers autodialed (made with an automatic telephone dialing system as the TCPA defines it after Facebook v. Duguid) or prerecorded calls | 47 CFR 64.1200(a)(2), (f)(5); 16 CFR 310.2(q) |\n| Your past client | A purchase or transaction with you | Transaction date: 18 months (FCC), 540 days (TSR). Any request not to be called. The window covers Do Not Call only; autodialed or prerecorded calls to a cell phone still need prior express written consent (64.1200(a)(2)) | 47 CFR 64.1200(a)(2), (f)(5); 16 CFR 310.2(q) |\n| Purchased lead (real-time or aged, shared or exclusive) | A signed written agreement, captured by the lead seller, that clearly authorizes your company to call that number. Federal rules require one for autodialed or prerecorded calls (64.1200(a)(2), (f)(9)) and for numbers on the DNC registry (64.1200(c)(2)(ii); 310.4(b)(1)(iii)(B)); state laws may require more | The consent record (wording naming your company, the number, the signature) and the Do Not Call registry | 47 CFR 64.1200(a)(2), (c)(2)(ii), (f)(9); 16 CFR 310.4(b)(1)(iii)(B) |\n| Prescreened (trigger) list | A credit bureau\'s permission to furnish the list, now limited | Whether you qualify under amended FCRA section 604(c); then the usual consent and DNC checks | 15 USC 1681b(c), as amended by Public Law 119-36 |\n\nThe purchased-lead row needs the most checking. The FCC defines prior express written consent as a signed written agreement that "[clearly authorizes the seller](https://www.ecfr.gov/current/title-47/section-64.1200)" to deliver telemarketing calls using an autodialer or a prerecorded voice, naming the number (64.1200(f)(9)). "Seller" is the rule\'s term for the company the calls are made for, here your company (64.1200(f)(10)).\n\nThe Telemarketing Sales Rule\'s Do Not Call exception likewise needs authorization that "[calls made by or on behalf of a specific party](https://www.ecfr.gov/current/title-16/section-310.4) may be placed" (310.4(b)(1)(iii)(B)). A form naming only a lead seller\'s unnamed partners may not meet those tests for your company. Ask for the consent record behind each lead (form wording, date and time, number) and have your counsel decide whether it covers your calls.\n\n## Purchase vs refinance leads: what the call has to find out\n\nPurchase mortgage leads and refinance leads answer different questions, so a program can include a separate call flow for each, branching on loan purpose: purchase, refinance or home equity. Both flows collect what a licensed loan officer needs before an application: property type and location, and an estimated loan amount.\n\n### Purchase\n\nHas the borrower found a property or are they still looking? When do they plan to buy? Are they working with a real estate agent, and do they already hold a pre-approval? The answers show how close the borrower is to an application and who else is in the conversation.\n\n### Refinance\n\nThe current loan (its type, the approximate balance and who services it), the property\'s estimated value and the borrower\'s goal: a lower payment, a shorter term or cash out. The goal decides which of your loan officers should take the call.\n\nNeither flow tells the borrower what rate they might get or what they will qualify for. Both end with the agent booking an appointment or transferring a live call, and passing the answers to the loan officer on the handoff. [The lead qualification process by phone](/blog/lead-qualification-process) lays out the knockout questions and hand-off rules a screener follows, with a mortgage column.\n\n## What mortgage leads cost, and the math that tells you if they pay\n\nThis page does not repeat published per-lead prices. Two numbers tell you whether a source pays for your branch:\n\n- **Cost per booked appointment** = hourly rate × hours billed ÷ appointments booked.\n- **Cost per funded loan** = what you spend on a source (the leads plus the calling) ÷ loans funded from that source.\n\nRun the second for every source, your own inquiries and past clients included. Callbrisk\'s quoted ranges are $25-$45 per agent hour onshore, $8-$18 nearshore and $6-$14 offshore; they are ranges, not a quote.\n\n**Illustrative example, not client data.** One onshore agent working 40 hours costs 40 × $25-$45 = $1,000-$1,800. Divide that by the appointments booked in those hours for your cost per booked appointment. Add what you paid for the leads called, wait until those loans fund or fall out, and divide the total by loans funded: the program\'s cost per funded loan, to set beside your other sources.\n\nThe [pricing page sets out Callbrisk\'s per-agent-hour ranges](/pricing) and what moves a rate within them, and [what a pilot looks like from kickoff to first calls](/how-it-works) shows what you supply before anyone dials. When the numbers are worth testing, [ask about a mortgage pilot](/contact).\n\n## Can you call this lead? Consent, Do Not Call and calling hours\n\nThe FCC\'s TCPA rules ([47 CFR 64.1200](https://www.ecfr.gov/current/title-47/section-64.1200)) and the FTC\'s Telemarketing Sales Rule ([16 CFR 310](https://www.ecfr.gov/current/title-16/section-310.4)) can both reach an outbound mortgage call, and state laws may be stricter. This summarizes the federal text and is not legal advice.\n\n**The lender is in scope, not only the caller.** The FCC\'s registry rule speaks to anyone "making telephone solicitations (or on whose behalf telephone solicitations are made)" (64.1200(c)(2)). The TSR covers a seller who causes "a telemarketer to engage in" a barred practice (310.4(b)(1)). Their registry safe harbors are a defense, not a separate duty: ask your calling team for its written procedures, staff training and registry dates (64.1200(c)(2)(i); 310.4(b)(3)).\n\n**A purchased lead brings no relationship of its own.** The table\'s windows run from a purchase, transaction or inquiry "with the entity" making the call (64.1200(f)(5)), so a bought lead gives you none. A call with the person\'s "prior express invitation or permission" is not a telephone solicitation (64.1200(f)(15)). To rely on that permission for a number on the registry, the FCC rule requires it to be "evidenced by a signed, written agreement" that names the seller and the number (64.1200(c)(2)(ii)).\n\n**Opt-outs.** A revocation of consent "must be honored within a reasonable time not to exceed ten business days from receipt" (64.1200(a)(10)).\n\n**The rest, in brief.** Solicitations are barred before 8 a.m. and after 9 p.m. at the borrower\'s location (64.1200(c)(1); 310.4(c)). Courts narrowed the autodialer definition ([Facebook v. Duguid](https://www.supremecourt.gov/opinions/20pdf/19-511_p86b.pdf), 2021) and vacated the FCC\'s one-to-one consent rule ([IMC v. FCC](https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf), 2025); prerecorded calls stay covered. The TSR also limits abandoned calls (310.4(b)(1)(iv), with a safe harbor in (b)(4)). A program can include DNC scrubbing and consent records; [how Callbrisk handles consent records and call data](/compliance) covers the detail.\n\n## What a calling team may say: the SAFE Act and Regulation Z\n\nUnder the SAFE Act and state licensing laws, anyone who takes a mortgage application and offers or negotiates loan terms for pay must be a licensed or registered loan originator. The SAFE Act defines a mortgage loan originator (MLO) as an individual who "takes a residential mortgage loan application" and "offers or negotiates terms of a residential mortgage loan for compensation or gain" ([12 USC 5102(4)](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap51-sec5102.htm)). "Purely administrative or clerical tasks" are left out. This page calls MLOs licensed loan officers.\n\nSteering can count too. Regulation H treats offering or negotiating as including when a person "[recommends, refers, or steers a borrower or prospective borrower to a particular lender or set of residential mortgage loan terms](https://www.ecfr.gov/current/title-12/section-1008.103)" for a duty to or incentive from someone other than the borrower (12 CFR 1008.103(c)(2)(i)(C)). State MLO definitions may be broader, so your counsel should set the line for each state you lend in.\n\n### What the call can cover\n\nCollecting facts (loan purpose, property, timeline, agent status, the current loan), confirming the borrower wants a loan officer, then booking an appointment or transferring a live call.\n\n### What we leave to your licensed loan officer\n\nTaking an application, quoting rates, offering or negotiating terms, and recommending a lender or a loan product.\n\nRegulation Z limits what a mortgage advertisement may say: only terms "that actually are or will be arranged or offered by the creditor" ([12 CFR 1026.24(a)](https://www.ecfr.gov/current/title-12/section-1026.24)). A down payment, number of payments, payment amount or finance charge triggers the disclosures in 1026.24(d)(2). Whether a phone script is an advertisement is for counsel; a script that states none of those terms avoids the question.\n\nRegulation B bars any statement to prospective applicants that "would cause a reasonable person to believe that the creditor would deny" an application because of a prohibited basis characteristic ([12 CFR 1002.4(b)](https://www.ecfr.gov/current/title-12/section-1002.4)), one reason to ask every borrower the same qualifying questions. That is the line Callbrisk agents stay behind in our [phone-based lead generation programs](/services/lead-generation).\n\n## Paying for leads and referrals: RESPA Section 8\n\nRESPA bars paying for referrals of settlement business. Section 8(a) says "no person shall give and no person shall accept any fee, kickback, or thing of value" under an agreement to refer business on a federally related mortgage loan ([12 USC 2607(a)](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap27-sec2607.htm)). Payment "for services actually performed" is allowed (2607(c)(2); [12 CFR 1024.14(g)(1)(iv)](https://www.ecfr.gov/current/title-12/section-1024.14)).\n\nUnder Regulation X, a thing of value received repeatedly and "connected in any way with the volume or value of the business referred" is evidence of an agreement to refer (1024.14(e)), and if a payment "bears no reasonable relationship to the market value of the goods or services provided", the excess is not for services actually performed (1024.14(g)(2)).\n\nThe [CFPB\'s RESPA FAQs](https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/real-estate-settlement-procedures-act/real-estate-settlement-procedures-act-faqs/) (updated Oct. 7, 2020) list among prohibited marketing deals "agreements structured or implemented to provide payments based on the number of referrals received".\n\n### A real enforcement example\n\nIn a 2017 consent order (2017-CFPB-0009), the CFPB stated that RGC Services, under certain lead agreements and desk license agreements with a mortgage lender, "accepted payments from that mortgage lender in exchange for referrals in violation of the Real Estate Settlement Procedures Act". The lender would pay "a variable fee based on the number of consumers whose information Respondent shared" ([consent order](https://files.consumerfinance.gov/f/documents/201701_cfpb_RGCServices-consent-order.pdf)). RGC consented to the order without admitting or denying the findings.\n\nCallbrisk prices programs per agent hour. Whatever shape a lead or calling agreement takes, ours included, have your counsel review it under Section 8 before launch. How per-lead, per-transfer and per-loan payments compare under Section 8, where the CFPB\'s 2023 opinion on lead platforms stands, and which states license lead generators are set out in [mortgage lead generation laws for lenders](/blog/mortgage-lead-generation-laws).\n\n## Trigger leads after the Homebuyers Privacy Protection Act\n\nThe [Homebuyers Privacy Protection Act](https://www.govinfo.gov/content/pkg/PLAW-119publ36/html/PLAW-119publ36.htm) (Public Law 119-36, approved September 5, 2025) amends section 604(c) of the Fair Credit Reporting Act (15 USC 1681b(c)) to limit who can receive a mortgage trigger list.\n\nIn short, a bureau may now furnish a report based on a mortgage credit request only for a firm offer of credit or insurance, and only to a company that has the borrower\'s authorization, originated or services the borrower\'s current mortgage, or is a bank or credit union holding a current account for the borrower. The change took effect "180 days after the date of enactment" (Sec. 3), so it is in force now. A lender with no existing relationship now needs the borrower\'s authorization, which moves the work back to the sources in the table. [What the trigger-lead law changed for lenders](/blog/mortgage-trigger-leads) covers each route, the open questions for counsel and how to rebuild a pipeline without bought lists.\n',
  },

  // ---------------------------------------------------------------------------
  // Commercial Lending
  // ---------------------------------------------------------------------------
  {
    slug: "commercial-lending",
    name: "Commercial Lending",
    group: "financial",
    icon: "building",
    shortDescription:
      "Commercial mortgage and business loan leads qualified on time in business, revenue, property type and loan size before they reach your originators.",
    metaTitle: "Commercial Mortgage Leads for Lenders & Brokers",
    metaDescription:
      "Commercial mortgage leads and business loan appointments qualified on property type, loan size, time in business and revenue for lenders, brokers, SBA teams.",
    primaryKeyword: "commercial mortgage leads",
    secondaryKeywords: [
      "commercial lending leads",
      "business loan leads",
      "sba loan leads",
      "commercial real estate loan leads",
      "small business lending call center",
    ],
    h1: "Commercial Mortgage Leads and Business Lending Appointments",
    heroSubtitle:
      "Our B2B callers reach investors and business owners, qualify deals against your credit box and book conversations with your originators.",
    intro: [
      "Commercial mortgage leads are real estate investors and business owners seeking financing for income-producing or owner-occupied property. We find and qualify them by phone against your credit box, including property type, loan amount, purpose, occupancy, time in business and annual revenue, then book meetings or transfer live to your commercial loan originators.",
      "The same program can support SBA 7(a) and 504 loans, equipment financing, bridge loans and business lines of credit. These are B2B conversations with longer cycles, so our agents work like outsourced SDRs: researching the borrower, reaching decision makers and keeping deals warm until documents are ready.",
    ],
    challenges: [
      {
        title: "Low-fit inquiries",
        text: "Startups without revenue, deals outside your loan size range and property types you don't finance consume originator and underwriter time.",
      },
      {
        title: "Hard-to-reach decision makers",
        text: "Owners and investors are busy, gatekeepers screen calls, and a single contact attempt rarely produces a meeting.",
      },
      {
        title: "Long, document-heavy cycles",
        text: "Commercial deals stall waiting for tax returns, rent rolls and financial statements, and borrowers go cold without consistent follow-up.",
      },
    ],
    solutions: [
      {
        title: "Credit-box qualification",
        text: "We screen time in business, annual revenue, self-reported credit, property type, loan size, estimated value, existing debt and use of funds against your criteria.",
      },
      {
        title: "Outsourced SDR outreach",
        text: "Agents prospect investors, owners and referral partners such as CPAs and commercial brokers with multi-touch call sequences.",
      },
      {
        title: "Appointment setting for originators",
        text: "Qualified borrowers are booked on originator calendars with a deal summary, a confirmation and a reminder.",
      },
      {
        title: "Document chase",
        text: "We remind borrowers about outstanding items like tax returns, rent rolls and bank statements to keep deals moving toward underwriting.",
      },
      {
        title: "Maturity and renewal outreach",
        text: "We contact existing borrowers ahead of loan maturities and balloon dates to start refinance conversations early.",
      },
    ],
    compliance: [
      "B2B calls are exempt from most, but not all, Telemarketing Sales Rule requirements, and TCPA restrictions on autodialed or prerecorded calls to mobile numbers still apply, and many owners use personal cell phones.",
      "Several states, including California and New York, require cost disclosures for certain commercial financing offers; terms and disclosures stay with your team.",
      "Some states license commercial lenders or brokers, so our callers qualify and schedule but never arrange or negotiate financing.",
      "Business financials and personal guarantor details are handled as sensitive data, with access controls and secure transfer to your systems.",
    ],
    relatedServices: [
      "b2b-appointment-setting",
      "cold-calling",
      "lead-qualification",
      "lead-generation",
      "outbound-call-center",
    ],
    faqs: [
      {
        q: "How do you generate commercial mortgage leads?",
        a: "We combine targeted outbound calling to property owners, investors and business owners with fast follow-up on inbound inquiries and outreach to referral partners such as CPAs, brokers and real estate agents. Every contact is qualified against your credit box, including property type, loan size and purpose, before it reaches an originator as a scheduled meeting or live transfer.",
      },
      {
        q: "What qualifies a business for a commercial loan?",
        a: "Criteria vary by lender, but common screens include time in business, often two years or more, annual revenue, the owner's credit, the loan amount and purpose, and, for real estate, property type, occupancy and estimated value. We set qualification rules with you so originators only see deals that fit their programs and appetite.",
      },
      {
        q: "Are calls to businesses covered by Do Not Call rules?",
        a: "The National Do Not Call Registry is designed for consumer numbers, and business-to-business calls are exempt from most Telemarketing Sales Rule requirements. However, TCPA restrictions on autodialed and prerecorded calls to cell phones still apply, and many small-business owners use mobile numbers. We scrub lists, honor every opt-out and follow consent rules for mobile numbers.",
      },
      {
        q: "Can an outsourced SDR team work for SBA lenders?",
        a: "Yes. SBA 7(a) and 504 programs have specific eligibility rules around business size, use of proceeds and owner equity, and an outsourced SDR team can screen for those basics before booking a meeting. Our agents collect the facts, but eligibility decisions, loan terms and SBA paperwork remain with your lending team.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Personal Loans
  // ---------------------------------------------------------------------------
  {
    slug: "personal-lending",
    name: "Personal Loans",
    group: "financial",
    icon: "wallet",
    shortDescription:
      "Personal loan leads screened on amount, purpose, income and state, plus application recovery calls that bring stalled borrowers back.",
    metaTitle: "Personal Loan Leads & Application Support",
    metaDescription:
      "Personal loan leads screened on amount, purpose, income and state eligibility, plus abandoned-application recovery calls that bring stalled borrowers back.",
    primaryKeyword: "personal loan leads",
    secondaryKeywords: [
      "personal loan live transfers",
      "debt consolidation loan leads",
      "installment loan leads",
      "loan application follow-up",
      "consumer lending call center",
    ],
    h1: "Personal Loan Leads and Application Follow-Up",
    heroSubtitle:
      "We qualify borrowers, recover abandoned applications and guide applicants through verification, with fair lending consistency in every script.",
    intro: [
      "Personal loan leads are consumers seeking an unsecured installment loan for debt consolidation, home improvement, a large purchase or an emergency expense. We qualify them by phone on loan amount, purpose, state, income, employment and self-reported credit range, then transfer likely-eligible applicants to your loan team or guide them back to finish an online application.",
      "Most personal lending happens online, so the costliest losses happen quietly: applicants who stop at income verification, never upload a pay stub or don't accept an approved offer. A phone call at the right moment answers their question and gets the file moving again. We support online lenders, credit unions and loan marketplaces.",
    ],
    challenges: [
      {
        title: "Application drop-off",
        text: "Applicants abandon at identity verification, income documentation or offer acceptance, and automated emails alone rarely bring them back.",
      },
      {
        title: "State-by-state eligibility",
        text: "Licensing, rate limits and product availability vary by state, so leads from states you don't serve waste marketing spend and agent time.",
      },
      {
        title: "Mixed credit quality",
        text: "Lead sources deliver a wide spread of credit profiles, and working every lead the same way buries strong borrowers in a long queue.",
      },
    ],
    solutions: [
      {
        title: "Pre-qualification screening",
        text: "We confirm state of residence, loan amount, purpose, income, employment and credit range, then route each lead to the right product or partner.",
      },
      {
        title: "Abandoned application recovery",
        text: "Agents call applicants who stopped mid-flow, resolve the question that stalled them and send them back to your secure application link.",
      },
      {
        title: "Verification support",
        text: "We remind applicants about pay stubs, bank statements and ID uploads and explain what each verification step means.",
      },
      {
        title: "Funded-loan welcome calls",
        text: "After funding, we confirm payment dates, autopay setup and contact details to set borrowers up for on-time payments.",
      },
    ],
    compliance: [
      "Credit decisions, rates and disclosures belong to the lender; scripts never promise approval or quote APRs, keeping TILA and Regulation Z disclosures with your team.",
      "We apply ECOA and Regulation B principles by asking every applicant the same approved questions and avoiding any comment that could discourage someone from applying.",
      "Consumer financial data is handled in GLBA-aligned workflows, and outbound calls follow TCPA consent, DNC scrubbing and state calling-hour rules.",
      "The Military Lending Act limits credit terms for covered service members and dependents, so we route those applicants according to your policy rather than judging eligibility.",
    ],
    relatedServices: [
      "lead-qualification",
      "live-transfers",
      "outbound-call-center",
      "customer-service",
      "customer-retention",
    ],
    faqs: [
      {
        q: "How do you qualify personal loan leads?",
        a: "We confirm the borrower's state, desired loan amount, purpose, income, employment status and self-reported credit range, then check those answers against your product rules. Leads that fit are transferred live or sent back to your application with a callback scheduled. Leads that don't fit get a reason code, so you can see which sources deliver eligible borrowers.",
      },
      {
        q: "Can a call center recover abandoned loan applications?",
        a: "Yes. Abandoned applications usually stall on a specific step, such as identity verification, income documentation or reviewing an offer. A prompt, friendly call identifies the obstacle, answers process questions and sends the borrower back to your secure application link. Agents never collect sensitive data outside your approved systems or make promises about approval or rates.",
      },
      {
        q: "Are debt consolidation leads the same as personal loan leads?",
        a: "They overlap, because debt consolidation is one of the most common reasons people take out personal loans, but they're not identical. Personal loan leads also include home improvement, medical, moving and major purchase borrowers. Consumers with heavy unsecured debt who can't qualify for a loan may be better suited to credit counseling or a debt relief program.",
      },
      {
        q: "What rules apply to personal loan telemarketing?",
        a: "Common considerations include the TCPA and state mini-TCPA laws for calls and texts, the National Do Not Call Registry, the Telemarketing Sales Rule, ECOA fair lending principles, TILA disclosure requirements and GLBA privacy rules. State lending licenses also determine where a lender can make loans. We build scripts around your counsel's guidance rather than offering legal interpretations ourselves.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Debt Settlement
  // ---------------------------------------------------------------------------
  {
    slug: "debt-settlement",
    name: "Debt Settlement",
    group: "financial",
    icon: "scale",
    shortDescription:
      "Debt settlement leads and live transfers pre-qualified on unsecured debt, hardship and state, using scripts built around Telemarketing Sales Rule requirements.",
    metaTitle: "Debt Settlement Leads & Live Transfer Calls",
    metaDescription:
      "Debt settlement leads and live transfers pre-qualified on unsecured debt, creditors, hardship and state, using scripts built around TSR debt relief rules.",
    primaryKeyword: "debt settlement leads",
    secondaryKeywords: [
      "debt relief leads",
      "debt settlement live transfers",
      "debt consolidation leads",
      "debt relief call center",
      "unsecured debt leads",
    ],
    h1: "Debt Settlement Leads Pre-Qualified on Unsecured Debt",
    heroSubtitle:
      "We screen consumers on debt type, balances, hardship and program fit, then warm-transfer qualified callers to your enrollment specialists.",
    intro: [
      "Debt settlement leads are consumers with significant unsecured debt, such as credit card balances and personal loans, who want help negotiating lower payoffs. We pre-qualify them by phone on total unsecured debt, creditor mix, hardship, monthly budget and state, then transfer program-ready callers to your debt specialists using scripts built around Telemarketing Sales Rule requirements.",
      "Many programs set a minimum enrolled debt, often in the $7,500 to $10,000 range, and exclude secured loans, federal student loans and most tax debt. Screening for those rules up front keeps your enrollment team talking to consumers it can actually serve.",
    ],
    challenges: [
      {
        title: "Unqualified callers",
        text: "Consumers with secured debt, federal student loans or balances below your minimum flood the lines after ad campaigns and burn specialist time.",
      },
      {
        title: "Strict telemarketing rules",
        text: "The TSR's advance-fee ban and required disclosures apply to debt relief telemarketing, including many inbound calls, so loose scripts create real risk.",
      },
      {
        title: "High-stress conversations",
        text: "Callers are often anxious or embarrassed about their finances, and pushy or careless handling drives hang-ups and complaints.",
      },
    ],
    solutions: [
      {
        title: "Debt threshold screening",
        text: "Agents total unsecured balances by creditor type and confirm they meet your program minimum before any transfer.",
      },
      {
        title: "Hardship and affordability discovery",
        text: "We document the hardship, monthly income and a realistic program deposit budget so specialists can assess fit quickly.",
      },
      {
        title: "State eligibility routing",
        text: "Leads from states where your program isn't offered are routed to alternatives you approve, such as a credit counseling partner.",
      },
      {
        title: "Warm transfers with context",
        text: "Specialists receive a verbal handoff and CRM notes on debt totals, creditors and hardship, so the call starts at analysis, not intake.",
      },
      {
        title: "Enrolled-client support",
        text: "We answer enrolled clients' questions about program status, deposits and creditor calls, escalating settlement decisions to your team.",
      },
    ],
    compliance: [
      "Under the TSR, debt relief providers generally can't collect fees until at least one debt is settled or changed and the consumer has made a payment under that agreement; our scripts present fee information only as your compliance team approves.",
      "The TSR requires specific disclosures before enrollment, including how long results may take, how much must be saved before offers are made and possible negative consequences; your specialists deliver them from approved scripts.",
      "Scripts avoid promising specific savings, implying government affiliation or guaranteeing results, claims the FTC and state regulators have repeatedly challenged.",
      "Many states license or restrict debt settlement services and cap fees, so your state eligibility list is applied to every lead.",
      "Outbound dialing follows TCPA consent rules, National DNC Registry scrubbing and state calling restrictions.",
    ],
    relatedServices: [
      "live-transfers",
      "lead-qualification",
      "inbound-call-center",
      "pay-per-call",
      "customer-service",
    ],
    faqs: [
      {
        q: "What makes good debt settlement leads?",
        a: "Good debt settlement leads have unsecured debt above your program minimum, often $7,500 to $10,000 or more, spread across credit cards, personal loans or medical bills, plus a genuine financial hardship and a budget that can support monthly program deposits. The consumer should live in a state you serve and understand they're speaking with a settlement company, not a lender.",
      },
      {
        q: "What is the TSR advance-fee rule for debt relief?",
        a: "The Telemarketing Sales Rule generally prohibits debt relief companies that sell by phone from collecting fees until they have settled, reduced or otherwise changed at least one of the customer's debts and the customer has made at least one payment under that new agreement. The rule also requires specific disclosures. Your counsel should confirm how it applies to your program.",
      },
      {
        q: "Why don't debt settlement programs accept student loans or secured debt?",
        a: "Settlement negotiations work best with unsecured creditors who may accept less than the full balance. Secured debts like mortgages and auto loans are backed by collateral the lender can repossess, and federal student loans have their own repayment and forgiveness options set by the government. Most programs focus on credit cards, personal loans, medical bills and some private student loans.",
      },
      {
        q: "Are inbound debt relief calls exempt from the Telemarketing Sales Rule?",
        a: "Not necessarily. Many inbound calls prompted by general media advertising are exempt from parts of the TSR, but that exemption does not extend to debt relief services. Inbound callers responding to debt relief ads are generally treated like telemarketing calls, so disclosures and fee rules still matter. We script inbound and outbound flows to the same compliance standard.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Tax Resolution
  // ---------------------------------------------------------------------------
  {
    slug: "tax-resolution",
    name: "Tax Resolution",
    group: "financial",
    icon: "receipt",
    shortDescription:
      "Tax resolution leads pre-qualified on IRS or state balance, unfiled returns and enforcement status before transfer to your tax professionals.",
    metaTitle: "Tax Leads for Tax Resolution and Relief Firms",
    metaDescription:
      "Tax leads for tax resolution firms, pre-qualified on IRS or state debt amount, unfiled returns, notices and levies, then live-transferred to your tax team.",
    primaryKeyword: "tax leads",
    secondaryKeywords: [
      "tax resolution leads",
      "tax debt leads",
      "irs debt relief leads",
      "tax relief live transfers",
      "back tax leads",
    ],
    h1: "Tax Leads Pre-Qualified for Tax Resolution Firms",
    heroSubtitle:
      "We screen taxpayers on balance owed, filing status and IRS notices, then hand qualified cases to your enrolled agents, CPAs or tax attorneys.",
    intro: [
      "Tax leads, in the tax resolution industry, are individuals and business owners who owe back taxes to the IRS or a state and want professional help. We pre-qualify them by phone on amount owed, unfiled years, notices received, levy or lien status and income, then transfer qualified taxpayers to your enrolled agents, CPAs or tax attorneys.",
      "Debt amount is the first filter. Many firms set a minimum balance, often $10,000 or more in federal tax debt, because smaller balances can usually be handled through an IRS payment plan without representation. We also flag urgency: a final notice of intent to levy, a wage garnishment or a bank levy changes how fast your team needs to act.",
    ],
    challenges: [
      {
        title: "Low-balance callers",
        text: "Tax relief ads attract taxpayers who owe amounts they could resolve with a simple IRS payment plan, filling consultation slots with poor-fit cases.",
      },
      {
        title: "Urgency hidden in the details",
        text: "A caller facing an active levy or garnishment needs immediate attention, but generic intake treats them like any other inquiry.",
      },
      {
        title: "Skeptical, scam-wary taxpayers",
        text: "IRS impersonation scams make taxpayers suspicious of tax-related calls, and aggressive tax relief marketing has drawn regulatory scrutiny.",
      },
    ],
    solutions: [
      {
        title: "Debt amount and type screening",
        text: "Agents confirm federal versus state balances, personal versus business or payroll taxes, and whether the total meets your minimum.",
      },
      {
        title: "Enforcement status triage",
        text: "We ask which IRS letters the taxpayer has received and whether a lien, levy or wage garnishment is in place, then prioritize urgent cases.",
      },
      {
        title: "Unfiled return discovery",
        text: "Screeners note unfiled tax years and available records, since most resolution options require the taxpayer to be current on filing.",
      },
      {
        title: "Consultation booking and transfer",
        text: "Qualified taxpayers are warm-transferred or booked with your tax professionals, with intake notes attached.",
      },
      {
        title: "New client onboarding follow-up",
        text: "We remind new clients to return engagement letters, Form 2848 and financial documents so your team can open the case.",
      },
    ],
    compliance: [
      "Practice before the IRS is governed by Treasury Circular 230; credentialed professionals such as CPAs, enrolled agents and attorneys advise on and represent cases, and our screeners do neither.",
      "Scripts never imply IRS or government affiliation or promise outcomes like settling for 'pennies on the dollar,' claims regulators have challenged in tax relief marketing.",
      "Outbound tax relief telemarketing is subject to the Telemarketing Sales Rule, TCPA consent requirements and National DNC Registry scrubbing.",
      "Taxpayer details are sensitive financial data, so we collect only what intake requires and keep it in access-controlled systems.",
    ],
    relatedServices: [
      "live-transfers",
      "lead-qualification",
      "appointment-setting",
      "inbound-call-center",
      "pay-per-call",
    ],
    faqs: [
      {
        q: "What are tax leads?",
        a: "In tax resolution, tax leads are individuals or businesses who owe back taxes to the IRS or a state and are looking for professional help. They typically come from TV, radio, direct mail and online ads. The most useful tax leads are pre-qualified on amount owed, type of tax, unfiled returns and enforcement status before a tax professional speaks with them.",
      },
      {
        q: "How much tax debt should a tax resolution lead owe?",
        a: "Many tax resolution firms set a minimum around $10,000 in federal tax debt, and some go higher. Below that, taxpayers can often set up a payment plan with the IRS on their own, so paid representation may offer less value. We set the threshold with your firm and also capture state balances, payroll tax issues and unfiled years.",
      },
      {
        q: "What questions qualify a tax resolution prospect?",
        a: "Key questions include how much is owed and to whom, whether it's personal or business tax, how many years are unfiled, which IRS letters the person has received, and whether a lien, levy or wage garnishment is in place. Income and employment details help your team judge which options may fit, such as an installment agreement or an offer in compromise.",
      },
      {
        q: "Why are live transfers useful for tax relief firms?",
        a: "Taxpayers facing IRS notices are anxious and often call several firms. A live transfer puts a screened prospect on the phone with your tax professional immediately, while urgency is high and before a competitor calls back. Our screeners also triage urgent cases, such as active levies or garnishments, so your team can prioritize them.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Financial Services
  // ---------------------------------------------------------------------------
  {
    slug: "financial-services",
    name: "Financial Services",
    group: "financial",
    icon: "line-chart",
    shortDescription:
      "Lending lead generation and follow-up calls for mortgage, commercial, personal-loan, debt and tax firms, plus authenticated servicing calls for lenders and fintechs.",
    metaTitle: "Lending Lead Generation & Financial Services",
    metaDescription:
      "Lending lead generation by phone for mortgage, commercial, personal loan, debt and tax firms, plus servicing calls for lenders. Billed per agent hour.",
    primaryKeyword: "lending lead generation",
    secondaryKeywords: [
      "financial services lead generation",
      "loan lead generation call center",
      "fintech customer support outsourcing",
      "financial services customer service",
      "loan servicing call center",
    ],
    h1: "Lending Lead Generation and Financial Services Call Support",
    heroSubtitle:
      "Phone teams that call and qualify lending leads for mortgage, commercial, personal-loan, debt and tax firms, and handle authenticated servicing calls for lenders and fintechs.",
    introTitle: "Lending lead generation and financial services calls",
    intro: [
      "Lending lead generation by phone means calling the people who asked about a loan or relief program, confirming they fit your criteria and handing them to a licensed loan officer or advisor. Callbrisk runs these programs for mortgage, commercial, personal-loan, debt settlement and tax resolution firms, billed per agent hour at $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore.",
      "On the servicing side, a financial services call center handles customer conversations for lenders, fintechs and payment companies, from loan servicing questions and card support to onboarding. We provide outsourced agents who authenticate every caller, follow your procedures exactly, protect payment and account data, and escalate disputes, fraud concerns and complaints through defined paths.",
      "Customers judge a financial institution by how it handles a problem call: a declined card at checkout, a missing deposit, a locked online account. Our agents are trained on your products, systems and escalation matrix, and quality reviews score accuracy and authentication, not just handle time.",
    ],
    challenges: [
      {
        title: "Authentication and data security",
        text: "Every call touches account data, so weak identity verification or careless note-taking creates fraud and privacy exposure.",
      },
      {
        title: "Volume spikes you can't predict",
        text: "Outages, fraud events, rate changes and product launches drive sudden call surges that fixed in-house teams can't absorb.",
      },
      {
        title: "Complaints and vendor oversight",
        text: "Mishandled disputes and complaints can escalate to regulators, and examiners expect documented procedures and oversight of third-party vendors.",
      },
    ],
    solutions: [
      {
        title: "Authenticated account support",
        text: "Agents verify identity with your authentication steps before handling balances, transactions, card activation, address changes and online banking access.",
      },
      {
        title: "Onboarding and activation",
        text: "We welcome new account holders, help with funding and digital banking setup, and follow up on incomplete applications.",
      },
      {
        title: "Dispute and complaint intake",
        text: "Agents capture dispute and complaint details completely, tag them by category and route them into your resolution workflow on time.",
      },
      {
        title: "Loan and card servicing",
        text: "We answer payment, payoff and statement questions and take payments through secure, PCI DSS-aligned methods.",
      },
      {
        title: "Retention and cross-sell",
        text: "Outbound teams call customers about expiring promotions, dormant accounts and relevant products using approved scripts and consent rules.",
      },
    ],
    compliance: [
      "GLBA privacy and safeguards requirements apply to customer information, so our workflows use access controls, secure workstations and least-privilege system access.",
      "Card payments run through PCI DSS-aligned processes such as pause-and-resume recording or a secure payment IVR, and card numbers never go into notes.",
      "Regulation E and Regulation Z give consumers specific dispute rights with deadlines, so agents capture complete error and billing dispute details and route them immediately.",
      "We work from scripts your compliance team approves for UDAAP risk and support third-party risk reviews with documented procedures, QA records and reporting.",
    ],
    relatedServices: [
      "customer-service",
      "inbound-call-center",
      "customer-retention",
      "upselling-cross-selling",
      "after-hours-overflow",
    ],
    faqs: [
      {
        q: "What does a financial services call center do?",
        a: "A financial services call center handles inbound and outbound customer conversations for lenders, fintechs and payment companies. Typical work includes account and card support, onboarding, loan servicing questions, payment processing, dispute intake and retention calls. Agents authenticate callers, follow the institution's procedures and escalate fraud, disputes and complaints to the right internal team.",
      },
      {
        q: "Is it safe for a lender to outsource customer calls?",
        a: "It can be, with the right controls. A lender remains responsible for its vendors, so regulators expect due diligence, contracts, ongoing monitoring and clear procedures. A well-run partner uses strong authentication, restricted system access, secure payment handling and documented QA. We share our procedures and reporting during your vendor review so your risk team can evaluate them directly.",
      },
      {
        q: "How do outsourced agents handle card payments securely?",
        a: "Secure programs keep card data out of recordings, notes and agent screens wherever possible. Common methods include pause-and-resume call recording, transferring the caller to a secure payment IVR, or DTMF masking so keypad entries aren't heard or stored. We follow PCI DSS-aligned procedures and configure the approach that fits your payment platform.",
      },
    ],
  },
];
