import type { Post } from "@/lib/types";

/**
 * Guides added 15 Dec 2026 (new-pages queue rows 2–4). Kept in their own file so they do not collide with
 * open edits to ./posts; ./index merges them into `posts` and `relatedPostSlugs`.
 * Vendor and carrier facts were read on each company's own pages on 15 December 2026.
 */
export const postsC: Post[] = [
  {
    slug: "buying-solar-appointments-vs-setting-your-own",
    title: "Buying Solar Appointments vs Setting Your Own: Cost, Terms and Consent",
    metaTitle: "Buying Solar Appointments vs Setting Your Own",
    metaDescription:
      "Buy preset solar appointments or set them on your own leads? Sellers' published terms, cost per kept appointment worked out, consent rules and a checklist.",
    excerpt:
      "What preset, exclusive and guaranteed mean in solar appointment sellers' own terms, the cost per kept appointment worked out both ways, whose name the consent must carry, and a checklist before you sign.",
    date: "2026-12-15",
    category: "Buyer's guide",
    primaryKeyword: "buy solar appointments",
    body: `Buying solar appointments makes sense when your closers have open slots and nobody can call new leads within minutes; setting your own usually wins when you already pay for leads and want control of every call. Callbrisk, which publishes this guide, does the second: agents call your leads, billed per agent hour at $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore.

Callbrisk sits on the setting side of this comparison, so weigh the guide with that in mind. Seller terms below are taken from each seller's own page, read on 15 December 2026.

## Two ways a solar appointment reaches your calendar

| | Buying preset appointments | Setting appointments on your own leads |
|---|---|---|
| Who finds the homeowner | The seller, from its own ads, lists or partners | You: your web forms, ads, referrals, aged inquiries |
| Who makes the setting call | The seller's callers | Your setters, or a call team you hire |
| What you pay for | Each appointment, at the seller's price and under its definition | Lead cost plus setting time (hours, or a per-appointment price you negotiate) |
| Whose name the homeowner gave consent to | Whoever the seller's form named | Yours, if your form named you |
| Who absorbs a no-show | Depends on the seller's credit or replacement terms | You, unless you pay a call team per kept appointment |
| What you learn | Little about why homeowners booked or did not | Contact rates, objections and recordings from every call |

Preset means the time is already booked before your rep first speaks to the homeowner. A live transfer is different: the homeowner is handed to your closer on the phone, and the appointment, if any, is set by your own rep.

## What preset, exclusive and guaranteed mean in sellers' own terms

The same words cover very different deals. These are the terms four sellers publish on their own pages; we have not bought from any of them.

| Seller | What it says it sells | Price published | Exclusivity | No-show or bad-appointment terms |
|---|---|---|---|---|
| [leads.solar](https://leads.solar/) | Pre-set appointments booked on your calendar, with bill, credit indication, utility and roof notes | $300 per appointment; no setup fee or monthly minimum | Each appointment set only for your company | Replacement requested in your dashboard within 14 days; your account is credited $300 |
| [Treasured Leads](https://treasuredleads.com/lead-return-policy) | Exclusive residential solar or roofing appointments sold as "GUARANTEED SITS" | Not on the policy page | Exclusive | Return credit for listed reasons, including no-show, non-homeowner, out of territory, an electric bill under $150 and heavy shade; requests within 48 hours of the appointment; the credit is a new appointment, not cash |
| [SolarReviews](https://www.solarreviews.com/solar-leads) | Opt-in web leads, where the homeowner chooses how many quotes to get | Minimum bid ranges by lead type, shown once you enter your service areas | Exclusive, or shared with one, two or three other companies (Duo, Trio, Quad) | Leads you cannot contact cannot be returned |
| [Enphase Appointments Program](https://start.enphase.com/appointments-program-signup) | Appointments booked directly on your calendar after its team talks to the homeowner, with ownership and shading details | Not published; a specialist contacts you after the sign-up form | Called exclusive in the page summary; not defined | Not stated on the sign-up page |

Read these against each other and three questions decide what an appointment is worth:

1. **What was checked before booking.** A bill amount, a roof note and a credit indication are different from a homeowner who agreed a time with every decision-maker present.
2. **How many installers got the same homeowner.** "Exclusive" on one page and "Duo" or "Trio" on another change how many reps knock on the same door.
3. **What happens when nobody is home.** A cash credit, a replacement appointment and no remedy at all are three different prices for the same headline number.

## Cost per kept appointment, worked out both ways

The number to compare is the cost per kept appointment: what you spent divided by the appointments that actually sat.

**For bought appointments:** price per appointment ÷ share that sit after credits. Where a seller credits every no-show reported in time, as leads.solar says it does, the cost per kept appointment stays close to the price, as long as your team reports inside the window.

**For appointments you set yourself:** (your lead spend + setting cost) ÷ kept appointments.

The setting cost is the part an outsourced team changes. One full-time setter for four weeks is 160 agent hours; at Callbrisk's [published rates](/pricing) that is $4,000–$7,200 onshore, $1,280–$2,880 nearshore and $960–$2,240 offshore, before any setup fee or minimum in the proposal. Spread over the appointments those hours produce, the setting cost per kept appointment is:

| Kept appointments from 160 hours | Onshore ($25–$45/h) | Nearshore ($8–$18/h) | Offshore ($6–$14/h) |
|---|---|---|---|
| 10 | $400–$720 | $128–$288 | $96–$224 |
| 20 | $200–$360 | $64–$144 | $48–$112 |
| 30 | $133–$240 | $43–$96 | $32–$75 |
| 40 | $100–$180 | $32–$72 | $24–$56 |

The kept-appointment counts are inputs for you to replace, not a forecast: how many 160 hours produce depends on your lead volume, lead age, territory and calling window. Add your own lead spend divided by the same count, then set the total next to the bought price.

**A worked break-even against a $300 appointment.** To match leads.solar's published $300 on setting cost alone, 160 onshore hours must produce 14–24 kept appointments, 160 nearshore hours 5–10, and 160 offshore hours 4–8. Your lead spend comes on top, so the real break-even is higher. If your leads already cost you $2,000 a month and the setters keep 20 appointments, that is another $100 a kept appointment.

Bought appointments also do something an hourly team cannot: you pay nothing in a week when none are delivered. Setting your own costs money in a slow week too, unless the program is billed per result. Callbrisk offers a per-appointment model as well, with the price and the show and dispute rules [set in your proposal](/pricing); it does not publish a per-appointment price.

## Consent: whose name is on the form

Autodialed or prerecorded marketing calls to cell phones need prior express written consent. Under the FCC's definition, the homeowner's signed, written agreement must give that permission to "the seller" and list the number to be called ([47 CFR 64.1200(f)(9)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200)). In the rule's terms, the seller is the company on whose behalf a call is made to encourage a purchase ([(f)(10)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200)); on a solar sales call, that is the installer.

That has two practical effects when you buy appointments:

- **Ask for the consent record and read the disclosure.** If it names the appointment seller and not your company, it may not cover follow-up calls your company makes by autodialer or prerecorded message. Manual calls from your own reps raise different questions, so have counsel review your follow-up process.
- **The inquiry relationship belongs to whoever the homeowner asked.** Under the same rule, for Do Not Call purposes, a consumer's inquiry creates an established business relationship with the entity they asked, for three months, and it does not extend to affiliates the consumer would not reasonably expect ([47 CFR 64.1200(f)(5)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200)). A homeowner who asked you for a quote made that inquiry to you; one who filled in a lead site's form made it to the site.

The FCC's 2023 plan to tie every consent form to a single named seller was struck down before it applied. The agency deleted it on 14 July 2025 ([DA 25-621](https://www.fcc.gov/document/fcc-removes-one-one-consent-rule-nullified-court-decision)) after a federal appeals court vacated it. The base definition above still applies, and state laws can add more. This is a summary, not legal advice.

## Which route fits your operation

| Your situation | Leans toward | Why |
|---|---|---|
| Closers have open slots this month and you have no lead flow in a new territory | Buying, in a small test batch | Appointments arrive without building ads or a call team first |
| You already pay for exclusive web leads and many go uncontacted | Setting your own | The leads are paid for; the gap is the callback, not the supply |
| You want recordings of every first call and control of how solar is explained | Setting your own | The seller's script frames the meeting before your rep arrives |
| A week of no-shows would wreck the month's budget | Buying only with written credit terms, or paying per kept appointment | Who carries the no-show is the real price difference |
| You hold months of aged inquiries in your CRM | Setting your own | Older inquiries can be reworked; check consent and the three-month inquiry window first |
| Your reps close on the first call and can answer within seconds | Neither presets: live transfers | The homeowner talks to the closer straight away |

## Checklist before you buy solar appointments

1. Get the appointment definition in writing: what the caller verified, and whether every decision-maker agreed to attend.
2. Get exclusivity in writing, including whether the same homeowner can be sold later as an aged lead.
3. Note the reporting window for bad or missed appointments (14 days and 48 hours are both published above) and set a reminder to report inside it.
4. Ask whether a credit is cash, account credit or a replacement appointment.
5. Ask for the consent record for a sample of appointments and check which company it names and when the homeowner opted in.
6. Ask to hear recordings of the setting calls.
7. Track cost per kept appointment and cost per install by source every month, and drop sources that never sit.

If you set your own, the matching checklist is shorter: measure how fast new leads are called, which hours you cover, how many agent hours each kept appointment takes, and how appointments are confirmed before the visit.

## Where Callbrisk fits

Callbrisk works on the setting side: its agents call the leads you already have and book qualified homeowners onto your reps' calendars. A program is billed per agent hour at the published ranges, or per appointment at a price set in your proposal, and a pilot with agreed length, volume and measures can come first. The [solar lead page](/industries/solar) describes the qualification questions and confirmation calls a program can include, and the [appointment setting service](/services/appointment-setting) explains booking and calendar handling across industries. If you are comparing a seller's quote with an hourly team, [send us your lead volume](/contact) for a written proposal priced against it.

## Sources

Read on 15 December 2026:

- leads.solar, [home page and FAQ](https://leads.solar/)
- Treasured Leads, [lead return policy](https://treasuredleads.com/lead-return-policy)
- SolarReviews, [solar leads](https://www.solarreviews.com/solar-leads)
- Enphase, [Appointments Program sign-up](https://start.enphase.com/appointments-program-signup)
- eCFR, [47 CFR 64.1200](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200), paragraphs (a)(2), (f)(5), (f)(9) and (f)(10)
- FCC, [order removing the one-to-one consent rule, DA 25-621](https://www.fcc.gov/document/fcc-removes-one-one-consent-rule-nullified-court-decision), released 14 July 2025
- Callbrisk, [pricing](/pricing) and [solar](/industries/solar)`,
    relatedServices: ["appointment-setting", "lead-qualification", "live-transfers"],
    faqs: [],
  },
  {
    slug: "how-to-forward-calls-to-an-answering-service",
    title: "How to Forward Calls to an Answering Service: Codes, Schedules and Test Calls",
    metaTitle: "How to Forward Calls to an Answering Service",
    metaDescription:
      "Forward calls to an answering service: all-call, no-answer and busy forwarding codes from carriers' own pages, after-hours schedules and a test-call checklist.",
    excerpt:
      "Which forwarding type to use, the codes AT&T, Verizon, T-Mobile and Xfinity publish for each, how to schedule after-hours forwarding in a VoIP system, and the test calls to place before go-live.",
    date: "2026-12-15",
    category: "Guides",
    primaryKeyword: "how to forward calls to answering service",
    body: `To forward calls to an answering service, switch on call forwarding for the number customers dial and point it at the number the service gives you. Choose all calls, unanswered or busy calls, or an after-hours schedule, then place test calls. Callbrisk answers forwarded lines and bills handle time per agent hour at its published rates.

The codes differ by carrier and line type, so the table below takes each one from the carrier's own help page, read on 15 December 2026. If a code does not work on your line, the feature may not be on your plan; ask the carrier to add it.

## Choose the forwarding type first

| Forwarding type | What happens | Use it when |
|---|---|---|
| All calls (unconditional) | Every call goes straight to the answering service; your phone does not ring | The service answers all day, or the office is closed and someone switches it on at closing time |
| No answer | Your phone rings first; calls you do not pick up move on after a delay | Staff answer when they can and the service catches the rest |
| Busy | Calls that arrive while the line is in use move on | A one-line office where a second caller would otherwise hear a busy tone |
| Not reachable | Calls move on when a mobile is off or out of signal | Owners and technicians who answer from a cell phone |
| Scheduled (time of day) | A phone system rule forwards at set hours, weekends and holidays | After-hours coverage without anyone remembering to dial a code |
| Selective | Only calls from numbers on a list forward | Rarely for an answering service; useful for routing a few key callers |

A common setup combines them: no-answer and busy forwarding during business hours for overflow, and all-call or scheduled forwarding after closing. Each type you turn on needs its own test.

## Carrier codes, from each carrier's own help page

Replace the number with the 10-digit number your answering service assigns.

| Carrier and line | All calls: on / off | No answer: on / off | Busy: on / off | Notes |
|---|---|---|---|---|
| [AT&T Phone for Business (traditional line)](https://www.att.com/support/smallbusiness/article/smb-local-long-distance/KM1181691/) | \\*72 + number + # / \\*73# | \\*92 + number + # / \\*93# | \\*90 + number + # / \\*91# | Forwarding numbers can be stored in your online account first; \\*372 forwards during a network or power outage |
| [AT&T Business Digital Phone](https://www.att.com/support/smallbusiness/article/smb-digital-phone/KM1000459/) | \\*72 + number + # / \\*73# | \\*92 + number + # / \\*93# | \\*90 + number + # / \\*91# | Some features are managed only in the phone portal |
| [Verizon mobile](https://www.verizon.com/support/call-forwarding-faqs/) | \\*72 + number / \\*73 | \\*71 + number / \\*73 | Not listed separately | Forwarded calls use plan minutes if your plan is not unlimited; texts are not forwarded; US numbers only |
| [Verizon landline (traditional line)](https://www.verizon.com/business/support/equipment-devices-services/traditional-phones/calling-features/) | \\*72, then the number / \\*73 | Busy Line/Don't Answer forwarding, varies by area | Same feature | On the Fixed option, Verizon sets the forwarding number and changing it takes a service order |
| [T-Mobile](https://www.t-mobile.com/support/plans-features/self-service-short-codes) | \\*\\*21\\*1 + number + # / ##21# | \\*\\*61\\*1 + number + # / ##61# | \\*\\*67\\*1 + number + # / ##67# | Not reachable: \\*\\*62\\*1 + number + #; ##004# resets all forwarding; the no-answer delay can be set from 5 to 30 seconds |
| [Xfinity Voice](https://www.xfinity.com/support/articles/phone-quick-reference-guide) | \\*72 / \\*73 | Not on the quick guide | Not on the quick guide | Advanced call forwarding is managed in Voice settings online; selective forwarding \\*63 / \\*83; some features are not on every plan |

Two details trip people up. Verizon's landline steps say the forwarding number rings when you set it up, and forwarding is confirmed when that call is answered, so have the answering service expecting your call. And on Verizon mobile, a busy tone for your callers after setup usually means an extra button was pressed; Verizon's FAQ says to set it up again with the full number, including the area code.

## VoIP and hosted phone systems: use schedules, not star codes

Cloud phone systems usually forward through settings rather than codes. RingCentral, for example, describes [answering rules](https://www.ringcentral.com/office/features/answering-rules/overview.html) that set business hours, after-hours routing to any number, and greetings for date ranges such as holidays. The same pattern exists in most hosted systems:

1. Set your business hours, including the time your office actually stops answering, not the time on the door.
2. Add an after-hours rule that forwards to the answering service's number.
3. Add holiday dates as their own schedule, so a closed Monday is not treated as a working day.
4. For daytime overflow, set the ring group or queue to forward after a ring time or when everyone is busy.
5. If the system has a main menu, decide whether callers hear it first or reach the service directly after hours.

If your number lives with a traditional carrier and the line has no schedule feature, the usual approach is to switch all-call forwarding on at closing time and off when the office opens. Write down who does it and when, because a forgotten \\*73 sends the next morning's calls to the service.

## How long the phone should ring before it forwards

No-answer forwarding waits for a set delay before moving the call on. T-Mobile publishes a range of 5 to 30 seconds, set in 5-second steps with the same \\*\\*61 code; Verizon's landline feature uses a preset number of rings; on hosted systems it is a field in the ring-group settings. A short delay gets callers to a person faster; a long one gives your staff more time to answer and more callers time to hang up. Pick one, then check in your call records whether callers are hanging up before the forward.

## Test calls before you rely on it

Place these from a phone that is not on your account, and have the answering service confirm what it saw:

1. **Business hours, answered:** your phone rings and you pick up. Nothing should reach the service.
2. **Business hours, not answered:** let it ring. The service answers after your chosen delay.
3. **Busy:** call while the line is in use. The second call reaches the service, not a busy tone.
4. **After hours:** call after the schedule switches. The service answers in your business name.
5. **Holiday:** test one holiday date in the schedule ahead of the day.
6. **Caller ID:** check whether the service sees the caller's number or yours. Callback numbers and spam filtering depend on it.
7. **Urgent call:** run your emergency scenario end to end, including the page or transfer to whoever is on call.
8. **Message delivery:** confirm each test produced the text, email or ticket you expect, at the right address.
9. **Turn it off:** after an all-call test, cancel forwarding and confirm calls ring at the office again.

Keep the codes, the forwarding number and the test results in one note your office manager can find.

## When calls still go to voicemail

- **Voicemail is using the same setting.** On AT&T Phone for Business, voicemail itself runs on no-answer and busy forwarding, so those settings point either to the mailbox or to the service, not both. On other lines, ask the carrier how voicemail and no-answer forwarding interact.
- **iPhone settings.** Apple says that with Silence Unknown Callers on, unknown numbers [go straight to Live Voicemail](https://support.apple.com/en-us/105066) without ringing. If no-answer tests from unknown numbers land in voicemail, check those settings.
- **The feature is not on the plan.** Verizon says its landline features are subject to availability, and Xfinity says its features depend on your Voice plan.
- **International forwarding.** Verizon says calls cannot be forwarded to an international number, which matters if a service gives you a number outside the US.

## Forwarding or moving your number

Forwarding keeps your number with your carrier and points it at the service, so you can change services later by changing one setting. Some services also offer to port your number onto their platform (PATLive and Smith.ai both mention it on their pricing pages), which can add features but moves control of the number. For most businesses trying a service, forwarding is the simpler first step.

## Where Callbrisk fits

Callbrisk lines can take every call, only after-hours calls, or only the calls your staff miss, and test calls for each path are placed before live calls arrive. The line is billed per agent hour for handle time, the time agents spend on your calls, at $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore; any minimum is set in your proposal. For nights and weekends only, see the [after-hours answering service](/services/after-hours-overflow); for the full service, the [answering service overview](/services/answering-services). Trades have their own pages, such as [plumbing](/services/answering-services/plumbing) and [property management](/services/answering-services/property-management), and property managers comparing providers can read [answering services for property management compared](/blog/best-answering-services-property-management). [Tell us your hours and call volume](/contact) for a coverage plan.

## Sources

All read on 15 December 2026 on each company's own website:

- AT&T, [Manage Call Forwarding (AT&T Phone for Business)](https://www.att.com/support/smallbusiness/article/smb-local-long-distance/KM1181691/) and [Business Digital Phone star codes](https://www.att.com/support/smallbusiness/article/smb-digital-phone/KM1000459/)
- Verizon, [Call Forwarding FAQs](https://www.verizon.com/support/call-forwarding-faqs/) and [business landline calling features](https://www.verizon.com/business/support/equipment-devices-services/traditional-phones/calling-features/)
- T-Mobile, [Self-service and short codes](https://www.t-mobile.com/support/plans-features/self-service-short-codes)
- Xfinity, [Voice features quick reference guide](https://www.xfinity.com/support/articles/phone-quick-reference-guide)
- RingCentral, [Call routing and answering rules](https://www.ringcentral.com/office/features/answering-rules/overview.html)
- Apple, [Set up Voicemail on iPhone](https://support.apple.com/en-us/105066)
- PATLive, [pricing FAQ](https://www.patlive.com/pricing/), and Smith.ai, [receptionist pricing](https://smith.ai/pricing/receptionists), on porting a number`,
    relatedServices: ["after-hours-overflow", "answering-services", "virtual-receptionist"],
    faqs: [],
  },
  {
    slug: "best-answering-services-property-management",
    title: "Best Answering Services for Property Management: Prices and Maintenance Calls Compared",
    metaTitle: "Best Answering Services for Property Management",
    metaDescription:
      "Eight property management answering services compared on published prices, billing unit and maintenance emergency handling, with two months priced out.",
    excerpt:
      "AnswerFirst, Abby Connect, Buildium, MAP Communications, PATLive, Smith.ai, Specialty Answering Service and Callbrisk, compared on what each publishes about price, billing and tenant maintenance emergencies, with a normal month and a cold-snap month priced on every plan.",
    date: "2026-12-15",
    category: "Buyer's guide",
    primaryKeyword: "best answering service for property management",
    body: `The best answering service for property management is the one whose bill and emergency rules fit your portfolio. Pay-as-you-go per-minute plans start at $30–$49 a month plus $1.37–$2.99 a minute, Buildium charges $0.70–$1.10 per unit, and Callbrisk, which publishes this comparison, bills handle time per agent hour at $25–$45 onshore.

Because the cheapest service changes with volume and with what each one counts, this guide matches services to portfolios instead of ranking them, and Callbrisk is not placed first.

## How the services were chosen

We read every price, billing rule and property management page below on the company's own website on 15 December 2026. Each service publishes a price we could use to price a month. We placed no test calls, so nothing here measures how well calls are answered.

For a portfolio, four questions matter more than the entry price:

1. **Who decides what is an emergency.** Your written list, or the agent's judgment.
2. **How the on-call person is reached, and what that costs.** Patching, extra pings and outbound calls can be billed on top.
3. **Where a routine request ends up.** A work order in your software, an email, or a message someone retypes.
4. **What a freeze or storm week does to the bill.** Overage rates matter more than bundle prices.

## Property management answering services side by side

| Service | Billing unit | Published price | Maintenance emergencies, as published | Where requests go, as published | Billing details |
|---|---|---|---|---|---|
| AnswerFirst | Per minute, one-second billing | $30 a month plus $1.60–$1.95 a minute, falling with usage | Real estate and property management page: urgent maintenance reported and the right personnel notified | Messages delivered how and when you prefer | No extra fee for nights, weekends or holidays; one forwarding number included, more at $3 a month; a one-time charge may apply for complex setups |
| Abby Connect | Abby Minutes: a human minute uses one, an AI minute half | $164 for 50 minutes, $329 for 100, $599 for 200, $1,380 for 500 | Property management page: set up around your emergency rules and on-call rotation, with emergencies escalated to the right person | A text, an email, a ticket in your maintenance queue or a live transfer | Overage at the plan's minute rate; no setup fee; month-to-month |
| Buildium Maintenance Contact Center | Per unit per month | $1.10 per unit for all maintenance calls, or $0.70 for missed calls in office hours and all calls after hours; $140 monthly minimum | Agents gather information and determine whether a request is an emergency | Connected directly to your Buildium account | One-time $300 setup fee; priced per unit, so call volume does not change the bill |
| MAP Communications | Per minute | $49 a month plus $1.37 a minute; $179 for 125 minutes, $339 for 250, $649 for 500 | Property management page: urgent matters forwarded to your on-call maintenance team | Detailed messages for calls that can wait | Overage $1.28–$1.30 on bundles; no long-term contracts |
| PATLive | Per minute, live time on your calls only | $49 a month plus $2.99 a minute; bundles from $99 for 50 minutes to $6,899 for 5,000, including $759 for 500 and $1,499 for 1,000 | Property management page: emergencies identified by your triage rules and on-call technicians dispatched; routine requests logged as work orders | Through your property management software, or sent to your on-call team | No night, weekend or after-call-work charges; people only, no AI |
| Smith.ai (human receptionists) | Per call | $300 for 30 calls, $810 for 90, $2,100 for 300; extra calls $11.50, $10.50 or $8.50 | Pricing page: transfer alerts by text or Slack at $0.50 a call, plus $0.25 for each extra person tried | One CRM integration included | No charge for spam when your line passes caller ID; a plan change is billed from the next month |
| Specialty Answering Service | Per minute, billed by the second | $44 a month plus $1.54 a minute; bundles include $159 for 100 minutes, $649 for 500 and $1,199 for 1,000 | Property management page: calls screened for emergency and non-emergency, including seasonal work such as snow removal; on-call staff reached by phone, text, pager or email | Messages and dispatch per your protocol | Patching $0.10 a minute; no setup fee; usage alerts in its portal |
| [Callbrisk](/services/answering-services/property-management) | Per agent hour of handle time | $25–$45 onshore, $8–$18 nearshore, $6–$14 offshore per agent hour | Property management page: tenant calls sorted by your emergency definitions; on-call maintenance or approved vendors paged | Work orders entered in your software where access is provided, or emailed to the office | Any minimum, night rate and contract terms set in the written proposal |

## A normal month and a cold-snap month, priced

**Assumptions**, chosen to show the arithmetic and not a forecast: a 300-unit portfolio sends 135 after-hours calls a month averaging four billable minutes (540 minutes, or 9 agent hours). A cold snap triples that to 405 calls (1,620 minutes, or 27 agent hours). Each figure is the cheapest published plan for that volume, including overage, before taxes, setup fees and add-ons.

| Service | Normal month: plan and arithmetic | Normal month | Cold-snap month: plan and arithmetic | Cold-snap month |
|---|---|---|---|---|
| Buildium (all calls) | 300 units × $1.10 | $330 | Same | $330 |
| Buildium (missed and after-hours) | 300 units × $0.70 | $210 | Same | $210 |
| MAP Communications | 500 minutes $649 + 40 × $1.28 | $700.20 | 500 minutes $649 + 1,120 × $1.28 | $2,082.60 |
| Specialty Answering Service | 500 minutes $649 + 40 × $1.34 | $702.60 | 1,000 minutes $1,199 + 620 × $1.29 | $1,998.80 |
| PATLive | 500 minutes $759 + 40 × $1.79 | $830.60 | 1,000 minutes $1,499 + 620 × $1.69 | $2,546.80 |
| AnswerFirst | $30 + 540 × $1.60–$1.95 | $894–$1,083 | $30 + 1,620 × $1.60–$1.95 | $2,622–$3,189 |
| Smith.ai | 90 calls $810 + 45 × $10.50 | $1,282.50 | 300 calls $2,100 + 105 × $8.50 | $2,992.50 |
| Abby Connect | 500 minutes $1,380 + 40 × about $2.76 | About $1,490 | 500 minutes $1,380 + 1,120 × about $2.76 | About $4,471 |
| Callbrisk onshore | 9 agent hours × $25–$45 | $225–$405 | 27 agent hours × $25–$45 | $675–$1,215 |
| Callbrisk nearshore | 9 × $8–$18 | $72–$162 | 27 × $8–$18 | $216–$486 |
| Callbrisk offshore | 9 × $6–$14 | $54–$126 | 27 × $6–$14 | $162–$378 |

How to read the table:

- **Buildium** prices by door, not by call, so a cold snap does not move its bill; its $300 setup fee is paid once and is left out. It connects to a Buildium account, so it suits managers already on that software.
- **Abby Connect** bills overage at the plan's own minute rate, taken here as $1,380 ÷ 500 = $2.76. All minutes are priced as human minutes; sending routine calls to its AI would lower both figures.
- **Smith.ai** charges per call, so call length does not change its figure. Its page says a plan change is billed from the following month, so a surge mid-month is billed at the overage rate of the plan you are on.
- **Specialty Answering Service** adds $0.10 a minute while an agent patches a tenant through to your on-call technician.
- **AnswerFirst** is shown as a range because its per-minute rate falls with usage; the page does not publish the breakpoints.
- **Callbrisk** is handle time ÷ 60 × the hourly rate, before any minimum its proposal sets. At very low volume, a minimum can outweigh the hourly arithmetic.

## Which service fits which portfolio

- **You run on Buildium and want a price that does not move with the weather:** Buildium's contact center bills per unit and connects to your account.
- **Your work orders should land in property management software without retyping:** PATLive says it dispatches through your property management software and names Yardi and AppFolio; Callbrisk enters work orders in your software where you give agents access, or emails them. Ask which of your systems each has worked in.
- **Seasonal work such as snow removal and salting goes through the same line:** Specialty Answering Service names seasonal requests on its property management page.
- **Lowest per-minute figure:** MAP Communications was lowest of the per-minute services in the normal month ($700.20) and Specialty Answering Service in the cold-snap month ($1,998.80).
- **Long calls, such as leasing questions with many follow-ups:** Smith.ai's per-call price does not rise with call length.
- **People only, and no charge for writing up the message:** PATLive bills live time on your calls only and uses no AI.
- **Written triage rules, vendor dispatch by property and a bill that follows agent time:** Callbrisk; the [property management answering service](/services/answering-services/property-management) page shows the triage order, the may-and-may-not table and a weekly cost table.

## Questions to settle before tenant calls are forwarded

1. Which conditions are emergencies at each property type, and do any change by season or temperature?
2. Which vendors may the service call directly, at which properties, and up to what spending limit?
3. When two units in one building report the same problem, is it one incident or two pages?
4. How many people are tried when the on-call tech does not answer, and is each attempt billed?
5. Do leasing callers all get the same information from your listing sheet, whoever answers?
6. What reaches your software as a work order, and what arrives only as an email?
7. If a freeze doubles calls mid-month, which rate applies, and when can you change plans?

Before go-live, set up and test the forwarding on your main number; our guide on [how to forward calls to an answering service](/blog/how-to-forward-calls-to-an-answering-service) lists the carrier codes and the test calls to place. For general small-business answering plans, see [the best answering services for small business](/blog/best-answering-services-small-business).

## Where Callbrisk fits

Callbrisk answers property management lines after hours and during overflow, billed per agent hour for handle time at its published ranges, with any minimum and contract terms set in your proposal. Agents apply your written emergency list, page the on-call contact or an approved vendor, and log routine requests for the morning. If your portfolio sends only a handful of after-hours calls a week, a low-entry per-minute plan or Buildium's per-unit price may cost less once a proposal minimum applies. [Share your door count and on-call setup](/contact) for a suggested coverage plan, or see the [pricing page](/pricing) for how hourly billing works.

## Sources

All read 15 December 2026 on each company's own website:

- AnswerFirst, [pricing](https://answerfirst.com/pricing/) and [real estate and property management answering](https://answerfirst.com/real-estate-answering-service/)
- Abby Connect, [pricing](https://www.abby.com/pricing) and [property management answering service](https://www.abby.com/industries/property-management/)
- Buildium, [Maintenance Contact Center](https://www.buildium.com/maintenance-contact-center/)
- MAP Communications, [pricing](https://www.mapcommunications.com/pricing/) and [property management answering service](https://www.mapcommunications.com/industries/property-management/)
- PATLive, [pricing](https://www.patlive.com/pricing/) and [property management](https://www.patlive.com/industries/property-management/)
- Smith.ai, [receptionist pricing](https://smith.ai/pricing/receptionists)
- Specialty Answering Service, [pricing](https://specialtyansweringservice.net/pricing/) and [property management answering service](https://www.specialtyansweringservice.net/property-management-answering-service)
- Callbrisk, [pricing](/pricing) and [property management answering service](/services/answering-services/property-management)`,
    relatedServices: ["answering-services/property-management", "after-hours-overflow", "answering-services/real-estate"],
    faqs: [],
  },
];

/** "Keep reading" links for the posts above, merged into relatedPostSlugs in ./index. */
export const relatedPostSlugsC: Record<string, string[]> = {
  "buying-solar-appointments-vs-setting-your-own": [
    "appointment-setting-cost",
    "lead-qualification-process",
    "what-is-pay-per-call",
  ],
  "how-to-forward-calls-to-an-answering-service": [
    "answering-service-cost",
    "best-answering-services-property-management",
    "best-answering-services-small-business",
  ],
  "best-answering-services-property-management": [
    "how-to-forward-calls-to-an-answering-service",
    "answering-service-cost",
    "best-answering-services-small-business",
  ],
};
