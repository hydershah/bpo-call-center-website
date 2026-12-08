import type { Offering } from "@/lib/types";

/**
 * Trade answering pages added 8 Dec 2026 (backlog CB-14): electrician, restoration, pest control, roofing.
 * Same model as answering-trades.ts. Billing wording is the neutral wording used on the hub and the
 * after-hours page: per agent hour at published ranges, with how time is counted, any minimum and any
 * night or holiday pricing stated in the written proposal. Competitor prices are as published on the
 * named pages, read 8 Dec 2026; arithmetic on them is labelled as arithmetic.
 */

const ESFI_WIRING = "https://www.esfi.org/home-wiring-safety-tips";
const ESFI_LINES = "https://www.esfi.org/downed-power-line-safety-always-assume-downed-lines-are-live/";
const CDC_ELECTRICAL = "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-from-electrical-hazards.html";
const READY_FLOODS = "https://www.ready.gov/floods";
const EPA_MOLD = "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home";
const PHMSA_GAS = "https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do";
const MEDLINE_STINGS = "https://medlineplus.gov/ency/article/000033.htm";
const MEDLINE_BEE = "https://medlineplus.gov/ency/article/002847.htm";

const PRICE_LINE = (trade: string) =>
  `Callbrisk prices programs per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore. For ${trade}, your written proposal states how time is counted, any monthly minimum and whether nights or holidays are priced differently, before you commit.`;

export const answeringTradesB: Offering[] = [
  // ---------------------------------------------------------------------------
  // Electrician
  // ---------------------------------------------------------------------------
  {
    slug: "electrician",
    name: "Electrician Answering Service",
    category: "cx",
    icon: "zap",
    shortDescription:
      "Live agents separate sparking, burning-smell and no-power calls from quotes, page your on-call electrician by your rules and book panel, EV charger and repair work.",
    metaTitle: "Electrician Answering Service for Contractors",
    metaDescription:
      "Electrician answering service: live agents sort sparking, burning-smell and no-power calls from quotes, page your on-call electrician and book the rest.",
    primaryKeyword: "electrician answering service",
    secondaryKeywords: [
      "electrical contractor answering service",
      "answering service for electricians",
      "after hours electrician answering service",
      "electrical answering service",
    ],
    h1: "Electrician Answering Service for Outages, Hazards and Estimate Calls",
    heroSubtitle:
      "Callbrisk answers your electrical line when the shop is closed or every truck is out: agents ask whether anything is hot, sparking or wet, page your on-call electrician when your rules say so, and book panel upgrades, EV chargers and repairs for the next opening. Programs are priced per agent hour at our published rates.",
    overviewTitle: "What does an electrician answering service do?",
    benefitsTitle: "Why electrical contractors put Callbrisk on the phones",
    processTitle: "How an electrical answering line is set up",
    guideTitle: "Electrical calls: hazards, dispatch and cost",
    intro: [
      "An electrician answering service puts live agents on an electrical contractor's line. They answer in the company's name, separate hazard calls from routine work using your rules, page the on-call electrician when a call qualifies, and book or log the rest. Callbrisk runs it per agent hour at the ranges on our [pricing page](/pricing).",
      "Electrical calls turn on four questions, asked in a fixed order: is anything hot, sparking, buzzing or smelling of burning; is water anywhere near the panel or outlets; is the whole building dark or one circuit; and are the neighbors out too. The last answer matters because a dark street is the utility's job, not your on-call electrician's.",
      "Agents never tell a caller to open a panel, reset a main breaker or touch anything. They read the safety wording you approve, take the address and what the caller sees, and leave the diagnosis to your electrician. Planned work, from service upgrades to EV charger installs, is booked as an estimate.",
    ],
    benefits: [
      {
        title: "Hazard questions come first",
        text: "Heat, sparks, a burning or hot-plastic smell and water near equipment are asked about before the agent takes a name for the ticket.",
      },
      {
        title: "Utility outages kept off your pager",
        text: "If the neighbors are dark too, agents give the caller your utility wording and log the call instead of waking your electrician.",
      },
      {
        title: "Your rotation, with a backup",
        text: "Hazard calls go to whoever is on call tonight, then to a backup and the owner if nobody answers within the time you set.",
      },
      {
        title: "Upgrade and EV charger leads booked",
        text: "Panel upgrades, EV chargers, generators and remodel wiring are booked as estimates with the details your estimator asks for.",
      },
      {
        title: "Accounts you name go first",
        text: "Property managers, builders and commercial clients you list are recognized and routed ahead of the general queue.",
      },
    ],
    included: [
      "Greeting in your company name and a hazard-first intake script built from your rules",
      "Safety wording you approve, read word for word on hazard calls",
      "On-call rotation, backup and owner escalation, with every page time-stamped",
      "Utility-outage wording and a log of neighborhood outages",
      "Estimate booking for upgrades, EV chargers and generators, with your intake questions",
      "After-hours fee disclosure in your wording, with the caller's agreement logged",
      "Message delivery by text, email or call, by urgency",
      "Call recordings, plus a next-morning report listing each call and page",
    ],
    process: [
      {
        title: "Write your hazard list",
        text: "We go through the calls you get and mark each as page now, first call in the morning, or book. Your words for heat and sparks go on the list.",
      },
      {
        title: "Set rotation and estimate slots",
        text: "Load the on-call schedule, backups, after-hours fee wording and the estimate windows your estimators keep open.",
      },
      {
        title: "Test every path",
        text: "A hot panel, a one-room outage, a dark street and an EV charger quote are all placed as test calls before your number forwards.",
      },
      {
        title: "Review the first month",
        text: "We go through pages and recordings with you and tighten any question that sent a page out that did not need one.",
      },
    ],
    metrics: [
      "Hazard calls paged and time to page",
      "Pages accepted by the first electrician called",
      "Utility outages logged without a page",
      "Estimates booked by job type",
      "Calls by type and hour",
      "Message accuracy (QA audited)",
    ],
    relatedIndustries: ["home-services", "solar", "home-security"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/hvac"],
    faqs: [
      {
        q: "How much does an electrician answering service cost?",
        a: `${PRICE_LINE("an electrical answering line")} Other services publish electrician plans starting between $33 and $159 a month, with charges for minutes beyond the plan; the guide on this page lists them with sources.`,
      },
      {
        q: "What do agents tell a caller with a sparking outlet or a burning smell?",
        a: "Only the safety wording you approve, read as written. Many contractors ask agents to tell callers to stay away from the outlet or panel and to call 911 if there is smoke or fire. Agents then take the address and what the caller sees, and page your on-call electrician. They never suggest a fix or ask the caller to touch the panel.",
      },
      {
        q: "What happens when the whole street has lost power?",
        a: "Agents ask whether the neighbors are out too. If they are, the problem usually sits with the utility, so the caller hears your utility wording and the call is logged for your morning summary instead of paged. A caller who reports a downed line is told to stay well away and call 911, as electrical safety groups advise.",
      },
      {
        q: "Can agents book panel upgrade and EV charger estimates?",
        a: "Yes. Agents ask the questions your estimator needs, such as panel size if the caller knows it, the vehicle or charger model and where it will be mounted, then book the estimate in the windows you keep open. Where access to your scheduling software is provided, they book there; otherwise the request reaches your office as a structured message.",
      },
      {
        q: "Do I need after-hours cover or daytime overflow too?",
        a: "Look at the calls you miss. If they cluster at night and on weekends, start with after-hours cover. If calls go to voicemail at 10 a.m. because every electrician is on a job, add daytime overflow for those hours, ringing your office first and rolling to agents after a set number of rings.",
      },
    ],
    guide: `## Electrical calls by urgency

Electrical calls split on one question: could someone get hurt or something catch fire before morning? This is a typical starting sheet; your rules set the final version.

| Caller says | Usually treated as | Why |
|---|---|---|
| Outlet or panel is hot, sparking, buzzing or smells of burning | Page on-call, after the safety wording | Warning signs of a wiring hazard |
| Water is in or near the panel, outlets or a light fixture | Page on-call, after the safety wording | Water and live circuits together |
| Whole building has no power, neighbors have power | Page on-call (your rule) | The fault is probably on the customer's side |
| Whole street is dark | Utility wording, logged | The utility's outage, not a service call |
| A wire is down outside | Stay away and call 911; logged | Downed lines can be live |
| One circuit keeps tripping, nothing hot or smelling | First call in the morning, or page by your rule | Inconvenient, not usually dangerous |
| Lights flickering in several rooms | Your rule; many contractors page it | Can point to a loose connection |
| Panel upgrade, EV charger, generator, remodel wiring | Estimate booked | Planned work |
| Inspection or permit question | Message to the office | Needs your staff |

## The safety lines agents read

Agents read safety wording you approve, word for word, and nothing else. Most contractors build it from published safety guidance:

- **Warning signs.** The [Electrical Safety Foundation's wiring checklist](${ESFI_WIRING}) lists sparks, unusual buzzing, overheated wires that smell of hot insulation and switch plates hot to the touch, and tells homeowners to call a licensed electrician.
- **Downed lines.** The Foundation's [downed power line guidance](${ESFI_LINES}) says to assume a downed line is live, stay at least 35 feet away and call 911.
- **Water and power.** [CDC guidance on electrical hazards](${CDC_ELECTRICAL}) says not to enter standing water to reach the main switch and to call an electrician instead.

Agents never tell a caller to open a panel, flip a main breaker or test anything. If your wording includes turning off the main where it is dry and safe to reach, agents read exactly that.

## What goes into the page to your electrician

Every page carries the same fields, so your electrician can decide from the text alone:

- **Address** and whether it is a home, rental or business
- **What the caller sees, hears or smells**, in their words
- **Hot, sparking, wet or burning:** yes or no for each
- **How much is out:** one circuit, part of the building or all of it, and whether the neighbors have power
- **Anyone at risk:** children, older occupants, medical equipment that needs power
- **Account type:** existing customer, property manager, builder or new caller
- **Fee agreement:** if you charge an after-hours fee, whether the caller agreed to your wording

## Sample call: a burning smell from the panel at 10:40 p.m.

1. Agent answers in your company name and asks what is happening.
2. Caller: a homeowner smells hot plastic near the basement panel and one bedroom has lost power.
3. Agent asks the hazard questions in order: any smoke, sparks or heat; any water nearby; how much of the house is out.
4. Caller reports no smoke and no water, but the panel cover feels warm.
5. Agent reads your safety wording: stay away from the panel, and call 911 if smoke or flames appear.
6. Agent reads your after-hours fee wording, and the caller agrees.
7. Agent pages your on-call electrician with the address, the warm panel and the dead circuit; the electrician accepts and gives a callback time.
8. Agent passes that time to the caller, and the morning summary lists the call as "hazard, paged, accepted".

## How pricing works for an electrical line

${PRICE_LINE("an electrical answering line")} See [what the proposal states](/services/after-hours-overflow) for the full list.

For comparison, here is what other services publish on their electrician pages (read 8 Dec 2026):

| Provider | Who answers | Published price |
|---|---|---|
| Ambs Call Center | Live agents | $159 a month for 100 minutes; 250 minutes $339; 500 minutes $609; extra minutes $1.40–$1.60; $85 one-time setup |
| Front Office Solutions | Live agents | $79.95 a month plus $3.25 a minute, or $275 a month with 90 minutes and $2.25 per extra minute |
| Southern Voices | Live agents | "Plans start at $33", built around call volume |
| Inboxsmith | AI | $47 a month for 250 minutes, $0.20 per extra minute |

As arithmetic only: 120 calls a month at an average of three minutes is 360 minutes. On a plan with 250 minutes for $339, that leaves 110 extra minutes, or $154–$176 at $1.40–$1.60 a minute, for a total of about $493–$515. Whatever the provider, ask how the time spent paging your electrician is counted.

## When an electrician answering service is the wrong fit

- **You want callers talked through a fix.** Remote troubleshooting is your electrician's call to make, not an answering agent's.
- **Nobody is on call.** If no one will go out tonight, a clear voicemail message and a morning callback list may be all you need.
- **Most of your calls are permit and inspection questions.** Those need your office staff, not a hazard script.

[Tell us how many calls you miss and when](/contact) and we will suggest coverage hours and a delivery option.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- Electrical Safety Foundation International, [Home Wiring Safety Tips](${ESFI_WIRING}) and [Downed Power Line Safety](${ESFI_LINES}), read 8 Dec 2026.
- CDC, [What to Do to Protect Yourself From Electrical Hazards](${CDC_ELECTRICAL}), read 8 Dec 2026.
- Ambs Call Center, [electrician answering service](https://www.ambscallcenter.com/mechanical-contractors/answering-service-electricians/), read 8 Dec 2026.
- Front Office Solutions, [electrician answering service](https://frontofficesolutions.net/electrician-answering-service/), read 8 Dec 2026.
- Southern Voices, [answering service for electricians](https://southernvoices.com/industries/electrical/), read 8 Dec 2026.
- Inboxsmith, [electrician answering service](https://inboxsmith.com/electrical/), read 8 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Restoration
  // ---------------------------------------------------------------------------
  {
    slug: "restoration",
    name: "Restoration Answering Service",
    category: "cx",
    icon: "siren",
    shortDescription:
      "Live agents take water, fire and mold loss calls in your name, capture the source, rooms, carrier and claim number, and page your on-call crew lead by your rules.",
    metaTitle: "Restoration Answering Service for Water Damage",
    metaDescription:
      "Restoration answering service: live agents take water, fire and mold loss calls, capture source, carrier and claim number, and page your on-call crew lead.",
    primaryKeyword: "restoration answering service",
    secondaryKeywords: [
      "water damage answering service",
      "emergency restoration answering service",
      "water damage restoration answering service",
      "answering service for restoration companies",
    ],
    h1: "Restoration Answering Service for Water, Fire and Mold Loss Calls",
    heroSubtitle:
      "Callbrisk answers your emergency line when the office is closed or every crew is on a job: agents find out whether water is still coming in, record the loss, the carrier and any claim number, page your on-call crew lead for active losses and book inspections for the rest. Programs are priced per agent hour at our published rates.",
    overviewTitle: "What does a restoration answering service do?",
    benefitsTitle: "Why restoration companies hand Callbrisk the emergency line",
    processTitle: "How a restoration answering line is set up",
    guideTitle: "Loss calls: intake, dispatch and cost",
    intro: [
      "A restoration answering service puts live agents on a water, fire and mold restoration company's emergency line. They answer in the company's name, record what happened and whether it is still happening, capture the insurance carrier and claim number, page the on-call crew lead for active losses and book inspections for the rest. Callbrisk runs it per agent hour at the ranges on our [pricing page](/pricing).",
      "Speed is the point of the line. The EPA advises drying water-damaged areas and items within 24 to 48 hours to prevent mold growth, so a burst supply line reported at 2 a.m. and returned at 9 a.m. has already spent seven hours of it. Agents ask the questions your estimator would ask first, so the crew lead can decide from one message whether to roll a truck tonight.",
      "Agents do not judge what a policy covers, estimate a job or promise a payout. They record the facts, read the safety wording you approve and tell the caller exactly when your crew lead will call.",
    ],
    benefits: [
      {
        title: "Active losses identified in the first minute",
        text: "Agents ask whether water is still flowing, whether the source is shut off and whether water has reached ceilings, outlets or a finished basement.",
      },
      {
        title: "Claim details captured once",
        text: "Carrier, policy holder, claim number if one exists and any adjuster appointment are recorded in the same order on every call.",
      },
      {
        title: "Storm surges answered, not queued",
        text: "When a freeze or storm sends a wave of calls, agents log each loss by address and severity so your crews can plan routes.",
      },
      {
        title: "Adjuster and TPA calls routed",
        text: "Calls from adjusters, third-party administrators and property managers go to the coordinator you name, with the job address attached.",
      },
      {
        title: "Mold and odor calls booked, not paged",
        text: "Non-emergency mold, odor and stain calls are booked for inspection, keeping your on-call crew lead's phone for active losses.",
      },
    ],
    included: [
      "Greeting in your company name and a loss-intake script in your estimator's order",
      "Safety wording you approve for water near electrics, gas smells and fire",
      "Carrier, claim number and adjuster details recorded on every loss call",
      "On-call crew lead paging by call and text, with backup and owner escalation",
      "Inspection booking for mold, odor and non-urgent water calls",
      "Routing of adjuster, TPA and property-manager calls to your coordinator",
      "Storm-surge logging by address and severity",
      "Call recordings and a morning summary of every loss and page",
    ],
    process: [
      {
        title: "Write the intake order",
        text: "We take the questions your estimator asks first and the line between a tonight job and a morning inspection, by loss type.",
      },
      {
        title: "Set paging and routing",
        text: "Load the on-call schedule and backups, your coordinator for adjuster calls and the inspection windows you keep open.",
      },
      {
        title: "Test the calls you fear",
        text: "A ceiling leak with water near a light fixture, a sewage backup, a kitchen fire cleanup and an adjuster call are placed as tests before go-live.",
      },
      {
        title: "Review after the first storm",
        text: "We review the first surge with you and adjust the severity questions and the order calls were paged.",
      },
    ],
    metrics: [
      "Active losses paged and time to page",
      "Pages accepted by the first crew lead called",
      "Loss calls with carrier and claim fields complete (QA audited)",
      "Inspections booked by loss type",
      "Calls by hour, including surge days",
      "Adjuster and TPA calls routed",
    ],
    relatedIndustries: ["home-insurance", "roofing", "home-services"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/plumbing"],
    faqs: [
      {
        q: "How much does a restoration answering service cost?",
        a: `${PRICE_LINE("a restoration emergency line")} Published plans elsewhere range from AI services at $49 a month to live per-minute plans and flat monthly fees with setup charges; the guide on this page lists them with sources.`,
      },
      {
        q: "What does an agent ask on a water damage call?",
        a: "What happened and when; whether water is still coming in and whether the source has been shut off; which rooms and floors are affected and whether water has reached ceilings, outlets or a finished basement; whether the caller owns, rents or manages the property; the insurance carrier and claim number if one exists; and the address, callback number and when someone can be on site.",
      },
      {
        q: "Will agents tell callers whether insurance covers the loss?",
        a: "No. Coverage depends on the policy and the adjuster, so agents record the carrier, policy holder and any claim number and leave coverage questions to your team. If you want callers to hear a standard line about how you work with insurers, you write it and agents read it as written.",
      },
      {
        q: "What happens when a storm sends dozens of calls at once?",
        a: "Agents keep answering and log each loss with the address, loss type and severity answers, so active losses can be paged first and the rest booked by area. Your proposal sets how many agents cover your line and when; tell us about your surge history during scoping so the coverage plan reflects it.",
      },
      {
        q: "Can agents book mold inspections and non-urgent calls?",
        a: "Yes. Mold, odor, old stains and post-repair questions are booked into the inspection windows you keep open, with the area affected and any earlier water event recorded. Where access to your scheduling or job-management software is provided, agents book there; otherwise the request reaches your office as a structured message.",
      },
    ],
    guide: `## Restoration calls by urgency

The first decision on every call is whether the loss is still getting worse. A typical starting sheet; your rules set the final version.

| Caller says | Usually treated as | Why |
|---|---|---|
| Water is still coming in, from a supply line, appliance or the roof | Page on-call crew lead | Damage spreads by the hour |
| Sewage backing up into the home | Page on-call crew lead | Contaminated water and a health concern |
| Water is near outlets, a panel or light fixtures | Safety wording first, then page | Electrocution risk |
| Fire is out and the building has been released | Page or first call in the morning, by your rule | Board-up and smoke work can wait hours, not days |
| Water stopped, carpet and drywall wet | Page or early-morning slot, by your rule | Drying window is running |
| Mold seen, musty odor, old stain | Inspection booked | Not an emergency |
| Adjuster, TPA or property manager calling about a job | Routed to your coordinator | Needs your file, not dispatch |
| A gas smell | Leave the building and call 911 from outside; logged | Not a restoration call yet |

## Safety lines agents read

Agents read safety wording you approve, word for word, before anything commercial:

- **Water and electricity.** [Ready.gov flood guidance](${READY_FLOODS}) says not to touch electrical equipment that is wet or while standing in water, and to turn off electricity only if it is safe to do so.
- **Gas.** A caller who smells gas is told to leave on foot and call 911 from a safe place, following [federal pipeline-safety guidance](${PHMSA_GAS}).
- **Fire.** A caller who reports fire or smoke is told to call 911 first; your line takes the job once the fire service has released the building.

## Loss intake, in your estimator's order

Every loss call collects the same fields, so the crew lead can decide from the page:

1. **What happened and when** (water, sewage, fire, smoke, mold), in the caller's words
2. **Still active or stopped,** and whether the caller knows where the main water shutoff is
3. **Where:** rooms, floors, ceilings, finished basement, contents affected
4. **Who is calling:** owner, tenant, property manager or adjuster
5. **Insurance:** carrier, policy holder, claim number if opened, adjuster name and visit window if set
6. **Access:** address, callback number, gate or lockbox notes and when someone can let the crew in
7. **People:** anyone elderly, unwell or displaced who needs the crew lead to call first

## Sample call: water through a kitchen ceiling at 2:10 a.m.

1. Agent answers in your company name and asks what is happening.
2. Caller: water is dripping through the kitchen ceiling below an upstairs bathroom and pooling on the floor.
3. Agent asks whether water is still coming and whether anyone has turned off the main; the caller has just found it and turned it off.
4. Agent asks whether water has reached the ceiling light; it has, so the agent reads your safety wording about staying clear of wet electrics.
5. Agent records the rooms affected, that the caller owns the home, the carrier and that no claim has been opened yet.
6. Agent pages your on-call crew lead with the address, active-then-stopped water, the ceiling light and the carrier; the crew lead accepts and gives an arrival window.
7. Agent passes that window to the caller, and the morning summary lists "active loss, paged, accepted".

## How pricing works for a restoration line

${PRICE_LINE("a restoration emergency line")} See [what the proposal states](/services/after-hours-overflow) for the full list.

For comparison, here is what other services publish (read 8 Dec 2026):

| Provider | Who answers | Published price |
|---|---|---|
| Sameday | AI | $449 a month for 500 minutes; $789 for 1,000 minutes |
| Marlie AI | AI | $0.35 a minute, billed per second |
| Join Intake | AI | From $49 a month, no per-minute fees |
| EagleCallPro | Not stated as live or AI | $750 a month flat, plus $3,000 setup |
| Specialty Answering Service | Live agents (general plan) | $44 a month plus $1.54 a minute (Economy), billed by the second |

As arithmetic only: a storm month with 300 calls at three minutes each is 900 minutes. At $1.54 a minute that is $1,386 in minutes before the monthly fee; at $0.35 a minute it is $315. Per-minute bills rise with the weather, so ask any provider what a surge month cost a customer like you.

## When a restoration answering service is the wrong fit

- **You want agents to estimate or approve work.** Scope and price belong to your estimator after an inspection.
- **There is no on-call crew lead.** Without someone who will act tonight, the line can only take messages.
- **Most calls are from adjusters and TPAs.** That is coordinator work in your own office, not an emergency line.

Restoration often follows roof and plumbing failures; see our [roofing answering service](/services/answering-services/roofing) and [plumbing answering service](/services/answering-services/plumbing) for those intake rules, or [tell us about your call volume and storm history](/contact).

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- US EPA, [A Brief Guide to Mold, Moisture and Your Home](${EPA_MOLD}), read 8 Dec 2026.
- Ready.gov, [Floods](${READY_FLOODS}), read 8 Dec 2026.
- PHMSA, [pipeline leak recognition](${PHMSA_GAS}).
- Sameday, [restoration answering service](https://sameday.ai/industries/restoration), read 8 Dec 2026.
- Marlie AI, [restoration answering service](https://www.marlie.ai/industries/restoration-answering-service), read 8 Dec 2026.
- Join Intake, [restoration](https://joinintake.com/industries/restoration), read 8 Dec 2026.
- EagleCallPro, [restoration answering service](https://eaglecallpro.com/restoration-answering-service), read 8 Dec 2026.
- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/), read 8 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Pest control
  // ---------------------------------------------------------------------------
  {
    slug: "pest-control",
    name: "Pest Control Answering Service",
    category: "cx",
    icon: "shield-check",
    shortDescription:
      "Live agents book inspections and treatments into your route days, quote only from your price sheet, flag stinging-insect and commercial calls and log re-service requests.",
    metaTitle: "Pest Control Answering Service for Exterminators",
    metaDescription:
      "Pest control answering service: live agents book inspections into your route days, quote from your price sheet and flag urgent and commercial calls.",
    primaryKeyword: "pest control answering service",
    secondaryKeywords: [
      "answering service for pest control companies",
      "exterminator answering service",
      "pest control call center",
      "pest control virtual receptionist",
    ],
    h1: "Pest Control Answering Service for Bookings, Quotes and Urgent Calls",
    heroSubtitle:
      "Callbrisk answers while your technicians are in crawlspaces and on routes: agents find out what the caller is seeing and where, book inspections and treatments on the right route day, read only the prices you publish to them and flag the calls you treat as urgent. Programs are priced per agent hour at our published rates.",
    overviewTitle: "What does a pest control answering service do?",
    benefitsTitle: "Why pest control companies let Callbrisk take the calls",
    processTitle: "How a pest control answering line is set up",
    guideTitle: "Pest calls: booking, quoting and cost",
    intro: [
      "A pest control answering service puts live agents on an exterminator's line. They answer in the company's name, ask what pest the caller sees and where, book inspections and treatments into the right route day, quote only from your price sheet and flag the calls you treat as urgent. Callbrisk runs it per agent hour at the ranges on our [pricing page](/pricing).",
      "Most pest calls are bookings, not emergencies, so the line is judged on how many become a scheduled visit. The money is in getting the details right: residential or commercial, which pest, which rooms or areas, any children, pets or allergies in the home, whether the caller already has a service plan, and a ZIP code that maps to the right route day.",
      "Agents do not recommend products, tell callers to treat anything themselves or promise a pest will be gone after one visit. Termites, bed bugs and wildlife are booked for inspection unless your sheet gives a price for them.",
    ],
    benefits: [
      {
        title: "Bookings on the right route day",
        text: "Give us your ZIP-to-day map and agents offer the day your technician is already in that area, keeping routes tight.",
      },
      {
        title: "Prices read from your sheet only",
        text: "Initial service fees, plan prices and nest removals are quoted word for word; anything not on the sheet becomes an inspection.",
      },
      {
        title: "Urgent calls flagged by your rules",
        text: "A nest by a door, rodents in a restaurant kitchen or bed bugs before a move can be paged or given your first priority slot.",
      },
      {
        title: "Plan customers recognized",
        text: "Existing service-plan customers asking for a re-service between visits are logged against their account for your office.",
      },
      {
        title: "Seasonal spikes absorbed",
        text: "When swarm or mosquito season fills the line, overflow coverage keeps callers off voicemail while your office is busy.",
      },
    ],
    included: [
      "Greeting in your company name and an intake script built from your services",
      "Booking by route day from your ZIP map, in your scheduling software where access is provided",
      "Quotes read only from your price sheet, with inspection booking for everything else",
      "Urgent-call rules for stinging insects, commercial accounts and deadlines you name",
      "Health and safety wording you approve, including when to call 911 or Poison Help",
      "Re-service and plan questions logged against the customer for your office",
      "Overflow coverage for seasonal peaks",
      "Call recordings and a daily summary of bookings and flags",
    ],
    process: [
      {
        title: "Share your services and price sheet",
        text: "What you treat, what you quote on the phone, what needs an inspection first and what you do not do at all.",
      },
      {
        title: "Map routes and urgent rules",
        text: "Your ZIP-to-route-day map, the calls you want paged or given a priority slot, and your commercial accounts.",
      },
      {
        title: "Test the common calls",
        text: "A wasp nest by the front door, a mouse in a pantry, a termite letter before a closing and a plan customer asking for a re-service.",
      },
      {
        title: "Review bookings",
        text: "We compare booked visits with what your technicians found and adjust questions that sent the wrong job to the wrong day.",
      },
    ],
    metrics: [
      "Calls booked as visits, by pest and service",
      "Bookings on the correct route day",
      "Urgent calls flagged and time to flag",
      "Re-service requests logged",
      "Calls by hour and season",
      "Message and booking accuracy (QA audited)",
    ],
    relatedIndustries: ["home-services", "home-warranty"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/property-management"],
    faqs: [
      {
        q: "How much does a pest control answering service cost?",
        a: `${PRICE_LINE("a pest control line")} Other services publish pest control plans from about $49 a month for AI answering to $350 for 250 live minutes; the guide on this page lists them with sources.`,
      },
      {
        q: "Will agents quote treatment prices on the call?",
        a: "Only prices you put on your sheet, read word for word, such as an initial service fee, a quarterly plan or a nest removal. Anything that needs eyes on it first, commonly termites, bed bugs and wildlife, is booked as an inspection with the caller told that your technician will recommend a treatment and price after the visit.",
      },
      {
        q: "What happens if a caller has been stung and is struggling to breathe?",
        a: "Agents tell them to hang up and call 911 straight away, following MedlinePlus guidance that trouble breathing or swelling of the face or mouth after a sting needs emergency care. Agents do not give medical advice. Once the caller is safe, the nest itself can be booked or flagged under your urgent rules.",
      },
      {
        q: "Can agents book into our route schedule?",
        a: "Yes, if you give us the map of which ZIP codes or neighborhoods your technicians cover on which days. Agents then offer the route day for the caller's address first and fall back to your priority slots only for the calls you mark urgent. Where access to your scheduling software is provided, they book there.",
      },
      {
        q: "What do agents say if a caller is worried about a pesticide exposure?",
        a: "Agents read your wording and give the national Poison Help number, 1-800-222-1222, or tell the caller to call 911 if someone is seriously unwell. They do not comment on products or safety, and the call is flagged to your office for follow-up the same day.",
      },
    ],
    guide: `## Pest control calls by type

Most pest calls are bookings. The sheet below is a typical starting point; your services and rules set the final version.

| Caller says | Usually treated as | What agents collect |
|---|---|---|
| Wasp or hornet nest by a door, children or an allergy in the home | Urgent: page or first priority slot, by your rule | Nest location, height, how long it has been there |
| Rodents in a restaurant or commercial kitchen | Urgent for accounts you name | Business name, areas affected, inspection deadline if any |
| Mice or rats in the home | Booked visit | Rooms, signs seen, entry points the caller has noticed |
| Bed bugs, especially before a move or turnover | Inspection booked, early slot by your rule | Rooms, bites or sightings, move or turnover date |
| Termite letter before a closing | Inspection booked against the deadline | Closing date, agent or lender contact if offered |
| Ants, roaches, spiders | Booked visit or plan sign-up | Where, how long, any earlier treatment |
| Plan customer wants a re-service | Logged against the account | Last visit date, what they are seeing now |
| Wildlife inside the living space | Your rule, or referral if you do not do wildlife | Animal, room, whether it is trapped |

## Quoting: what agents say and what they do not

Pest control suits phone booking because many services are priced before anyone visits. Agents follow one rule: **read your price, or book an inspection.**

| Agents may | Agents may not |
|---|---|
| Read the initial service fee, plan price or nest-removal price on your sheet | Estimate a price that is not on the sheet |
| Explain what your plan includes, in your wording | Recommend a product or tell callers to treat anything themselves |
| Book termite, bed bug and wildlife calls as inspections | Promise a pest will be gone after one visit |
| Read your re-service policy between visits | Waive a fee or offer a discount you have not approved |

## Health and safety lines

Agents read safety wording you approve and nothing more:

- **Severe sting reactions.** [MedlinePlus](${MEDLINE_STINGS}) says to call 911 if someone with a sting has trouble breathing, swelling of the face or mouth, throat tightness or feels weak. Agents tell the caller to hang up and call 911.
- **Poison questions.** For a sting or exposure question, [MedlinePlus](${MEDLINE_BEE}) gives the national Poison Help line, 1-800-222-1222. Agents give that number and flag the call to your office.

## Booking by route day

Pest routes depend on density. To book well, agents need three things from you:

1. **A ZIP or neighborhood map** showing which day each area is served.
2. **Slot rules:** how many first-time visits fit a route day, and which calls may use a priority slot.
3. **The plan list,** so existing customers are booked as re-services rather than new jobs.

With those, agents offer the route day for the caller's address first. A caller who cannot do that day is offered the next one, and only urgent calls under your rules go into a priority slot.

## Sample call: a wasp nest over the front door on a Saturday

1. Agent answers in your company name and asks what the caller is seeing.
2. Caller: a nest above the front door, and the children cannot get to the car without passing it.
3. Agent asks whether anyone has been stung; nobody has.
4. Agent reads your nest-removal price from the sheet, and the caller agrees.
5. Agent checks the ZIP: it is a Tuesday route, but your rule gives nests by a doorway a same-weekend priority slot.
6. Agent books the priority slot and records the nest height and the children in the home.
7. Daily summary lists "urgent: nest by door, priority slot booked".

## How pricing works for a pest control line

${PRICE_LINE("a pest control line")} See [what the proposal states](/services/after-hours-overflow) for the full list.

For comparison, here is what other services publish on their pest control pages (read 8 Dec 2026):

| Provider | Who answers | Published price |
|---|---|---|
| AnswerOurPhone | Live agents | $68.95 for 35 minutes, then $1.75 a minute; $350.45 for 250 minutes, then $1.70; billed in 1-second increments |
| OnCrew | AI | $49 a month for 250 minutes, $0.49 per extra minute |
| Voxlivo | AI | $49 a month for 100 minutes; $99 for 200 minutes |
| AgentZap | AI | $109 a month for 150 minutes; $295 for 450 minutes |

As arithmetic only: 150 calls a month at two and a half minutes each is 375 minutes. On a 250-minute live plan at $350.45, the extra 125 minutes at $1.70 add $212.50, for about $563 a month. Ask any provider how booking time, not just talk time, is counted.

## When a pest control answering service is the wrong fit

- **You want callers given treatment advice.** That belongs to your licensed technicians.
- **You cannot share a route map or price sheet.** Agents can then only take messages, and most of the value is in booking.
- **Your calls are mostly from existing plan customers about invoices.** That is office work in your own software.

[Tell us about your call volume and season](/contact) and we will suggest coverage hours and a delivery option.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- MedlinePlus, [Insect bites and stings](${MEDLINE_STINGS}) and [Bee, wasp, hornet, or yellow jacket sting](${MEDLINE_BEE}), read 8 Dec 2026.
- AnswerOurPhone, [pest control answering service](https://answerourphone.com/industries/pest-control-answering-service/), read 8 Dec 2026.
- OnCrew, [pest control answering service](https://oncrew.ai/answering/pest-control), read 8 Dec 2026.
- Voxlivo, [pest control](https://voxlivoai.com/ai-receptionist/pest-control), read 8 Dec 2026.
- AgentZap, [pest control](https://agentzap.ai/industries/pest-control), read 8 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Roofing
  // ---------------------------------------------------------------------------
  {
    slug: "roofing",
    name: "Roofing Answering Service",
    category: "cx",
    icon: "cloud-rain",
    shortDescription:
      "Live agents page your tarp crew for active leaks, log storm-damage calls by address, capture claim and adjuster details and book replacement estimates.",
    metaTitle: "Roofing Answering Service for Leaks and Storms",
    metaDescription:
      "Roofing answering service: live agents page your crew for active leaks, log storm calls by address, capture claim details and book estimates.",
    primaryKeyword: "roofing answering service",
    secondaryKeywords: [
      "roofer answering service",
      "roofer virtual receptionist",
      "answering service for roofers",
      "roofing company answering service",
    ],
    h1: "Roofing Answering Service for Active Leaks, Storm Surges and Estimates",
    heroSubtitle:
      "Callbrisk answers your roofing line while you are on a roof or the storm phones are ringing nonstop: agents ask whether water is coming inside, page your tarp crew by your rules, log storm calls by address with claim details and book replacement estimates. Programs are priced per agent hour at our published rates.",
    overviewTitle: "What does a roofing answering service do?",
    benefitsTitle: "Why roofers give Callbrisk the phones",
    processTitle: "How a roofing answering line is set up",
    guideTitle: "Roofing calls: leaks, storms and cost",
    intro: [
      "A roofing answering service puts live agents on a roofer's line. They answer in the company's name, find out whether water is coming inside, page the on-call or tarp crew for active leaks, record storm damage and insurance claim details, and book inspections and replacement estimates. Callbrisk runs it per agent hour at the ranges on our [pricing page](/pricing).",
      "A roofing line has two kinds of busy. On a normal week, calls are estimates, repairs and warranty questions, and the job is booking them with roof age, material and timing. After hail or high wind, dozens of homeowners call within hours, and the job becomes sorting active leaks from inspection requests and keeping every address in order for your crews.",
      "Agents never ask a caller to climb onto the roof or into an attic to look, and they do not say whether insurance will pay. They record what the caller can see safely from the ground or inside, and your estimator takes it from there.",
    ],
    benefits: [
      {
        title: "Active leaks sorted from quotes",
        text: "Agents ask whether water is coming inside right now and where, so your tarp crew is paged for leaks, not for estimates.",
      },
      {
        title: "Storm calls kept in order",
        text: "After hail or wind, every call is logged with the address, storm date, damage seen and claim status so you can work the list by area.",
      },
      {
        title: "Claim and adjuster details captured",
        text: "Carrier, claim number and any adjuster visit window are recorded so someone can meet the adjuster on the roof.",
      },
      {
        title: "Estimates booked with the right facts",
        text: "Roof age, material, home size and timing go into every estimate booking, so your estimator arrives prepared.",
      },
      {
        title: "Past customers recognized",
        text: "Warranty and repair calls from customers you list are matched to the original job and routed to your service crew.",
      },
    ],
    included: [
      "Greeting in your company name and a leak-first intake script built from your rules",
      "Paging of your on-call or tarp crew by call and text, with backup and owner escalation",
      "Storm-damage logging by address, storm date, damage seen and claim status",
      "Carrier, claim number and adjuster visit window recorded on insurance calls",
      "Estimate and inspection booking, in your scheduling software where access is provided",
      "Safety wording you approve for water near fixtures and downed lines",
      "Warranty and repair calls matched to past jobs you list",
      "Call recordings and a morning summary of every leak, page and booking",
    ],
    process: [
      {
        title: "Mark your call types",
        text: "Active leaks, storm inspections, insurance calls, estimates and warranty callbacks: each gets page now, morning, or book.",
      },
      {
        title: "Set crews and booking rules",
        text: "Load the on-call or tarp crew rotation, inspection and estimate windows, and the areas you serve.",
      },
      {
        title: "Run the storm drill",
        text: "We place a ceiling leak, a hail inspection request, an adjuster appointment and a replacement quote as tests before your number forwards.",
      },
      {
        title: "Review after the first storm",
        text: "We go through the storm list with you and tighten the questions that sorted leaks from inspections.",
      },
    ],
    metrics: [
      "Active leaks paged and time to page",
      "Storm calls logged with complete address and damage fields",
      "Inspections and estimates booked",
      "Insurance calls with claim details captured",
      "Calls by hour, including storm days",
      "Message accuracy (QA audited)",
    ],
    relatedIndustries: ["roofing", "gutters", "home-insurance"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/contractors"],
    faqs: [
      {
        q: "How much does a roofing answering service cost?",
        a: `${PRICE_LINE("a roofing line")} Other services publish roofing plans from about $89 a month for 30 live minutes to $13 an hour for a dedicated desk; the guide on this page lists them with sources.`,
      },
      {
        q: "What counts as a roofing emergency on the phone?",
        a: "Most roofers page their crew for water coming inside during rain, a ceiling that is sagging or dripping, a section of roof torn open before more rain, and a failed tarp. Missing shingles with no water inside, hail checks and replacement quotes are usually booked. Your rules set the final list, and agents follow it on every call.",
      },
      {
        q: "Can agents handle insurance claim calls?",
        a: "Agents record the carrier, claim number, storm date and any adjuster visit window, and route the call to whoever meets adjusters. They do not say whether a policy covers the damage. If you want callers to hear how you work with insurers, you write that wording and agents read it as written.",
      },
      {
        q: "What happens after a hailstorm when everyone calls at once?",
        a: "Agents keep answering and log each caller with the address, the damage they can see, whether water is inside and whether a claim is open. Active leaks are paged first; the rest are booked by area or placed on a list for your team. Your proposal sets coverage hours and agent count, so share your storm history during scoping.",
      },
      {
        q: "How is this different from your roofing lead generation?",
        a: "The answering line takes calls that come to you. Our [roofing lead generation program](/industries/roofing) makes outbound calls to homeowners who asked about a roof, to qualify them and book inspections. Some roofers run both, with the same booking rules.",
      },
    ],
    guide: `## Roofing calls by urgency

The first question on every roofing call: is water getting inside right now? A typical starting sheet; your rules set the final version.

| Caller says | Usually treated as | What agents collect |
|---|---|---|
| Water coming through a ceiling or light fixture while it rains | Page on-call or tarp crew, after the safety wording | Rooms, how fast, whether it is near fixtures |
| Ceiling sagging or bulging with water | Page, after telling the caller to keep clear | Room, size, anyone below it |
| Section of roof torn off or a tree limb on the roof | Page or first slot, by your rule and the forecast | What is exposed, whether rain is due |
| Tarp you installed has failed | Page | Job name, where it lifted |
| Shingles in the yard, no water inside | Inspection booked | Storm date, side of the house, photos offered |
| Hail check after a storm | Inspection booked by area | Storm date, damage seen on gutters or cars |
| Adjuster visit scheduled | Routed to whoever meets adjusters | Carrier, claim number, visit window |
| Replacement or repair quote | Estimate booked | Roof age, material, home size, timing |
| Past customer, leak near flashing or chimney | Service crew, by your warranty rule | Original job, where the stain is |

## Safety lines agents read

- **Stay off the roof.** Agents never ask a caller to climb a ladder, walk the roof or go into the attic to check.
- **Water near fixtures.** If water is reaching a light fixture or outlets, agents read your wording; [Ready.gov](${READY_FLOODS}) advises not touching wet electrical equipment and turning off power only if it is safe.
- **Downed lines.** A caller who reports a line brought down by a tree or storm is told to stay at least 35 feet away and call 911, following [electrical safety guidance](${ESFI_LINES}).

## Storm surge: keeping the list usable

After hail or high wind, the value of the line is a clean list. Each storm call is logged with the same fields:

1. **Address** and the side of the house affected
2. **Storm date** and what the caller saw (hail size, wind, a falling limb)
3. **Water inside:** yes or no, and where
4. **Damage seen from the ground:** missing shingles, dented gutters, torn sections
5. **Claim status:** not filed, filed with claim number, adjuster window if set
6. **Best times** someone can be home for an inspection

Active leaks are paged as they come in. Everything else is booked by area into your inspection windows or sent as a sorted list, so your crews are not crossing town between jobs.

## Sample call: a ceiling leak during a 9 p.m. thunderstorm

1. Agent answers in your company name and asks what is happening.
2. Caller: water is dripping through the bedroom ceiling near the light fixture.
3. Agent reads your wording: keep clear of the fixture, and do not go into the attic or onto the roof.
4. Agent records the room, the rate of the drip, the roof age the caller knows and that no claim has been filed.
5. Agent pages your tarp crew lead with the address and the leak near the fixture; the crew lead accepts and gives an arrival window.
6. Agent passes the window to the caller and books an inspection for after the storm.
7. Morning summary lists "active leak, paged, accepted; inspection booked".

## How pricing works for a roofing line

${PRICE_LINE("a roofing line")} See [what the proposal states](/services/after-hours-overflow) for the full list.

For comparison, here is what other services publish on their roofing pages (read 8 Dec 2026):

| Provider | Who answers | Published price |
|---|---|---|
| Call Force Global | Live agents, dedicated desk | $13 an hour (business hours), $15–$19 for nights, weekends and 24/7; starts at two full-time agents |
| Dena's | Live agents | Billed every 28 days: $89 with 30 minutes, $249 with 200 minutes, $379 with 350 minutes |
| HelloCaller | AI | $99 a month for 200 minutes, $0.35 per extra minute |
| Yapper | AI | $199 a month for 200 minutes, $0.75 per extra minute |

As arithmetic only: a storm month of 400 calls at three minutes each is 1,200 minutes. On 200-minute plans, the 1,000 extra minutes add $350 at $0.35 or $750 at $0.75. An hourly desk is billed on agent time rather than minutes, so weigh both against your own storm history.

## When a roofing answering service is the wrong fit

- **You want agents to judge damage or claims.** That is your estimator's and the adjuster's job.
- **You have no crew who will tarp at night.** Then leaks can only be logged for the morning.
- **You want outbound calls to past inquiries.** That is [roofing lead generation](/industries/roofing), not an answering line.

Roofing leaks often become [water damage restoration](/services/answering-services/restoration) jobs; [tell us about your call volume and storm season](/contact) and we will suggest coverage hours and a delivery option.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- Ready.gov, [Floods](${READY_FLOODS}), read 8 Dec 2026.
- Electrical Safety Foundation International, [Downed Power Line Safety](${ESFI_LINES}), read 8 Dec 2026.
- Call Force Global, [roofing answering service](https://callforce.global/services/answering-service/roofing/), read 8 Dec 2026.
- Dena's, [roofing answering service](https://www.denasanswer.com/trades/roofing-answering-service/), read 8 Dec 2026.
- HelloCaller, [AI answering service for roofers](https://hellocaller.ai/roofers/), read 8 Dec 2026.
- Yapper, [roofing answering service](https://www.tryyapper.com/for/roofers), read 8 Dec 2026.`,
  },
];
