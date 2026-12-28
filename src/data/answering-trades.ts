import type { Offering } from "@/lib/types";

/**
 * Trade-specific answering service pages, served at /services/answering-services/<slug>.
 * Each page is written for its trade: call types, agent limits, dispatch rules, a sample call
 * flow and a pricing example built on the per-agent-hour ranges published on /pricing.
 * Worked numbers are labelled as illustrative assumptions.
 */

const PHMSA_GAS = "https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do";
const CPSC_CO = "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center";
const FHA_3604 = "https://www.law.cornell.edu/uscode/text/42/3604";
const TSR_310_4 = "https://www.law.cornell.edu/cfr/text/16/310.4";

export const answeringTrades: Offering[] = [
  {
    slug: "plumbing",
    name: "Plumbing Answering Service",
    category: "cx",
    icon: "wrench",
    shortDescription:
      "Live agents sort burst pipes and sewer backups from routine drain calls, page your on-call plumber and book the rest into your schedule.",
    metaTitle: "Plumbing Answering Service for Emergencies",
    metaDescription:
      "Plumbing answering service: live agents triage burst pipes, backups and no-water calls, page your on-call plumber and book routine jobs. Billed per agent hour.",
    primaryKeyword: "plumbing answering service",
    secondaryKeywords: [
      "plumbing virtual receptionist",
      "plumber answering service",
      "after hours plumbing answering service",
      "emergency plumbing call answering",
    ],
    h1: "Plumbing Answering Service for Emergency and Routine Calls",
    heroSubtitle:
      "Callbrisk answers your plumbing line when the office can't: agents ask where the water is going, page your on-call plumber for burst pipes, backups and no-water calls, and book drain and fixture jobs for the next opening. You pay per agent hour for time spent on your calls, at our published rates.",
    overviewTitle: "What does a plumbing answering service do?",
    benefitsTitle: "Why plumbers use Callbrisk to answer the phone",
    processTitle: "How a plumbing answering line is set up",
    guideTitle: "Plumbing calls: triage, dispatch and cost",
    intro: [
      "A plumbing answering service is a team of live agents who pick up a plumbing company's calls in its name when the office is closed or busy, decide from your rules whether the problem is an emergency, page the on-call plumber for the ones that are, and book or log the rest for the morning.",
      "The deciding question on a plumbing call is almost always about water: is it running now, can the caller stop it, and is anything other than clean water involved. Agents ask those questions in a set order, so an overflowing toilet in a two-bathroom house and a ceiling leak under an upstairs bathroom are handled differently, every time.",
      "Callbrisk sets up the line from your price list, service area, on-call rotation and the jobs you do not take. Agents work from that sheet, not from guesswork about plumbing.",
    ],
    benefits: [
      {
        title: "Water questions first",
        text: "Agents confirm whether water is still flowing and whether the caller has found the main shutoff before taking a name for the job ticket.",
      },
      {
        title: "Your on-call rotation, followed",
        text: "Emergencies go to whoever is on call tonight, with a backup and an owner step if nobody answers in the time you set.",
      },
      {
        title: "Your fees read the same way",
        text: "If you charge an after-hours dispatch fee, the agent reads your wording and records the caller's agreement before paging a plumber.",
      },
      {
        title: "Routine work booked, not lost",
        text: "Slow drains, running toilets and water heater quotes are booked into open slots or logged with photos requested for the morning.",
      },
      {
        title: "Commercial accounts flagged",
        text: "Restaurants, property managers and other accounts you name can be routed ahead of the general queue.",
      },
    ],
    included: [
      "Greeting in your company name and a triage script built from your rules",
      "On-call schedule, backup and owner escalation ladder",
      "After-hours fee disclosure in your wording, with agreement logged",
      "Service-area and job-type checks before anything is booked",
      "Booking into your scheduling software where access is provided",
      "Message delivery by text, email or call, by urgency",
      "Call recordings and time-stamped logs of every page",
      "Spam, solicitor and wrong-number screening",
    ],
    process: [
      {
        title: "List your call types",
        text: "We go through the calls you get, from frozen pipes to faucet quotes, and mark each as dispatch now, call back first thing, or book.",
      },
      {
        title: "Load rotation and fees",
        text: "We load your on-call rotation, escalation times, dispatch fee wording, service area and the jobs you refer out.",
      },
      {
        title: "Test the line",
        text: "We run test calls for a burst pipe, a backup, an out-of-area caller and a routine booking before your number is forwarded.",
      },
      {
        title: "Review the first weeks",
        text: "We review call logs and recordings with you and tighten the triage questions where pages went out that did not need to.",
      },
    ],
    metrics: [
      "Emergency pages sent and time to page",
      "Pages answered by first on-call plumber",
      "Jobs booked by agents",
      "Calls by type and hour",
      "Message accuracy (QA audited)",
      "Calls screened as spam or wrong number",
    ],
    relatedIndustries: ["home-services", "home-warranty"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/hvac"],
    faqs: [
      {
        q: "How much does a plumbing answering service cost?",
        a: "Callbrisk bills per agent hour: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore, for time agents spend on your calls. As an illustration, 25 after-hours calls a week at six minutes each is 2.5 hours, about $63–$113 a week onshore. A freeze that quadruples calls quadruples the hours, so plan for your busiest week, not your average one.",
      },
      {
        q: "Will the agent tell a caller how to shut off their water?",
        a: "Agents can ask whether the caller knows where the main shutoff or fixture valve is and repeat simple instructions you approve, such as turning the valve under a toilet. They do not diagnose, take apart fixtures or tell callers to do anything your plumbers would not want a homeowner to attempt. Anything beyond your approved wording waits for the plumber.",
      },
      {
        q: "What happens if a caller says they smell gas?",
        a: "Agents do not troubleshoot gas. Following federal pipeline-safety guidance, they tell the caller to leave the building on foot, avoid switches or anything that could spark, and call 911 and the gas utility from outside. Then they page your on-call plumber or log the call, depending on whether you do gas line work.",
      },
      {
        q: "Can your agents book jobs directly into our scheduling software?",
        a: "Where you give agents a login and your software allows it, they book into open slots using your job types and service-area rules. Where it does not, they send the full job details to your office for entry first thing. We confirm which applies during setup and test it before your line goes live.",
      },
      {
        q: "Will callers know they reached an answering service?",
        a: "Agents answer in your company name with your greeting and follow your script, so most callers simply hear a dispatcher taking their details. If someone asks directly, agents answer honestly that they are with your after-hours team and that a plumber will be paged or will call back, which is what the caller cares about.",
      },
    ],
    guide: `## The calls a plumbing company gets

Plumbing calls split by whether water, sewage or gas is involved right now. A typical rule sheet looks like this; you set the final version.

| Call | Usually treated as | Why |
|---|---|---|
| Burst or split pipe, water still running | Emergency: page on-call | Damage grows every minute until the water is off |
| Ceiling or wall leak from a supply line | Emergency: page on-call | Hidden water spreads and the source may not be shut off |
| Sewer or main drain backup into the home | Emergency: page on-call | Sewage exposure and the home's only drain may be blocked |
| No water to the whole house | Emergency, or first call in the morning (your rule) | Depends on cause, season and whether the utility is at fault |
| Water heater leaking from the tank | Emergency if the caller cannot shut the water off; otherwise first call | Tank leaks rarely stop on their own |
| Frozen pipe, no leak yet | Your rule, often first call with thaw-safety wording | A frozen pipe may split as it thaws |
| Only toilet in the home overflowing or clogged | Your rule | Two-bathroom homes can usually wait |
| Slow drain, dripping faucet, running toilet | Book | Routine, no damage underway |
| Water heater replacement or remodel quote | Book an estimate | Sales call, not service |
| Gas smell | Safety script, then your rule | See below |

## What the agent may and may not do

| Agents may | Agents may not |
|---|---|
| Ask whether water is running, where, and whether the caller can reach the shutoff | Diagnose the cause or say what the repair will be |
| Read approved shutoff wording, such as the valve behind a toilet | Talk the caller through anything that needs tools |
| Quote your published dispatch or trip fee, in your words | Estimate a repair price or promise a discount |
| Give an arrival window your on-call plumber has confirmed | Promise a time the plumber has not given |
| Book routine jobs into open slots | Book outside your service area or job types |
| Take photo or video links if your process uses them | Agree to warranty terms, refunds or claims |

### Gas smell: a safety script first

The U.S. pipeline-safety regulator, PHMSA, advises anyone who suspects a gas leak to ["Leave the area by foot immediately"](${PHMSA_GAS}), not to use phones or create sparks near the leak, and to call 911 from a safe location and then the gas company. A caller who smells gas is often standing in the house on the phone, so the agent's first lines are: leave the building now, do not touch switches, and call 911 and your gas utility from outside. Only then does the call follow your rule, a page if you do gas line work, a log if you do not.

## Message and dispatch rules

The rules below are an example; every value is yours to set.

1. **Emergency confirmed by the triage questions.** If you charge an after-hours fee, the agent reads it and logs the caller's yes or no.
2. **Page the on-call plumber** by call and text with: name, address, callback number, what is leaking, whether the water is off, fee accepted, and access notes.
3. **No answer within your time limit** (for example 10 minutes): page the backup plumber, then the owner.
4. **Plumber accepts:** the agent calls the customer back with the plumber's confirmed window, or the plumber calls directly, whichever you prefer.
5. **Non-emergency after hours:** booked into the next opening, or messaged to the office for a first-thing callback.
6. **Morning summary:** every call, its category and outcome, in one email or report.

Questions to settle before launch: who is on call each night and how the rotation is updated, whether agents may decline an emergency outside your service area, and what happens when a caller refuses the after-hours fee.

## Sample call flow: water through the kitchen ceiling at 11:40 p.m.

1. Agent answers in your company name and asks what is happening.
2. Caller: water dripping through the kitchen ceiling under the upstairs bathroom.
3. Agent: is water still coming through, and can you find the main shutoff? Caller finds it near the water heater and turns it; the drip slows.
4. Agent checks the address is inside your service area and confirms the callback number by reading it back.
5. Agent reads your after-hours dispatch fee wording. Caller agrees; the agreement is logged on the recording.
6. Agent pages the on-call plumber with the summary. The plumber calls the agent back with a window.
7. Agent calls the customer back with that window and tells them the plumber will call before arriving.
8. Morning report lists the call as "emergency, dispatched, shutoff closed by caller".

## How pricing works for a plumbing call pattern

Plumbing lines are quiet most nights and very busy on a few: a hard freeze, a holiday weekend with houseguests, a storm that floods basements. Callbrisk bills per agent hour for time spent on your calls, at the [published rates](/pricing): $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. Your proposal sets any minimum and how that time is measured.

The figures below are **illustrative assumptions** for the arithmetic, not a forecast. Use your own call log.

| Week | Assumed calls | Assumed minutes per call (talk, notes, paging) | Agent hours | Onshore | Nearshore | Offshore |
|---|---|---|---|---|---|---|
| Ordinary week, after hours | 25 | 6 | 2.5 | $62.50–$112.50 | $20–$45 | $15–$35 |
| Hard-freeze week | 100 | 6 | 10 | $250–$450 | $80–$180 | $60–$140 |

Two things to check in your own numbers. First, the freeze week is the one to budget for, because it is when missed calls cost the most. Second, compare the cost of a week's coverage with the margin on one emergency job in your books: that is the break-even question, and only your records answer it.

If you also want daytime overflow while your dispatcher is on another line, a dedicated agent on scheduled hours may cost less per call than shared time once volume is steady. See the main [answering service page](/services/answering-services) for how the line is forwarded and tested, our guide to [call forwarding codes for no-answer and after-hours forwarding](/blog/how-to-forward-calls-to-an-answering-service) for your carrier's steps, and our [after-hours and overflow service](/services/after-hours-overflow) if you only need nights and weekends. Shopping around first? [Eight answering services compared on their published prices](/blog/best-answering-services-small-business) shows how each one bills. Washer and dishwasher leaks that turn out to be the appliance rather than the plumbing are covered on our [appliance repair answering service](/services/answering-services/appliance-repair) page.

## When a plumbing answering service is the wrong fit

- **Nobody is on call.** If no plumber will go out at night, a message line and a clear voicemail promise may be enough; you do not need live triage.
- **You want agents to diagnose.** They will not. Their job is to stop the guesswork reaching your plumbers, not to replace them.
- **Your rotation lives in someone's head.** Write it down first; the line can only page who it knows is on call.

[Tell us about your call volume and on-call setup](/contact) and we will suggest coverage hours and a delivery option.`,
  },
  {
    slug: "hvac",
    name: "HVAC Answering Service",
    category: "cx",
    icon: "thermometer",
    shortDescription:
      "Live agents handle no-heat and no-cool calls, follow your carbon monoxide and vulnerable-occupant rules, and absorb heat-wave call spikes.",
    metaTitle: "HVAC Answering Service, After Hours and Peak",
    metaDescription:
      "HVAC answering service for no-heat, no-cool and after-hours calls, with priority rules, CO alarm scripts and heat-wave overflow. Billed per agent hour.",
    primaryKeyword: "hvac answering service",
    secondaryKeywords: [
      "hvac after hours answering service",
      "hvac virtual receptionist",
      "hvac after-hours answering service",
      "heating and cooling answering service",
    ],
    h1: "HVAC Answering Service for After-Hours and Peak-Season Calls",
    heroSubtitle:
      "Callbrisk answers your HVAC line nights, weekends and heat-wave afternoons: agents rank no-heat and no-cool calls by your priority rules, page the on-call tech, book tune-ups and replacement estimates, and log everything for the morning. Billed per agent hour at our published onshore, nearshore and offshore rates.",
    overviewTitle: "What does an HVAC answering service do?",
    benefitsTitle: "Why HVAC companies use Callbrisk for their phones",
    processTitle: "How an HVAC answering line is set up",
    guideTitle: "HVAC calls: priority, dispatch and peak-season cost",
    intro: [
      "An HVAC answering service is a team of live agents who answer a heating and cooling company's phone in its name after hours or when the office is overloaded, sort each call by your priority rules, page the on-call technician for urgent failures and book maintenance, repair and estimate visits into your schedule.",
      "HVAC is seasonal in a way most trades are not. A mild week might bring a handful of after-hours calls; the first heat wave or cold snap can bring more in one evening than the office takes in a day. The line has to rank calls when there are more failures than technicians, and that ranking is a business decision you make once, in writing.",
      "Callbrisk builds the line from your priority rules, maintenance-agreement list, service area and on-call rotation, and agents follow those rules on every call.",
    ],
    benefits: [
      {
        title: "Priority rules you set once",
        text: "No heat with an infant or elderly occupant, no cooling during an extreme-heat alert, members on a maintenance agreement: you decide the order and agents apply it.",
      },
      {
        title: "Safety scripts for CO and gas",
        text: "Carbon monoxide alarms and gas smells get a fixed safety script before any service questions.",
      },
      {
        title: "Heat-wave overflow",
        text: "When your CSRs are buried, overflow calls roll to agents who book, log and set expectations instead of letting callers hit voicemail.",
      },
      {
        title: "Members recognized",
        text: "Callers on your maintenance agreement list can be flagged for priority scheduling and the benefits you offer them.",
      },
      {
        title: "Estimates booked for sales",
        text: "Replacement and new-system inquiries are booked as estimate appointments with decision-makers present, not buried in repair messages.",
      },
    ],
    included: [
      "Priority rules for no-heat, no-cool and partial failures",
      "Carbon monoxide and gas-smell safety scripts",
      "On-call technician rotation with escalation ladder",
      "Maintenance-agreement member flagging",
      "Repair, tune-up and replacement-estimate booking",
      "Overflow routing for peak-season afternoons",
      "Morning call summary and recorded calls",
      "Spam and solicitor screening",
    ],
    process: [
      {
        title: "Write the priority order",
        text: "We agree which failures are urgent, which occupants move a call up the list and how members are treated.",
      },
      {
        title: "Load rotation and capacity",
        text: "We load on-call techs, backup and owner contacts, and how many emergency calls a tech can take before the agent books the next morning.",
      },
      {
        title: "Test season scenarios",
        text: "We test a no-heat call with an infant in the home, a CO alarm, a member tune-up and an overflow afternoon.",
      },
      {
        title: "Re-tune before each season",
        text: "Before summer and winter we review last season's calls with you and update scripts, fees and capacity limits.",
      },
    ],
    metrics: [
      "Calls by priority level and hour",
      "Time from call to technician page",
      "Pages accepted by first on-call tech",
      "Repair and estimate appointments booked",
      "Overflow calls answered during peak days",
      "Member calls handled",
    ],
    relatedIndustries: ["hvac", "home-services", "home-warranty"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/plumbing"],
    faqs: [
      {
        q: "Who answers my HVAC calls after hours when my techs are on jobs?",
        a: "With an answering service, a live agent answers in your company name, ranks the call by your priority rules, pages the on-call tech for urgent failures and books or logs the rest. Without one, most after-hours callers reach voicemail, and someone with no heat or cooling usually keeps calling companies until a person answers.",
      },
      {
        q: "How much does an HVAC answering service cost?",
        a: "Callbrisk bills per agent hour for time on your calls: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. As an illustration, 15 calls at seven minutes is under two hours in a mild week, while 120 calls in a heat-wave week is 14 hours, about $350–$630 onshore. Budget for the peak week; that is when the line earns its keep.",
      },
      {
        q: "What does the agent do if a caller's carbon monoxide alarm is going off?",
        a: "Agents do not troubleshoot it. The script follows consumer-safety guidance: get everyone outside to fresh air and call 911. Once the caller is safe, the agent takes details and pages your on-call tech or books an inspection under your rules. The same applies to a gas smell, with the gas utility added to the call list.",
      },
      {
        q: "Can the answering service book into ServiceTitan or Housecall Pro?",
        a: "If you give agents a user login and your software allows it, they book into open slots with your job types and zones. If not, they send the complete job details to your office to enter. We confirm which works for your account during setup, then test booking before your line goes live.",
      },
      {
        q: "Live agents, AI or both for HVAC calls?",
        a: "Callbrisk's answering lines use trained human agents, with AI tools available for tasks such as call scoring. A live agent handles judgment calls better: a caller who is unsure whether the house is safe, or a frightened elderly customer. AI voice can suit simple booking where your consent and disclosure rules allow it. We can discuss a mix in your proposal.",
      },
    ],
    guide: `## The calls an HVAC company gets

| Call | Season | Usually treated as |
|---|---|---|
| No heat, outdoor temperature near or below freezing | Winter | Urgent: page on-call, higher if vulnerable occupants |
| No cooling during an extreme-heat alert | Summer | Urgent: page on-call, higher if vulnerable occupants |
| Carbon monoxide alarm sounding | Any | Safety script first, then page or book (your rule) |
| Gas smell near the furnace | Heating season | Safety script first, then your rule |
| Water leaking from the indoor unit or condensate line | Cooling season | Next-day unless damaging ceilings or floors |
| System running but not keeping up | Peak days | Next available, with expectations set |
| Thermostat blank or unresponsive | Any | Approved checks, then book |
| Tune-up for a maintenance-agreement member | Shoulder seasons | Book into member slots |
| Replacement or new-system quote | Any | Book an estimate with decision-makers present |
| Commercial rooftop unit down | Any | Per your commercial account rules |

Vulnerable occupants usually move a call up: infants, older adults, someone with a medical condition that heat or cold affects. Agents ask one plain question ("Is there anyone in the home who is especially at risk from the heat or cold?") and apply your rule to the answer. They do not judge medical risk themselves.

## What the agent may and may not do

| Agents may | Agents may not |
|---|---|
| Walk through checks you approve in writing, such as thermostat mode, batteries, the breaker, or whether the filter is visibly clogged | Ask callers to open panels, reset limit switches or work near gas or electrical parts |
| Quote your diagnostic or after-hours fee in your wording | Estimate repair cost or say what part has failed |
| Tell members what your agreement includes, from your sheet | Promise priority or discounts your agreement does not include |
| Book estimates for replacements with every decision-maker present | Recommend equipment, brands or system sizes |
| Set an honest expectation on peak days ("the earliest opening is tomorrow morning") | Promise same-day service the schedule cannot hold |

### Carbon monoxide and gas scripts

The U.S. Consumer Product Safety Commission's advice is short: ["If you suspect CO poisoning, get outside to fresh air immediately, and then call 911."](${CPSC_CO}) It lists symptoms including headache, dizziness, nausea and confusion. If a caller reports a sounding CO alarm or those symptoms, the agent's first instruction is to get everyone outside and call 911; service questions come afterwards. For a gas smell, the script follows [PHMSA's leak guidance](${PHMSA_GAS}): leave on foot, no switches or sparks, and call 911 and the gas company from a safe place.

## Message and dispatch rules

An example rule set; you set every value.

1. **Priority 1** (safety script used, or no heat/no cooling with a vulnerable occupant): page the on-call tech immediately by call and text.
2. **Priority 2** (no heat or no cooling, no vulnerable occupant): page the on-call tech, who decides tonight or first thing.
3. **Priority 3** (partial failure, leaks without damage, thermostat issues): book the first opening tomorrow, flag members.
4. **Escalation:** no answer from the tech within your time limit, then backup, then owner.
5. **Capacity limit:** after the number of night calls you set per tech, the agent books the next morning and tells the caller honestly.
6. **Fee:** if you charge an after-hours fee, the agent reads it and logs agreement before paging.
7. **Morning report:** calls by priority, pages and outcomes, bookings made.

## Sample call flow: no cooling during a heat alert, 8:15 p.m.

1. Agent answers in your company name. Caller's air conditioner is running but blowing warm air; the house is 88°F.
2. Agent asks your vulnerable-occupant question. Caller's mother, 84, lives with them.
3. Agent runs your approved checks: thermostat on cool and set below room temperature; outdoor unit running. No change.
4. Agent checks whether the caller is on your maintenance agreement: yes, flagged.
5. Agent reads your after-hours fee; caller agrees, logged.
6. Priority 1 under your rules: agent pages the on-call tech with the summary, including the occupant note and member status.
7. Tech accepts with a window; agent calls the customer back with it and suggests the cooler room in the house, using your approved wording.
8. Logged for the morning report.

## How pricing works for an HVAC call pattern

HVAC volume follows the weather, so cost does too. Callbrisk bills per agent hour for time spent on your calls at the [published rates](/pricing): $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. Your proposal sets any minimum and how time is measured.

**Illustrative assumptions**, not a forecast:

| Week | Assumed calls | Assumed minutes per call | Agent hours | Onshore | Nearshore | Offshore |
|---|---|---|---|---|---|---|
| Mild shoulder-season week | 15 | 7 | 1.75 | $43.75–$78.75 | $14–$31.50 | $10.50–$24.50 |
| Heat-wave week | 120 | 7 | 14 | $350–$630 | $112–$252 | $84–$196 |

Plan for the heat-wave week. If you also need afternoon overflow from your office every weekday in peak season, a dedicated agent on scheduled hours may suit better: for example 50 hours a week nearshore is $400–$900 at the published range. Compare either figure with the margin on the jobs those calls would otherwise lose to whoever answered first. To see how per-minute and per-call services price the same HVAC month, read [our comparison of answering services for HVAC companies](/blog/best-answering-services-hvac).

Our [HVAC leads page](/industries/hvac) covers outbound work such as calling repair leads and renewing maintenance agreements, and the [answering service overview](/services/answering-services) explains forwarding and testing. To switch it on yourself, see [how to forward calls to an answering service](/blog/how-to-forward-calls-to-an-answering-service), with the codes AT&T, Verizon, T-Mobile and Xfinity publish.

## When an HVAC answering service is the wrong fit

- **You cannot staff on-call in peak season.** Pages nobody can take turn into angry callbacks; set an honest capacity limit instead.
- **You want agents to troubleshoot equipment.** Approved checks only; diagnosis is your techs' job.
- **Your priority rules are not written down.** Agents will apply whatever you write, so write it first.

[Tell us your season, call volume and on-call setup](/contact) to get a suggested coverage plan.`,
  },
  {
    slug: "property-management",
    name: "Property Management Answering Service",
    category: "cx",
    icon: "building",
    shortDescription:
      "Live agents triage tenant maintenance calls by your emergency definitions, page on-call maintenance or vendors, and route leasing and owner calls.",
    metaTitle: "Property Management Answering Service & Triage",
    metaDescription:
      "Property management answering service: tenant maintenance calls triaged by your rules, on-call staff paged and leasing calls handled. Billed per agent hour.",
    primaryKeyword: "property management answering service",
    secondaryKeywords: [
      "answering service property management",
      "after hours answering service property management",
      "property management after hours answering service",
      "tenant maintenance answering service",
    ],
    h1: "Property Management Answering Service With Tenant Maintenance Triage",
    heroSubtitle:
      "Callbrisk answers your property management line after hours and during overflow: agents sort tenant maintenance calls into emergencies, next-day and routine using your definitions, page on-call maintenance or approved vendors, and log leasing and owner calls. Billed per agent hour at our published onshore, nearshore and offshore rates.",
    overviewTitle: "What does a property management answering service do?",
    benefitsTitle: "Why property managers use Callbrisk for tenant calls",
    processTitle: "How a property management line is set up",
    guideTitle: "Tenant maintenance triage, dispatch and cost",
    intro: [
      "A property management answering service is a team of live agents who answer a management company's line in its name, mainly after hours, sort each tenant's maintenance request against the company's emergency definitions, page on-call maintenance or an approved vendor for true emergencies, and log routine work orders and leasing or owner calls for the office.",
      "The hard part of a property management line is saying no politely. Most after-hours tenant calls are real problems that can still wait until morning: a dishwasher that will not drain, a dripping tub, a noisy neighbor. Paging a maintenance tech for each of them burns out your team; ignoring the one flooding unit costs far more. Written triage rules fix that.",
      "Callbrisk builds the line from your emergency definitions, property list, on-call rotation and approved vendor list, and agents follow them call by call. If nights, weekends and holidays are all you need covered, our [after-hours answering service](/services/after-hours-overflow) page explains how that schedule works.",
    ],
    benefits: [
      {
        title: "Your emergency definitions, applied",
        text: "Active water leaks, no heat in cold weather, sewage backups and security failures go to on-call; the rest become work orders for the morning.",
      },
      {
        title: "Property and unit captured every time",
        text: "Agents confirm property, unit, tenant name and callback number before anything else, so work orders match your system.",
      },
      {
        title: "Vendor dispatch where you allow it",
        text: "For properties where you authorize it, agents call approved vendors directly and log who was sent.",
      },
      {
        title: "Leasing calls captured",
        text: "Prospective renters get your listing details and a showing request logged, with the same script for every caller.",
      },
      {
        title: "Fewer unnecessary night pages",
        text: "Clear next-day wording keeps routine requests out of your on-call phone while tenants still get a reference number and a time frame.",
      },
    ],
    included: [
      "Emergency, next-day and routine definitions by property type",
      "Property and unit lookup from your list",
      "On-call maintenance rotation and escalation ladder",
      "Approved vendor list with dispatch permissions by property",
      "Work orders entered in your software or sent to the office",
      "Leasing inquiry and showing request capture",
      "Owner and HOA board message routing",
      "Recorded calls and a morning summary by property",
    ],
    process: [
      {
        title: "Define emergencies by property",
        text: "We agree what counts as an emergency for each property type, including seasonal rules such as no heat below a temperature you set.",
      },
      {
        title: "Load properties, rotation and vendors",
        text: "We load your property and unit list, on-call schedule, escalation contacts and which vendors agents may call directly.",
      },
      {
        title: "Test tenant scenarios",
        text: "We test a burst pipe, a lockout, a noise complaint and a leasing call before forwarding your line.",
      },
      {
        title: "Review with your maintenance lead",
        text: "We review pages sent and work orders logged with your maintenance lead and adjust definitions that are too broad or narrow.",
      },
    ],
    metrics: [
      "Emergency pages vs. next-day work orders",
      "Pages answered by first on-call contact",
      "Work orders logged per property",
      "Leasing inquiries captured",
      "Calls by type and hour",
      "Message accuracy (QA audited)",
    ],
    relatedIndustries: ["home-services", "home-security"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/real-estate"],
    faqs: [
      {
        q: "What counts as a maintenance emergency for a rental?",
        a: "You define it, usually around damage, safety and habitability: active water leaks, sewage backups, no heat in cold weather, no water, electrical sparking or burning smells, gas smells, fire or CO alarms, and doors or windows that will not lock. Local codes and your leases can add to the list. Agents apply your written list; they do not decide what is an emergency themselves.",
      },
      {
        q: "Can the answering service dispatch our vendors directly?",
        a: "Yes, where you authorize it. For each property you can list approved vendors by trade, any spending limit you set, and whether agents may call them directly or must page your on-call manager first. Agents log which vendor was called, when, and what was agreed, so your office sees it in the morning.",
      },
      {
        q: "How much does a property management answering service cost?",
        a: "Callbrisk bills per agent hour for time on your calls: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. As an illustration, 35 after-hours calls a week at five minutes plus extra time on six emergencies is about 3.4 hours, roughly $85–$153 a week onshore. Your door count, building ages and season move that, so start from your call log.",
      },
      {
        q: "Can agents answer questions about rent, deposits or evictions?",
        a: "No. Agents take a message for your office on rent balances, payment problems, deposits, lease disputes and evictions. They do not discuss balances, agree to payment plans, give permission to withhold rent or interpret a lease. If you want payments taken by phone, that is a separate PCI DSS-aligned workflow agreed during setup.",
      },
      {
        q: "How do I test the service before forwarding my main number?",
        a: "Call it yourself with prepared scenarios: an active leak in a unit, a lockout, a noise complaint, a tenant who will not give a unit number, and a prospective renter. Check that each was handled by your rules, the right person was paged, and the morning summary matches what happened. We run these tests with you before go-live; the carrier codes and settings for each step are in our guide on [forwarding calls to an answering service](/blog/how-to-forward-calls-to-an-answering-service).",
      },
    ],
    guide: `## The calls a property manager gets after hours

| Call from | About | Typical rule |
|---|---|---|
| Tenant | Active water leak, burst pipe, ceiling leak | Emergency: page on-call maintenance or approved plumber |
| Tenant | Sewage backup | Emergency |
| Tenant | No heat when outdoor temperature is below your threshold | Emergency |
| Tenant | No water to the unit | Emergency, or check for a building-wide outage first |
| Tenant | Gas smell, fire or CO alarm | Safety script and 911 first, then page |
| Tenant | Exterior door or window will not lock, break-in damage | Emergency (security) |
| Tenant | Lockout | Your rule: often a paid locksmith referral or on-call, not free maintenance |
| Tenant | No cooling | Your rule; may depend on local requirements, the forecast and occupants |
| Tenant | Appliance failure, slow drain, dripping faucet, pests | Next-day work order |
| Tenant | Noise or neighbor complaint | Message for the office; police matters to 911 |
| Prospective renter | Availability, rent, pets, showings | Leasing script, showing request logged |
| Owner or HOA board member | Account, property issues | Message to the assigned manager |
| Vendor | Access, job updates | Message, or relay to on-call if a job is in progress |

Agents treat any caller describing fire, injury or a crime in progress the same way: call 911 first.

To write your own version of this table, with a middle tier for calls that can wait until morning but not for the normal repair queue, start from our [tiered maintenance emergency list](/blog/property-maintenance-emergency-list); it ends with a checklist to hand to the answering service.

## Tenant maintenance triage: the question order

Agents ask in a fixed order so nothing gets missed and nothing gets over-escalated:

1. **Is anyone hurt or in danger right now?** If yes, 911 first.
2. **Which property and unit, and who is calling?** Matched against your list; callbacks read back.
3. **What is happening, and is it getting worse?** Water still running, smell present, alarm sounding.
4. **Can the tenant safely limit it?** Shutoff valve, breaker for a sparking appliance only if your wording allows, moving belongings.
5. **Is it inside your emergency definition?** If yes, page. If no, work order with a stated time frame.
6. **Permission to enter.** Whether the tenant authorizes entry if they are not home, and pets or access notes.

For gas smells the agent follows [PHMSA's guidance](${PHMSA_GAS}): leave the building on foot, no switches or sparks, and call 911 and the gas company from outside. For CO alarms, the [CPSC's advice](${CPSC_CO}) is to get outside to fresh air and call 911.

## What the agent may and may not do

| Agents may | Agents may not |
|---|---|
| Tell a tenant a request is logged and when the office will respond, in your wording | Promise a repair time or that a repair will be free |
| Call an approved vendor where you authorize it | Hire a vendor who is not on your list, or exceed your spending limit |
| Give listing details you supply: rent, deposit, pet policy, availability | Negotiate rent, waive fees or approve applications |
| Log a showing request with the prospect's contact details | Describe neighborhoods or tenants in ways that could steer by protected class |
| Take a message on rent or lease issues | Discuss balances, evictions or lease interpretation |

### Leasing calls and fair housing

Leasing calls are covered by the federal Fair Housing Act, which makes it unlawful to represent that a dwelling is not available for inspection, sale or rental when it is, because of ["race, color, religion, sex, handicap, familial status, or national origin"](${FHA_3604}). Agents give every prospective renter the same information from your listing sheet, log every showing request the same way, and pass questions about who lives in a building or what an area is "like" to your leasing staff. State and local laws can add protected classes; your leasing team supplies those rules.

## Message and dispatch rules

An example rule set; every value is yours.

1. **Emergency:** page the on-call maintenance contact by call and text with property, unit, tenant, issue, whether it is contained, and entry permission.
2. **No response in your time limit:** backup contact, then property manager, then the approved vendor for that trade if you allow it.
3. **Vendor sent:** vendor name, time called and agreed arrival logged; tenant told what to expect.
4. **Next-day:** work order entered in your software or emailed to the office, tenant given a reference and time frame.
5. **Building-wide issues:** if a second unit in the same building reports the same problem, it is attached to the first page instead of paging again.
6. **Morning summary** grouped by property.

## Sample call flow: water coming through a bathroom ceiling, Saturday 2:10 a.m.

1. Agent answers in your company name. Caller is in unit 3B at a property on your list; water is dripping from the bathroom ceiling.
2. Nobody hurt. Water still dripping and getting faster.
3. Agent asks whether the tenant can reach the unit above; they cannot. Agent tells them to move belongings and put down towels or a bucket.
4. Active leak is on your emergency list. Agent pages on-call maintenance with property, unit 3B, likely source above (unit 4B), and the tenant's callback number, read back.
5. On-call accepts and asks the agent to call your approved plumber; the agent does, logs the vendor and arrival estimate, and calls the tenant back.
6. Twenty minutes later, unit 2B calls about water in their ceiling. The agent attaches it to the same incident and updates on-call rather than sending a second page.
7. Both calls appear as one incident in the morning summary.

## How pricing works for a property management call pattern

After-hours volume tracks the number of doors, the age of the buildings and the season. Callbrisk bills per agent hour for time spent on your calls at the [published rates](/pricing): $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. Your proposal sets any minimum and how time is measured.

**Illustrative assumptions**, not a forecast:

| Item | Assumption | Agent hours a week |
|---|---|---|
| After-hours tenant and leasing calls | 35 calls × 5 minutes | 2.9 |
| Extra work on emergencies (paging, vendor call, tenant callback) | 6 emergencies × 5 minutes | 0.5 |
| **Total** | | **3.4** |

At 3.4 hours: $85–$153 a week onshore, $27.20–$61.20 nearshore, $20.40–$47.60 offshore. Pull a month of after-hours calls from your phone system and replace the assumptions; the arithmetic stays the same. Winter freezes and summer storms push volume up, so check a bad week too. To set these figures against per-minute, per-call and per-unit plans, see [property management answering services compared on published prices](/blog/best-answering-services-property-management).

If your company also handles sales of homes, the [real estate answering service](/services/answering-services/real-estate) page covers buyer and seller calls. The [answering service overview](/services/answering-services) explains forwarding and testing.

## Property management call center or answering service?

When a property manager asks for a call center rather than an answering service, the difference is usually where a call ends. An answering service covers the line when the office is closed or every phone is busy: it pages on-call maintenance for conditions on your emergency list and leaves everything else as a message for the morning. A property management call center takes on more of the office's own phone work, so the request is finished on the call instead of waiting for someone to retype it.

| Call | Answering service | Property management call center |
|---|---|---|
| Maintenance emergency at night | On-call or an approved vendor paged by your list | The same, with the work order already opened |
| Routine maintenance request | Message or email to the office | Work order entered in your software while the resident is still on the phone |
| Resident asking about an earlier request | Message for the office | Answered from the request's status, where agents can see it |
| Leasing or showing inquiry | Listing details read from your sheet, showing request logged | The same, with the showing booked on your calendar where access is provided |
| Office hours | Overflow when your staff cannot pick up | Agents take a share of daytime calls on a schedule you agree |

**An answering service usually fits** when your office handles its own calls during the day and the after-hours job is getting the right emergency to the right person. **A call center fits** when leasing staff and maintenance coordinators lose their day to routine requests and callbacks, or when several apartment communities share one number and calls back up.

At Callbrisk both are run by agents on your written rules, and both are priced per agent hour. Answering is billed for handle time, the time agents spend on your calls, at $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore (ranges, not a quote), and spam and wrong-number calls are not billed. For a call center program, whether agents are dedicated to your portfolio or shared and which hours they cover move the price; both, and any minimum, are set in your written proposal, and what agents can see and do in your software is agreed during setup. A pilot with its length, volume and KPIs agreed up front can test the call center setup on one group of properties before the rest move over. The [inbound call center service](/services/inbound-call-center) page explains how staffing is planned from your call patterns, and the [comparison of property management answering services](/blog/best-answering-services-property-management) prices per-minute and per-unit plans against the same calls.

## When this is the wrong fit

- **You have no on-call maintenance or vendor coverage.** A line that cannot send anyone only collects complaints.
- **You want agents to approve spending without limits.** Set a limit and an approver first.
- **Your property and unit list is out of date.** Agents verify against what you give them.

[Tell us your door count, properties and on-call setup](/contact) for a suggested coverage plan.`,
  },
  {
    slug: "contractors",
    name: "Contractor Answering Service",
    category: "cx",
    icon: "hammer",
    shortDescription:
      "Live agents answer while your crews are on site: estimate requests booked, subs and suppliers routed, job-site problems escalated to the right lead.",
    metaTitle: "Contractor & Construction Answering Service",
    metaDescription:
      "Contractor answering service: estimate requests booked, subcontractor and supplier calls routed, job-site problems escalated while you work. Billed hourly.",
    primaryKeyword: "contractor answering service",
    secondaryKeywords: [
      "construction answering service",
      "general contractor answering service",
      "remodeling contractor answering service",
      "construction company receptionist",
    ],
    h1: "Contractor and Construction Answering Service for Crews on Site",
    heroSubtitle:
      "Callbrisk answers your contracting or construction line while you are on a roof, in a crawlspace or on a site walk: agents book estimate visits, route subcontractor, supplier and inspector calls, and escalate job-site problems to the right lead. Billed per agent hour, shared for overflow or dedicated as a remote receptionist.",
    overviewTitle: "What does a contractor answering service do?",
    benefitsTitle: "Why contractors use Callbrisk to answer the office line",
    processTitle: "How a contractor answering line is set up",
    guideTitle: "Contractor and construction calls: routing, booking and cost",
    intro: [
      "A contractor answering service is a team of live agents who answer a contracting or construction company's phone in its name while the owner and crews are working, book estimate visits for new projects, route calls from subcontractors, suppliers, inspectors and current clients to the right person, and escalate problems on active jobs.",
      "Contractors lose calls in the middle of the working day, not only at night. The owner who also runs estimates cannot pick up from a ladder, and a new remodeling lead who reaches voicemail often calls the next contractor on the list. A construction company's line also carries business-to-business traffic, from delivery windows to inspection times, that needs a router rather than a salesperson.",
      "Callbrisk builds the line from your services, service area, project minimums, crew leads and estimating calendar. Agents follow that sheet, whether they cover overflow or act as a full-time remote receptionist.",
    ],
    benefits: [
      {
        title: "Estimates booked while you work",
        text: "New project calls are screened against your services, area and minimum job size, then booked as site visits on the estimator's calendar.",
      },
      {
        title: "Subs and suppliers routed",
        text: "Delivery windows, material questions and scheduling calls reach the right project lead instead of the owner's cell.",
      },
      {
        title: "Job-site problems escalated",
        text: "A tarp blown off an open roof or a leak at a client's home goes to the on-call lead under rules you set.",
      },
      {
        title: "Current clients kept informed",
        text: "Clients calling about their project are logged against the job and routed to their project manager, with your approved status wording.",
      },
      {
        title: "Overflow or full receptionist",
        text: "Shared agents for overflow when you are busy, or a dedicated agent on scheduled hours who also confirms appointments and follows up on open estimates.",
      },
    ],
    included: [
      "Project screening against your services, area and minimum job size",
      "Estimate visit booking on your estimators' calendars",
      "Routing rules for subcontractors, suppliers, inspectors and clients",
      "Active-job escalation to the on-call lead",
      "Warranty and callback requests logged against the job",
      "Estimate confirmation calls and open-bid follow-up (dedicated agents)",
      "Messages by text, email or your project software",
      "Recorded calls and a daily call log",
    ],
    process: [
      {
        title: "Map callers and routes",
        text: "We list who calls you, from homeowners and general contractors to suppliers and inspectors, and where each call goes.",
      },
      {
        title: "Set screening and booking rules",
        text: "We agree your services, area, minimum job size, questions to ask before booking and your estimators' availability.",
      },
      {
        title: "Test new-lead and job-site calls",
        text: "We test a remodel inquiry, a supplier delivery call, an out-of-area lead and a job-site problem before forwarding.",
      },
      {
        title: "Review leads with your estimator",
        text: "We review booked estimates and missed fits with your estimator and adjust the screening questions.",
      },
    ],
    metrics: [
      "Estimate visits booked",
      "New project calls screened out (and why)",
      "Calls routed by caller type",
      "Job-site escalations and response time",
      "Open estimates followed up",
      "Message accuracy (QA audited)",
    ],
    relatedIndustries: ["roofing", "home-services", "gutters", "cabinet-refacing"],
    relatedServices: ["answering-services", "answering-services/plumbing", "appointment-setting"],
    faqs: [
      {
        q: "Is a construction answering service different from a contractor answering service?",
        a: "Mostly in who calls. A residential contractor's line is dominated by homeowners asking for estimates and clients asking about their projects. A commercial construction company's line carries more business calls: general contractors, subcontractors, suppliers, inspectors and bid invitations. The same team can cover both; the routing sheet is what changes.",
      },
      {
        q: "Will agents give price quotes to callers?",
        a: "No. Agents do not estimate jobs. They can share anything you publish, such as a minimum project size, an estimate fee or financing availability, in your wording, and book a site visit for the estimator. Pricing, change orders, contract terms and start dates are left to you, because a phone agent cannot see the job.",
      },
      {
        q: "How much does a contractor answering service cost?",
        a: "Callbrisk bills per agent hour: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. As an illustration, 18 overflow calls a day at five minutes each is 7.5 hours a week, $187.50–$337.50 onshore. A dedicated remote receptionist for 45 hours a week is $360–$810 nearshore or $1,125–$2,025 onshore at the published ranges.",
      },
      {
        q: "Should I use shared agents or a dedicated receptionist?",
        a: "Shared agents suit overflow: you pay for time on your calls, and different agents may answer. A dedicated agent works scheduled hours on your line only, learns your jobs and crews, and can do extra work in quiet periods, such as confirming tomorrow's estimates and following up on open bids. Volume and that extra work decide which costs less per useful call.",
      },
      {
        q: "Can the answering service handle bid invitations and plan-room calls?",
        a: "Agents can log the project name, bid due date, scope, who is inviting and where documents are posted, and send it to your estimator flagged by due date. They do not decide which bids you pursue or confirm that you will bid. Recurring callers such as plan services can be routed straight to email if you prefer.",
      },
    ],
    guide: `## Who calls a contracting or construction company

| Caller | What they want | Route |
|---|---|---|
| Homeowner, new project | Estimate for a remodel, addition, deck, roof or repair | Screen and book an estimate visit |
| Business owner or property manager | Commercial work, tenant improvements, repairs | Screen, then book or route to commercial estimator |
| General contractor | Bid invitation, schedule, change on a shared job | Estimator or project manager |
| Subcontractor | Schedule, access, materials, payment question | Project lead; payment questions to office |
| Supplier | Delivery window, back-order, substitution | Project lead or purchasing |
| Inspector or permit office | Inspection time, correction notice | Project lead, flagged |
| Current client | Progress, a problem at their home, a change request | Their project manager |
| Past client | Warranty or callback | Warranty log against the original job |
| Anyone | Problem on an active job site after hours | On-call lead, per escalation rules |

## Screening new project calls

Before booking an estimator's time, agents confirm what you need to know to decide if the visit is worth it:

- **Project type** and whether you do it.
- **Address** inside your service area.
- **Size or budget band**, if you set a minimum project size.
- **Timing**: planning stage, ready this season, or urgent.
- **Decision-makers**: who must be at the visit, and whether they can be.
- **Plans or drawings**: whether they exist, and where to send them.
- **How they heard about you**, for your marketing records.

Calls that miss are not dropped: out-of-area or wrong-scope callers are logged with the reason, so you can see what demand you are turning away.

## What the agent may and may not do

| Agents may | Agents may not |
|---|---|
| Book estimate visits on the calendar rules you set | Quote prices, give ballpark figures or approve change orders |
| Share published facts: services, area, minimums, estimate fees | Promise start dates, completion dates or crew assignments |
| Give a current client your approved status wording | Discuss disputes, payments owed or contract terms |
| Log bid invitations with due dates | Commit you to bidding |
| Route subs, suppliers and inspectors to the right lead | Give site access codes or gate combinations unless you authorize it in writing |
| Escalate job-site problems after hours | Give building-code or structural advice |

## Message and escalation rules

An example rule set; you set every value.

1. **Safety first:** injury, fire, gas smell or structural danger at a site: caller told to call 911 if not already done, then the on-call lead is paged.
2. **Active job, after hours** (a tarp off an open roof in rain, water entering a client's home, a site security alarm): page the on-call lead for that job; no answer in your time limit, then the owner.
3. **Current client daytime call:** message to the project manager by text, logged against the job.
4. **Inspector call:** text to the project lead immediately, because inspection windows are short.
5. **Supplier delivery change:** text to the project lead; copy purchasing.
6. **New lead booked:** calendar invite to the estimator with the screening notes.
7. **End of day:** a call log grouped by job and caller type.

## Sample call flow: a kitchen remodel inquiry at 10:30 a.m.

1. Agent answers in your company name. Caller wants a quote to remodel a kitchen and add a half bath.
2. Agent confirms you do both, and that the address is inside your area.
3. Agent asks your size question: the caller expects a budget above your minimum.
4. Timing: wants to start within three months. Both owners will attend the visit.
5. Caller has a rough layout sketch; agent gives the email to send it to.
6. Agent offers estimator slots from your calendar; caller picks Thursday at 4 p.m.
7. Agent reads back the address and both phone numbers, and explains the estimator will confirm the day before.
8. Calendar invite goes to the estimator with the notes; the call is in the daily log.

## How pricing works for a contractor call pattern

Contractor calls bunch up in working hours, when crews and owners are busiest. Callbrisk bills per agent hour at the [published rates](/pricing): $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. Two set-ups, priced with **illustrative assumptions**:

| Set-up | Assumptions | Agent hours a week | Onshore | Nearshore | Offshore |
|---|---|---|---|---|---|
| Shared agents, daytime overflow | 18 calls a day × 5 minutes × 5 days | 7.5 | $187.50–$337.50 | $60–$135 | $45–$105 |
| Dedicated remote receptionist | 8 a.m.–5 p.m., Monday to Friday | 45 | $1,125–$2,025 | $360–$810 | $270–$630 |

The dedicated option pays off when the agent fills quiet time with work you would otherwise do at night: confirming tomorrow's estimate visits, following up on open estimates, and keeping the job log current. If you want outbound follow-up on estimates as a separate program, our [appointment setting](/services/appointment-setting) page covers it.

For roofing-specific lead and claim calls, see our [roofing page](/industries/roofing); for emergency plumbing lines, the [plumbing answering service](/services/answering-services/plumbing). The [answering service overview](/services/answering-services) explains forwarding and testing.

## When this is the wrong fit

- **You want agents to sell or price jobs.** That needs someone who can see the job.
- **Your calendar is not shared.** Agents can only book time they can see.
- **You get a few calls a week.** A good voicemail and same-day callbacks may be enough.

[Tell us about your crews, call volume and estimating calendar](/contact) for a suggested setup.`,
  },
  {
    slug: "real-estate",
    name: "Real Estate Answering Service",
    category: "cx",
    icon: "home",
    shortDescription:
      "A virtual receptionist for agents and brokerages: showing requests, sign and listing calls captured, hot buyers routed to you, all on one script.",
    metaTitle: "Realtor Virtual Receptionist & Answering Service",
    metaDescription:
      "Realtor virtual receptionist and real estate answering service: sign calls, showing requests and buyer and seller leads routed while you show. Billed hourly.",
    primaryKeyword: "realtor virtual receptionist",
    secondaryKeywords: [
      "real estate answering service",
      "real estate virtual receptionist",
      "answering service for realtors",
      "real estate agent answering service",
      "real estate live answering service",
    ],
    h1: "Realtor Virtual Receptionist and Real Estate Answering Service",
    heroSubtitle:
      "Callbrisk gives real estate agents and brokerages a live virtual receptionist: agents answer sign, listing and website calls, capture buyer and seller details, log showing requests and route ready-now buyers to you while you are in a showing. Billed per agent hour at our published onshore, nearshore and offshore rates.",
    overviewTitle: "What does a realtor virtual receptionist do?",
    benefitsTitle: "Why agents and brokerages use Callbrisk to answer calls",
    processTitle: "How a real estate answering line is set up",
    guideTitle: "Real estate calls: showings, leads and cost",
    intro: [
      "A realtor virtual receptionist is a live person who answers your calls in your name while you are at showings and closings. Callbrisk's receptionist gives callers the listing facts you supply, captures buyer and seller details, logs showing requests and transfers or texts hot callers by your rules. You pay per agent hour for time spent on your calls.",
      "Real estate calls arrive when agents are busiest: evenings and weekends, during showings and at closings. A caller standing in front of a yard sign wants a person now, and if nobody answers, the next sign on the street has a number too. The receptionist's job is to capture that caller well and get the agent the facts fast.",
      "Callbrisk builds the line from your listing sheets, showing rules, lead routing and the questions you want asked. The receptionist does not act as an agent: anything that needs a license, an opinion of value or negotiation goes to you.",
    ],
    benefits: [
      {
        title: "Sign and listing calls answered",
        text: "Calls from yard signs, portals and your website reach a person who knows the listing facts you supplied.",
      },
      {
        title: "Showing requests logged correctly",
        text: "Property, preferred times, the caller's contact details and whether they are working with an agent are captured for every request.",
      },
      {
        title: "Ready buyers routed to you",
        text: "A pre-approved buyer who wants to see a home today can be warm-transferred or texted to you, by rules you set.",
      },
      {
        title: "Seller leads captured",
        text: "Homeowners asking about selling get their address, timing and contact details logged for your callback.",
      },
      {
        title: "Same script for every caller",
        text: "Every prospect gets the same listing information and the same showing process, which supports fair housing practice.",
      },
    ],
    included: [
      "Greeting in your name or your brokerage's name",
      "Listing fact sheets loaded and updated when you send changes",
      "Showing request capture with your showing rules",
      "Buyer and seller lead questions you approve",
      "Warm transfer or instant text for ready-now callers",
      "Leads entered in your CRM where access is provided, or emailed",
      "Brokerage routing by agent, office or listing",
      "Solicitation, vendor and wrong-number calls screened by your rules",
      "Recorded calls and a daily lead log",
    ],
    process: [
      {
        title: "Load listings and showing rules",
        text: "We load listing facts, showing instructions and who handles each listing, and agree how updates reach us.",
      },
      {
        title: "Write lead questions and routing",
        text: "We agree the buyer and seller questions, what makes a caller ready-now, and when to transfer or text you.",
      },
      {
        title: "Test the calls you get",
        text: "We test a sign call, a showing request, a seller inquiry and a caller asking for an opinion of value before go-live.",
      },
      {
        title: "Review the lead log",
        text: "We review captured leads with you and adjust questions and routing so you call back the right people first.",
      },
    ],
    metrics: [
      "Calls answered by source (sign, portal, website)",
      "Showing requests logged",
      "Ready-now buyers transferred or texted",
      "Seller leads captured",
      "Leads entered in your CRM",
      "Message accuracy (QA audited)",
    ],
    relatedIndustries: ["home-warranty"],
    relatedServices: ["answering-services", "answering-services/property-management", "appointment-setting"],
    faqs: [
      {
        q: "What does a realtor virtual receptionist do?",
        a: "A realtor virtual receptionist answers your calls in your name, captures the caller's contact details and what they want, answers listing questions from the facts you supply, logs showing requests and routes ready buyers and sellers to you. It does not replace your license: pricing opinions, negotiation, contracts and advice stay with you.",
      },
      {
        q: "Can the receptionist schedule showings?",
        a: "The receptionist can log a showing request with the property, preferred times and the caller's details, and book it where you share your calendar or showing tool and allow it. Confirming access, coordinating with the listing side and meeting the buyer stay with you or your showing process. Lockbox codes and access instructions are never given to callers.",
      },
      {
        q: "What will a real estate answering service cost me?",
        a: "Callbrisk bills per agent hour for time on your calls: $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. As an illustration, 40 inbound calls a week at six minutes each is four hours: $100–$180 onshore, $32–$72 nearshore or $24–$56 offshore. Outbound follow-up on web leads is priced as separate dedicated hours.",
      },
      {
        q: "How does the receptionist handle fair housing?",
        a: "Every caller gets the same listing information and the same showing process from one script. Questions about who lives in a neighborhood, schools or whether an area is safe are passed to you rather than answered, and no caller is told a listed home is unavailable when it is not. Your broker's fair housing policy is part of the script.",
      },
      {
        q: "Can the receptionist call my website leads back?",
        a: "Yes, as a separate outbound program billed per agent hour. Calling people who asked about a property is still telephone outreach, so calling-hour and Do Not Call rules apply. Your consent language and lead sources are reviewed before calling starts, calls follow the caller's local time, and anyone who asks to stop is suppressed across your lists.",
      },
      {
        q: "Is a realtor virtual receptionist the same as a real estate answering service?",
        a: "It is mostly one job sold under two names. \"Answering service\" often means taking messages and covering after hours; \"virtual receptionist\" usually adds front-desk work such as transferring callers to agents and booking on a calendar. On a Callbrisk line you choose the level per call type, so a ready-now sign call can be transferred while a vendor call becomes a message.",
      },
    ],
    guide: `## Answering service for realtors: where each call goes

Every call type gets a route before go-live. The callback windows below are examples only; you set your own, and the receptionist tells the caller that time in your wording.

| Call | What the receptionist captures | Transfer, text or message | Example callback window you set |
|---|---|---|---|
| Sign call: wants to see it today, no agent | Property, name, phone read back, financing status, when they can tour | Warm transfer attempt; instant text if you do not pick up | 5 to 10 minutes |
| Sign or portal call: still looking | Every property mentioned, area, price range, timeline, where they saw the listing | Lead summary by text or email | Same day |
| Call from your website or IDX search | Listings they viewed or saved, area, timeline, contact details | Text or email, and entered in your CRM where access is provided | Same day |
| Showing request | Property, two or three preferred times, who will attend, agent representation, financing status if you ask | Booked where you share your calendar or showing tool and allow it; otherwise a request you confirm | Your rule, set against the requested time |
| Seller asking what their home is worth | Address, timing, reason for moving, whether they are also buying | Listing appointment or callback booked; no figure given on the call | Same day, or a transfer if you mark seller calls hot |
| Agent from another brokerage | Name, brokerage, listing, whether it is about a showing or an offer | Routed to the listing agent's preferred channel; no offer details discussed | Your rule |
| Your client under contract | Which transaction; inspection, appraisal, closing or document question | Message flagged by urgency; transfer if a deadline falls today | Your rule |
| Past client or referral | Who referred them and what they need | Text or email to you | Same day |
| Vendor: photographer, stager, inspector, contractor | Company, listing, what they need | Message or email | Next business day |
| Solicitation, robocall or wrong number | Caller and reason | Ended politely and logged; nothing sent to you unless you ask | None |
| Tenant or landlord (if you manage rentals) | Property, unit, issue | Routed by your property management rules | Your rule |

If your brokerage also manages rentals, see the [property management answering service](/services/answering-services/property-management) page for tenant maintenance triage, and [how answering services for property management compare on price](/blog/best-answering-services-property-management) if you are shopping for that line separately.

## Lead-capture fields for buyer and seller calls

The receptionist asks only the questions your broker approves, in the order you set. A starting set for a real estate live answering service:

| Field | Buyer call | Seller call | Why it helps your callback |
|---|---|---|---|
| Name, phone read back, email | Yes | Yes | A dropped call can be returned |
| Best time and way to reach them | Yes | Yes | You call when they can talk |
| Where they found you | Sign, portal, website, open house, referral | Same | Shows which listings and ads make the phone ring |
| Property | Address or MLS number they called about, plus any others they mention | Their home's address | You open the right file before you dial |
| Timeline | When they want to move | When they want to list | Separates this-week callers from next-year callers |
| Price range | Their range | Not asked: value talk waits for you | Matches buyers to your inventory |
| Financing | Pre-approved, paying cash, talking to a lender, or not started | Whether they also need to buy | Drives your ready-now rule and any lender referral |
| Representation | Working with an agent? Signed a buyer agreement? | Listed with another agent now? | You know before you call whether they are someone else's client |
| Home details | Not asked | Property type, reason for moving, whether it is occupied | Prepares your listing appointment |
| Notes in the caller's words | Yes | Yes | Holds the questions left for you: schools, value, offers |

### Buyer agreements and showing requests

NAR's [consumer guide to written buyer agreements](https://www.nar.realtor/the-facts/consumer-guide-to-written-buyer-agreements) says that from August 17, 2024, buyers working with a Realtor are asked to sign one "before 'touring' a home with them, either in-person or virtually." The guide treats visiting an open house on your own as an exception. So the receptionist asks a caller who wants a showing whether they already have a signed agreement with another agent and logs the answer. For an unrepresented buyer, the showing is booked or requested under the rule your broker sets, so you can cover the agreement before the tour.

## What the receptionist may and may not do

| May | May not |
|---|---|
| Read listing facts from your sheet: price, size, features, HOA fee, open house times | Give an opinion of value, suggest an offer price or say a seller "will take less" |
| Log and, where you allow it, book showing requests | Give lockbox codes, gate codes or access instructions |
| Ask your approved buyer questions: timing, area, price range, pre-approval, whether they have an agent | Discuss offers, terms, multiple-offer situations or the seller's circumstances |
| Ask seller questions: address, timing, reason for moving | Give advice on pricing, repairs, contracts or financing |
| Transfer or text ready-now callers to you | Say a home is unavailable when it is available |
| Pass neighborhood, school and safety questions to you | Describe a neighborhood by who lives there |

Which tasks need a license is set by state law, and some states define them broadly. Your broker approves the script so the receptionist stays on the unlicensed side of that line.

### Fair housing on the phone

The federal [Fair Housing Act](${FHA_3604}) bars telling anyone a home is not available to see, buy or rent when it is, if the reason is their race, color, religion, sex, disability, familial status or national origin. On the phone that means the same information and the same showing process for every caller, with no screening by accent, name or family details. State and local laws add more protected classes; your broker's policy covers those.

## Which coverage model fits: solo agent, team or brokerage front desk

| You are | Typical call pattern | Suggested setup | Routing | How it is billed |
|---|---|---|---|---|
| Solo agent | Sign and portal calls in bursts around new listings, plus evenings and weekends | Calls forward when you do not pick up or are busy, and all calls forward during the evening and weekend hours agreed in your proposal | Hot callers to your cell; everything else by text and email | Per agent hour for time on your calls |
| Team | Several listings and agents, buyer leads shared on an on-duty schedule | Shared agents on the team line and your listing numbers | Listing agent first, then the on-duty agent, then the team lead; leads in your CRM where access is provided | Per agent hour for time on your calls |
| Brokerage front desk | Main office line: clients, agents from other offices, vendors, recruits | Daytime overflow plus after hours, or a dedicated agent on scheduled hours | By agent, office or listing, from a directory you keep current | Shared agents: per agent hour for time on your calls. Dedicated hours: set in your proposal |

Forwarding on no-answer or busy keeps your cell ringing first, so you still take the calls you can. Our guide to [forwarding calls to an answering service](/blog/how-to-forward-calls-to-an-answering-service) has the carrier codes for each forwarding type and the test calls to place before you rely on it.

## Lead capture and routing rules

An example set; you set every value.

1. **Every caller:** name, phone read back, email, the property or area they asked about, and how they found you.
2. **Buyer:** timing, price range, pre-approval status if you ask it, and whether another agent already represents them (if so, the receptionist logs it and offers no representation pitch).
3. **Ready-now buyer** (wants to see today, pre-approved, no agent): warm transfer to you; if you do not answer within your time limit, an instant text with the details and a callback promise to the caller in your wording.
4. **Team ladder:** if the listing agent does not answer within your limit, the receptionist tries the on-duty agent, then the team lead; if nobody answers, all three get the text and the caller gets your callback wording.
5. **Seller:** address, timing and reason; listing appointment booked on your calendar or a callback scheduled.
6. **Other agents:** routed to the listing agent's preferred channel.
7. **Daily lead log:** every call with source, type and outcome, entered in your CRM where access is provided.

## Sample call flow: a sign call on a Saturday afternoon

1. Receptionist answers in your name. Caller is outside a listing and wants the price and whether it is still available.
2. Receptionist gives the list price, bedrooms and bathrooms from your sheet and confirms it is active.
3. Caller wants to see it today and says they are pre-approved; they do not have an agent.
4. This matches your ready-now rule. Receptionist reads back the caller's number and tells them you will call within your stated time.
5. Receptionist attempts a warm transfer; you are in a showing and do not answer. An instant text goes to you with the property, caller, phone and notes.
6. Caller asks whether the school district is good. The receptionist says you will cover that when you call and adds the question to your text.
7. The call is in the daily lead log, tagged "sign call, ready-now, text sent".

## How pricing works for a real estate call pattern

Real estate calls peak on evenings and weekends and around new listings and open houses. Callbrisk bills per agent hour for time spent on your calls at the [published rates](/pricing): $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore. Your proposal sets any minimum and how time is measured.

**Illustrative assumptions**, not a forecast:

| Program | Assumptions | Agent hours a week | Onshore | Nearshore | Offshore |
|---|---|---|---|---|---|
| Inbound receptionist | 40 calls × 6 minutes | 4 | $100–$180 | $32–$72 | $24–$56 |
| Add: outbound follow-up on web inquiries | 20 dedicated hours | 20 | $500–$900 | $160–$360 | $120–$280 |

### A worked monthly example

The same arithmetic by month, for two practice sizes, before any setup fee or minimum in your proposal. **Illustrative assumptions**, not client data:

| Practice | Assumptions | Agent hours a month | Onshore | Nearshore | Offshore |
|---|---|---|---|---|---|
| Solo agent | 120 calls × 5 minutes | 10 | $250–$450 | $80–$180 | $60–$140 |
| Team | 360 calls × 6 minutes | 36 | $900–$1,620 | $288–$648 | $216–$504 |

To get your own figure, count last month's calls to your sign, listing and office numbers from your phone bill or carrier portal, multiply by an average call length (five or six minutes is a starting assumption, not a measured figure), divide by 60, and multiply by the hourly range. Many answering services sell monthly minute bundles or per-call plans instead; [what an answering service costs under each pricing model](/blog/answering-service-cost) prices the same month several ways so you can compare.

Outbound follow-up is calling, so calling rules apply: the [Telemarketing Sales Rule](${TSR_310_4}) allows these calls only from 8 in the morning to 9 at night in each lead's time zone, unless that lead agreed otherwise, and Do Not Call rules apply. See [how Callbrisk approaches consent and Do Not Call](/compliance). This is not legal advice.

Related page: the [answering service overview](/services/answering-services) for forwarding and testing.

## What to send before go-live

- **A listing sheet for each active listing:** status, list price, beds, baths, size, HOA fee, open house times.
- **Showing rules per listing:** whether callers can book or only request, how much notice the seller needs, and who meets the buyer.
- **Your hot-caller definition** and the order of people to transfer or text.
- **Callback windows by call type**, in the words callers will hear.
- **Where leads go:** CRM access, a lead inbox, or text and email only.
- **Your broker's approved script**, including the fair housing policy and what unlicensed staff may say.
- **A forwarding plan:** which numbers forward, when, and the test calls you will place before go-live.

## When this is the wrong fit

- **You want the receptionist to act as a buyer's agent.** That takes a license and your judgment.
- **Your listing information is not kept current.** The receptionist can only repeat what you send.
- **You will not call leads back quickly.** Captured leads lose value fast if nobody follows up.

[Tell us how many listings and calls you handle](/contact) for a suggested setup.`,
  },
  {
    slug: "it-msp",
    name: "IT & MSP Answering Service",
    category: "cx",
    icon: "cpu",
    shortDescription:
      "Live agents verify who is calling, log the ticket the way your PSA expects, page your on-call engineer for a P1 and queue the rest for the morning.",
    metaTitle: "IT Answering Service for MSP After-Hours Calls",
    metaDescription:
      "IT answering service for MSPs: live agents verify callers, log tickets by your P1–P4 rules and page your on-call engineer for a P1. Billed per agent hour.",
    primaryKeyword: "it answering service",
    secondaryKeywords: [
      "msp answering service",
      "after hours help desk answering service",
      "it help desk answering service",
      "answering service for it companies",
    ],
    h1: "IT Answering Service for MSP Ticket Intake and On-Call Paging",
    heroSubtitle:
      "Callbrisk picks up your support line after hours or when the desk is full: agents confirm the caller is on your contact list, write the ticket in the format your PSA expects, page the on-call engineer for a P1 and queue everything else. Programs are priced per agent hour at our published rates.",
    overviewTitle: "What does an IT answering service do for an MSP?",
    benefitsTitle: "Why MSPs hand their after-hours line to Callbrisk",
    processTitle: "How an MSP answering line is set up",
    guideTitle: "MSP calls: verification, priority, paging and cost",
    intro: [
      "An IT answering service puts live agents on a managed service provider's support line. They answer in the MSP's name, confirm the caller is an authorized contact, record the incident as a ticket and page the on-call engineer when your priority rules say so. Callbrisk runs it per agent hour at the ranges on our [pricing page](/pricing).",
      "An MSP call turns on different questions from a home-service call. Which client is this, is this person allowed to ask for this, how many users are affected, and does the problem meet the P1 definition in that client's agreement? Agents ask in a fixed order and record the answers in the fields your engineers use, so a dead firewall at a 40-seat office and one user's frozen laptop never get the same treatment.",
      "What the line does not do matters as much. Callbrisk agents do not troubleshoot, connect to client machines, reset passwords or change MFA. Those stay with your engineers. The job is narrower: a verified caller, a complete ticket, the right person paged, and nothing promised that your agreements do not cover.",
    ],
    benefits: [
      {
        title: "Callers checked against your contact list",
        text: "Agents match the caller and company to the authorized contacts you supply. An unknown caller gets a ticket and a flag, not a page, unless your rules say otherwise.",
      },
      {
        title: "Priority set by your matrix",
        text: "Whole office down, security event, single user, how-to question: agents apply the P1 to P4 definitions you write and never decide on their own to wake someone.",
      },
      {
        title: "Tickets your engineers can work from",
        text: "Company, contact, callback number, affected system, user count, start time, what changed and the exact error text, written into the fields your board expects.",
      },
      {
        title: "Your rotation, in order",
        text: "Primary engineer by call and text, the backup after the wait you set, then the service manager. Every attempt is time-stamped in the ticket notes.",
      },
      {
        title: "Out-of-agreement work flagged",
        text: "If a client's agreement excludes after-hours response, agents read your billable-emergency wording and log the caller's yes or no before anyone is paged.",
      },
    ],
    included: [
      "Greeting in your company name and an intake script built from your ticket template",
      "Caller verification against your authorized-contact list for each client",
      "P1–P4 classification using your priority matrix",
      "Ticket creation by email to your PSA, or inside it where a login is provided",
      "On-call paging by call and text, with backup and manager escalation",
      "A holding message for outages you have already posted to us",
      "Billable after-hours work read in your wording, with agreement logged",
      "Call recordings and a morning summary of every ticket and page",
    ],
    process: [
      {
        title: "Send the rules you already have",
        text: "Your priority matrix, client list with authorized contacts and covered hours, and the on-call rotation. These usually live in your PSA and your service agreements.",
      },
      {
        title: "Map calls to tickets",
        text: "We agree the ticket fields, the board or queue for each priority, and whether tickets arrive by email-to-ticket or are entered in your PSA directly.",
      },
      {
        title: "Run the test calls",
        text: "A server-down P1, a one-user P3, an unknown caller asking for a password reset and a known-outage caller, all placed before your number forwards.",
      },
      {
        title: "Review the first month",
        text: "We go through tickets and recordings with your service manager and tighten any question that sent a page out that did not need one.",
      },
    ],
    metrics: [
      "Pages sent by priority and time to page",
      "Pages acknowledged by the first engineer called",
      "Tickets with every required field (QA audited)",
      "Calls by client, priority and hour",
      "Unverified callers logged without escalation",
      "Calls answered with a known-outage message",
    ],
    relatedIndustries: ["b2b-technology"],
    relatedServices: ["answering-services", "after-hours-overflow", "customer-service"],
    faqs: [
      {
        q: "How much does an IT answering service cost?",
        a: "Callbrisk bills an MSP line per agent hour for handle time, the time agents spend on your calls: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. A five-minute intake call is one-twelfth of an agent hour, about $2.08–$3.75 onshore. Any monthly minimum, and whether nights or holidays are priced differently, is set in your written proposal before you commit. Per-minute answering services publish entry rates of about $1.37–$1.95 a minute; the guide on this page lists the sources.",
      },
      {
        q: "Will your agents troubleshoot or fix the issue?",
        a: "No. Agents gather the facts an engineer needs, set the priority from your matrix and page or queue the ticket. They do not walk callers through fixes, connect to devices, reset passwords or change accounts. If you want callers to hear a standard first step, such as checking whether the whole office has lost internet, you write that wording and agents read it as written.",
      },
      {
        q: "Can agents create tickets in ConnectWise, Autotask or HaloPSA?",
        a: "Where you give agents a login with limited permissions and your PSA allows it, they open the ticket directly under the right company and board. Where you would rather not, they send a structured email to your PSA's email-to-ticket address, which creates the ticket with the same fields. We confirm which route applies during setup and test it before the line goes live.",
      },
      {
        q: "Will agents reset a password or move MFA for a caller at night?",
        a: "Agents do not perform it. They confirm the caller against your contact list, log the request as a ticket and tell the caller when your team will act. Help desks are a known target: federal agencies have warned that attackers phone help desks posing as employees to get passwords reset and MFA moved to their own devices.",
      },
      {
        q: "Do we need after-hours cover only, or daytime overflow as well?",
        a: "Your PSA usually answers that. Pull 90 days of phone-sourced tickets and count them by hour and priority. If the problem is nights and weekends, start with after-hours cover. If tickets pile up at 9 a.m. or calls abandon while the desk is busy, add overflow for those hours.",
      },
    ],
    guide: `## The calls an MSP line gets after hours

MSP calls split by how many people are stopped and whether there is a security angle. A typical rule sheet looks like this; your priority matrix sets the final version.

| Call | Usually treated as | Why |
|---|---|---|
| Whole office cannot reach email, files or its line-of-business app | P1: page on-call | Every user at the client is stopped |
| Ransom note on screen, files renamed, or a user reports clicking a link and handing over a code | P1 security: page on-call and read your security wording | Minutes matter, and the caller may make it worse by acting alone |
| Server, firewall or internet circuit down at one site | P1 or P2 by your matrix | Depends on the site's size and whether it trades at night |
| One user cannot log in or a laptop will not start | P3: ticket for the morning | One person affected, no damage spreading |
| Printer, slow PC, software install request | P4: ticket for the morning | Routine work |
| Password reset, account unlock or MFA change | Ticket only, flagged; never actioned by the agent | Common social-engineering route (see below) |
| Provider or vendor outage you have already posted | Holding message, logged | Paging an engineer for a known outage helps nobody |
| A business asking about managed services | Message to your sales contact | A prospect, not a ticket |

## Verify the caller before anything else

A call that sounds urgent and comes from someone not on your list is the one to slow down. In a joint advisory from CISA, the FBI and partner agencies, the Scattered Spider group is described as one that ["targets large companies and their contracted information technology (IT) help desks"](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a). The same advisory says the actors have posed as employees to get help desk staff to reset passwords and move MFA to a device they control.

That is why the after-hours line follows three rules:

1. **Match the caller to your authorized-contact list** for that client. Names, direct numbers and roles come from you and are refreshed when you send changes.
2. **Never action access changes.** Password resets, unlocks, MFA moves and new admin accounts become tickets for your engineers, who verify through your own process.
3. **Call back on the number you hold**, not the one the caller gives, when your rules require it before a page.

An unverified caller with a genuine emergency still gets a ticket and, if your matrix allows, a page marked "caller not on contact list", so the engineer decides.

## What the agent may and may not do

| Agents may | Agents may not |
|---|---|
| Ask how many users are affected, since when, and what changed | Diagnose the cause or suggest a fix |
| Read first-step wording you approve, such as asking whether the internet router shows lights | Talk a caller through settings, commands or reinstalls |
| Tell a client their agreement does not cover night work and read your billable-emergency terms | Waive or discount your rates |
| Give a response time your on-call engineer has confirmed | Promise a time the engineer has not given |
| Open or email tickets with the fields you define | Change any account, password, licence or device |
| Read a holding message for an outage you have posted | Speculate about the cause of an outage |

## What goes into each ticket

Agree the field list once, then every ticket arrives the same way:

- **Company and site**, matched to your client list
- **Contact**, with callback number read back to the caller
- **Verified or not verified** against the authorized-contact list
- **Affected system or service**, in the caller's words
- **Users affected** and whether work is stopped
- **Start time and what changed** (an update, a power cut, a new device)
- **Exact error text** or a description of what is on screen
- **Priority** from your matrix, and the rule that set it
- **Pages sent**, to whom and when, and who accepted

If your PSA parses inbound email, agents use a subject line format you choose, so the ticket lands on the right board with the right priority. If you grant a login, they fill the same fields in the ticket form.

## Paging and escalation rules

The values below are an example; set your own.

1. **P1 confirmed by the intake questions.** If the client's agreement does not include after-hours response, the agent reads your terms and logs agreement first.
2. **Call and text the primary on-call engineer** with company, contact, issue, user count and ticket number.
3. **No acknowledgement within your limit** (for example 10 minutes): call the backup engineer, then the service manager.
4. **Engineer accepts:** the agent tells the caller the engineer will call them, or warm-transfers if you prefer.
5. **P2 to P4 after hours:** ticket queued with the time your team will respond, read to the caller.
6. **Morning summary:** every call, ticket and page in one email to your service desk.

Questions to settle before launch: who updates the rotation and how, whether unverified callers can ever trigger a page, and what agents say when a client refuses billable after-hours terms.

## Sample call: ransom note at 1:15 a.m.

1. Agent answers in your company name and asks what is happening.
2. Caller: the office manager at a client accounting firm, working late, sees a message demanding payment and file names have changed.
3. Agent finds the caller on the client's contact list and confirms the callback number by reading it back.
4. Agent reads your security wording word for word, for example asking the caller not to pay, reply or turn anything off until your engineer calls.
5. Agent records which machines show the message, how many users are on site and when it started.
6. Agent opens the ticket as P1 security and pages your on-call engineer, who accepts and gives a callback time.
7. Agent passes that callback time to the caller and ends the call.
8. Morning summary lists the call as "P1 security, verified caller, engineer paged and accepted".

## After hours, overflow or both

Use your own data rather than a guess. From the PSA, export 90 days of tickets created from phone calls and count them by hour of day and priority. Three patterns are common:

- **Mostly nights and weekends, few P1s:** after-hours cover, with tickets queued and pages rare.
- **A morning spike and abandoned calls while engineers are on other tickets:** daytime overflow for the busy hours, ringing your desk first.
- **Both:** after-hours cover plus overflow on a schedule, through the same rules sheet.

Our [after-hours and overflow page](/services/after-hours-overflow) explains how overflow triggers are set in your phone system.

## How pricing works for an MSP line

Callbrisk bills an MSP line per agent hour for handle time, meaning the time agents spend on your calls, at the [published rates](/pricing): $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. Any monthly minimum, how time is measured and whether nights, weekends or holidays are priced differently are set in your written proposal before you commit.

As arithmetic only, before any minimum: 200 intake calls a month at five minutes each is 1,000 minutes, or about 16.7 agent hours. That comes to roughly $417–$750 onshore, $133–$300 nearshore or $100–$233 offshore. A single five-minute call works out to about $2.08–$3.75 onshore. [What Callbrisk's hourly billing works out to](/services/after-hours-overflow) shows the same arithmetic for an after-hours line.

For comparison, here is what other answering services publish on their own pricing pages (read 8 Dec 2026):

| Provider | Published price | Unit |
|---|---|---|
| Specialty Answering Service | $44 a month plus $1.54 a minute (Economy); billed by the second | Per minute |
| AnswerMTI | $47 a month plus $1.37 a minute (Business) | Per minute |
| AnswerFirst | $30 a month plus $1.60–$1.95 a minute, by usage | Per minute |
| MSP Dispatch | $1,975–$2,450 a month, all-inclusive, MSP-only | Flat monthly |

On per-minute plans, intake length drives the bill. As arithmetic only: a five-minute intake call costs $6.85 at $1.37 a minute and $9.75 at $1.95 a minute. Whatever the provider, ask how the time spent writing the ticket and paging engineers is billed.

## When an IT answering service is the wrong fit

- **You want calls resolved on the spot.** That is a staffed help desk with engineers, not an answering line.
- **There is no on-call rotation.** If nobody will act on a P1 at night, a clear voicemail promise and an emailed ticket may be all you need.
- **Your priority matrix is unwritten.** Write the P1 definition first; the line can only apply rules it has.

[Tell us about your client count, call volume and on-call setup](/contact) and we will suggest coverage hours and a delivery option.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- CISA, FBI and partners, [Scattered Spider advisory AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) (last revised 29 Jul 2025), read 8 Dec 2026.
- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/), read 8 Dec 2026.
- AnswerMTI, [pricing](https://www.answermti.com/pricing/), read 8 Dec 2026.
- AnswerFirst, [pricing](https://answerfirst.com/pricing/), read 8 Dec 2026.
- MSP Dispatch, [home page pricing section](https://msp-dispatch.com/), read 8 Dec 2026.`,
  },
];
