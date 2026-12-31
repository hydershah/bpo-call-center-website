import type { Post } from "@/lib/types";

/**
 * Guides added 15 Dec 2026 (new-pages queue rows 2–4), 18 Dec 2026 (row 5, mortgage lead generation laws), 19 Dec 2026 (row 6, in-house vs virtual receptionist cost; BLS figures read 19 Dec) and 20 Dec 2026 (row 18, property maintenance emergency list; statutes and agency pages read 20 Dec). Kept in their own file so they do not collide with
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
    updated: "2026-12-31",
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

A common setup combines them: no-answer and busy forwarding during business hours for overflow, and all-call or scheduled forwarding after closing. Each type you turn on needs its own test. All-call forwarding also sends spam, wrong numbers and hang-ups to the service, and plans differ on whether those calls are billed: [how answering services count minutes and calls](/blog/answering-service-cost#how-do-answering-services-count-minutes-and-calls) sets out what each provider's page said on 23 December 2026 about billing spam, wrong-number and short calls and after-call wrap-up, including where a page says nothing. If you take calls from the road, for example while hooking up a vehicle, no-answer forwarding left on all day lets the service catch what you cannot pick up; our [towing answering service](/services/answering-services/towing) page shows how those calls are sorted.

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
    updated: "2026-12-29",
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

For a wider field than the eight services here, our guide to [answering service prices by pricing model](/blog/answering-service-cost) sets out the plans of 11 providers as re-read on 23 December 2026, with each plan's overage rate and billing increment where its pricing page states them, and what 30-second or full-minute rounding adds to a short message call.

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

For the first question, our [property maintenance emergency list](/blog/property-maintenance-emergency-list) gives a three-tier starting point, the state habitability rules behind it and an after-hours script.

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
  {
    slug: "mortgage-lead-generation-laws",
    title: "Mortgage Lead Generation Laws: Paying for Leads, State Licenses and Calling Rules",
    metaTitle: "Mortgage Lead Generation Laws and Calling Rules",
    metaDescription:
      "Mortgage lead generation laws for lenders: RESPA Section 8 and per-lead vs per-loan pay, the CFPB's 2023 opinion, state lead generator licenses, TCPA rules.",
    excerpt:
      "For lenders and brokers who buy leads or call borrowers: how RESPA Section 8 treats each way of paying a lead seller, where the CFPB's 2023 platform opinion stands, which states license lead generators, the federal calling rules and a checklist to run before you sign or dial.",
    date: "2026-12-18",
    category: "Lead Generation",
    primaryKeyword: "mortgage lead generation laws",
    body: `Three bodies of law decide whether a mortgage lead practice is legal. RESPA Section 8 bars paying for referrals but allows paying fair value for real services. Some states license lead generators; Connecticut requires a license. The TCPA and the Telemarketing Sales Rule decide whom you may call, how and when. Of the usual pricing models, paying a seller per closed loan is the hardest to defend as payment for services.

This page is for the lender or broker who signs lead contracts and sets calling policy. It is published by Callbrisk, a call center that calls lenders' leads and bills per agent hour, and it is not legal advice. Every statute, regulation and regulator page cited was read on 18 December 2026 (the three texts on rates and terms on 26 December); where the law is unsettled, the page says so.

## Which law answers which question

| The question in front of you | The law that answers it | Primary text |
|---|---|---|
| May I pay this seller the way the contract says? | RESPA Section 8 and Regulation X | 12 USC 2607; 12 CFR 1024.14 |
| Does a comparison site's ranking or transfer turn my payment into a referral fee? | The CFPB's 2023 advisory opinion | 88 FR 9162 |
| Does the seller need a state license, and may I buy from it if it has none? | State mortgage licensing law | The state table below |
| May I call or text this number, and how? | FCC TCPA rules, the FTC's Telemarketing Sales Rule, state law | 47 CFR 64.1200; 16 CFR 310 |
| May a credit bureau sell me this list? | Fair Credit Reporting Act, as amended in 2025 | Public Law 119-36 |
| What may a caller say about rates and terms? | SAFE Act, Regulation H, Regulation Z | [12 USC 5102(4)](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap51-sec5102.htm); [12 CFR 1008.103(c)(2)](https://www.ecfr.gov/current/title-12/section-1008.103); [12 CFR 1026.24](https://www.ecfr.gov/current/title-12/section-1026.24) |

## RESPA Section 8: what you may pay a lead seller for

Section 8(a) forbids both sides, the one paying and the one paid, from exchanging "any fee, kickback, or thing of value" when there is an understanding that settlement business on a federally related mortgage loan will be sent over ([12 USC 2607(a)](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap27-sec2607.htm)). Making a loan is a settlement service, so a lender that pays for leads is inside the rule along with the seller it pays. Regulation X spells out that one company paying another for referrals is barred ([12 CFR 1024.14(b)](https://www.ecfr.gov/current/title-12/section-1024.14)).

Three definitions decide most lead contracts:

- **Referral.** Any action "directed to a person" that has "the effect of affirmatively influencing the selection" of a provider by someone who will pay for the service (1024.14(f)(1)). The CFPB's [RESPA FAQs](https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/real-estate-settlement-procedures-act/real-estate-settlement-procedures-act-faqs/) call the line between a referral and a marketing service "a fact-specific question".
- **Services actually performed.** Section 8(c)(2) allows payment "for services actually performed". When a payment "bears no reasonable relationship to the market value" of what was provided, the excess is not for services, and the value of the business a referral brings is left out of that test (1024.14(g)(2)).
- **Pattern.** A thing of value received repeatedly and "connected in any way with the volume or value of the business referred" is evidence of an agreement to refer (1024.14(e)). An employer's payments to its own employees for referrals are allowed (1024.14(g)(1)(vii)); payments to outside companies get no such exception.

### Pay per lead, per transfer, per application or per closed loan

The pricing model tells counsel what the money tracks. The further it moves from data delivered toward loans closed, the harder it is to show the payment is for services rather than referrals.

| How you pay | What the payment tracks | What counsel will test | What regulators have said |
|---|---|---|---|
| Flat fee, or a fixed price per contact record | Delivery of data or marketing | Whether the price fits the market value of the data, and whether the seller tells borrowers to use you | Excess over market value is not for services (1024.14(g)(2)) |
| Fee per lead from a party who talks to the borrower | Borrowers the seller sends you | Whether the seller only passed on details or steered the borrower to you | In [RGC Services](https://files.consumerfinance.gov/f/documents/201701_cfpb_RGCServices-consent-order.pdf) (2017), a brokerage was paid "a variable fee based on the number of consumers" it shared; the CFPB found its agents "referred these buyers" and treated the fees as referral payments |
| Per live transfer | A borrower put on the line with you | How the seller picks the lender and what it tells the borrower | The 2023 opinion's warm-handoff example (below); in [Planet Home Lending](https://files.consumerfinance.gov/f/documents/201701_cfpb_PlanetHomeLending-consent-order.pdf) (2017) the servicer transferred interested callers to a "preferred partner" |
| Per application received | A step toward your loan | Pay tied to the borrower acting on the referral | In Connecticut, pay contingent on an application falls outside a licensed lead generator's protection from broker treatment (state table) |
| Per closed loan, or a share of loan proceeds | Loans that fund | Pay connected with the "value of the business referred" (1024.14(e)) | In Planet Home Lending, the lender split loan-sale proceeds 50/50 with the servicer that referred borrowers; the CFPB found a Section 8(a) violation |

Both consent orders were entered without the companies admitting or denying the findings. They show how the CFPB read those facts; they are not court rulings.

Penalties are set in [12 USC 2607(d)](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap27-sec2607.htm): a fine of up to $10,000, imprisonment of up to one year or both, and liability to the person charged for the settlement service of three times the charge paid. The CFPB, HUD and a state's attorney general or insurance commissioner may sue to stop violations.

## The CFPB's 2023 opinion on comparison-shopping and lead platforms

In February 2023 the CFPB issued an advisory opinion on [digital mortgage comparison-shopping platforms](https://www.consumerfinance.gov/rules-policy/final-rules/real-estate-settlement-procedures-act-regulation-x-digital-mortgage-comparison-shopping-platforms-and-related-payments-to-operators/), including platforms that generate leads for the lenders on them (88 FR 9162, effective 13 February 2023). It says an operator receives a prohibited referral fee when three things are true:

1. The platform "non-neutrally uses or presents information" about participating providers.
2. That presentation steers the consumer, or affirmatively influences which provider they choose.
3. The operator is paid, at least in part, for that referral activity.

A higher fee from one lender than from others can be evidence of a referral fee, and equal fees do not cure steering. Neutral criteria named in the opinion include APR, objective consumer satisfaction information and factors the consumer selects. Its examples of violations include ranking the highest bidder as the "best match", rotating paying lenders through the top spot, promoting one lender by text or email after a neutral ranking, and a "warm handoff" in which a borrower who filled in a long form is transferred to whichever lender answered a push notification first.

**Status, checked 18 December 2026: not withdrawn.** On 12 May 2025 the CFPB withdrew 67 guidance documents ([90 FR 20084](https://www.govinfo.gov/content/pkg/FR-2025-05-12/html/2025-08286.htm)); this opinion is not on that list, and the CFPB's [guidance page](https://www.consumerfinance.gov/compliance/guidance/) still lists it under advisory opinions. The same notice did withdraw Circular 2024-01 on steering by digital intermediaries, which is a different document. The notice also said the Bureau would keep reviewing its guidance, so check that page again before relying on the opinion, and ask counsel how much weight a court would give it. Section 8 itself is unchanged.

For a lender, the practical point: if you pay a platform for placement or for transfers, get in writing how it ranks lenders and how it picks the lender that receives each borrower.

## States that license or regulate mortgage lead generators

We list only states whose own statute, regulation or regulator page we read on 18 December 2026. A state missing from this table is one we did not confirm, not one without a rule: many states define "mortgage broker" broadly enough to reach a paid referral.

| State | What the state's own text says | What to ask the seller | Source |
|---|---|---|---|
| Connecticut | Since 1 January 2018, no one may act as a lead generator without a license unless exempt (Conn. Gen. Stat. 36a-486(b)(5)); exemptions include federally insured banks and credit unions and some of their subsidiaries, licensed lenders and brokers, consumer reporting agencies and employees of licensed or exempt lead generators. A lead generator is anyone paid to sell leads, generate or augment leads for another person, or direct a consumer to a lender through marketing "including... telemarketing" (36a-485(14)). Licensed lenders, brokers and loan originators may not use an unlicensed, non-exempt lead generator (36a-486(b)(1)). The statute says a licensed lead generator is not deemed a lender, broker or loan originator when its pay is not contingent on a closed loan or a received application and it does not place leads by the consumer's financial criteria; pay tied to closings or applications falls outside that protection (36a-486(a)). | Its NMLS number, checked on NMLS Consumer Access, and how it is paid | Department of Banking, [lead generator licensing](https://portal.ct.gov/dob/consumer-credit-licensing-info/consumer-credit-licensing-information/lead-generator-licensing-in-connecticut) and [licensed lead generators](https://portal.ct.gov/dob/consumer-credit-licenses/consumer-credit-licenses/lead-generators-licensed-in-connecticut) (list dated 2 December 2026); [Chapter 668](https://www.cga.ct.gov/current/pub/chap_668.htm) |
| Ohio | "Mortgage broker" includes an entity paid for "referring a borrower to a mortgage lender" ([Ohio Rev. Code 1322.01(Y)](https://codes.ohio.gov/ohio-revised-code/section-1322.01)). The Residential Mortgage Lending Act provides for a person registered "solely to sell leads" ([1322.17](https://codes.ohio.gov/ohio-revised-code/section-1322.17)), and a registrant must register every office where leads are solicited or received from Ohio residents ([Ohio Adm. Code 1301:8-7-02(A)(1)](https://codes.ohio.gov/ohio-administrative-code/rule-1301:8-7-02)). | Its Ohio registration under Chapter 1322, shown in NMLS | Ohio Laws, the state's official code site |
| Virginia | A "lead generator" collects and transmits a borrower's contact details and minimal loan information, and is left out of "mortgage broker" while it does nothing else that needs a broker license. A seller that collects a Social Security number, or enough to evaluate creditworthiness, is not a lead generator under the rule ([10VAC5-160-10](https://law.lis.virginia.gov/admincode/title10/agency5/chapter160/section10/)). | Which fields its form collects; if it collects credit details, its Virginia broker license | Virginia Administrative Code (State Corporation Commission rules) |

Two points from the Connecticut text are worth reading twice. The rule binds licensed buyers as well as the seller, and its definition names telemarketing, so ask counsel whether any call vendor that directs Connecticut borrowers to you, a call center included, falls inside it. Section 36a-497(b)(1) also requires licensed lead generators to carry a "lead generator only" statement in their mortgage ads and in lead solicitations by mail, email or website, so its absence on a seller's form is a question to ask.

## Calling rules: consent, Do Not Call and hours

The FCC's TCPA rules ([47 CFR 64.1200](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200)) and the FTC's Telemarketing Sales Rule ([16 CFR 310](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4)) both reach outbound mortgage marketing calls.

| Rule | What it requires | Text |
|---|---|---|
| Autodialed or prerecorded marketing calls and texts to cell phones | Written consent from the borrower before the first call | 64.1200(a)(2) |
| Prerecorded marketing calls to a home line | The same written consent | 64.1200(a)(3) |
| What written consent is | An agreement signed by the borrower in which "the seller" is clearly authorized to place such calls to a stated number, disclosing that signing is not a condition of purchase; the seller is the company the call is made for, so a form naming only the lead seller may not cover your calls | 64.1200(f)(9), (f)(10) |
| National Do Not Call Registry | No telephone solicitations to registered home numbers; the safe harbor speaks to the caller and to the company "on whose behalf" calls are made, so both need a scrub process | 64.1200(c)(2) |
| Established business relationship | 18 months after a transaction with you, 3 months after an inquiry to you (FCC); 540 and 90 days (TSR). A bought lead does not by itself create one with you, and a request to stop calling terminates it | 64.1200(f)(5); 16 CFR 310.2(q) |
| Written agreement under the TSR | For a registered number, a written authorization that names the company whose calls it allows, with the number and a signature | 16 CFR 310.4, paragraph (b)(1)(iii)(B) |
| Registry scrub | A safe harbor needs written procedures, staff training and registry data pulled within the past 31 days | 64.1200(c)(2)(i); 310.4(b)(3) |
| Calling hours | Only from 8 in the morning to 9 at night by the borrower's clock | 64.1200(c)(1); 310.4(c) |
| Revoking consent | Honored within 10 business days. A caller may name an exclusive opt-out method from those the rule lists and must disclose it on the call or text; a caller that names none must accept any reasonable request | 64.1200(a)(10), (a)(11) |

The TSR does not cover banks, federal credit unions or federal savings and loans, but the FTC's [compliance guide](https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule) says a non-bank company telemarketing on a bank's behalf is covered; the FCC's rules apply either way. The one-to-one consent requirement the FCC adopted in 2023 never applied; a federal appeals court, the Eleventh Circuit, set it aside in January 2025 ([Insurance Marketing Coalition v. FCC](https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf)), and the current consent definition has no such wording. State telemarketing laws can add consent, hours and registration rules, so have counsel check each state you call into.

How each lead source maps to these windows, and a call workflow that respects them, is in [our guide to generating mortgage leads source by source](/blog/how-to-generate-mortgage-leads).

## Trigger leads under the Homebuyers Privacy Protection Act

The [Homebuyers Privacy Protection Act](https://www.govinfo.gov/content/pkg/PLAW-119publ36/html/PLAW-119publ36.htm) (Public Law 119-36) was approved on 5 September 2025 and took effect 180 days later, in early March 2026. A credit bureau may now furnish a report based on a mortgage credit request only for a firm offer of credit or insurance, and only to a company with the borrower's documented authorization, the originator or servicer of the borrower's current mortgage, or a bank or credit union holding a current account for the borrower. The Act limits what a bureau may furnish; it does not make any call permitted. The routes, the open questions and how to rebuild without bought lists are in [what the trigger-lead law changed for lenders](/blog/mortgage-trigger-leads).

## Before you buy or call: a decision table

The starting positions below are general guidance from our reading of the texts cited above, not legal advice and not a risk rating for your program. Facts such as who talks to the borrower, what is said and how the price was set can move any row, so treat each one as a prompt for counsel.

| Practice | Starting position | Check before you sign or dial |
|---|---|---|
| Buying contact records at a flat price per record from a seller that does not talk to borrowers | Workable with checks | Price against market value; consent wording names your company; seller's license in the borrower's state |
| Paying per lead to a party that advises borrowers, such as an agent or a servicer | Counsel first | Whether the party steers borrowers to you (RGC Services) |
| Paying a comparison site for placement or priority | Counsel first | How it ranks lenders and whether the order uses neutral criteria (2023 opinion) |
| Buying live transfers | Counsel first | How the lender is chosen for each borrower and what the transfer script says |
| Paying per closed loan, or a share of loan proceeds, to anyone who is not your employee | Highest Section 8 exposure of the models here | Counsel review of the payment formula before signing; in Connecticut, pay tied to a closed loan also falls outside the 36a-486(a) protection for licensed lead generators |
| Buying leads on Connecticut borrowers | Licensed or exempt sellers only | NMLS Consumer Access |
| Autodialing or texting bought leads | Not without written consent that authorizes your company | The consent record for a sample of leads |
| Calling a bought lead whose number is on the registry | Not without a signed written agreement covering your company | A bought lead gives you no established business relationship |
| Calling your own applicant two months after the application | Workable inside the inquiry window | No do-not-call request on file; hours; dialing method |
| Buying a trigger list | Only if you qualify under one of the Act's routes | Which route you rely on, and the firm offer |

### Checklist

1. Write down what the payment formula tracks: data delivered, borrowers transferred, applications or funded loans.
2. Ask the seller how it chooses which lender gets each borrower, and what its forms and callers tell borrowers.
3. Collect the seller's state licenses or registrations, and check Connecticut sellers on NMLS Consumer Access.
4. Ask which fields the seller's form collects; credit details can change the licensing answer, as in Virginia.
5. Pull the consent record for a sample of leads: exact wording, date and time, page, phone number, and whether it names your company.
6. Check every number against your own do-not-call list and against registry data pulled within the past 31 days.
7. Dial only inside the borrower's local calling window (8 in the morning to 9 at night), and pass every opt-out to each system that can call or text that number within 10 business days.
8. Ask whether any list was built from a credit bureau report after a mortgage inquiry, and if so, which route lets you receive it.
9. Put the lead agreement, and any calling vendor's agreement, in front of counsel before launch.

## Where Callbrisk fits

Callbrisk is a call center. Its agents call the mortgage leads and inquiries you already hold, qualify each borrower against your criteria, then book an appointment or transfer a live call to your licensed loan officers. Mortgage calling programs are billed per agent hour, not per loan funded; Callbrisk does not sell lead lists or give legal advice. Have counsel review any calling agreement, ours included, under Section 8 and the licensing rules of the states you lend in.

Our [phone lead generation programs](/services/lead-generation) page shows what a program can include, and the [per-agent-hour ranges](/pricing) are published. If you hold leads your loan officers cannot reach in time, [tell us which lead sources you have and who takes the transfers](/contact).

## Sources

Read on 18 December 2026:

- 12 USC 2607, [RESPA Section 8](https://www.govinfo.gov/content/pkg/USCODE-2023-title12/html/USCODE-2023-title12-chap27-sec2607.htm), subsections (a), (c)(2) and (d)
- 12 CFR 1024.14, [Regulation X](https://www.ecfr.gov/current/title-12/section-1024.14), paragraphs (b), (e), (f)(1), (g)(1)(vii) and (g)(2)
- CFPB, [RESPA FAQs](https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/real-estate-settlement-procedures-act/real-estate-settlement-procedures-act-faqs/)
- CFPB, [advisory opinion on digital mortgage comparison-shopping platforms](https://www.govinfo.gov/content/pkg/FR-2023-02-13/html/2023-02910.htm), 88 FR 9162, and its [rule page](https://www.consumerfinance.gov/rules-policy/final-rules/real-estate-settlement-procedures-act-regulation-x-digital-mortgage-comparison-shopping-platforms-and-related-payments-to-operators/)
- CFPB, [withdrawal of guidance documents](https://www.govinfo.gov/content/pkg/FR-2025-05-12/html/2025-08286.htm), 90 FR 20084, and the [guidance page](https://www.consumerfinance.gov/compliance/guidance/)
- CFPB consent orders, [RGC Services, 2017-CFPB-0009](https://files.consumerfinance.gov/f/documents/201701_cfpb_RGCServices-consent-order.pdf) and [Planet Home Lending, 2017-CFPB-0007](https://files.consumerfinance.gov/f/documents/201701_cfpb_PlanetHomeLending-consent-order.pdf)
- Connecticut Department of Banking, [lead generator licensing](https://portal.ct.gov/dob/consumer-credit-licensing-info/consumer-credit-licensing-information/lead-generator-licensing-in-connecticut) and [licensed lead generators](https://portal.ct.gov/dob/consumer-credit-licenses/consumer-credit-licenses/lead-generators-licensed-in-connecticut); Conn. Gen. Stat. [Chapter 668](https://www.cga.ct.gov/current/pub/chap_668.htm), sections 36a-485, 36a-486 and 36a-497
- Ohio Rev. Code [1322.01](https://codes.ohio.gov/ohio-revised-code/section-1322.01) and [1322.17](https://codes.ohio.gov/ohio-revised-code/section-1322.17); Ohio Adm. Code [1301:8-7-02](https://codes.ohio.gov/ohio-administrative-code/rule-1301:8-7-02)
- Virginia Administrative Code [10VAC5-160-10](https://law.lis.virginia.gov/admincode/title10/agency5/chapter160/section10/)
- 47 CFR [64.1200](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200): (c)(1), (c)(2), (a)(2), (a)(3), (a)(10), (a)(11), (f)(5), (f)(9) and (f)(10)
- 16 CFR [310.2(q)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.2) and [310.4](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4); FTC, [Complying with the Telemarketing Sales Rule](https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule)
- Eleventh Circuit, [Insurance Marketing Coalition v. FCC](https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf), filed 24 January 2025
- [Public Law 119-36](https://www.govinfo.gov/content/pkg/PLAW-119publ36/html/PLAW-119publ36.htm), Homebuyers Privacy Protection Act

Read on 26 December 2026 (the table row on rates and terms): 12 USC 5102(4), the SAFE Act definition of a loan originator; 12 CFR 1008.103(c)(2), the Regulation H reading of "offers or negotiates", including steering; 12 CFR 1026.24, Regulation Z advertising rules (eCFR, current to 22 December 2026).

*Not legal advice. This page states what the cited texts say as read on 18 and 26 December 2026; state laws change, and how a rule applies to your program is a question for your counsel.*`,
    relatedServices: ["lead-generation", "live-transfers", "lead-qualification"],
    faqs: [],
  },
  {
    slug: "in-house-receptionist-vs-virtual-receptionist-cost",
    title: "In-House Receptionist vs Virtual Receptionist: Cost, Coverage and When to Hire",
    metaTitle: "In-House vs Virtual Receptionist: Cost Compared",
    metaDescription:
      "What a front-desk hire costs on BLS wage and benefit data, how many hours one person covers, and when a virtual receptionist or answering service costs less.",
    excerpt:
      "A front-desk hire priced line by line from the newest BLS wage and benefit releases, the staff it takes to cover 40, 60 or 168 hours a week, the cost per call at three call volumes, and a decision table for hiring, outsourcing or splitting the job.",
    date: "2026-12-19",
    category: "Pricing",
    primaryKeyword: "cost of receptionist vs virtual receptionist",
    body: `A receptionist on the US median wage costs about $47,300 to $49,900 a year with employer benefits, and is at the desk for roughly 40 of the week's 168 hours. A virtual receptionist is priced on the calls you get, not on a shift. Callbrisk publishes per-agent-hour ranges of $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore.

The cost of a receptionist vs a virtual receptionist turns on three numbers you can check: what the hire costs with benefits, how many hours of the week you need answered, and how many calls arrive in those hours. This guide works each one out from Bureau of Labor Statistics releases, read on 19 December 2026, and ends with a decision table and a four-week call audit.

## What does an in-house receptionist cost?

Start from the wage, then add what an employer pays on top of it. Every input below comes from a BLS release named in the row; the rest is arithmetic shown on the page.

| Line | Amount | Where it comes from |
|---|---|---|
| Median hourly wage, receptionists and information clerks | $18.27 | BLS Occupational Employment and Wage Statistics (OEWS), May 2025, released 15 May 2026, as published in the Occupational Outlook Handbook |
| Median annual wage | $38,010 | Same release (2,080 paid hours) |
| Employer benefits other than paid leave, per $1 of pay: office and administrative support jobs | $0.31 | BLS Employer Costs for Employee Compensation (ECEC), September 2026, Table 4: $11.59 benefits minus $2.78 paid leave, divided by $28.14 ($25.36 wages plus $2.78 paid leave) |
| The same, private employers with 1 to 49 workers (all jobs) | $0.25 | ECEC September 2026, Table 6: $9.79 minus $2.33, divided by $30.36 ($28.03 plus $2.33) |
| Wage plus benefits, a year | $47,350 to $49,910 | $38,010 × 1.246 (small-employer rate) and × 1.313 (office-jobs rate) |
| Wage plus benefits, a month | $3,946 to $4,159 | The line above divided by 12 |
| Wage plus benefits, per paid hour | $22.76 to $23.99 | $18.27 × the same two rates |

Paid leave is left out of the benefit rate on purpose. The 2,080 paid hours in the annual wage already pay for holidays and vacation days, so adding paid leave again would count it twice. For the same reason, the other benefits are divided by wages plus paid leave, which is the pay a 2,080-hour salary covers. Those other benefits, such as health insurance, retirement contributions and the payroll taxes an employer owes by law, are added on top.

Two caveats about the rates. BLS publishes the small-employer figure for all jobs, not for office jobs alone, so it is the closer match for a 10-person business but a rougher one for the occupation. And the September 2026 release is the newest; the next one is scheduled for 11 March 2027.

What the table leaves out is just as real: job ads and interview time, the first weeks of training, a desk, a phone and software seats, someone to supervise the role, and overtime on busy days. The hiring cost repeats, too. BLS projects about 105,100 openings for receptionists every year through 2035, all of them to replace people who leave the job, while total employment shrinks slightly.

## How much does pay vary by market and industry?

The median is the middle of a wide range. BLS reports the hourly wage at the 10th and 90th percentiles; the annual figures here multiply them by 2,080 hours, then add the same two benefit rates.

| Where your local pay sits | Hourly wage | Wages a year | Wage plus benefits, a year | A month |
|---|---|---|---|---|
| Lowest-paid 10% earn less than | $13.83 | $28,766 | $35,835 to $37,773 | $2,986 to $3,148 |
| Median | $18.27 | $38,010 | $47,350 to $49,910 | $3,946 to $4,159 |
| Highest-paid 10% earn more than | $24.01 | $49,941 | $62,212 to $65,576 | $5,184 to $5,465 |

By industry, the May 2025 median was $19.00 an hour in healthcare and social assistance and $18.56 in professional, scientific and technical services, which includes law and accounting offices. For your own state or metro area, use the State & Area Data tab on the [BLS receptionists page](https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm) and swap your local median into the first table.

## How many hours of the week does one receptionist cover?

A full-time hire is paid for 2,080 hours a year but sits at the desk for fewer of them. On the ECEC figures, paid leave costs $2.78 for every $25.36 of wages in office jobs, which leaves about 1,875 working hours a year; at the small-employer rate ($2.33 per $28.03) it is about 1,920. Lunch breaks come out of the day as well.

That gap decides the real cost of coverage. The table spreads the hours you want answered across those working hours.

| Hours you want answered | Hours a year | Full-time staff needed | Wage plus benefits, a year |
|---|---|---|---|
| Weekdays, 9 a.m. to 5 p.m. (40 a week) | 2,080 | 1.08 to 1.11 | $51,300 to $55,400 |
| Weekdays, 8 a.m. to 6 p.m. (50 a week) | 2,600 | 1.35 to 1.39 | $64,100 to $69,200 |
| Weekdays, 7 a.m. to 7 p.m. (60 a week) | 3,120 | 1.62 to 1.66 | $76,900 to $83,100 |
| Every hour of every day (168 a week) | 8,736 | 4.55 to 4.66 | $215,400 to $232,600 |

The lower figure in each row uses the small-employer rates and the higher one the office-jobs rates. The table adds no premium for night or weekend shifts and no cover for lunch, and a fraction of a person usually means a part-timer or overtime. Even the first row costs more than one salary, because someone has to answer while the receptionist is on vacation or out sick.

## What does a hire cost per call?

A salary does not change with call volume, so the cost of each answered call depends on how busy the phone is. Here one hire covers business hours on about 21.7 working days a month, at the $3,946 to $4,159 monthly cost from the first table, and does nothing but answer the phone.

| Calls a day | Calls a month | Hire cost per call |
|---|---|---|
| 8 | 174 | $22.68 to $23.90 |
| 20 | 434 | $9.09 to $9.58 |
| 40 | 868 | $4.55 to $4.79 |

Phones are rarely the whole job, though. If your receptionist spends half the day on visitors, payments and filing, only about half of that cost is buying phone coverage, and that half is the fair number to set against an outside service. The reverse also holds: if the phone keeps one person busy all day, an in-house hire can cost less per call than paying by the minute.

## What does a virtual receptionist cost instead?

Outside services charge for use rather than for a shift. Plans are sold per minute of receptionist time, per call, as monthly bundles with an overage rate, or per agent hour. Our [answering service cost guide](/blog/answering-service-cost) lists published prices by model, and [eight answering services compared on their published prices](/blog/best-answering-services-small-business) sets their billing rules side by side.

With Callbrisk's [virtual receptionist service](/services/virtual-receptionist), remote staff answer as your front desk: they put callers through to the right person, book into your calendar and take intake details. Its published ranges are per agent hour: $25–$45 onshore, $8–$18 nearshore and $6–$14 offshore, as listed on the [pricing page](/pricing). For scale only, take the 20-calls-a-day office from the table above with four-minute calls: about 29 hours of call time a month. Twenty-nine hours at those ranges comes to $725–$1,305 onshore, $232–$522 nearshore and $174–$406 offshore. Treat that as a scale check, not a quote: your written proposal states how a receptionist line is metered, any monthly minimum and whether nights or holidays are priced differently.

Two more differences matter as much as price. One employee answers one call at a time, so ask any provider how many people can pick up your line at once when three calls land together. And the outside team only knows what you write down, so the instructions you hand over decide how well calls go.

## When does hiring win, and when does outsourcing?

| Your situation | Usually the better buy | Why |
|---|---|---|
| Walk-in visitors, payments, check-ins or paperwork fill much of the day | An in-house hire, with an outside service for overflow and after hours | The phone is only part of the job, and remote staff cannot greet anyone |
| Calls need systems or knowledge you will not share outside the business | An in-house hire | An outside receptionist can only follow the access and answers you give it |
| The phone keeps one person busy all day, within business hours | Price both for the same month | A fixed salary spread over many calls can beat a per-minute plan |
| A few calls an hour, mostly messages, transfers and bookings | A virtual receptionist | You would otherwise pay for desk hours with no calls in them |
| Calls arrive in the evening, at weekends or in bursts | An [after-hours and overflow answering service](/services/after-hours-overflow) | One hire covers about 40 of the 168 weekly hours |
| Agents on showings who miss buyer and seller calls | A [real estate answering service](/services/answering-services/real-estate) | Calls come while you are away from the phone, not at a desk |
| Most calls are short, repeated questions | An [AI receptionist with live agents behind it](/services/ai-receptionist) | Routine answers can be automated, with a person taking over when needed |

Many small offices end up with a split: a part-time front desk for visitors and paperwork, and an outside service for the phone outside those hours and at peaks. The coverage table shows why: the hours an employee is not at the desk are where most of the cost of full in-house coverage sits.

## Before you decide: a four-week call audit

Pull four weeks of data from your phone system or carrier call log before you choose. Every provider, and your own budget, will need the same numbers.

1. **Calls per day and per hour.** The busiest hour matters more than the daily average.
2. **Average talk time.** Per-minute and per-hour plans are priced on it.
3. **Calls outside business hours and missed calls.** Count voicemails and hang-ups as well as answered calls.
4. **Calls at the same moment.** If two or three calls often overlap, one receptionist will miss some.
5. **What callers want.** Sort a sample into messages, transfers, bookings, quotes and urgent calls.
6. **What the front desk does besides the phone.** List the tasks and roughly how many hours each takes.
7. **One month, priced in writing.** Give each provider the same month and ask for the rate, the billing unit, rounding, any minimum and after-hours pricing.

If you outsource, forwarding is the last step: [how to forward calls to an answering service](/blog/how-to-forward-calls-to-an-answering-service) covers carrier codes, schedules and the test calls to place before go-live. To get Callbrisk's written price for your month, [send the call counts from this audit](/contact).

## Sources and method

- US Bureau of Labor Statistics, [Occupational Outlook Handbook: Receptionists](https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm): May 2025 median pay, 10th and 90th percentile wages and industry medians (OEWS data released 15 May 2026), plus 947,500 jobs in 2025 and projected openings (BLS Employment Projections, 2025–35). Read 19 December 2026.
- BLS, [Employer Costs for Employee Compensation, September 2026](https://www.bls.gov/news.release/ecec.nr0.htm) (USDL-26-1860, released 16 December 2026): [Table 4, private industry by occupational group](https://www.bls.gov/news.release/ecec.t04.htm), and [Table 6, private industry by establishment size](https://www.bls.gov/news.release/ecec.t06.htm). Read 19 December 2026.
- Callbrisk, [pricing](/pricing): published per-agent-hour ranges ("ranges, not a quote").

Method: annual wages are hourly wages × 2,080 paid hours. Benefit rates are ECEC benefit costs minus paid leave, divided by wages and salaries plus paid leave, per hour worked. Working hours are 2,080 divided by (1 + paid leave ÷ wages). Coverage cost is staff needed × wage plus benefits. Figures are national; local wages differ, and none of this is a quote.`,
    relatedServices: ["virtual-receptionist", "answering-services", "after-hours-overflow"],
    faqs: [],
  },
  {
    slug: "property-maintenance-emergency-list",
    title: "What Is Considered a Maintenance Emergency? A Tiered List for Property Managers",
    metaTitle: "Maintenance Emergency List for Property Managers",
    metaDescription:
      "Which tenant calls get an after-hours page: a three-tier maintenance emergency list, habitability rules, a call script and a checklist for your answering line.",
    excerpt:
      "A three-tier list that tells your answering line which tenant calls page the on-call tech tonight, which wait for the first morning dispatch and which become routine work orders, with the habitability rules behind it, an after-hours call script and a printable checklist.",
    date: "2026-12-20",
    category: "Guides",
    primaryKeyword: "what is considered a maintenance emergency",
    body: `A maintenance emergency is a condition that puts someone in danger, is causing property damage that grows by the hour, or leaves a unit without a service the law treats as basic, such as heat, water or a lock that works. If it can safely wait until the office opens, it is not an emergency, even when the tenant is upset.

This page is for the property manager who decides which after-hours calls wake the on-call tech. It sorts tenant calls into three tiers, gives each tier one handling rule, and ends with a script and a checklist you can hand to whoever answers your line at night. It is published by Callbrisk, which answers property management lines. **General guidance, not legal advice:** your leases, local code and counsel set the final list. Every statute and agency page cited below was read on 20 December 2026.

## Three tiers, three call-handling rules

Many after-hours policies use two buckets, emergency and everything else. Two buckets fail on the calls in the middle: a building with no hot water, a smoke alarm that has stopped working, a refrigerator that died at 11 p.m. None of them justifies a 2 a.m. page, but none should sit in a queue for three days either. A middle tier fixes that.

| Tier | The test | Call-handling rule | Who hears about it | What the tenant is told |
|---|---|---|---|---|
| **1. Emergency** | Danger to people now, damage spreading now, or the unit has lost heat, water or security | Page the on-call contact now; after 911 if anyone is in danger | On-call maintenance, then your backup ladder | Help is being contacted; what to do until someone calls back |
| **2. Urgent** | Safe overnight, but cannot wait for the normal repair queue | Log it for the first dispatch of the morning; page only if it gets worse or meets a trigger you set | Morning maintenance lead, flagged at the top of the summary | It is logged as urgent and someone will call by the time you set |
| **3. Routine** | Inconvenient, contained and not getting worse | Open a standard work order | Office, through your normal ticket queue | It is logged, with a reference number and the usual response time |

The tier is decided by what is happening, not by how the caller sounds. A calm tenant describing water coming through a light fixture is Tier 1; an angry tenant whose dishwasher will not drain is Tier 3.

## The maintenance emergency list, condition by condition

The right-hand column matters as much as the tier. Many disputes about after-hours calls are really about when a routine problem has turned into an urgent one.

| What the tenant reports | Tier | Moves up a tier when | First instruction to the tenant |
|---|---|---|---|
| Smell of gas, or hissing near a gas line | 1, safety first | Always Tier 1 | Leave on foot, use no switches or phones inside, call 911 and the gas utility from outside |
| Carbon monoxide alarm sounding | 1, safety first | Always Tier 1 | Get everyone outside to fresh air, then call 911 |
| Fire, smoke, sparks, or a burning smell from an outlet or panel | 1, safety first | Always Tier 1 | Leave and call 911; the page goes out after |
| Water running that the tenant cannot stop: burst pipe, supply line, water through a ceiling or light fixture | 1 | Always Tier 1 | Close the fixture or main shutoff if they know where it is; keep away from wet outlets |
| Sewage backing up through a drain, tub or toilet | 1 | Always Tier 1 | Stop using water in the unit |
| Toilet not working in a unit with only one toilet | 1 | Always Tier 1 when it is the only toilet | Ask whether a second bathroom exists before paging |
| No heat when it is colder outside than the threshold you set | 1 | Below your threshold, or a vulnerable occupant if your policy names one | Confirm the thermostat setting and the breaker before paging |
| No heat when it is milder than your threshold | 2 | The forecast drops below the threshold overnight | Log for first dispatch |
| No water to the unit | 1 | Always Tier 1 once a utility outage is ruled out | Ask whether neighbours have water too |
| No hot water for the whole building | 2, or 1 where local code sets a hot water standard you treat as a page | Several units call, or your local rule says so | Log and attach every unit that calls to one incident |
| No hot water in one unit | 2 | The water heater is leaking (then Tier 1, as active water) | Check for water on the floor near the heater |
| Whole-unit power loss, utility outage ruled out | 1 | Always Tier 1 | Check the main breaker if they can do so safely |
| One outlet, switch or light not working | 3 | It is warm, buzzing or smells burnt (then Tier 1) | Stop using it and log |
| Exterior door, lock or ground-floor window will not secure, or break-in damage | 1 | Always Tier 1 | If anyone may still be inside, leave and call 911 |
| Tenant locked out | 3, or your locksmith rule | Your policy offers paid lockout service | Give the locksmith or fee wording you supply |
| Person stuck in an elevator | 1, safety first | Always Tier 1 | Call 911 and the elevator company's emergency line |
| Elevator out, nobody trapped | 2 | It is the only elevator and a resident cannot use the stairs | Log; flag accessibility needs |
| No cooling | 2 | Heat warning in effect, a local cooling rule, or a vulnerable occupant if your policy names one | Log; give your cooling-centre or fan wording if you have one |
| Smoke or carbon monoxide alarm missing or not working, nothing sounding | 2 | Nobody can reach the unit by morning | Log as safety equipment, first dispatch |
| Refrigerator or stove not working | 3, or 2 under your policy | Your state treats the appliance as a habitability item (see California below) | Log; note food loss if mentioned |
| Roof leak during a storm | 1 if water is reaching living space, otherwise 2 | Water reaches ceilings, fixtures or wiring | Move belongings, catch the water, keep clear of fixtures |
| Slow drain, dripping faucet, appliance fault, pests seen | 3 | Water is escaping onto floors (then Tier 1) | Log |
| Noise or a neighbour dispute | Office message | A threat or a crime in progress (911) | Take the message; police matters go to 911 |

Two rules sit above the whole table. If anyone describes injury, fire or danger to life, the first instruction is to call 911, and the page follows. And when several units in one building call about one failure, the agent adds each caller to the open incident, so the on-call tech gets one updated page rather than five separate ones.

Weather drives two rows of this list: a cold snap brings the no-heat calls, a heat wave the no-cooling ones. If those nights go to an answering service billed by the minute, our [HVAC answering price comparison](/blog/best-answering-services-hvac) prices a 600-minute month and a heat-wave month at three times the calls on eight services' published plans, read 25 December 2026, so you can see how far the bill moves when the phones get busy.

## Where the law sets the floor

Habitability laws do not tell you which calls to page at night, but they decide which conditions you cannot leave in the routine queue. The examples below show how differently states write the floor; check the rules for every state and city where you manage units.

| Where | What the rule says | What it means for your list | Primary text |
|---|---|---|---|
| California | A unit is untenantable if it substantially lacks items including waterproofing, working plumbing and gas, hot and cold running water, heating and electrical lighting. Since 1 January 2026, leases entered into, amended or extended on or after that date also need a working stove and refrigerator, with some housing types excepted. A tenant may agree in the lease to supply and maintain their own refrigerator | A dead landlord-supplied refrigerator in a California unit leased under the 2026 rule is a habitability item. Move it to Tier 2 so it is first in the morning queue | Civil Code §1941.1 |
| Texas | The landlord must make a diligent effort to repair conditions that materially affect the physical health or safety of an ordinary tenant, and hot water devices that cannot supply water of at least 120°F, once the tenant gives notice and is current on rent. Notice goes to the person or place where rent is normally paid, in writing if a written lease requires it. For the tenant's repair remedies there is a rebuttable presumption that seven days is a reasonable time, and the landlord has received notice when the landlord or its agent or employee actually receives it | A logged after-hours call may matter to when a repair clock starts. Ask counsel how your call logs fit the notice rules before you set the tenant wording | Property Code §§92.052, 92.056 |
| Florida | For units other than single-family homes and duplexes, unless agreed otherwise in writing, the landlord must make reasonable provision for locks and keys, and for working heat during winter, running water and hot water | Locks, heat, water and hot water all belong on your list for apartment buildings | Statutes §83.51 (2026) |
| New York City | From 1 October to 31 May, indoor heat must reach 68°F between 6 a.m. and 10 p.m. when it is below 55°F outside, and 62°F overnight whatever the outdoor temperature. Hot water at a constant 120°F minimum is required all year | A ready-made heat threshold for the "no heat" row, and a reason to treat building-wide hot water loss as more than routine | HPD heat and hot water rules |
| HUD-assisted housing | NSPIRE sorts deficiencies as life-threatening, severe, moderate or low. Life-threatening and severe items must generally be corrected within 24 hours of the inspection notice, moderate within 30 days and low within 60. Voucher-unit owners must fix life-threatening deficiencies within 24 hours of notification | These clocks run from an inspection notice, not a tenant's phone call, but they are a useful scale for setting your tiers | 24 CFR 5.711(c); 24 CFR 982.404(a)(3); HUD NSPIRE definitions |

Local housing codes often go further than state law, especially on heat dates, temperatures and cooling. When a code sets a number, write that number into the list, so the agent applies the rule rather than a judgment call.

### Safety calls follow the agencies' own advice

For a suspected gas leak, [PHMSA's leak guidance](https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do) is to leave on foot without hunting for the source and to call 911 from a safe place. For carbon monoxide, the [CPSC](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center) says to get outside to fresh air immediately and then call 911. For water, the speed matters beyond the repair itself: the [EPA's mold guide](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home) says water-damaged areas should be dried within 24–48 hours to prevent mold, which is why a leak that is still running belongs in Tier 1 and not in the morning queue.

## After-hours call script for the answering line

Give the answering service wording, not just a list. These lines are a starting point; replace the bracketed parts with your own.

**Opening**

> "Thank you for calling [management company] after-hours maintenance. Is anyone hurt, or is there fire, smoke, or a smell of gas right now?"

If yes: "If you smell gas, hang up, leave the building on foot and call 911 from outside. For anything else, please call 911 now." The agent then pages the on-call contact with what the caller reported.

**Identify**

> "Which property and unit are you calling about, and what is the best number to reach you tonight?"

Read the number back. If the property is not on your list, take the details and flag the call for the office.

**Describe and test**

> "Tell me what is happening. Is it still happening now, and is it getting worse?"

Then ask the one question that decides the tier: whether water is still running, whether the heat is off below your threshold, whether the door can be locked.

**Tier 1 close**

> "This is an emergency under [company]'s policy. I am contacting the on-call technician now. Until they call you, please [instruction from the table]. If anything changes, call this number back."

**Tier 2 close**

> "I have logged this as urgent. It is first on the list for the morning team, and someone will call you by [time]. If [the trigger, for example water reaching the floor], call back straight away and we will treat it as an emergency."

**Tier 3 close**

> "I have opened a work order, reference [number]. The office will contact you within [your usual response time]."

**When the tenant insists it is an emergency**

> "I understand this is hard to live with tonight. Under the policy I have to follow, it is logged as [urgent or routine] and goes to the morning team. If it changes, for example [the trigger], call back and I will page the on-call technician."

Agents should not promise a repair time, agree to a rent reduction, or tell a tenant to hire their own contractor. Those answers belong to your office.

## Printable checklist to hand to your answering service

Fill this in once, keep a copy with your maintenance lead, and send changes in writing.

**Coverage and contacts**

- ☐ Hours the answering service covers the line (nights, weekends, holidays, overflow)
- ☐ On-call contact for each property or region, with phone and text number
- ☐ Backup ladder: who is tried second and third, and after how many minutes without a reply
- ☐ Approved vendors by trade and property, and whether agents may call them directly
- ☐ Spending limit an on-call tech or vendor may approve without the property manager

**Thresholds the agent will apply**

- ☐ Outdoor temperature below which no heat is Tier 1: ____°F (local code minimum: ____)
- ☐ When no cooling becomes Tier 1 or 2: heat warning, a set temperature, or a named vulnerable occupant
- ☐ Number of units reporting the same problem that makes it a building-wide incident: ____
- ☐ States or cities where appliances, hot water or cooling are habitability items for your units

**Wording**

- ☐ The three tenant closings (Tier 1, 2 and 3) in your words
- ☐ Lockout policy and any fee wording
- ☐ What agents say about rent, deposits, lease terms and evictions (usually: take a message)
- ☐ Fair housing reminder for leasing calls that arrive on the same line

**What you receive**

- ☐ How pages are sent (call, text or both) and what each page must contain: property, unit, callback number, what is happening, whether it is contained, entry permission
- ☐ Where routine work orders go: your property management software, email, or both
- ☐ Morning summary format and delivery time, grouped by property

**Testing before go-live**

- ☐ Test calls for a Tier 1 leak, a Tier 2 hot water outage, a Tier 3 slow drain, a lockout and a caller who will not give a unit number
- ☐ The page, the work order and the morning summary for each test call checked against this list

## Tell tenants the same rules

The fewer surprises, the fewer arguments at 2 a.m. Put a short version of the tiers in the lease packet, the move-in email and the tenant portal. Example wording:

> "For fire, smoke, a gas smell or anyone in danger, call 911 first. Call our after-hours line for water you cannot stop, sewage backing up, no heat when it is below [threshold], no water, no power to your unit, or a door or window that will not lock. Other requests, including appliances, slow drains and lockouts, are logged for the next business day; you will get a reference number."

Use the same thresholds in this notice as in the answering service's list, so tenants and agents are working from one rulebook.

## Where Callbrisk fits

For property managers, Callbrisk answers the line after hours and when daytime calls overflow, on the hours your proposal sets out. Agents work from your written emergency list, page your on-call contact or an approved vendor for true emergencies, and log urgent and routine requests for the morning. Billing is handle time per agent hour: $25–$45 onshore, $8–$18 nearshore or $6–$14 offshore, and the proposal states any minimum. The [property management answering service](/services/answering-services/property-management) page shows the triage order and a weekly cost example, and [our comparison of property management answering services](/blog/best-answering-services-property-management) prices the same month on per-minute, per-call and per-unit plans. Before you forward the line, [set up and test call forwarding](/blog/how-to-forward-calls-to-an-answering-service). When your list is ready, [send it with your door count](/contact) for a coverage plan, or read [how hourly billing works](/pricing).

## Sources

All read 20 December 2026:

- California Civil Code [§1941.1](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1) (as amended by AB 628, effective 1 January 2026)
- Texas Property Code [chapter 92](https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm), §§92.052 and 92.056
- Florida Statutes [§83.51](https://www.flsenate.gov/Laws/Statutes/2026/83.51) (2026)
- NYC Department of Housing Preservation and Development, [heat and hot water](https://www.nyc.gov/site/hpd/services-and-information/heat-and-hot-water-information.page)
- 24 CFR [5.711](https://www.ecfr.gov/current/title-24/subtitle-A/part-5/subpart-G/section-5.711) and [982.404](https://www.law.cornell.edu/cfr/text/24/982.404); HUD, [NSPIRE terms and definitions](https://hud.gov/program_offices/public_indian_housing/reac/nspire/terms-and-definitions)
- PHMSA, [pipeline leak recognition and what to do](https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do); CPSC, [carbon monoxide information center](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center); EPA, [a brief guide to mold, moisture and your home](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home)`,
    relatedServices: ["answering-services/property-management", "after-hours-overflow", "answering-services"],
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
  "mortgage-lead-generation-laws": [
    "how-to-generate-mortgage-leads",
    "mortgage-trigger-leads",
    "lead-qualification-process",
  ],
  "in-house-receptionist-vs-virtual-receptionist-cost": [
    "answering-service-cost",
    "best-answering-services-small-business",
    "how-to-forward-calls-to-an-answering-service",
  ],
  "property-maintenance-emergency-list": [
    "best-answering-services-property-management",
    "how-to-forward-calls-to-an-answering-service",
    "answering-service-cost",
  ],
};
