import type { Offering } from "@/lib/types";

/**
 * Trade answering pages added 8 Dec 2026 (backlog CB-14): electrician, restoration, pest control, roofing;
 * towing added 21 Dec 2026 (new-pages-queue row 9); locksmith added 22 Dec 2026 (row 10); garage door added 23 Dec 2026 (row 11);
 * snow removal added 24 Dec 2026 (row 19); appliance repair added 25 Dec 2026 (row 20); auto repair added 26 Dec 2026 (row 21).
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
const USC_14501 = "https://www.law.cornell.edu/uscode/text/49/14501";
const CA_22658 = "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=22658";
const FL_715_07 = "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0715/Sections/0715.07.html";
const TX_2308 = "https://statutes.capitol.texas.gov/Docs/OC/htm/OC.2308.htm";
const CT_STAY_IN_CAR = "https://portal.ct.gov/highwaysafetyoffice/traffic-safety-programs/stay-in-your-car";
const CA_6980_55 = "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=6980.55";
const BSIS_GUIDE = "https://www.bsis.ca.gov/forms_pubs/locksmith.pdf";
const WI_DATCP = "https://datcp.wi.gov/Pages/Publications/HiringALocksmith470.aspx";
const NHTSA_HEATSTROKE = "https://www.nhtsa.gov/campaign/heatstroke";
const ECFR_1211 = "https://www.ecfr.gov/current/title-16/chapter-II/subchapter-B/part-1211";
const CPSC_PUB523 = "https://www.cpsc.gov/s3fs-public/pdfs/garage.pdf";
const DASMA_TDS167 = "https://www.dasma.com/wp-content/uploads/2023/04/TDS167.pdf";
const OVERHEAD_SAFETY = "https://www.overheaddoor.com/about-garage-doors/garage-door-safety-information";
const NYC_DSNY = "https://www.nyc.gov/site/dsny/what-we-do/snow-response/snow-laws.page";
const MEMA_ROOF = "https://www.mass.gov/info-details/roof-collapse-and-snow-removal-safety-information";
const ESFI_DOWNED = "https://www.esfi.org/downed-power-line-electrical-safety-downed-and-dangerous/";
const CDC_TAILPIPE = "https://www.cdc.gov/natural-disasters/psa-toolkit/clear-snow-from-tailpipes.html";
const FDA_FRIDGE = "https://www.fda.gov/food/emergencies/power-outages-key-tips-consumers-about-food-safety";
const GE_WASHER_SHUTOFF = "https://products.geappliances.com/appliance/gea-support-search-content?contentId=22260";
const GE_DISHWASHER_SHUTOFF = "https://products.geappliances.com/appliance/gea-support-search-content?contentId=22259";
const GE_MODEL = "https://www.geappliances.com/ge/find-model-serial-number/";
const WHIRLPOOL_MODEL = "https://producthelp.whirlpool.com/FAQ/Where_is_my_Model_and_Serial_Number_Located%3F";
const ECFR_700_10 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-G/part-700/section-700.10";
const ECFR_700_11 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-G/part-700/section-700.11";
const CA_9884_9 = "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=9884.9";
const FL_559_905 = "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0559/Sections/0559.905.html";
const FL_559_909 = "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0559/Sections/0559.909.html";
const OH_109_4_3_13 = "https://codes.ohio.gov/ohio-administrative-code/rule-109:4-3-13";
const ECFR_565 = "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-565";
const NHTSA_RECALLS = "https://www.nhtsa.gov/recalls";
const USC_30120 = "https://www.govinfo.gov/content/pkg/USCODE-2023-title49/html/USCODE-2023-title49-subtitleVI-partA-chap301-subchapII-sec30120.htm";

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
    relatedIndustries: ["roofing", "home-services"],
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
    relatedIndustries: ["roofing", "gutters"],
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

Roofing leaks often become [water damage restoration](/services/answering-services/restoration) jobs, and roofers who plow and salt in winter can see how storm-day calls are sorted by contract on the [snow removal answering service](/services/answering-services/snow-removal) page; [tell us about your call volume and storm season](/contact) and we will suggest coverage hours and a delivery option.

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 8 Dec 2026.
- Ready.gov, [Floods](${READY_FLOODS}), read 8 Dec 2026.
- Electrical Safety Foundation International, [Downed Power Line Safety](${ESFI_LINES}), read 8 Dec 2026.
- Call Force Global, [roofing answering service](https://callforce.global/services/answering-service/roofing/), read 8 Dec 2026.
- Dena's, [roofing answering service](https://www.denasanswer.com/trades/roofing-answering-service/), read 8 Dec 2026.
- HelloCaller, [AI answering service for roofers](https://hellocaller.ai/roofers/), read 8 Dec 2026.
- Yapper, [roofing answering service](https://www.tryyapper.com/for/roofers), read 8 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Towing (queue row 9, added 21 Dec 2026). Statutes and price pages read 21 Dec 2026.
  // ---------------------------------------------------------------------------
  {
    slug: "towing",
    name: "Towing Answering Service",
    category: "cx",
    icon: "car",
    shortDescription:
      "Live agents pin down where the vehicle is, sort cash, motor-club, police, parking-enforcement and impound calls, and page your on-call driver by your rules.",
    metaTitle: "Towing Answering Service for Tow Dispatch Calls",
    metaDescription:
      "Towing answering service: agents pin down the location, sort cash, motor-club, police and impound calls, and page your on-call driver by your rules.",
    primaryKeyword: "towing answering service",
    secondaryKeywords: [
      "towing dispatch answering service",
      "answering service for tow companies",
      "tow truck answering service",
      "after hours towing dispatch",
    ],
    h1: "Towing Answering Service for Roadside, Police and Impound Calls",
    heroSubtitle:
      "Callbrisk answers your tow line while your drivers are hooking up, on the road or asleep: agents work out who is calling and why, get a location a driver can find on the first try, page whoever is on call when your rules say so and answer impound questions from the lot details you give us. Programs are priced per agent hour at our published rates.",
    overviewTitle: "What does a towing answering service do?",
    benefitsTitle: "Why tow operators hand Callbrisk the phone",
    processTitle: "How a towing answering line is set up",
    guideTitle: "Tow calls: caller types, location, rules and cost",
    intro: [
      "A towing answering service puts live agents on a tow company's phone line. They answer in the company's name, sort each call by who is calling, capture a precise location and the vehicle's condition, page the on-call driver or dispatcher by your rules, and answer impound and release questions from your lot details. Callbrisk runs it per agent hour at the ranges on our [pricing page](/pricing).",
      "A tow line carries callers who need very different handling. A stranded driver wants a truck and a price. An officer at a crash wants a wrecker now and no questions about payment. A property manager wants a car removed from a reserved space, which in many states is a regulated tow with paperwork. And the owner of a towed car wants to know where it is, what it costs and when the lot opens. Agents identify which call it is in the first few questions, because that decides everything that follows.",
      "Agents never give mechanical advice, never negotiate with a motor club and never quote a price you have not written down. They read the roadside safety wording you approve, record the facts in the order your driver needs them and tell the caller exactly what happens next.",
    ],
    benefits: [
      {
        title: "A location your driver can find",
        text: "Highway, direction of travel, mile marker or exit, garage level and clearance, gate codes: agents keep asking until the location would get a truck there without a callback.",
      },
      {
        title: "Each caller type handled its own way",
        text: "Cash callers, motor-club members, police, property managers, impound owners and transport accounts each have their own questions and their own destination.",
      },
      {
        title: "Regulated tows kept off the cash price sheet",
        text: "Police and parking-enforcement tows are logged and routed without a quote, so nobody on your line states a price that a fee schedule controls.",
      },
      {
        title: "Impound calls answered from your lot details",
        text: "Lot address, release hours, what to bring and accepted payment are read from your instructions, so your yard staff are not on the phone all night.",
      },
      {
        title: "Storm nights logged in order",
        text: "When ice or snow fills the line, agents log each job with its location and condition so dispatch can sequence trucks instead of returning voicemails.",
      },
    ],
    included: [
      "Greeting in your company name and a caller-type intake script built from your rules",
      "Roadside safety wording you approve, read word for word before anything else",
      "Location capture by setting: highway, street, garage, private lot or off-road",
      "Vehicle condition questions: drivetrain, keys, rolling, damage, low clearance",
      "On-call driver and dispatcher paging with backup and owner escalation, every page time-stamped",
      "Private-property tow request intake with the authorization details your state asks for",
      "Impound and release answers from your lot hours, documents and payment rules",
      "Call recordings and a next-morning report of every job, page and release request",
    ],
    process: [
      {
        title: "Map your caller types",
        text: "We list who calls your line, what each one needs and which calls page a driver now, go to the dispatcher or get answered from a script.",
      },
      {
        title: "Load rosters, rules and lot details",
        text: "On-call drivers by truck type, police and account contacts, your price sheet if you allow quotes, and impound hours, documents and payment rules.",
      },
      {
        title: "Test every caller type",
        text: "A highway breakdown, a police request, a parking-enforcement order, a midnight release request and a status check are placed as test calls before forwarding goes live.",
      },
      {
        title: "Review after the first storm",
        text: "We go through recordings and pages with you after the first busy night and tighten any question that sent a driver to the wrong place.",
      },
    ],
    metrics: [
      "Jobs paged and time to page",
      "Pages accepted by the first driver called",
      "Calls with location complete on the first pass (QA audited)",
      "Calls by caller type and hour",
      "Impound and release calls answered without a page",
      "Storm-night volume and answer times",
    ],
    relatedIndustries: [],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/property-management"],
    faqs: [
      {
        q: "How much does a towing answering service cost?",
        a: `${PRICE_LINE("a towing line")} Live answering services publish pay-as-you-go plans from $44 or $49 a month plus $1.37 to $2.99 a minute, and AI services start at $99 a month; the guide on this page works through a normal month and a storm month.`,
      },
      {
        q: "What happens when the police call for a tow?",
        a: "Agents treat it as its own call type. They take the agency, the officer's name and callback number, the location, how many vehicles and whether lanes are blocked, then page or transfer to your on-call dispatcher at once. Price and payment questions are not part of that call, and the job is logged for your morning report.",
      },
      {
        q: "Can agents take private property tow requests from property managers?",
        a: "Yes, as a separate call type. Agents record the property, the person authorizing the tow and their title, the vehicle's make, model, plate and VIN if visible, where it is parked, when it was first seen and the reason. Several states set what that authorization must contain, so your script follows your state's list and your own contracts.",
      },
      {
        q: "What do agents tell someone whose car was towed?",
        a: "What you tell us to: the lot address, release hours, documents to bring and accepted payment, read from your instructions. If the caller asks for an after-hours release, agents follow your rule, which in some states has a time limit, and page the yard contact with the time of the request. Disputes about the tow itself go to your office.",
      },
      {
        q: "Will agents quote my towing rates?",
        a: "Only if you want them to, and only for consent tows: the hook-up, per-mile, winch and roadside prices you write down, read as written. Police-initiated and private-property tows are priced under state or local fee rules in many places, so agents do not quote them from your cash price sheet.",
      },
    ],
    guide: `## Tow calls by caller type

The first job on a tow line is working out who is calling. This is a typical starting sheet; your rules set the final version.

| Caller | What the agent captures | Usually goes to | Price on the call? |
|---|---|---|---|
| Stranded driver (cash call): breakdown, flat, lockout, jump, slide-off | Location, vehicle and condition, where it should go, how they will pay, callback number | Page on-call driver | Only from your price sheet, if you allow quoting |
| Motor-club member, or a club phoning about a job | Club name, PO or job number, member name, the same location and vehicle details | Dispatcher, by your club rules | Club terms; agents never negotiate |
| Police, highway patrol or a crash scene | Agency, officer and callback number, location, number of vehicles, lanes blocked | Page or transfer to dispatcher at once | No |
| Property manager or lot owner ordering a tow | Property, authorizing person and title, vehicle make, model, plate and VIN, where parked, time first seen, reason | Your private-property process | No |
| "Your truck is hooking my car right now" | Location, plate, caller's name and number | Page the driver on that job at once | Your state's rule applies (see below) |
| Owner of a towed vehicle | Plate or VIN, where it was towed from, when | Answered from your lot details; after-hours release requests paged | Only the posted fee schedule, read as written |
| Body shop, dealer or auction transport | Both addresses, vehicle, keys, time window, account | Booked in your transport slots | By your account rates |
| Heavy-duty or fleet account | Unit number, vehicle class, load, location, account reference | Page heavy-duty on-call | By your account rates |
| "Where is my truck?" | Job or PO number, caller ID | ETA from the dispatcher, never a guess | n/a |

If most of your club work arrives through a dispatch platform rather than by phone, the line mostly carries cash calls, police requests and impound questions, and the script is weighted that way. Companies that only open cars and never tow handle lockouts differently, with ownership questions in place of drivetrain ones; see our [locksmith answering service](/services/answering-services/locksmith).

## Location capture, by setting

A tow call without a usable location costs a callback, or a truck sent to the wrong side of a divided highway. Agents ask by setting:

- **Interstate or highway:** route number, direction of travel, nearest mile marker or exit, right shoulder, median or a travel lane
- **City street:** address or nearest cross streets, side of the street, a landmark the driver will see
- **Parking garage:** garage name, level, entrance used, posted clearance height, which decides between a wheel-lift and a flatbed
- **Private lot:** property name and address, row or space, gate or access code, who can let the driver in
- **Off the pavement:** how far off the road, how deep in snow, mud or a ditch, whether the vehicle is upright, which decides whether a winch-out is enough

Then the vehicle: year, make, model and color; two-wheel, all-wheel or four-wheel drive; keys present; whether it rolls and steers; lowered, damaged or leaking; and whether it is electric or hybrid, if your rules send a flatbed for those.

## Roadside safety lines agents read

Agents read the safety wording you approve, word for word, before anything commercial. Advice for stranded drivers differs between sources, so choose yours deliberately. The [Connecticut Department of Transportation's "Stay in Your Car" guidance](${CT_STAY_IN_CAR}) tells drivers stopped beside a highway to stay in the vehicle with seatbelts fastened and hazard lights on, keep passengers inside, and call 911 right away unless the vehicle is safely off the road and away from traffic.

Most operators add two lines of their own: call 911 first if anyone is hurt or the vehicle is blocking a lane, and stay with the vehicle until the driver arrives unless it is unsafe to do so. Agents do not suggest repairs, jump-start steps or moving a disabled vehicle.

## Rules that shape what agents say

*General guidance, not legal advice. Cities and counties add their own rules; confirm your script with counsel.*

Federal law generally stops states regulating the prices, routes and services of motor carriers, but it carves out tows done without the vehicle owner's consent. That is why a cash tow and a parking-enforcement tow are different calls on your line.

| Rule | What it says | What it changes on the phone |
|---|---|---|
| [49 U.S.C. § 14501(c)(2)(C) and (c)(5)](${USC_14501}) | The federal limit on state regulation of motor carriers does not apply to state or local regulation of tow truck operations performed without the owner's prior consent. States may also require prior written authorization from the property owner or lessee, or their presence, for tows from private property. | Nonconsent tows follow state and local rules, so agents do not quote them from your cash price sheet |
| [California Vehicle Code § 22658](${CA_22658}) | A private-property tow needs written authorization from the property owner or lessee, or their agent, who must be present to verify the violation (with narrow exceptions for small residential rentals and for fire lanes, hydrants and blocked entrances under a written general authorization). The authorization lists the vehicle's make, model, VIN and plate, the authorizing person's name, title, address and phone, the reason, when the vehicle was first seen and when the tow was authorized. A vehicle not yet removed from the property and in transit must be released when the owner asks; a charge of up to half the regular towing fee is allowed once it is hooked up. The storage facility must accept cash or a valid bank credit card. | Agents collect the authorization fields on property-manager calls, page the driver at once on "you're hooking my car" calls, and read your payment wording to release callers |
| [Florida Statutes § 715.07](${FL_715_07}) | For tows from private property without consent: the storage site must be open for redemption from 8 a.m. to 6 p.m. on days the company is open for towing and post a number for after-hours contact; on a phoned request the operator must return to the site within one hour. A tow in progress must stop if the owner seeks the vehicle back, and the vehicle is returned on payment of no more than half the posted rate. A towed vehicle must be released within one hour of the request, with a detailed receipt. | After-hours release calls are a page-now in Florida, and agents log the exact time of the request |
| [Texas Occupations Code ch. 2308](${TX_2308}) | Consent tows, peace officer-initiated (incident management) tows and private property tows each need their own tow truck permit and operator license (§§ 2308.103–2308.105, 2308.153–2308.155). Nonconsent tow fees may not exceed the amounts set by state rule or by the city or county, and only listed fees may be charged (§ 2308.2065). | Agents classify the tow type first and page a driver who holds the right permit, from the roster you give us |

## What goes into the page to your driver

Every page carries the same fields, so the driver can decide from the text alone:

- **Caller type:** cash, motor club, police, property manager, owner of a towed vehicle, account
- **Location** in the format for its setting, with any landmark
- **Vehicle:** year, make, model, color, drivetrain, keys, rolls or not, damage
- **Service needed:** tow, winch-out, lockout, jump, tire, fuel, transport
- **Destination** and who will be there to receive the vehicle
- **Safety:** anyone hurt, vehicle in a travel lane, caller alone, children or pets in the vehicle, weather
- **Payment or reference:** cash, card, club PO, account or police request, and whether a price was read from your sheet

## Sample call: a slide-off on a snowy highway at 11:50 p.m.

1. Agent answers in your company name and asks what has happened.
2. Caller: their car slid off the highway into a snowbank and will not drive out.
3. Agent asks whether anyone is hurt and whether the car is in a travel lane. No one is hurt and the car is off the road, so the agent reads your safety wording: stay in the car with seatbelts on and hazards lit, and call 911 if that changes.
4. Agent pins the location: the highway, northbound, just past a named exit, right shoulder, about six feet off the pavement.
5. Agent records the vehicle: a small all-wheel-drive SUV, upright, keys in hand, nothing leaking.
6. Caller is paying directly, so the agent reads your winch-out price from your sheet; the caller agrees.
7. Agent pages your on-call driver with the location, the vehicle and "winch-out, AWD, off road"; the driver accepts and gives a time.
8. Agent passes that time to the caller, and the morning report lists the call as "cash, winch-out, paged, accepted".

## How pricing works for a towing line

${PRICE_LINE("a towing line")} See [what the proposal states](/services/after-hours-overflow) for the full list.

For comparison, here is what other services publish (read 21 Dec 2026):

| Provider | Who answers | Published price |
|---|---|---|
| Specialty Answering Service | Live agents | Economy $44 a month plus $1.54 a minute; 500 minutes $649 (then $1.34); 1,000 minutes $1,199 (then $1.29); billed by the second |
| MAP Communications | Live agents | Pay as you go $49 a month plus $1.37 a minute; 500 minutes $649 (then $1.28 a minute) |
| PATLive | Live agents | Pay as you go $49 a month plus $2.99 a minute; 500 minutes $759 (then $1.79 a minute); 1,000 minutes $1,499 (then $1.69 a minute); plus taxes and fees |
| CallJanice | AI | $199 a month for 200 minutes, then $1 a minute, counted by the second; calls under 10 seconds and spam not billed |
| Tow Deputy | AI | $99 a month for 290 calls, then $0.30 a call |

As arithmetic only, using the prices above as published on 21 Dec 2026 and each provider's cheapest plan for the volume, assuming four-minute calls because location and vehicle questions take time (taxes, patching and add-on fees excluded):

| Month | Minutes | Specialty Answering Service | MAP Communications | PATLive | CallJanice | Tow Deputy |
|---|---|---|---|---|---|---|
| Normal: 150 calls | 600 | $783 | $777 | $938 | $599 | $99 |
| Storm: 400 calls | 1,600 | $1,973 | $2,057 | $2,513 | $1,599 | $132 |

On per-minute plans the bill climbs with the weather, so ask any provider what a storm month cost a customer like you, and whether time spent paging your driver is counted.

## When a towing answering service is the wrong fit

- **You want agents to negotiate with motor clubs or argue rates.** That belongs to your dispatcher or office.
- **Nobody is on call.** If no truck will roll tonight, a clear voicemail message and a morning callback list may be all you need.
- **Almost all your work arrives by dispatch platform.** If the phone rarely rings, a smaller overflow arrangement may fit better than full coverage.

Tow requests from apartment and HOA lots usually come from property managers; see our [property management answering service](/services/answering-services/property-management) for how those lines are run, or [tell us how many calls you miss and when](/contact).

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 21 Dec 2026.
- 49 U.S.C. § 14501, [Federal authority over intrastate transportation](${USC_14501}) (Cornell LII), read 21 Dec 2026.
- California Vehicle Code [§ 22658](${CA_22658}), read 21 Dec 2026.
- Florida Statutes [§ 715.07](${FL_715_07}), read 21 Dec 2026.
- Texas Occupations Code [chapter 2308, Texas Towing and Booting Act](${TX_2308}), read 21 Dec 2026.
- Connecticut Department of Transportation, Highway Safety Office, [Stay in Your Car](${CT_STAY_IN_CAR}), read 21 Dec 2026.
- Specialty Answering Service, [pricing](https://www.specialtyansweringservice.net/pricing/), read 21 Dec 2026.
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/), read 21 Dec 2026.
- PATLive, [pricing](https://www.patlive.com/pricing/), read 21 Dec 2026.
- CallJanice, [towing answering service](https://calljanice.ai/towing-answering-service/), read 21 Dec 2026.
- Tow Deputy, [towing answering service](https://towdeputy.com/solutions/towing-answering-service/), read 21 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Locksmith (queue row 10, added 22 Dec 2026). Statute, regulator pages and price pages read 22 Dec 2026.
  // ---------------------------------------------------------------------------
  {
    slug: "locksmith",
    name: "Locksmith Answering Service",
    category: "cx",
    icon: "lock",
    shortDescription:
      "Live agents sort car, home and business lockouts from rekeys and key jobs, ask the ownership questions you set and page your on-call locksmith by your rules.",
    metaTitle: "Locksmith Answering Service for Lockout Calls",
    metaDescription:
      "Locksmith answering service: agents sort car, home and business lockouts, ask who owns the property, check nobody is trapped inside and page your on-call tech.",
    primaryKeyword: "locksmith answering service",
    secondaryKeywords: [
      "answering service for locksmiths",
      "locksmith dispatch service",
      "after hours locksmith answering service",
      "locksmith call answering",
    ],
    h1: "Locksmith Answering Service for Lockouts, Rekeys and Key Calls",
    heroSubtitle:
      "Callbrisk answers your lock and key line while your technicians are on a job or off for the night: agents find out what is locked and where, ask whether anyone is shut inside, collect the ownership details your policy requires, page whoever is on call and book rekeys, installs and key work for the next opening. Programs are priced per agent hour at our published rates.",
    overviewTitle: "What does a locksmith answering service do?",
    benefitsTitle: "Why locksmiths let Callbrisk take the calls",
    processTitle: "How a locksmith answering line is set up",
    guideTitle: "Locksmith calls: lockouts, ownership checks, rules and cost",
    intro: [
      "A locksmith answering service puts live agents on a locksmith's phone line. They answer in the company's name, separate lockouts from planned work, ask the ownership and identification questions the owner has written down, page the on-call technician when a call qualifies, and book the rest. Callbrisk runs it per agent hour at the ranges on our [pricing page](/pricing).",
      "Most of a locksmith's after-hours calls are lockouts, and they come in three kinds that need different questions: a car in a parking lot or on a street, a house or apartment door, and a business that cannot open in the morning. Each one starts with the same check, whether a child, a pet or a vulnerable person is shut inside, because that answer sends the caller to 911 before anything else happens.",
      "The second thing that sets a lock line apart is trust. Opening a door for the wrong person is the worst mistake a locksmith can make, so agents never promise entry. They take the caller's name, the address or vehicle and how the caller will show it is theirs, tell the caller what the technician will ask to see on arrival, and leave the final check to your technician.",
    ],
    benefits: [
      {
        title: "Lockouts answered while they are still yours",
        text: "A locked-out caller rings the next number within minutes. A live answer in your company name, with a time from your on-call technician, keeps the job.",
      },
      {
        title: "Ownership questions asked before anyone drives out",
        text: "Agents ask how the caller will prove the car or home is theirs and tell them what ID to have ready, so fewer trips end at a door your technician cannot open.",
      },
      {
        title: "Trapped-person calls sent to 911 first",
        text: "When a child, pet or vulnerable adult is locked in, agents read your emergency wording and then page your technician, with the time logged.",
      },
      {
        title: "Only your prices, read as written",
        text: "Service-call fee, after-hours charge and lockout prices come from your sheet. Agents never improvise a number or a starting price.",
      },
      {
        title: "Daytime work booked, not lost",
        text: "Rekeys after a move, lock changes, key and fob replacements and safe work are booked into your schedule where access is provided, or logged for a callback.",
      },
    ],
    included: [
      "Greeting in your company name and an intake script built from your job types",
      "Trapped-person check on every lockout, with your 911 wording read first",
      "Lockout intake by setting: vehicle, home or apartment, business, safe",
      "Ownership and ID questions written to your policy and your state's rules",
      "On-call technician paging with backup and owner escalation, every page time-stamped",
      "Your service-call fee, after-hours charge and lockout prices read only as written",
      "Rekey, install, key and fob jobs booked where access is provided, or logged for a callback",
      "Call recordings and a next-morning report of every lockout, page and booking",
    ],
    process: [
      {
        title: "List your job types and rules",
        text: "We write down which calls page a technician now, which wait for the morning, which you decline, and the ownership questions for each kind of lockout.",
      },
      {
        title: "Load rosters, prices and areas",
        text: "On-call technicians by area and by skill (automotive keys, safes, access control), your price sheet if you allow quotes, and the towns you cover.",
      },
      {
        title: "Test the hard calls",
        text: "A car lockout with a child inside, a renter with no ID on them, a caller asking to open a door that is not theirs and a 2 a.m. office lockout are placed as test calls before forwarding goes live.",
      },
      {
        title: "Review the first weeks",
        text: "We go through recordings and pages with you, check every declined or refused call against your policy and tighten the questions that slowed a technician down.",
      },
    ],
    metrics: [
      "Lockouts paged and time to page",
      "Pages accepted by the first technician called",
      "Calls with ownership questions complete (QA audited)",
      "Calls by job type and hour",
      "Daytime jobs booked or logged for callback",
      "Calls declined under your policy, with the reason",
    ],
    relatedIndustries: [],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/property-management"],
    faqs: [
      {
        q: "How much does a locksmith answering service cost?",
        a: `${PRICE_LINE("a locksmith line")} Live answering services publish plans from $44 or $49 a month plus $1.37 to $2.99 a minute, and AI services list plans from $30 to $99 a month with minutes included; the guide on this page works through a normal month and a cold-snap month.`,
      },
      {
        q: "How do agents check that the caller owns the car or home?",
        a: "They cannot see ID over the phone, so they collect what your policy asks for: the caller's full name and callback number, the exact address or the vehicle's make, model and plate, and how the caller will show it is theirs, such as a driver's license with that address or the registration. Agents tell the caller what your technician will ask to see. The check itself happens on site.",
      },
      {
        q: "What happens if a child or pet is locked in a car?",
        a: "Agents tell the caller to call 911 right away, reading the wording you approve, and then page your on-call technician as an emergency with the location. They do not wait for ownership details before sending that page, and they log the time of each step for your morning report.",
      },
      {
        q: "Will agents quote my lockout prices?",
        a: "Only if you want them to, and only the prices you write down: your service-call or trip fee, any after-hours charge and your car and home lockout prices. Agents add your wording that the price is confirmed after the technician sees the lock, and they never quote a price for drilling or replacing a lock.",
      },
      {
        q: "Can agents turn down a suspicious request?",
        a: "Yes, by your rules. If a caller cannot give the address, wants a door opened for someone who will not be there, or asks to open a car or safe that belongs to someone else, agents follow the script you set: decline politely, take a callback number, or pass the call to your on-call manager. They never argue, and every such call is listed in the morning report.",
      },
    ],
    guide: `## Lock and key calls by caller type

A lock line carries very different calls. This is a typical starting sheet; your rules set the final version.

| Caller | What the agent captures | Usually goes to | Price on the call? |
|---|---|---|---|
| Child, pet or vulnerable adult locked in a vehicle or room | Location, who is inside, whether the engine is running, callback number | Caller told to call 911 now; emergency page to on-call technician | No |
| Driver locked out of a car | Location, year, make, model and color, keys visible or lost, whether the car is the caller's own | Page on-call technician | Only from your price sheet, if you allow quoting |
| Resident locked out of a house or apartment | Address, unit, door and lock type, whether the caller lives there and has ID inside or on them | Page on-call technician | Only from your price sheet |
| Tenant calling about a rental | Address, unit, name on the lease, property manager's name | Your landlord or property-manager rule: page, call the manager first, or decline | By your rule |
| Business that cannot open, or a failed electronic lock | Business name and address, caller's role, door or system type, opening time | Page commercial on-call | By account rates |
| Lost or broken car key, or a fob that stopped working | Year, make and model, keys left, where the car is | Booked, or paged if your rules say so | Only from your price sheet |
| Rekey after a move, lock change or new install | Address, number of doors, lock brand if known, preferred times | Booked in your schedule where access is provided | Only from your price sheet |
| Safe that will not open | Safe type and location, who owns it, business or residence | Business-hours booking or on-call by your rule | No |
| Lock damaged in a break-in | Address, what was damaged, whether police have been called, whether the door can be secured | Page on-call technician | No |
| "Where is my technician?" | Job reference, address, caller ID | ETA from the technician or dispatcher, never a guess | n/a |

## Ownership and ID questions on the phone

An agent cannot see a driver's license, so the phone part of the check is about collecting details and setting expectations. Your technician does the actual verification on site. A common split looks like this:

| Job | What the agent asks and records | What the technician checks on arrival (your policy) |
|---|---|---|
| Car lockout | Caller's name and callback number, vehicle make, model, color and plate, whether the car is registered to the caller | Photo ID matching the registration or insurance card found in the car |
| Home lockout | Caller's name, the full address, whether the caller lives there, where their ID is | Photo ID with the address, or mail, a lease or a utility bill once inside |
| Apartment or rental | Name on the lease, unit number, the property manager's name | Your rule: ID with the address, or the manager's approval |
| Business | Business name, caller's role, a second contact who can confirm | Business ID or confirmation from the contact on file |
| Safe | Who owns the safe and where it is | Proof of ownership of the premises |

Some answers mean the agent slows down and follows your script instead of booking: the caller cannot give the full address, the person who lives there will not be present, the caller wants a lock opened for someone else, or the caller asks for a car or safe that is not theirs to be opened. Agents never promise entry and never say a door "will be opened", only that a technician will come and check.

## Someone shut inside

Lockouts with a person or animal inside are the one call type that skips your price sheet and ownership questions. The [National Highway Traffic Safety Administration](${NHTSA_HEATSTROKE}) tells anyone who sees a child alone in a locked car to act immediately and call 911, and warns that a child's body temperature rises three to five times faster than an adult's. Agents read your 911 wording first, then send an emergency page with the location, and stay on the line if your script asks them to.

The same order applies to anyone vulnerable locked in a room or a home: 911 first, your technician second. Agents never tell a caller to break a window or force a door.

## Rules that shape what agents say

*General guidance, not legal advice. Licensing and work-order rules differ by state and city; confirm your script with counsel and your licensing board.*

| Rule or regulator | What it says | What it changes on the phone |
|---|---|---|
| [California Business and Professions Code § 6980.55](${CA_6980_55}) | A locksmith who opens a residence or business must record the requester's name, address, phone number, date of birth and driver's license or ID number, with the street address and the requester's signature, on a work order kept for two years. Making a key that opens a vehicle needs the requester's name, date of birth and license or ID number, and the vehicle's registration or ID number. | In California, agents tell callers the technician will need photo ID and a signature, and take the name, address or vehicle details so the work order can be completed on site |
| [California Bureau of Security and Investigative Services consumer guide](${BSIS_GUIDE}) | Tells consumers to ask the dispatcher for an estimate of the charges, to ask to see the company license and the locksmith's photo ID, and to get a receipt with the company name and license number. | Callers may ask for your license number and an estimate; agents give both from your instructions |
| [Wisconsin consumer protection fact sheet on hiring a locksmith](${WI_DATCP}) | Tells consumers to ask for the legal business name when a company answers with a generic phrase such as "locksmith services", notes that most legitimate locksmiths give a phone estimate for lockouts, and tells consumers to expect the locksmith to ask them for ID. It also tells them to ask about night charges, mileage and minimum service-call fees. | Agents answer in your legal business name, read your full lockout price and any extra fees, and tell the caller to have ID ready |

## Quoting a lockout without surprises

Consumer guides tell people to think about calling a different locksmith if the price changes between the phone estimate and the technician's arrival, so the words agents use matter. A price sheet that works on the phone has four lines: the service-call or trip fee, any after-hours or holiday charge, the price for a standard car lockout and the price for a standard home lockout. Agents read those as written, add your sentence that the price is confirmed once the technician sees the lock, and record what was read so the technician knows what the caller was told. Drilling, lock replacement and high-security locks are never priced on the call.

## What goes into the page to your technician

Every page carries the same fields, so the technician can decide from the text alone:

- **Job type:** car, home, apartment, business or safe lockout; key or fob; rekey; break-in repair
- **Trapped person or animal:** yes or no, and whether 911 was called
- **Location:** address and unit, or the parking lot, level and space for a vehicle
- **Lock or vehicle:** door and lock type, or year, make, model and color
- **Ownership:** caller's name, whether they live there or own the vehicle, what ID they say they will show
- **Price read:** which lines from your sheet the caller heard, if any
- **Callback number** and how long the caller can wait

## Sample call: a renter locked out at 1:15 a.m.

1. Agent answers in your company name and asks what has happened.
2. Caller: they stepped out to the car and the apartment door locked behind them; their wallet and phone charger are inside.
3. Agent asks whether anyone is inside the apartment. No one is, so this is a standard home lockout.
4. Agent takes the address and unit, the caller's name and the name on the lease, which is the caller's.
5. Because the caller's ID is inside, the agent reads your policy: the technician will open the door and then check the ID and something with the address before leaving.
6. Agent reads your after-hours home lockout price and your sentence that it is confirmed when the technician sees the lock; the caller agrees.
7. Agent pages your on-call technician with "home lockout, renter, ID inside, price read"; the technician accepts and gives a time.
8. Agent passes that time to the caller, and the morning report lists the call as "home lockout, paged, accepted, ID to check on site".

## How pricing works for a locksmith line

${PRICE_LINE("a locksmith line")} See [what the proposal states](/services/after-hours-overflow) for the full list.

For comparison, here is what other services publish (read 22 Dec 2026):

| Provider | Who answers | Published price |
|---|---|---|
| Specialty Answering Service | Live agents | Economy $44 a month plus $1.54 a minute; 220 minutes $269 (then $1.44); 500 minutes $649 (then $1.34); 1,000 minutes $1,199 (then $1.29); billed by the second |
| MAP Communications | Live agents | Pay as you go $49 a month plus $1.37 a minute; 125 minutes $179 (then $1.30); 250 minutes $339 (then $1.28); 500 minutes $649 (then $1.28) |
| PATLive | Live agents | Pay as you go $49 a month plus $2.99 a minute; 300 minutes $479 (then $1.89); 500 minutes $759 (then $1.79); 1,000 minutes $1,499 (then $1.69); plus taxes and fees |
| Wakeman | AI | $99 a month for 250 minutes, then 45¢ a minute; $249 for 750 minutes, then 35¢; spam calls not billed |
| LobbyStack | AI | $30 a month for 150 minutes, then $0.20 a minute; $100 for 500 minutes, then $0.18; spam and calls under 10 seconds not counted |

As arithmetic only, using the prices above as published on 22 Dec 2026 and each provider's cheapest plan for the volume, assuming three-minute calls because location and ownership questions take time (taxes, patching and add-on fees excluded):

| Month | Minutes | Specialty Answering Service | MAP Communications | PATLive | Wakeman | LobbyStack |
|---|---|---|---|---|---|---|
| Normal: 120 calls | 360 | $470.60 | $479.80 | $592.40 | $148.50 | $72.00 |
| Cold snap: 300 calls | 900 | $1,185.00 | $1,161.00 | $1,475.00 | $301.50 | $172.00 |

Frozen locks, dead fobs and holiday travel push lockout calls up in bursts, so ask any provider what a busy month cost a customer like you, and whether the minutes spent paging your technician are counted. Ask, too, how each call is rounded: our guide to [answering service prices and how each provider counts minutes](/blog/answering-service-cost) shows the same 65-second call billed as anything from 65 to 120 seconds, depending on the increment.

## When a locksmith answering service is the wrong fit

- **You want agents to diagnose locks or talk callers through opening one.** That belongs to your technicians.
- **Nobody is on call.** If no one will drive out tonight, a clear message and a morning callback list may be all you need.
- **You will not write down an ownership policy.** Agents need your rules for renters, absent owners and business doors; without them, every edge case becomes a page to you.

Landlords and property managers who cover tenant lockouts can see how those lines run on our [property management answering service](/services/answering-services/property-management); car lockouts that end up needing a tow are covered on the [towing answering service](/services/answering-services/towing) page, and calls about a garage door that will not lock or open are sorted on the [garage door answering service](/services/answering-services/garage-door) page. Or [tell us how many lockout calls you miss and when](/contact).

## Sources

- Callbrisk rates and pricing models: [callbrisk.com/pricing](/pricing), read 22 Dec 2026.
- California Business and Professions Code [§ 6980.55](${CA_6980_55}), read 22 Dec 2026.
- California Bureau of Security and Investigative Services, [Consumer guide to locksmith companies](${BSIS_GUIDE}), read 22 Dec 2026.
- Wisconsin Department of Agriculture, Trade and Consumer Protection, [Hiring a locksmith](${WI_DATCP}), read 22 Dec 2026.
- National Highway Traffic Safety Administration, [Child heatstroke prevention](${NHTSA_HEATSTROKE}), read 22 Dec 2026.
- Specialty Answering Service, [pricing](https://www.specialtyansweringservice.net/pricing/), read 22 Dec 2026.
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/), read 22 Dec 2026.
- PATLive, [pricing](https://www.patlive.com/pricing/), read 22 Dec 2026.
- Wakeman, [locksmith answering service](https://wakeman.ai/answering-service/locksmith), read 22 Dec 2026.
- LobbyStack, [pricing](https://lobbystack.com/pricing/), read 22 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Garage door (queue row 11, added 23 Dec 2026). eCFR, CPSC, DASMA, Overhead Door and price pages read 23 Dec 2026.
  // ---------------------------------------------------------------------------
  {
    slug: "garage-door",
    name: "Garage Door Answering Service",
    category: "cx",
    icon: "wrench",
    shortDescription:
      "Live agents separate cars shut in by broken springs and doors stuck open at night from opener and estimate calls, read your spring safety wording and page your on-call tech.",
    metaTitle: "Garage Door Answering Service for Stuck Doors",
    metaDescription:
      "Garage door answering service: agents flag cars trapped by a broken spring and doors stuck open at night, read your safety wording and page on-call techs.",
    primaryKeyword: "garage door answering service",
    secondaryKeywords: [
      "answering service for garage door companies",
      "garage door repair answering service",
      "after hours garage door answering service",
      "garage door dispatch service",
    ],
    h1: "Garage Door Answering Service for Broken Springs and Stuck Doors",
    heroSubtitle:
      "Callbrisk answers your garage door line when your technicians are up a ladder or home for the night: agents learn what the door is doing and whether a car is shut in, read your spring safety wording before anything else, page the on-call technician for the problems you list and schedule opener work, tune-ups and new door estimates into your next free slots. You pay per agent hour, at the rates we publish.",
    overviewTitle: "What does a garage door answering service do?",
    benefitsTitle: "Why door companies hand their phones to Callbrisk",
    processTitle: "How a garage door answering line is set up",
    guideTitle: "Garage door calls: emergencies, spring safety, intake and cost",
    intro: [
      "A garage door answering service staffs a garage door company's phone with live agents who pick up under the company's name, work out from the caller's description whether the door problem is an emergency under the owner's rules, read the owner's safety wording when a spring or cable has failed, page the on-call technician for the calls that qualify and schedule everything else. Callbrisk charges for it per agent hour, using the ranges published on our [pricing page](/pricing).",
      "Garage door calls are unusual because the dangerous part is often the one the caller wants to fix. A homeowner who heard a bang and now cannot open the door is tempted to lift it by hand, pull the release cord or tighten something above the door. The door industry's own checklist says a door with a broken spring should not be operated until the spring is replaced, and that springs, cables and brackets are work for a trained technician, so the first job on a broken-spring call is to stop the caller from touching the door, and only then to sort out when a technician can come.",
      "The second thing that sets a door line apart is that urgency comes from what the door is blocking, not from the repair itself. The same snapped spring is a morning booking for a retiree with a second car and a page right now for a nurse whose only car is shut in before a shift. A door stuck open overnight is a security call, not a comfort one. Agents ask those questions on every call, so your on-call technician is woken for the right reasons.",
    ],
    benefits: [
      {
        title: "Safety wording read before the booking",
        text: "On every spring, cable or off-track call, agents read your approved warning first: leave the door where it is, keep people and pets clear, and do not touch springs, cables or brackets.",
      },
      {
        title: "Shut-in cars and open doors paged by your rules",
        text: "Agents ask whether a vehicle is trapped and whether the door will close and lock, then page your on-call tech for the cases you mark urgent and log the rest for the first window.",
      },
      {
        title: "The truck leaves with the right parts",
        text: "Door type, width, spring type, opener brand and what the caller heard go into the job notes, so the technician can load springs, cables or an opener before driving out.",
      },
      {
        title: "Estimates booked while the caller is interested",
        text: "New door and opener enquiries get a measured-estimate appointment where access to your calendar is provided, or a callback with the size and style already noted.",
      },
      {
        title: "Your fee sheet, nothing improvised",
        text: "If you allow it, agents read your service-call fee and any after-hours charge from your sheet. They never price a spring, a door or an opener on their own.",
      },
    ],
    included: [
      "Calls answered under your company name, with intake questions written around your door and opener work",
      "Your spring and cable safety wording, read on every broken-spring, cable or off-track call",
      "Vehicle-trapped and door-will-not-close questions on every repair call, with your paging rules",
      "Callers reporting an injury or someone caught under the door told to call 911 first, then your on-call technician paged",
      "Door, spring and opener details captured for the technician's truck",
      "Pages to the on-call technician, then a backup, then the owner, each with a logged time",
      "Repair visits, tune-ups and measured estimates scheduled in your calendar if you give access, otherwise listed for a callback",
      "Recorded calls plus a morning summary of pages, bookings and safety warnings given",
    ],
    process: [
      {
        title: "Write your urgent list",
        text: "We record which door problems page a technician tonight, which wait for the first window, which you refer elsewhere, and the safety wording you want read for springs, cables and doors off their tracks.",
      },
      {
        title: "Load rosters, areas and prices",
        text: "On-call technicians by area, who handles commercial rolling doors, the towns and gated communities you cover, and your service-call and after-hours fees if you allow agents to read them.",
      },
      {
        title: "Test the hard calls",
        text: "A broken spring with a car inside at 6 a.m., a door stuck open at midnight, a caller who wants to lift the door by hand and a door that came down on a parked car are run as practice calls before your number is forwarded.",
      },
      {
        title: "Tune it after launch",
        text: "Together we listen back to early calls, compare every page with your urgent list and trim intake questions your technicians never use.",
      },
    ],
    metrics: [
      "Urgent calls paged, and minutes from answer to page",
      "Share of pages the first technician on the rota accepts",
      "Calls where the safety wording was read (QA audited)",
      "Calls by problem type and hour",
      "Repair visits and estimates booked or logged for callback",
      "Calls referred elsewhere under your rules, with the reason",
    ],
    relatedIndustries: ["home-services"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/locksmith"],
    faqs: [
      {
        q: "How much does a garage door answering service cost?",
        a: `${PRICE_LINE("a garage door line")} Garage door answering plans we read on 23 December 2026 run from pay-per-call AI at $0.50 a call plus $0.89 a minute, through $99 to $299 AI plans, to live receptionists at $1.60–$2.85 a minute or $8.50–$11.50 a call beyond a bundle; the guide on this page prices an ordinary month and a busy one on each.`,
      },
      {
        q: "What do agents tell a caller whose garage door spring has broken?",
        a: "They read your approved wording, which usually follows the door industry's own warning: do not open or close the door, by hand or with the opener, until the spring is replaced; keep people, children and pets away from the door; and do not try to remove, adjust or repair springs, cables or brackets. Then they collect the details and book or page by your rules.",
      },
      {
        q: "Can agents help a caller get their car out?",
        a: "No. With a broken spring the door is carrying weight the spring no longer holds, so agents never coach anyone to lift it or to pull the release cord. They find out when the caller needs the car, page your on-call technician if your rules treat a shut-in car as urgent, and give the caller the time your technician gives.",
      },
      {
        q: "Is a garage door stuck open at night an emergency?",
        a: "That is your call, and many companies make it a page. Agents ask whether the door will close at all, whether the garage leads into the house and whether anything valuable is inside, then follow your rule: page now, offer the first morning window, or both. Agents never suggest a fix for the door.",
      },
      {
        q: "What if the door closed on someone or will not reverse?",
        a: "If a person is hurt or caught, agents tell the caller to call 911 at once, using your wording, and then page your technician. If nobody is hurt but the door does not reverse when something is in its path, agents tell the caller to stop using the opener until a technician has checked it, which matches the Consumer Product Safety Commission's advice, and book the visit as a safety repair.",
      },
    ],
    guide: `## Garage door calls by what the door is doing

Most garage door calls describe a symptom, not a part. Agents sort by what the caller can see and what the door is blocking. Treat it as a draft that your own rules replace.

| What the caller reports | Questions the agent asks | Usually goes to | Safety wording read? |
|---|---|---|---|
| Someone hurt by the door, or caught under it | Is the person still caught, is anyone with them, address | 911 first, in your wording; then an emergency page to the on-call technician | Yes, your 911 wording |
| Loud bang, door will not open, car inside | When the car is needed, is there another way to get where they are going, door position | Page on-call if your rules treat a shut-in car as urgent; otherwise first morning window | Yes, spring wording |
| Door stuck open and will not close at night | Does the garage connect to the house, can the inside door be locked, what is in the garage | Your rule: page now, or first window with the caller told what the technician will check | Yes, if a spring or cable is mentioned |
| Door hanging crooked, off its track or a cable dangling | Door position, is anything under it, is a car parked partly inside | Page on-call or first window by your rule | Yes, keep clear and do not move the door |
| Door came down on a parked car | Is anyone hurt, is the car stuck, is the door still on its tracks | Page on-call; caller told not to move the car or door until the technician says so, by your wording | Yes |
| Door closes, touches something and does not go back up | Has anyone been hurt, how old is the opener, does it happen every time | Safety repair booked as soon as your rules allow; caller told to stop using the opener | Yes, stop using the opener |
| Opener hums or clicks but the door does not move | Did the caller hear a bang earlier, are springs visible and in one piece | Booked; paged only if a car is shut in | Yes, if a spring may be broken |
| Remote or keypad stopped working, door works from the wall button | Opener brand, when it started | Booked for the next opening, or your callback list | No |
| Commercial rolling or sectional door will not open or close | Business name and address, door type, opening or closing time, is the building secure | Page commercial on-call by account rules | Yes, if a spring or cable is mentioned |
| Tune-up, noisy door, new door or new opener | Address, door size and style, opener age, preferred times | Booked as a visit or measured estimate where access is provided | No |
| Customer checking on a booked visit | Name or address on the booking | Arrival time as given by your dispatcher or technician; agents do not estimate | n/a |

## What the door industry tells callers about broken springs

The springs that counterbalance a garage door are under heavy tension whether the door is open or closed, which is why the safety wording agents read comes from the door makers themselves rather than from the agent's own judgment.

- The Door & Access Systems Manufacturers Association's [inspection checklist for sectional doors](${DASMA_TDS167}) says that if a spring is broken, the door should not be operated until the spring is replaced, and that springs, cables, brackets and their mounting surfaces should not be removed, repaired or adjusted except by a trained door systems technician.
- [Overhead Door's safety page](${OVERHEAD_SAFETY}) tells owners not to attempt to repair cables or springs, because they are under high tension and need special tools.
- The [Consumer Product Safety Commission's garage door safety alert](${CPSC_PUB523}) explains why a damaged door is dangerous to stand near: a door that is badly out of balance can crash to the floor and strike someone beneath it, and doors that bind or stick should be serviced by a professional.

On the phone that becomes four short instructions, read in your words: leave the door where it is; do not use the opener or the release cord to move it; keep children, pets and cars clear of the doorway; and wait for the technician. Agents do not diagnose which spring has failed or whether the door is safe to use, and they never describe how to wind, unwind or replace a spring.

## Doors that will not reverse

Reversal failures are less dramatic than a snapped spring, but they are the problem the federal rule was written for. Under [16 CFR Part 1211](${ECFR_1211}), residential garage door openers made for sale in the United States on or after 1 January 1993 must start reversing a closing door within 2 seconds of contact with an obstruction, and must also have a second safeguard: a connection for a photo eye or edge sensor, a built-in secondary device, or a wall control that has to be held down for the door to close. The CPSC's alert tells owners to test the reverse with a 2x4 laid in the door's path, and if the door does not reverse, to disengage the opener until it is adjusted, repaired or replaced.

That shapes three things on a door line. A caller who says the door "touched the car and kept going" is booked as a safety repair, not a routine one, and told to stop using the opener until your technician has looked at it. A caller with an opener they believe predates 1993 is noted as a replacement estimate lead, because the opener may lack the protection the rule now requires, though only your technician can confirm that. And a caller whose door reverses before it reaches the floor every time is booked for a visit; agents do not guess at the cause or suggest a fix, which is your technician's job.

## What goes into the job notes

Garage door work depends on parts, so the notes matter more than on most answering lines. Every booking or page carries the same fields:

- **Problem in the caller's words:** what they saw or heard, and when
- **Door position now:** closed, open, partly open, crooked or off its track
- **Vehicle shut in:** yes or no, and when the caller needs it
- **Door:** residential or commercial; single or double width; sectional, one-piece or rolling; material if known
- **Springs, if the caller can see them:** above the door on a bar (torsion) or along the side tracks (extension), and whether one looks broken
- **Opener:** brand, rough age, and whether the wall button still works
- **Access:** gate or community code, side door, where the technician should park
- **Safety wording read:** yes or no, and any warning the caller ignored
- **Callback number** and the earliest and latest time that works

For a new door or opener estimate, agents add the opening's width and height if the caller has measured, the style or color they have in mind, whether the old opener stays and whether photos can be sent to your office.

## Sample call: a broken spring at 6:40 a.m.

1. The agent picks up with your company greeting and asks what the door is doing.
2. Caller: there was a loud bang last night, and now the door will not open; the car is inside and the caller starts work at 8:30.
3. Agent asks whether anyone is hurt or under the door. No one is.
4. Agent reads your spring wording: leave the door closed, do not pull the release cord or try to lift it, keep the children out of the garage.
5. Agent records the address, a double sectional door, a torsion bar above the door that "looks split", and a five-year-old opener.
6. Your rules page a technician for a shut-in car before 9 a.m., so the agent pages: "broken spring suspected, car inside, needed by 8:30, safety wording read".
7. The technician accepts and gives 7:45. If you allow it, the agent reads your service-call fee and your wording that the repair price is confirmed on site.
8. The caller hears the arrival time, and the morning summary records it as "spring, car trapped, paged, accepted, wording read".

## How pricing works for a garage door line

${PRICE_LINE("a garage door line")} The [after-hours page](/services/after-hours-overflow) lists everything a proposal covers.

Other services publish these prices (read 23 December 2026). The three AI services listed have pages written for garage door companies; the live services price all trades alike.

| Provider | Who answers | Published price | Counting rule as published |
|---|---|---|---|
| AnswerFirst | Live agents | $30 a month plus $1.60–$1.95 a minute, the rate falling with usage | One-second billing; no extra fee for nights, weekends or holidays |
| Moneypenny | Live agents | 50 minutes $165 (then $2.85); 100 minutes $265 (then $2.65); 250 minutes $555 (then $2.39); 500 minutes $985 (then $2.09) | Up to 180 seconds of wrap-up added, rounded up to the next 30 seconds; spam counts |
| Smith.ai | Live agents | 30 calls $300 (then $11.50); 90 calls $810 (then $10.50); 300 calls $2,100 (then $8.50) | Per call; spam not charged on lines that pass caller ID |
| Wakeman | AI | 250 minutes for $99 a month (then 45¢ a minute); 750 minutes for $249 (then 35¢) | Each call rounded up to the next whole minute; spam never billed |
| Callbook | AI | $149 a month for 300 minutes, then $0.40 a minute; $299 for 750 minutes, then $0.40 | Each call rounded up to the next whole minute |
| AlloEva | AI | No monthly fee; $0.50 per call answered plus $0.89 a minute, capped at $4.95 a call | Billed per second; robocalls, silent calls and hang-ups free |

As arithmetic only, using those prices and the lowest-cost plan each provider offers at that volume, with two-and-a-half-minute calls because door, spring and opener questions take time, billed as 3 minutes where a provider rounds each call up to the whole minute (taxes, wrap-up time and add-ons excluded; AnswerFirst shown at both ends of its rate band):

| Month | Calls | Minutes | AnswerFirst | Moneypenny | Smith.ai | Wakeman | Callbook | AlloEva |
|---|---|---|---|---|---|---|---|---|
| Ordinary: 100 calls | 100 | 250 | $430.00–$517.50 | $555.00 | $915.00 | $121.50 | $149.00 | $272.50 |
| Busy: 260 calls | 260 | 650 | $1,070.00–$1,297.50 | $1,298.50 | $2,100.00 | $259.50 | $311.00 | $708.50 |

How the busy month is built: Moneypenny's 500-minute plan plus 150 minutes at $2.09; Smith.ai's 300-call plan covers 260 calls; Wakeman and Callbook bill 260 calls as 780 rounded minutes, so Wakeman is its $249 plan plus 30 minutes at 35¢ and Callbook its $299 plan plus 30 minutes at $0.40; AlloEva 260 × ($0.50 + 2.5 × $0.89). In the ordinary month Smith.ai is the 90-call plan plus 10 calls at $10.50, Wakeman bills 300 rounded minutes ($99 plus 50 minutes at 45¢), and Callbook's 300 rounded minutes fit its $149 plan. Ask any provider whether time spent paging your technician or reading safety wording is counted, and what a month with a run of spring failures cost a customer like you.

## When this service does not suit a door company

- **You expect agents to guide repairs.** Spring, cable and track work belongs to your technicians, and agents will not coach it.
- **No technician takes night calls.** Then a message, the safety warning and an early-morning callback list cover most of what an answering line would.
- **You sell doors but do not service them.** If most calls are showroom questions, a sales line with estimate booking fits better than an emergency triage script.

Companies that also open locked homes and cars can compare the ownership checks on the [locksmith answering service](/services/answering-services/locksmith); property managers who get door calls from tenants can see how those are triaged in [tenant call handling for property managers](/services/answering-services/property-management). To price your own line, [send us your missed-call count and the hours those calls land in](/contact).

## Sources

- Callbrisk hourly ranges: [callbrisk.com/pricing](/pricing), read 23 Dec 2026.
- Electronic Code of Federal Regulations, [16 CFR Part 1211, Safety Standard for Automatic Residential Garage Door Operators](${ECFR_1211}) (§ 1211.1 effective date, § 1211.6 entrapment protection, § 1211.7 reversal within 2 seconds), read 23 Dec 2026.
- U.S. Consumer Product Safety Commission, [Safety Alert: Non-Reversing Automatic Garage Door Openers Are a Hazard (Pub. 523)](${CPSC_PUB523}), read 23 Dec 2026.
- Door & Access Systems Manufacturers Association, [Technical Data Sheet #167: Residential Sectional Garage Door and Electric Operator Checklist](${DASMA_TDS167}), read 23 Dec 2026.
- Overhead Door, [Garage door safety information](${OVERHEAD_SAFETY}), read 23 Dec 2026.
- AnswerFirst, [pricing](https://answerfirst.com/pricing/), read 23 Dec 2026.
- Moneypenny, [US pricing](https://www.moneypenny.com/us/pricing), read 23 Dec 2026.
- Smith.ai, [pricing](https://smith.ai/pricing), read 23 Dec 2026.
- Wakeman, [garage door answering service](https://wakeman.ai/answering-service/garage-door) and [pricing](https://wakeman.ai/pricing) (per-call rounding), read 23 Dec 2026.
- Callbook, [garage door answering service](https://getcallbook.com/industries/garage-door) and [pricing](https://getcallbook.com/pricing) (plans and per-call rounding), read 23 Dec 2026.
- AlloEva, [answering service for garage door companies](https://alloeva.com/en/for/garage-doors), read 23 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Snow removal (queue row 19, added 24 Dec 2026). NYC DSNY, Mass.gov (MEMA/DFS/OPSI), CDC, ESFI and price pages read 24 Dec 2026.
  // ---------------------------------------------------------------------------
  {
    slug: "snow-removal",
    name: "Snow Removal Answering Service",
    category: "cx",
    icon: "snowflake",
    shortDescription:
      "Live agents sort storm-day calls by contract tier, log every lot and driveway with its trigger and deadline, route slip-and-fall reports to the owner and read 911 wording when lives are at risk.",
    metaTitle: "Snow Removal Answering Service for Storm Days",
    metaDescription:
      "Snow removal answering service: agents sort storm calls by contract tier, log each site's trigger and deadline and route slip-and-fall reports to the owner.",
    primaryKeyword: "snow removal answering service",
    secondaryKeywords: [
      "snow plow answering service",
      "snow removal dispatch",
      "answering service for snow plowing companies",
      "snow and ice management answering service",
    ],
    h1: "Snow Removal Answering Service for Storm Surges and Contract Accounts",
    heroSubtitle:
      "Callbrisk answers your snow line while every driver is out pushing: agents find out whether the caller holds a seasonal contract, a per-push account or nothing at all, log the site with its trigger depth and opening deadline, route injury and damage reports to you by your rules and keep one-time requests in a separate queue. You pay per agent hour, at the rates we publish.",
    overviewTitle: "What does a snow removal answering service do?",
    benefitsTitle: "Why plow and salting contractors hand the phones to Callbrisk",
    processTitle: "How a snow removal answering line is set up",
    guideTitle: "Snow removal calls: contract tiers, incidents, site notes and storm-week cost",
    intro: [
      "A snow removal answering service puts live agents on a plowing and salting company's line. They answer in the company's name, check whether the caller is a contract customer, record the property with its scope and the deadline the customer is working to, hand storm-day requests to the route list in the order the owner sets, and pass injury and damage reports straight to the owner. Callbrisk bills for it per agent hour, at the ranges on our [pricing page](/pricing).",
      "Snow work runs on a calendar unlike most trades. For weeks the phone barely rings, then a storm lands overnight and every commercial account, homeowner and property manager calls in the same few hours, most of them asking a version of the same question: when will my lot be done? The owner is driving a truck at that moment, not sitting at a desk, so the line has to sort callers by what they are owed under their contract without promising arrival times nobody has given.",
      "The other job is paperwork. Snow contractors live with slip-and-fall reports and damage claims: a tenant who fell on a walk, a plow that clipped a mailbox or a curb. Those calls go to the owner with the facts recorded in the caller's own words, and agents say nothing about fault, coverage or what happens next. When a caller describes someone hurt, a roof that is sagging or a power line on the ground, agents give 911 instructions first.",
    ],
    benefits: [
      {
        title: "Contract customers ahead of the queue",
        text: "Agents ask for the account name or service address first, match it to your customer list and route seasonal, per-push and one-time callers the way your tiers say.",
      },
      {
        title: "A site list your drivers can work from",
        text: "Every storm call is logged with the address, what is being cleared, the trigger written in the contract and any opening time, so routes can be re-sequenced instead of callbacks returned.",
      },
      {
        title: "Incident reports kept clean",
        text: "Falls and damage reports reach you with the date, time, spot and conditions as the caller describes them. Agents do not apologize for, explain or discuss liability.",
      },
      {
        title: "Status answers only from your dispatcher",
        text: "Callers asking when the plow will come hear the window your dispatcher has given, or that their site is on today's list. Agents never guess at a time.",
      },
      {
        title: "One-time requests handled by your rule",
        text: "Non-contract callers can be waitlisted, quoted from your price sheet, booked for after the storm or politely declined, as you decide before the season starts.",
      },
    ],
    included: [
      "Calls answered under your company name, with intake written around contract tiers and service scope",
      "Customer list checks by account name or address, so contract callers are recognized on the first question",
      "Site notes with scope, size, trigger depth and deadline for every storm-day request",
      "Callers reporting an injury, a sagging roof or a downed power line given 911 instructions first, then you paged",
      "Slip-and-fall and property damage reports routed to the owner with the caller's account recorded word for word",
      "Pages to the crew lead, then a backup, then the owner, each with a logged time",
      "Pre-season site visits and contract quotes booked in your calendar where access is provided, otherwise listed for a callback",
      "Recorded calls plus a summary after each storm of requests, incidents, pages and waitlisted callers",
    ],
    process: [
      {
        title: "Write your tiers and storm rules",
        text: "We record who counts as seasonal, per-push and one-time, the order each tier is served, which calls page someone mid-storm and what agents say about one-time work while snow is falling.",
      },
      {
        title: "Load your customer and site list",
        text: "Account names, service addresses, scope per site, the trigger depth and deadlines in each contract, gate codes and the crew lead for each route, refreshed before the season and whenever accounts change.",
      },
      {
        title: "Rehearse the bad nights",
        text: "A clinic lot that must be open by 7 a.m., a tenant who slipped on a walk, a caller sitting in a car buried to the tailpipe and a homeowner with no contract who wants to be first are run as practice calls before your number is forwarded.",
      },
      {
        title: "Review after the first storm",
        text: "We listen back to the first storm's calls with you, compare each page with your rules and cut questions your drivers never needed.",
      },
    ],
    metrics: [
      "Storm-day calls by tier and hour",
      "Minutes from answer to page on incident and life-safety calls",
      "Site notes completed with scope, trigger and deadline (QA audited)",
      "Incident reports routed to the owner, with time sent",
      "One-time callers waitlisted, quoted or declined under your rules",
      "Pre-season visits and contract quotes booked or logged for callback",
    ],
    relatedIndustries: ["home-services"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/roofing"],
    faqs: [
      {
        q: "How much does a snow removal answering service cost?",
        a: `${PRICE_LINE("a snow removal line")} Plans we read on 24 December 2026 run from AI services at $29–$499 a month to live receptionists at $44 a month plus $1.54 a minute, or $300 for 30 calls; the guide on this page prices a quiet month and a month with one storm week on each.`,
      },
      {
        q: "What happens when a caller says someone slipped on a lot we cleared?",
        a: "If anyone is hurt and needs help, agents tell the caller to call 911 first. Then they take the report: who called, the date and time, the exact spot, what the caller says happened and the conditions they describe. The report goes to you, by page or in the morning, under your rule. Agents do not comment on fault, insurance or whether the area had been treated.",
      },
      {
        q: "Can agents tell customers when the plow will arrive?",
        a: "Only what your dispatcher or driver has said. During a storm, agents can confirm that a site is on the day's list and pass along a window if one has been given. They do not estimate times, and requests to move up the list go to whoever you name.",
      },
      {
        q: "Will agents take one-time requests from people without a contract?",
        a: "That is your decision before the season starts. Common choices are a waitlist served after contract sites, a quote read from your price sheet, a booking for the day after the storm, or a polite no while snow is falling. Agents follow the rule you set.",
      },
      {
        q: "Do agents know each customer's trigger depth?",
        a: "Only if you give it to us. Many contracts name the snowfall depth that starts a visit. If your customer list includes that trigger, agents record it on each storm call so the request and the contract line up; if not, agents note the depth the caller reports and leave the decision to you.",
      },
    ],
    guide: `## Snow removal calls by caller type

On a storm day the first question is who is calling and what they are owed. This is a starting table; your own tiers and rules replace it.

| Caller | What the agent asks | Usually goes to | Instruction read first? |
|---|---|---|---|
| Anyone reporting a person hurt after a fall, or someone who cannot get up | Exact location, whether someone is with the person | 911 first, in your wording; then an immediate page to the owner with an incident note | Yes, your 911 wording |
| A commercial tenant or manager reporting a sagging roof, cracking or popping sounds, or doors that pop open or stick | Is anyone still inside, which building, when it started | Leave the building and call 911 from outside; then page the owner | Yes, evacuation wording |
| A caller who sees a power line on the ground in a lot or driveway | Where the line is, whether anything or anyone is touching it | Stay at least 35 feet away and call 911; page the crew lead so no truck is sent near it | Yes, downed-line wording |
| Someone waiting in a running car that is buried in snow | Where the car is, whether anyone feels unwell | Told that snow blocking the tailpipe can let carbon monoxide build up inside; 911 if anyone feels ill; then logged | Yes, tailpipe wording |
| Seasonal contract customer: lot or walks not done yet | Account name or address, what is still uncleared, opening time | Logged to the route list in contract-tier order; paged only if your rules say a deadline is at risk | No |
| Property manager or HOA: salt needed before opening, re-push after drifting | Site, area affected, deadline | Crew lead paged by account rules, or logged for the next pass | No |
| Per-push or per-event customer asking for a visit | Address, depth on the ground, scope wanted | Logged and confirmed against your per-push terms | No |
| Homeowner with no contract during a storm | Address, driveway size, deadline | Your rule: waitlist, quote from your sheet, next-day booking or a polite no | No |
| Report of a fall with no injury needing care, or plow damage to a car, mailbox, curb or lawn | Date and time, exact spot, what happened in the caller's words, photos available | The owner, by page or in the morning under your rule; no comment on fault | No |
| Pre-season contract inquiry | Property type, size, scope, start date | Site visit or quote callback booked | No |
| Invoice or billing question | Account and invoice number | Office, next business day | No |

## Safety lines agents read

Agents read your approved wording, based on the public guidance below. They do not ask callers to inspect a roof, a line or any damage themselves.

- **Possible roof collapse.** Massachusetts' [roof collapse safety page](${MEMA_ROOF}), from its emergency management agency and fire and building safety offices, lists warning signs such as a sagging roof, creaking or popping sounds, and doors that pop open or are hard to open, and tells people who see them to leave the building immediately and call 911 from outside.
- **Downed power lines.** The Electrical Safety Foundation's [downed-line guidance](${ESFI_DOWNED}) says to assume every downed line is live, to keep at least 35 feet away and to call 911.
- **A car buried in snow.** The CDC's [winter storm safety message](${CDC_TAILPIPE}) warns that if snow blocks a tailpipe, carbon monoxide, which has no smell or color, can build up quickly inside the vehicle. Agents pass that warning to a caller sitting in a running car buried in snow and tell them to call 911 if anyone feels ill.

Agents do not tell callers whether a walk is safe to use, how to treat ice themselves or whether a roof needs clearing; those questions go to you.

## Deadlines callers will mention

Many commercial callers are working against an opening time; property owners in some cities are working against a sidewalk rule. New York City's Department of Sanitation, for example, publishes [these clearing timeframes](${NYC_DSNY}) for sidewalks:

| Snowfall ends | Sidewalk must be cleared |
|---|---|
| 7:00 a.m. to 4:59 p.m. | Within 4 hours |
| 5:00 p.m. to 8:59 p.m. | Within 14 hours |
| 9:00 p.m. to 6:59 a.m. | By 11:00 a.m. |

The same page sets fines of $100 for a first offense, $150 for a second and $250 after that, and says the cleared path must be at least four feet wide. Other cities set their own rules. Agents record the deadline the caller states and your rules decide the priority; they do not explain local law to callers.

## What goes into the site notes

Every storm-day request, page and booking carries the same fields, so a dispatcher can re-order routes from the list alone:

- **Account:** name on the contract, or "no contract"
- **Tier:** seasonal, per-push, per-event or one-time, as your list shows it
- **Service address** and property type: home, retail lot, office, clinic, apartment or HOA
- **Scope:** driveway, parking lot, sidewalks, stairs and ramps, salt or other de-icing
- **Size:** car spaces, driveway length or square footage, if the caller knows it
- **Trigger depth** from the contract, if you set one, and the depth the caller reports on the ground
- **Deadline:** opening time, shift change or a city sidewalk rule the caller mentions
- **Obstacles:** parked cars, gates and codes, fire hydrants, curbs or stakes to avoid
- **Callback number** and the best time to reach someone on site

For an incident report, agents add the date and time it happened, the exact spot, what the caller says happened, the conditions they describe, whether anyone was hurt, whether photos exist and whether the caller has already contacted anyone else about it.

## Sample call: a clinic lot at 5:10 a.m.

1. The agent answers with your greeting and asks for the account name or service address.
2. Caller: the office manager of a medical clinic on your seasonal list; about four inches fell overnight and the clinic opens at 7:00.
3. The agent finds the account, sees the contract trigger you loaded and notes that the reported depth is above it.
4. The agent records the scope (front lot, walkway, entrance ramp, salt), a staff car already parked in the lot and the 7:00 deadline.
5. Your rules page the crew lead when a seasonal site with a morning opening is not cleared two hours before it opens, so the agent pages: "clinic, seasonal, 4 in reported, opens 7:00, car in lot".
6. The crew lead replies with 6:15. The agent calls the manager back with that time and nothing more.
7. The manager adds that a patient slipped on the ramp yesterday afternoon. The agent asks whether anyone needs help now (no), takes the details in the manager's words and sends them to you as a separate incident report.
8. The storm summary records "seasonal site paged, accepted 6:15; incident report sent to owner".

## How pricing works for a snow removal line

${PRICE_LINE("a snow removal line")} The [after-hours page](/services/after-hours-overflow) lists everything a proposal covers.

Because Callbrisk bills handle time, a quiet week uses few billable hours and a storm week uses as many as its calls take. As arithmetic only, with 3.5-minute calls: an ordinary week of 25 calls is 87.5 handle minutes, or $36.46–$65.63 onshore; a storm week of 200 calls is 700 minutes (11.67 hours), or $291.67–$525.00 onshore, $93.33–$210.00 nearshore and $70.00–$163.33 offshore. On the month assumptions used in the comparison below, a quiet month is 350 handle minutes ($145.83–$262.50 onshore) and a month with one storm week is 962.5 minutes ($401.04–$721.88 onshore). Spam and wrong-number calls are not billed. Those figures come before any minimum, and how handle time is measured is set in your proposal.

Other services publish these prices (read 24 December 2026). Goodcall and Dialzara have pages written for snow removal companies; the others price every trade alike.

| Provider | Who answers | Published price | Counting rule as published | What a surge does to the plan |
|---|---|---|---|---|
| Specialty Answering Service | Live agents | Economy $44 a month plus $1.54 a minute; 100 minutes $159, 220 minutes $269 (then $1.44); 500 minutes $649 (then $1.34); 1,000 minutes $1,199 (then $1.29) | Billed by the second; patching $0.10 a minute | Month to month; plans can be adjusted or cancelled at any time |
| PATLive | Live agents | Pay as you go $49 plus $2.99 a minute; 200 minutes $349 (then $1.99); 300 minutes $479 (then $1.89); 500 minutes $759 (then $1.79); 1,000 minutes $1,499 (then $1.69); plus taxes and fees | Receptionist time on the call; notes and wrap-up not charged; rounding not stated | No contracts; upgrade or downgrade without fees |
| Smith.ai | Live agents | 30 calls $300 (then $11.50); 90 calls $810 (then $10.50); 300 calls $2,100 (then $8.50) | Per call; spam not charged on lines that pass caller ID | Extra calls billed at the plan's overage rate |
| Goodcall | AI | Starter $79 for 100 unique customers (then 79¢ each); Growth $129 for 500 (then 26¢); Scale $299 for 2,000 (then 15¢) | Per unique caller per month: the same number calling five times counts once; spam and wrong numbers not counted | Extra callers billed per customer |
| Dialzara | AI | Lite $29 for 60 minutes ($0.48 after); Pro $99 for 220 ($0.45); Plus $199 for 500 ($0.40); Elite $349 for 1,000 ($0.35) | Live talk time, tracked to the second, not rounded up | At zero minutes callers go to voicemail unless auto-recharge is on or minutes are bought |
| Wakeman | AI | $99 for 250 minutes (then 45¢ a minute); $249 for 750 minutes (then 35¢) | Each call rounded up to the next whole minute; spam never billed | Answering pauses at the monthly spending limit you set |
| Callbook | AI | $149 for 300 minutes (then $0.40); $299 for 750 (then $0.40); $499 for 1,500 (then $0.35) | Each call rounded up to the next whole minute | No contract; extra minutes at the plan's rate |

As arithmetic only: an ordinary week brings 25 calls and a storm week 200; every call lasts 3.5 minutes, billed as 4 where a provider rounds each call up to the whole minute; for Goodcall every call is counted as a different caller, the most it can be. A quiet month is four ordinary weeks (100 calls, 350 minutes); a storm month swaps one of them for a storm week (275 calls, 962.5 minutes). Taxes, patching and add-ons are excluded.

| Provider | Quiet month | Storm month, on the plan that fits it | Storm month, left on the quiet month's plan | What the storm week added, on the plan that fits |
|---|---|---|---|---|
| Specialty Answering Service | $456.20 | $1,199.00 | $1,338.20 | $742.80 |
| PATLive | $573.50 | $1,499.00 | $1,731.13 | $925.50 |
| Smith.ai | $915.00 | $2,100.00 | $2,752.50 | $1,185.00 |
| Goodcall | $79.00 | $129.00 | $217.25 | $50.00 |
| Dialzara | $157.50 | $349.00 | $433.13 | $191.50 |
| Wakeman | $166.50 | $371.50 | $481.50 | $205.00 |
| Callbook | $189.00 | $439.00 | $469.00 | $250.00 |

How the rows are built: Specialty Answering Service is the 220-minute plan in a quiet month ($269 + 130 × $1.44) and the 1,000-minute plan in a storm month; left on 220 minutes, the storm month is $269 + 742.5 × $1.44. PATLive is the 300-minute plan plus 50 minutes at $1.89, then the 1,000-minute plan; left on 300 minutes it is $479 + 662.5 × $1.89. Smith.ai is the 90-call plan plus 10 calls at $10.50, then the 300-call plan; left on 90 calls it is $810 + 185 × $10.50. Goodcall's Starter covers 100 callers; 275 callers fit Growth, or cost $79 + 175 × 79¢ on Starter. Dialzara is Pro plus 130 minutes at $0.45, then Elite; left on Pro it is $99 + 742.5 × $0.45. Wakeman bills 400 and 1,100 rounded minutes: $99 + 150 × 45¢, then $249 + 350 × 35¢, or $99 + 850 × 45¢ left on the smaller plan. Callbook bills the same rounded minutes: $149 + 100 × $0.40, then $299 + 350 × $0.40, or $149 + 800 × $0.40 left on Solo.

The third column is the one to ask about. Storms are not booked in advance, so a bundle chosen for an ordinary month meets the storm at overage rates, and two of the AI plans stop answering at a limit unless you have planned for it. Ask any provider what happens to calls when an allowance runs out mid-storm, and what a storm week cost a customer like you. Storm calls also come at night and on weekends, and heavy traffic brings hang-ups and wrong numbers with it, so ask about those too. Our cost guide compares [which answering services add a night or holiday surcharge, or count spam and wrong numbers](/blog/answering-service-cost#how-do-answering-services-count-minutes-and-calls) across eleven providers, from their pricing pages as read on 23 December 2026.

## When this service does not suit a snow contractor

- **You want agents to decide whether a site needs a visit.** Trigger calls and route order belong to you and your dispatcher; agents record what callers report.
- **Every account is on a fixed route with no callers.** If customers rarely phone during storms, a voicemail greeting and a morning callback list may be enough.
- **You want incidents argued on the phone.** Agents take reports and pass them on; responding to a claim is your job and your insurer's.

Contractors who also handle roofs after heavy snow can see how leak and storm-damage calls are sorted on the [roofing answering service](/services/answering-services/roofing) page, and property managers who send winter calls your way can compare [tenant call handling for property managers](/services/answering-services/property-management). To price your own line, [send us last winter's call count and the storm days it came from](/contact).

## Sources

- Callbrisk hourly ranges: [callbrisk.com/pricing](/pricing), read 24 Dec 2026.
- New York City Department of Sanitation, [Snow and ice removal laws](${NYC_DSNY}) (sidewalk timeframes, four-foot path, fines), read 24 Dec 2026.
- Commonwealth of Massachusetts (Office of Public Safety and Inspections, Department of Fire Services and Massachusetts Emergency Management Agency), [Roof collapse and snow removal safety information](${MEMA_ROOF}), read 24 Dec 2026.
- Electrical Safety Foundation, [Downed power line safety](${ESFI_DOWNED}), read 24 Dec 2026.
- Centers for Disease Control and Prevention, [Clear snow from tailpipes](${CDC_TAILPIPE}), read 24 Dec 2026.
- Specialty Answering Service, [pricing](https://www.specialtyansweringservice.net/pricing/), read 24 Dec 2026.
- PATLive, [pricing](https://www.patlive.com/pricing/), read 24 Dec 2026.
- Smith.ai, [pricing](https://smith.ai/pricing), read 24 Dec 2026.
- Goodcall, [ice and snow removal answering service](https://www.goodcall.com/answering-services/ice-and-snow-removal) and [pricing](https://www.goodcall.com/pricing), read 24 Dec 2026.
- Dialzara, [AI answering service for snow removal companies](https://dialzara.com/industries/snow-removal) and [pricing](https://dialzara.com/pricing) (minute tracking and what happens at zero minutes), read 24 Dec 2026.
- Wakeman, [pricing](https://wakeman.ai/pricing) (per-call rounding and the monthly limit), read 24 Dec 2026.
- Callbook, [pricing](https://getcallbook.com/pricing) (plans and per-call rounding), read 24 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Appliance repair (queue row 20, added 25 Dec 2026). PHMSA, FDA, CDC, 16 CFR 700, GE Appliances, Whirlpool and price pages read 25 Dec 2026.
  // ---------------------------------------------------------------------------
  {
    slug: "appliance-repair",
    name: "Appliance Repair Answering Service",
    category: "cx",
    icon: "wrench",
    shortDescription:
      "Live agents take the model and serial number, sort warranty, service-contract and paying callers by your rules, give gas and leak instructions first and book diagnostic visits.",
    metaTitle: "Appliance Repair Answering Service for Shops",
    metaDescription:
      "Appliance repair answering service: agents capture model and serial numbers, sort warranty from paid calls, read gas and leak wording and book visits.",
    primaryKeyword: "appliance repair answering service",
    secondaryKeywords: [
      "answering service for appliance repair",
      "appliance repair call answering",
      "after hours appliance repair answering service",
      "appliance repair dispatch service",
    ],
    h1: "Appliance Repair Answering Service for Warranty, Leak and Same-Day Calls",
    heroSubtitle:
      "Callbrisk answers your appliance repair line while your technicians are behind a range or under a dishwasher: agents find out what the appliance is doing, take the brand, model and serial number, learn who is paying for the repair, read your gas and water-leak wording when it applies, and book the diagnostic visit or page your on-call tech by your rules. You pay per agent hour, at the rates we publish.",
    overviewTitle: "What does an appliance repair answering service do?",
    benefitsTitle: "Why appliance repair shops hand the phones to Callbrisk",
    processTitle: "How an appliance repair answering line is set up",
    guideTitle: "Appliance repair calls: safety lines, model numbers, warranty routing and cost",
    intro: [
      "An appliance repair answering service puts live agents on a repair company's phone line. They answer in the company's name, record the brand, model and serial number and what the appliance is doing, find out whether a manufacturer's warranty, a separately bought service plan or the customer is paying, and then book a diagnostic visit or page the on-call technician under the owner's rules. Callbrisk bills for it per agent hour, at the ranges on our [pricing page](/pricing).",
      "Two things make an appliance line different from most trade lines. The first is the part number problem: a technician who arrives without the right board, pump or igniter makes a second trip, and the model number that decides which part to load is printed on a tag the caller has usually never looked at. Agents tell callers where that tag tends to be and wait while they read it out.",
      "The second is the payer. The same washer that will not drain can be a manufacturer's warranty job, a dispatch from a home warranty company with its own claim number and service fee, a service contract the customer bought at the store, or a paid visit at your diagnostic fee. Each has its own paperwork and some you may not take at all, so agents ask before booking, never after.",
    ],
    benefits: [
      {
        title: "The model and serial number on every ticket",
        text: "Agents ask for the brand, model and serial number, tell callers where the tag usually sits on that kind of appliance, and note any error code shown on the display.",
      },
      {
        title: "Warranty and paid calls kept apart",
        text: "Every caller is asked who is paying. Manufacturer warranty, service-contract, home-warranty and paying customers are booked, referred or declined by the list you give us.",
      },
      {
        title: "Gas and leak wording read first",
        text: "A caller who smells gas is told to leave and call 911 from outside before anything else. A leaking washer or dishwasher gets your shut-off wording before the booking questions.",
      },
      {
        title: "Same-day requests sorted by your rules",
        text: "A refrigerator that has stopped cooling, a leak that will not stop and an oven that died before a family meal are flagged the way you choose; routine repairs fill your next open slots.",
      },
      {
        title: "Your fees only, never a repair quote",
        text: "If you allow it, agents read your diagnostic or service-call fee from your sheet. They do not guess what a repair will cost or whether replacing the appliance makes more sense.",
      },
    ],
    included: [
      "Calls answered under your company name, with intake written around the appliances and brands you service",
      "Brand, model number, serial number, error code and symptom captured on every repair call",
      "Payer questions on every call: manufacturer warranty, service contract or home warranty claim, or paying customer",
      "Gas-smell callers told to leave and call 911 from outside first; leak callers given your shut-off wording",
      "Same-day and on-call rules applied to refrigeration failures, active leaks and the cases you mark urgent",
      "Pages to the on-call technician, then a backup, then the owner, each with a logged time",
      "Diagnostic visits booked in your calendar if you give access, otherwise listed for a callback",
      "Recorded calls plus a morning summary of bookings, pages, warranty claims and safety wording given",
    ],
    process: [
      {
        title: "Write your payer and brand list",
        text: "We record which brands you service, which manufacturers and home warranty companies you take work from, which you decline, your diagnostic fee and what agents say to each kind of caller.",
      },
      {
        title: "Set the urgent list and safety wording",
        text: "You decide which failures page a technician, which get a same-day slot and which wait, and approve the wording agents read for gas smells, leaks and smoke.",
      },
      {
        title: "Rehearse the awkward calls",
        text: "A caller who cannot find the model tag, a home warranty dispatch with a claim number, a dishwasher leaking onto a wood floor and a gas range that smells wrong are run as practice calls before your number is forwarded.",
      },
      {
        title: "Tune it after launch",
        text: "Together we listen back to early calls, check that tickets carried the right model numbers and drop intake questions your technicians never use.",
      },
    ],
    metrics: [
      "Repair calls by appliance type, payer and hour",
      "Tickets with a model and serial number captured (QA audited)",
      "Calls where gas or leak wording was read",
      "Urgent calls paged, and minutes from answer to page",
      "Diagnostic visits booked or logged for callback",
      "Warranty and service-plan callers referred elsewhere under your rules, with the reason",
    ],
    relatedIndustries: ["home-services"],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/plumbing"],
    faqs: [
      {
        q: "How much does an appliance repair answering service cost?",
        a: `${PRICE_LINE("an appliance repair line")} Plans we read on 25 December 2026 work out at $94.80–$383 a month on AI services and $556.60–$2,100 on live services for the two months priced on this page; the guide below prices an ordinary month and a busy one on each.`,
      },
      {
        q: "What do agents tell a caller who smells gas near a range or dryer?",
        a: "To leave the home on foot without flipping light switches, pulling plugs or starting a car, and to call 911 from outside, then the gas utility. Leaving on foot, avoiding sparks and calling 911 from a safe place follow the federal pipeline safety agency's guidance. Agents then log the call and page you by your rules. They do not book a visit to look at the appliance until the caller is safe.",
      },
      {
        q: "Can agents tell a caller whether their warranty covers the repair?",
        a: "No. Agents record who the caller believes is paying, the brand, the purchase date and any claim or contract number, then book, refer or decline by your list. Whether a repair is covered is for the manufacturer or the plan company to decide.",
      },
      {
        q: "What if the caller cannot find the model number?",
        a: "Agents tell them where the tag usually is for that type of appliance, such as inside the door frame on many washers and dryers or on the tub frame of a dishwasher, and wait while they look. If the tag cannot be found, the ticket says so, with the brand and rough age, so your technician knows before driving out.",
      },
      {
        q: "Do agents book home warranty company dispatches?",
        a: "Only for the companies you tell us you work with. Agents record the company, the claim or work-order number and any service fee the caller says they owe under the plan, and send the rest to your office.",
      },
    ],
    guide: `## Appliance repair calls by what the caller reports

Most callers describe a symptom, not a fault. Agents sort calls by what the appliance is doing and whether anyone or anything is at risk. This is a starting table; your own rules replace it.

| What the caller reports | What the agent asks | Usually goes to | Wording read first? |
|---|---|---|---|
| A gas smell near a range, cooktop, oven or gas dryer | Nothing beyond the address, once the caller is outside | Leave on foot and call 911 from outside, then the gas company; then a page or log to you by your rule | Yes, gas wording |
| Smoke, flames or sparks from an appliance | Is anyone hurt, is there a fire | 911 first, in your wording; then a page to the owner | Yes, your 911 wording |
| Washer or dishwasher leaking and not stopping | Where the water is, whether it is near outlets or cords, whether the supply valve can be reached | Shut-off wording, then a page or same-day slot by your rule | Yes, shut-off and standing-water wording |
| Refrigerator or freezer stopped cooling | How long ago, is the light on, is the freezer still cold, brand and model | Same-day request or page by your rule | Yes, keep the doors closed |
| Oven or range will not heat (no gas smell) | Gas or electric, error code, any event the caller is cooking for | Next opening, or same day by your rule | No |
| Washer will not drain or spin; dryer runs but will not heat | Brand, model, error code, gas or electric dryer | Booked diagnostic | No |
| Home warranty company dispatch | Warranty company, claim or work-order number, service fee owed | Booked if you take that company; otherwise referred back by your wording | No |
| Caller with a manufacturer's warranty | Brand, model, serial, purchase date, where bought | Booked or referred, by the brands you are authorized for | No |
| Parts status on an open job | Name, address or work-order number | The status your office has entered; agents do not estimate arrival dates | No |
| Repair-or-replace question | Brand and rough age | Diagnostic booked; agents give no repair-or-replace advice | No |

## Safety lines agents read

Agents read your approved wording, based on the public guidance below. They do not ask callers to inspect wiring, gas lines or the inside of an appliance.

- **Gas smell.** The federal Pipeline and Hazardous Materials Safety Administration's [leak guidance](${PHMSA_GAS}) tells people to leave the area on foot, not to operate electrical switches, pull plugs or start vehicles, and to call 911 from a safe place, then notify the pipeline company or local emergency number. Because the guidance also says not to use a phone at the leak, agents keep that call short: leave first, then call 911 and the gas utility from outside.
- **Leaking washer or dishwasher.** GE Appliances' support pages say a washer's water shuts off at the hot and cold valves behind it, turned clockwise until they stop ([washer](${GE_WASHER_SHUTOFF})), that a dishwasher's valve is usually under the kitchen sink on the line branching off the hot supply ([dishwasher](${GE_DISHWASHER_SHUTOFF})), and that if those valves cannot be found or do not work, the water to the whole house has to be turned off. Agents read your version of that, and if the caller can reach a valve safely, they wait while it is closed.
- **Water near outlets or cords.** The CDC's [electrical hazard guidance](${CDC_ELECTRICAL}) says that when wiring or appliances are wet, no one should step into standing water to reach the main power switch, and an electrician should be called to turn it off; it also says never to use an appliance while standing in water. Agents pass that on and do not ask a caller to unplug an appliance standing in water.
- **Refrigerator not cooling.** The FDA's [power outage food safety tips](${FDA_FRIDGE}) say an unopened refrigerator keeps food cold for about 4 hours, that a refrigerator should hold 40°F or below, and that perishable food above 40°F for two hours or more should be discarded. Agents tell callers to keep the doors shut until the technician arrives and leave food decisions to the caller.

## Who is paying: the question asked on every repair call

Federal warranty rules treat a warranty and a service contract differently: under [16 CFR 700.11](${ECFR_700_11}), a written warranty is part of the sale at no extra cost, while an agreement that costs extra or is made after the purchase is a service contract. Appliance shops see both, plus claims sent by home warranty companies. Agents record which one the caller has, then follow your list.

| Caller says | What the agent records | Usually goes to |
|---|---|---|
| "It is still under the manufacturer's warranty" | Brand, model, serial number, purchase date, where it was bought | Booked if you service that brand under warranty; otherwise referred to the manufacturer by your wording |
| "I bought an extended plan or protection plan" | Plan company, contract number, any claim number already issued | Booked if you work with that company; otherwise the caller is told to contact the plan company first |
| "My home warranty company sent me to you" | Warranty company, claim or work-order number, the service fee the caller says the plan sets | Booked if you take that company's work; the fee is collected the way you specify |
| "I will pay for it" | Brand, model, rough age, symptom | Booked at your diagnostic or service-call fee, read from your sheet if you allow it |
| "I am not sure" | Brand and purchase date if known | Booked as a paid visit unless the caller confirms coverage, or held for your office, by your rule |

Callers sometimes ask whether a repair by an independent shop will void their warranty. Agents do not answer that; it goes to you. For background, the FTC's rule at [16 CFR 700.10](${ECFR_700_10}) generally bars a warrantor from making a warranty's continued validity depend on using only authorized repair service for work the warranty does not cover, unless that service is free or the FTC has granted a waiver; the warrantor can still deny coverage for damage it can show that service caused.

## Where callers find the model number

The model and serial number decide which part goes on the truck, and most callers have never seen the tag. Whirlpool's [model number guide](${WHIRLPOOL_MODEL}) lists these common spots; GE Appliances runs a similar [locator by product](${GE_MODEL}), and other brands differ, so agents treat this as a first suggestion.

| Appliance | Where agents suggest looking first |
|---|---|
| Front-load washer or dryer | Rim of the door opening, inside the door |
| Top-load washer | Under the lid, on the tub rim |
| Built-in dishwasher | Left side of the tub frame, with the door open |
| Top- or bottom-freezer and French-door refrigerators | Inside the fresh-food section, on the left wall |
| Side-by-side refrigerator | Inside the fresh-food section, on the right wall |
| Range | Frame of the oven or of the storage drawer |
| Over-the-range microwave | Front frame, with the door open |

If the caller still cannot find it, the ticket records the brand, the rough age and "model not found", so your technician can decide whether to call ahead.

## What goes into the ticket

Every booking or page carries the same fields:

- **Appliance and fuel:** refrigerator, freezer, washer, dryer (gas or electric), dishwasher, range or cooktop (gas or electric), oven, microwave, disposal
- **Brand, model and serial number,** or "not found" with the brand and rough age
- **Symptom in the caller's words** and any error code on the display
- **Payer:** manufacturer warranty, service contract, home warranty claim or paying customer, with any claim or contract number
- **Safety wording read:** gas, leak, standing water or none, and whether the caller closed a valve
- **Access:** gate or building code, parking, pets, where the appliance sits
- **Callback number** and the earliest and latest time that works

## Sample call: a dishwasher leaking at 7:50 p.m.

1. The agent answers with your greeting and asks what the appliance is doing.
2. Caller: the dishwasher is leaking from the bottom of the door onto a wood floor, and it is still running.
3. The agent asks whether the water is near outlets or cords (no) and reads your wording: stop the cycle if the controls can be reached without standing in water, then close the valve under the sink, usually on the line off the hot-water supply, turning it clockwise.
4. The caller closes the valve and the leak stops. The agent notes "valve closed by caller".
5. The agent asks who is paying. The caller has a home warranty and a claim number from the warranty company, which is on your accepted list.
6. The agent asks for the model tag; the caller finds it on the left side of the tub frame and reads out the brand, model and serial.
7. Your rules give a leak that has stopped the first morning slot, so the agent books 8:00 to 10:00 and records the claim number and the service fee the caller says the plan sets.
8. The morning summary lists "dishwasher leak, valve closed, home warranty claim, booked 8–10".

## How pricing works for an appliance repair line

${PRICE_LINE("an appliance repair line")} The [after-hours page](/services/after-hours-overflow) lists everything a proposal covers.

As arithmetic only, counting the minutes agents spend on your calls at 3.5 minutes a call: an ordinary month of 120 calls is 420 minutes (7 agent hours), or $175–$315 onshore, $56–$126 nearshore and $42–$98 offshore; a busy month of 240 calls is 840 minutes (14 hours), or $350–$630 onshore, $112–$252 nearshore and $84–$196 offshore. Spam and wrong-number calls are not billed. Those figures come before any minimum your proposal sets.

Other services publish these prices (read 25 December 2026). AnswerForce, Dialzara, Goodcall and Callbook have pages written for appliance repair companies; the others price every trade alike.

| Provider | Who answers | Published price | Counting rule as published | Source |
|---|---|---|---|---|
| AnswerForce | Live agents | 200 minutes $349 plus a $75 setup fee (then $2 a minute); 300 minutes $389 (then $1.85); 500 minutes $669 (then $1.85) | Every interaction rounded up to the whole minute | [Plans](https://www.answerforce.com/plans-direct) |
| Specialty Answering Service | Live agents | $44 a month plus $1.54 a minute; 220 minutes $269 (then $1.44); 500 minutes $649 (then $1.34); 1,000 minutes $1,199 (then $1.29) | Billed by the second; patching $0.10 a minute | [Pricing](https://specialtyansweringservice.net/pricing/) |
| PATLive | Live agents | 300 minutes $479 (then $1.89); 500 minutes $759 (then $1.79); 1,000 minutes $1,499 (then $1.69); plus government taxes and fees | Live time on your calls; after-call notes not charged; rounding not stated | [Pricing](https://www.patlive.com/pricing/) |
| MAP Communications | Live agents | 125 minutes $179 (then $1.30); 250 minutes $339 (then $1.28); 500 minutes $649 (then $1.28) | Rounding not stated | [Pricing](https://www.mapcommunications.com/pricing/) |
| Smith.ai | Live agents | 30 calls $300 (then $11.50); 90 calls $810 (then $10.50); 300 calls $2,100 (then $8.50) | Per call; spam not charged on lines that pass caller ID | [Pricing](https://smith.ai/pricing/receptionists) |
| Dialzara | AI | $29 for 60 minutes ($0.48 after); $99 for 220 ($0.45); $199 for 500 ($0.40); $349 for 1,000 ($0.35) | Live talk time, tracked to the second; at zero minutes callers go to voicemail unless more are bought | [Pricing](https://dialzara.com/pricing) |
| Goodcall | AI | $79 for 100 unique customers (then 79¢ each); $129 for 500 (then 26¢); $299 for 2,000 (then 15¢) | Per unique caller per month; spam and wrong numbers not counted | [Pricing](https://www.goodcall.com/pricing) |
| Callbook | AI | $149 for 300 minutes (then $0.40); $299 for 750 (then $0.40); $499 for 1,500 (then $0.35) | Each call rounded up to the next whole minute | [Pricing](https://getcallbook.com/pricing) |

As arithmetic only, using the same 3.5-minute calls (billed as 4 where a provider rounds each call up to the whole minute; Goodcall counts every call as a different caller, the most it can be) and the lowest-cost published plan at each volume, before taxes, setup fees, patching and add-ons:

| Provider | Ordinary month: 120 calls | Busy month: 240 calls |
|---|---|---|
| AnswerForce | $669.00 | $1,520.00 |
| Specialty Answering Service | $557.00 | $1,104.60 |
| PATLive | $705.80 | $1,367.60 |
| MAP Communications | $556.60 | $1,084.20 |
| Smith.ai | $1,125.00 | $2,100.00 |
| Dialzara | $189.00 | $335.00 |
| Goodcall | $94.80 | $129.00 |
| Callbook | $221.00 | $383.00 |
| Callbrisk onshore, handle time | $175–$315 | $350–$630 |

How the rows are built: AnswerForce bills 480 and 960 rounded minutes on its 500-minute plan ($669, then $669 + 460 × $1.85). Specialty Answering Service is its 220-minute plan plus 200 minutes at $1.44 ($557), then its 500-minute plan plus 340 minutes at $1.34. PATLive is its 300-minute plan plus 120 minutes at $1.89, then its 500-minute plan plus 340 minutes at $1.79. MAP is its 250-minute plan plus 170 minutes at $1.28, then its 500-minute plan plus 340 minutes at $1.28. Smith.ai is its 90-call plan plus 30 calls at $10.50, then its 300-call plan. Dialzara is $99 plus 200 minutes at $0.45, then $199 plus 340 minutes at $0.40. Goodcall is $79 plus 20 callers at 79¢, then its $129 plan. Callbook bills 480 and 960 rounded minutes: $149 plus 180 minutes at $0.40, then $299 plus 210 minutes at $0.40. PATLive and MAP do not say on these pages how calls are rounded, so no rounding is assumed for them.

The AI plans are cheapest on these numbers. Before choosing any provider, listen to how it handles a caller who says "I smell gas" or "it is still leaking", ask how many questions its intake asks before booking, and ask what a month with a run of refrigerator failures cost a customer like you.

## When this service does not suit an appliance shop

- **You want agents to diagnose or quote repairs.** Diagnosis and repair-or-replace advice belong to your technicians; agents take details and book.
- **Almost all your work comes as home warranty dispatches through a portal.** If few customers phone you directly, a portal and a callback list may be enough.
- **No one goes out after hours.** Then a message, the safety wording and a first-thing callback list cover most of what a live line would at night.

Shops that also take plumbing calls can compare how burst pipes and leaks are triaged on the [plumbing answering service](/services/answering-services/plumbing), and heating and cooling contractors can see no-heat and no-cool rules on the [HVAC answering service](/services/answering-services/hvac). If your shop also takes furnace and air-conditioning calls, our [HVAC answering service comparison](/blog/best-answering-services-hvac) prices a normal month and a heat-wave month on eight providers' published plans, so you can see what a summer rush of no-cool calls would add to the bill before you choose one. To price your own line, [send us your monthly call count and how many of those calls are warranty work](/contact).

## Sources

- Callbrisk hourly ranges: [callbrisk.com/pricing](/pricing), read 25 Dec 2026.
- Pipeline and Hazardous Materials Safety Administration, [Pipeline leak recognition and what to do](${PHMSA_GAS}), read 25 Dec 2026 through a web-reading service (the site refuses scripted reads from our workspace).
- U.S. Food and Drug Administration, [Power outages: key tips for consumers about food safety](${FDA_FRIDGE}), read 25 Dec 2026.
- Centers for Disease Control and Prevention, [What to do to protect yourself from electrical hazards](${CDC_ELECTRICAL}), read 25 Dec 2026.
- Federal Trade Commission, [16 CFR 700.10](${ECFR_700_10}) (prohibited tying) and [16 CFR 700.11](${ECFR_700_11}) (written warranty and service contract distinguished), read 25 Dec 2026 through the eCFR API (current to 22 Dec 2026).
- GE Appliances, [washer water shut-off location](${GE_WASHER_SHUTOFF}), [dishwasher water shut-off location](${GE_DISHWASHER_SHUTOFF}) and [model and serial number locator](${GE_MODEL}), read 25 Dec 2026.
- Whirlpool, [Where is my model and serial number located?](${WHIRLPOOL_MODEL}), read 25 Dec 2026.
- AnswerForce, [plans](https://www.answerforce.com/plans-direct) and [appliance repair answering service](https://answerforce.com/industries/appliance-repair), read 25 Dec 2026.
- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/), read 25 Dec 2026.
- PATLive, [pricing](https://www.patlive.com/pricing/), read 25 Dec 2026.
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/), read 25 Dec 2026 through a web-reading service (the site refuses scripted reads).
- Smith.ai, [receptionist pricing](https://smith.ai/pricing/receptionists), read 25 Dec 2026.
- Dialzara, [AI answering service for appliance repair](https://dialzara.com/industries/appliance-repair) and [pricing](https://dialzara.com/pricing) (minute tracking and what happens at zero minutes), read 25 Dec 2026.
- Goodcall, [appliance repair answering service](https://www.goodcall.com/answering-services/appliance-repair-call) and [pricing](https://www.goodcall.com/pricing), read 25 Dec 2026.
- Callbook, [appliance repair answering service](https://getcallbook.com/industries/appliance-repair) and [pricing](https://getcallbook.com/pricing) (plans and per-call rounding), read 25 Dec 2026.`,
  },

  // ---------------------------------------------------------------------------
  // Auto repair (queue row 21, added 26 Dec 2026). California B&P 9884.9, Florida 559.905/559.909, Ohio Adm. Code 109:4-3-13,
  // 49 CFR 565, 49 USC 30120, NHTSA recalls, 16 CFR 700.10 and every price page read 26 Dec 2026.
  // ---------------------------------------------------------------------------
  {
    slug: "auto-repair",
    name: "Auto Repair Answering Service",
    category: "cx",
    icon: "wrench",
    shortDescription:
      "Live agents take the year, make, model and VIN, book diagnostic and maintenance slots, log tow-ins and after-hours drop-offs, and pass every estimate or approval call to your advisor.",
    metaTitle: "Auto Repair Answering Service With Live Agents",
    metaDescription:
      "Auto repair answering service: live agents take the VIN and symptom, book diagnostic and maintenance slots, log tow-ins and send approvals to advisors.",
    primaryKeyword: "auto repair answering service",
    secondaryKeywords: [
      "answering service for auto repair shops",
      "auto repair shop answering service",
      "mechanic answering service",
      "after hours answering service for auto repair",
    ],
    h1: "Auto Repair Answering Service for Bookings, Tow-Ins and Status Calls",
    heroSubtitle:
      "Callbrisk answers your shop's phone while advisors write repair orders and technicians are under a lift. Agents take the year, make, model and VIN, book diagnostic and maintenance time, log tow-ins and after-hours drop-offs, and hand every estimate or approval call to your advisor. You pay per agent hour for time spent on your calls.",
    overviewTitle: "What does an auto repair answering service do?",
    benefitsTitle: "Why independent repair shops hand the phones to Callbrisk",
    processTitle: "How an auto repair answering line is set up",
    guideTitle: "Auto repair calls: routing, estimate rules, VINs, tow-ins and cost",
    intro: [
      "An auto repair answering service puts live agents on an independent shop's phone line. They answer in the shop's name, write down the vehicle (year, make, model, mileage and VIN) and what the driver is noticing, book a diagnostic or maintenance slot, record tow-in and after-hours drop-off details, and send anything about price, approval or diagnosis to a service advisor. Callbrisk bills for it per agent hour, at the ranges on our [pricing page](/pricing).",
      "Two things set a repair shop's line apart. The first is that the money conversation is regulated. In the three states whose rules we read for this page, a customer is entitled to an estimate on all but small jobs, or to be told of the right to one, and going more than a small margin over that estimate needs the customer's consent first (California allows no margin at all). So agents never give an estimate or say \"go ahead\" on anyone's behalf; they take the details and put the approval call in front of the advisor who will record it.",
      "The second is that one line carries two very different callers: drivers trying to get a car in, and customers asking whether theirs is ready. A shop that stops for every status call loses bay time, and one that lets them ring out loses the customer. Agents answer status calls only from what your office has entered and turn the rest into messages.",
    ],
    benefits: [
      {
        title: "The vehicle on every ticket",
        text: "Year, make, model, mileage and the 17-character VIN, read from the windshield or the registration card, plus the symptom in the driver's own words and any warning light that is on.",
      },
      {
        title: "Estimates and approvals left to your advisors",
        text: "Agents do not price a repair, judge whether a car is safe to drive or accept a yes to extra work. Those calls go to the advisor you name, with the repair order number attached.",
      },
      {
        title: "Tow-ins and night drop-offs logged",
        text: "Where the car is coming from, who is towing it, where the keys were left, what the owner wants checked and a callback number the owner will actually answer.",
      },
      {
        title: "Maintenance booked by job length",
        text: "Oil changes, tire rotations, alignments and state inspections fill the slots you set for each job, as waiters or drop-offs, so the morning plan holds.",
      },
      {
        title: "Status calls answered from your board, not guessed",
        text: "If your office has entered a status, agents read it. If not, the caller gets a promise of a callback from the advisor, never an invented finish time.",
      },
    ],
    included: [
      "Calls answered under your shop name, using your service menu, hours and booking rules",
      "Year, make, model, mileage, VIN and symptom captured on every repair call",
      "Diagnostic, maintenance and inspection appointments booked in your calendar if you give access, otherwise listed for a callback",
      "Tow-in and after-hours drop-off details: pickup location, towing company, key drop, what to check and the owner's callback number",
      "First-contact wording you approve, such as your diagnostic fee and how towing is charged",
      "Estimate, approval and complaint calls routed to the advisor or owner you name, by your rules",
      "Status answers given only from what your office has entered where agents can see it",
      "Recorded calls, with messages sent by text or email the way you choose",
    ],
    process: [
      {
        title: "Write your menu and booking rules",
        text: "We record the work you take and turn down, how long each job is booked for, waiter and drop-off limits, your diagnostic fee and which makes or jobs you send elsewhere.",
      },
      {
        title: "Set the first-contact wording and routing",
        text: "You approve what agents say about estimates, diagnostic charges and towing, who gets approval calls and complaints, and which calls page someone after hours.",
      },
      {
        title: "Rehearse the awkward calls",
        text: "A driver stranded on a shoulder, a customer phoning back to approve extra work, a caller who cannot find the VIN and a price shopper asking what brakes cost are run as practice calls before your number is forwarded.",
      },
      {
        title: "Tune it after launch",
        text: "Together we listen back to early calls, check that repair orders opened with the right vehicle and VIN, and cut questions your advisors never use.",
      },
    ],
    metrics: [
      "Calls by type: new repair, maintenance, status, tow-in, approval and complaint",
      "Tickets opened with a full VIN, or marked VIN not found",
      "Bookings by job type, waiter or drop-off",
      "Tow-ins and after-hours drop-offs logged, with callback numbers",
      "Approval calls handed to an advisor, and minutes from answer to handoff",
      "Status calls answered from your board versus sent as messages",
    ],
    relatedIndustries: [],
    relatedServices: ["answering-services", "after-hours-overflow", "answering-services/towing"],
    faqs: [
      {
        q: "How much does an auto repair answering service cost?",
        a: `${PRICE_LINE("an auto repair line")} Plans we read on 26 December 2026 come to $118.50–$479 a month on AI services and $783–$2,100 on live services for the two months priced on this page; the guide below shows how each figure is built.`,
      },
      {
        q: "Can agents give a customer an estimate or approve extra work?",
        a: "No. Agents can read a menu price you publish, such as an oil change or an inspection, but they do not estimate repairs or take a yes to added work. In California, for example, an oral consent to go over the estimate has to be noted on the work order with the date, time, who approved it, the number called and the added parts, labor and total, so that call belongs with your advisor.",
      },
      {
        q: "What do agents ask a caller whose car is being towed in?",
        a: "Where the car is now and whether the driver is somewhere safe, who is towing it, the year, make, model and plate, what happened, where the keys will be left, what the owner wants checked and a callback number. If anyone is hurt or the car is in a traffic lane, agents tell the caller to call 911 first, in the wording you approve.",
      },
      {
        q: "Can agents tell a customer whether their car is ready?",
        a: "Only from a status your office has entered where agents can see it. Otherwise they take the repair order number or the vehicle, promise a callback from the advisor and send the message straight away. They never estimate a finish time.",
      },
      {
        q: "What do agents say about recalls and warranties?",
        a: "Recall callers are pointed to NHTSA's lookup by VIN and to a dealer for that brand, unless you tell us you do the work. Federal law generally makes the manufacturer remedy a recalled defect without charge, though not on vehicles first sold more than 15 years before the notice. Questions about whether your work affects a warranty go to you, in your wording.",
      },
    ],
    guide: `## Auto repair calls by what the caller needs

Callers rarely know what is wrong; they know what the car is doing and how soon they need it back. Agents sort calls by that, and by whether anyone is at risk. This is a starting table; your rules replace it.

| What the caller says | What the agent asks | Usually goes to | Your wording read first? |
|---|---|---|---|
| The car will not start, or broke down and needs a tow to you | Where the car is, whether the driver is safe, vehicle, roadside cover | Tow-in logged; the tow company you name or the caller's roadside plan; page by your rule | Yes, 911 first if anyone is hurt or in a lane |
| A warning light, noise, smell or leak, car still running | The symptom in their words, when it started, mileage, whether a light is flashing | Diagnostic slot; agents do not judge whether the car is safe to drive | No |
| Brakes, steering or overheating | What they notice and whether they are driving right now | Your rule: first opening, or arrange a tow instead of driving in | Yes, your brake and overheating line |
| Oil change, tires, alignment, state inspection | Vehicle, mileage, wait or drop off | Booked in slots by job length | No |
| Dropping the car off after closing | Plate, where the keys go, what to check, callback number | Logged for the first advisor in the morning | Yes, your drop-off wording |
| "Is my car ready?" | Name, repair order number or vehicle | The status your office entered; otherwise a message to the advisor | No |
| Calling back to approve or decline added work | Name, repair order number | The advisor, by page or callback; agents record nothing as an approval | No |
| "How much for brakes?" | Vehicle and what they have been told | A menu price if you publish one, otherwise a diagnostic booking or an advisor callback | No |
| A recall notice in the mail | VIN | NHTSA's recall lookup and a dealer for that brand, unless you do recall work | No |
| Extended service contract or warranty claim | Contract company, contract or claim number | Booked or referred by your list; the advisor handles the authorization | No |
| Parts supplier, tow company or fleet account | Account, repair order, what they need | Routed by your list | No |

Shops that run their own trucks can see how roadside, police and impound calls are sorted on our [towing answering service](/services/answering-services/towing).

Callers sometimes ask whether having an independent shop do the work will cost them their warranty. Agents leave that answer to you. For background, the FTC's rule at [16 CFR 700.10](${ECFR_700_10}) bars a warrantor from making a warranty's continued validity depend on authorized repair service or authorized parts for work the warranty does not cover, unless that service or part is provided free under the warranty or the FTC has granted a waiver; a warrantor can still deny coverage for a defect or damage it can show the unauthorized service or part caused.

## Estimate rules by state, and where agents stop

Estimate and authorization rules are state law, and they differ. These are the three state texts we read for this page; check your own state with counsel.

| State and text | What the text requires | What it means for the phone line |
|---|---|---|
| California, [Business and Professions Code 9884.9](${CA_9884_9}) | A written estimated price for a specific job, and no work or charges before the customer authorizes it. Going over the estimate needs the customer's oral or written consent, obtained after the shortfall is known and before the extra work. An oral consent is noted on the work order with the date, time, name of the person authorizing, telephone number called, the added parts and labor and the total. | Approval calls go to the advisor who writes that note. A customer phoning back to say yes gets a callback, not a recorded approval. |
| Florida, [Statutes 559.905](${FL_559_905}) and [559.909](${FL_559_909}) | When requested work will cost the customer more than $150, the shop prepares a written estimate before diagnostic work or repair and presents a disclosure on which the customer chooses whether to receive one. Leaving a car while the shop is closed, or letting someone else deliver it, is an implied partial waiver; once diagnosis is done, the shop must promptly notify the customer, who authorizes, changes or cancels orally or in writing. Without that authorization, the bill may not exceed the written estimate by more than $10 or 10 percent, whichever is greater, up to $50. | Night drop-offs and tow-ins need a callback number the owner will answer the next day. Florida's estimate form asks for year, make, model, odometer reading and tag number, so the ticket carries all five. |
| Ohio, [Administrative Code 109:4-3-13](${OH_109_4_3_13}) | Where a car arrives without face-to-face contact before work starts, and outside the after-hours drop-off case that has its own form, the shop must tell the consumer at the first contact of the right to a written or oral estimate. At first contact it must also disclose any charge not directly related to the repair that it will impose whether or not the repair is done, and how towing will be charged if it tows. Additional necessary work costing 10 percent or more of an estimate the consumer asked for needs oral or written authorization. | If the first contact is a call our agents take, they can read your approved estimate-rights sentence, your diagnostic charge and your towing charge basis. |

None of this is legal advice. A shop in another state starts from its own statute, and your counsel signs off on the wording agents read.

## Reading the VIN over the phone

The VIN decides which parts and procedures fit, and most callers have never read one aloud. Federal rules make it 17 characters long and, on passenger cars and on trucks and multipurpose vehicles up to 4,536 kg gross vehicle weight rating, inside the passenger compartment, readable through the glass by someone standing outside next to the left windshield pillar ([49 CFR 565.13 and 565.23](${ECFR_565}), paragraphs (b) and (f)). NHTSA's [recall page](${NHTSA_RECALLS}) tells owners to look on the lower left of the windshield, and says the VIN is also on the registration card and may be on the insurance card.

The same rules leave out the letters I, O and Q (paragraph (g)), so when a caller reads "O", agents write a zero and read the full VIN back in short groups. If the caller cannot get to the car, the ticket records the plate and "VIN not read", and the advisor decides whether that holds up the booking.

## What goes into the ticket

Every booking, tow-in or message carries the same fields:

- **Vehicle:** year, make, model, engine if the caller knows it, mileage, plate and VIN (or "not read")
- **Concern in the caller's words,** any warning light, and whether the car is drivable in the caller's view
- **Visit type:** diagnostic, maintenance, inspection, tow-in, after-hours drop-off or a return on earlier work
- **Wording read:** 911, brakes or overheating, estimate rights, diagnostic fee, towing charge, or none
- **Payer:** the customer, an extended service contract (with the company and number) or a fleet account
- **Keys and access:** where the keys are left and who may authorize work, if the owner names someone else
- **Callback number** and the hours the owner can be reached

## Sample call: a tow-in at 9:40 p.m.

1. The agent answers with your greeting. The caller says her car lost power on the way home and she has had it towed to a gas station near your shop.
2. The agent asks whether she is somewhere safe (yes, inside the station) and whether anyone was hurt (no).
3. She has roadside cover. Under your rule, the agent gives her your shop address to pass to her roadside company and notes that the car will arrive after closing.
4. The agent takes the year, make, model and plate, and the VIN from the windshield as she reads it through the glass, writing the "O" she reads as a zero.
5. The shop is in Ohio, and your rules have agents read your estimate wording on every first call: she has the right to a written or oral estimate, and your diagnostic charge is stated as you wrote it. She chooses a written estimate.
6. The agent records where the keys will be left, that the check engine light came on before the power loss, and a mobile number she will answer from 8 a.m.
7. Your rules do not page anyone for a tow-in that is already arranged, so the call is logged as a tow-in for the first advisor, with the estimate choice noted.

## How pricing works for an auto repair line

${PRICE_LINE("an auto repair line")} The [after-hours page](/services/after-hours-overflow) lists everything a proposal covers.

As arithmetic only, counting the minutes agents spend on your calls at 4 minutes a call (vehicle and VIN questions take time): an ordinary month of 150 calls is 600 minutes (10 agent hours), or $250–$450 onshore, $80–$180 nearshore and $60–$140 offshore; a busy month of 300 calls is 1,200 minutes (20 hours), or $500–$900 onshore, $160–$360 nearshore and $120–$280 offshore. Spam and wrong-number calls are not billed. Those figures come before any minimum your proposal sets.

Other services publish these prices, as of 26 Dec 2026. Dialzara, Goodcall and Callbook have pages written for auto repair shops; the live services price every trade alike.

| Provider | Who answers | Published price | Counting rule as published | Source |
|---|---|---|---|---|
| AnswerForce | Live agents | 200 minutes $349 plus a $75 setup fee (then $2 a minute); 300 minutes $389 (then $1.85); 500 minutes $669 (then $1.85) | Every interaction rounded up to the whole minute; the first 30 interactions under 30 seconds each billing cycle are free | [Plans](https://www.answerforce.com/plans-direct) |
| Specialty Answering Service | Live agents | $44 a month plus $1.54 a minute; 100 minutes $159 (then $1.44); 220 minutes $269 (then $1.44); 500 minutes $649 (then $1.34); 1,000 minutes $1,199 (then $1.29) | Billed by the second; patching $0.10 a minute | [Pricing](https://specialtyansweringservice.net/pricing/) |
| PATLive | Live agents | 300 minutes $479 (then $1.89); 500 minutes $759 (then $1.79); 1,000 minutes $1,499 (then $1.69); plus government taxes and fees | Live time on your calls; after-call notes and wrap-up not charged; rounding not stated | [Pricing](https://www.patlive.com/pricing/) |
| Smith.ai | Live agents | 30 calls $300 (then $11.50); 90 calls $810 (then $10.50); 300 calls $2,100 (then $8.50) | Per call; spam and wrong numbers not counted on lines that pass caller ID | [Pricing](https://smith.ai/pricing/receptionists) |
| Dialzara | AI | $29 for 60 minutes ($0.48 after); $99 for 220 ($0.45); $199 for 500 ($0.40); $349 for 1,000 ($0.35) | Live talk time, tracked to the second, partial minutes not rounded up | [Pricing](https://dialzara.com/pricing) |
| Goodcall | AI | $79 for 100 unique customers (then 79¢ each); $129 for 500 (then 26¢); $299 for 2,000 (then 15¢) | One phone number counts once a month; spam and wrong numbers not counted | [Pricing](https://www.goodcall.com/pricing) |
| Callbook | AI | $149 for 300 minutes (then $0.40); $299 for 750 (then $0.40); $499 for 1,500 (then $0.35); from $899 for 3,000 (then $0.30) | Each call rounded up to the next whole minute | [Pricing](https://getcallbook.com/pricing) |

As arithmetic only, using the same 4-minute calls and the lowest-cost published plan at each volume, before taxes, setup fees, patching and add-ons (Goodcall is priced as if every call came from a different number, the most it can be; a shop with many repeat status callers would pay less there):

| Provider | Ordinary month: 150 calls | Busy month: 300 calls |
|---|---|---|
| AnswerForce | $854.00 | $1,964.00 |
| Specialty Answering Service | $783.00 | $1,457.00 |
| PATLive | $938.00 | $1,837.00 |
| Smith.ai | $1,440.00 | $2,100.00 |
| Dialzara | $239.00 | $419.00 |
| Goodcall | $118.50 | $129.00 |
| Callbook | $269.00 | $479.00 |
| Callbrisk onshore, handle time | $250–$450 | $500–$900 |

How the rows are built: AnswerForce is its 500-minute plan plus 100 minutes at $1.85, then plus 700 minutes. Specialty Answering Service is its 500-minute plan plus 100 minutes at $1.34, then its 1,000-minute plan plus 200 minutes at $1.29. PATLive is its 500-minute plan plus 100 minutes at $1.79, then its 1,000-minute plan plus 200 minutes at $1.69. Smith.ai is its 90-call plan plus 60 calls at $10.50, then its 300-call plan. Dialzara is $199 plus 100 minutes at $0.40, then $349 plus 200 minutes at $0.35. Goodcall is $79 plus 50 callers at 79¢, then its $129 plan. Callbook is $149 plus 300 minutes at $0.40, then $299 plus 450 minutes at $0.40. Every call here lasts exactly 4 minutes, so rounding changes nothing; on real calls, rounding every call to the next full minute adds billed time beyond what was actually spoken.

On these numbers the AI plans are the cheapest of the outside services, and Callbrisk's onshore handle-time range is below every live service in the table, before any minimum your proposal sets. Whichever service you test, call it as a customer: say you want to approve the extra work your advisor phoned about, ask what a brake job costs, and see whether it books, quotes or hands you to a person.

## When this service does not suit a repair shop

- **You want the phone answered by someone who can sell and approve work.** That is a service advisor's job, and the state rules above put the approval record with the shop.
- **Most of your customers book online and get status texts from your shop software.** Then the phone carries little, and a voicemail with a quick callback list may be enough.
- **Nobody acts on an after-hours call until morning.** A recorded message with your drop-off instructions covers most of what a live line would at night.

To price your own line, [send us last month's call count and how many of those calls were status checks](/contact).

## Sources

- Callbrisk hourly ranges: [callbrisk.com/pricing](/pricing), read 26 Dec 2026.
- California Business and Professions Code [section 9884.9](${CA_9884_9}), read 26 Dec 2026 through a web-reading service (the legislature's site refuses scripted reads from our workspace).
- Florida Statutes [559.905](${FL_559_905}) (written estimate and disclosure, implied partial waiver) and [559.909](${FL_559_909}) (notice of added charges, $10 or 10 percent up to $50), 2026 Florida Statutes, read 26 Dec 2026.
- Ohio Administrative Code [rule 109:4-3-13](${OH_109_4_3_13}), effective 21 March 2026, paragraphs (B) and (C)(2), (C)(6) and (C)(7), read 26 Dec 2026.
- 49 CFR part 565, [vehicle identification number requirements](${ECFR_565}), sections 565.13 and 565.23, read 26 Dec 2026 through the eCFR API (current to 22 Dec 2026).
- National Highway Traffic Safety Administration, [Check for recalls](${NHTSA_RECALLS}), read 26 Dec 2026 through a web-reading service.
- 49 USC [30120](${USC_30120}), subsections (a)(1) and (g)(1), remedy without charge and the 15-year limit, read 26 Dec 2026.
- Federal Trade Commission, [16 CFR 700.10](${ECFR_700_10}) (prohibited tying), read 26 Dec 2026 through the eCFR API.
- AnswerForce, [plans](https://www.answerforce.com/plans-direct), read 26 Dec 2026.
- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/), read 26 Dec 2026.
- PATLive, [pricing](https://www.patlive.com/pricing/), read 26 Dec 2026.
- Smith.ai, [receptionist pricing](https://smith.ai/pricing/receptionists), read 26 Dec 2026.
- Dialzara, [automotive answering service for repair shops](https://dialzara.com/industries/auto-repair) and [pricing](https://dialzara.com/pricing) (how minutes are counted), read 26 Dec 2026.
- Goodcall, [AI answering services for auto repair](https://www.goodcall.com/answering-services/ai-answering-services-auto-repair) and [pricing](https://www.goodcall.com/pricing), read 26 Dec 2026.
- Callbook, [auto repair answering service](https://getcallbook.com/industries/automotive) and [pricing](https://getcallbook.com/pricing) (plans and per-call rounding), read 26 Dec 2026.`,
  },
];
