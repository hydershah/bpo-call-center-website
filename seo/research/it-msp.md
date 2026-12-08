# Research packet and brief: /services/answering-services/it-msp

Read 2026-12-08 (WebSearch US + Exa). Owner of URL: callbrisk.com (overlap.tsv row "IT / MSP answering service": primary-callbrisk; Handoffwell builds nothing).

## Search evidence
- Primary: "it answering service" — Ahrefs 1,000/mo, KD 0 (research pack map/page_plan.tsv, wave 2). Cluster 1,100.
- Secondary: msp answering service, after hours help desk answering service, it help desk answering service, answering service for it companies; page_plan secondary "how much does it cost to hire an answering service" (100).

## Current results read 8 Dec 2026
| URL | Format | Offer | Proof | Price basis |
|---|---|---|---|---|
| answerfirst.com/it-answering-services/ | Vendor service page | Live U.S. agents, help desk call handling, on-call dispatch, message taking | "90% of calls answered on the 1st ring", testimonials | $30/mo + $1.60–$1.95/min, one-second billing, no night/holiday fee |
| msp-dispatch.com | MSP-only vendor home page | Dedicated team, PSA ticket creation (ConnectWise, Halo, Autotask), Slack/Teams alerts, on-call dispatch | "<15s avg response", uptime SLA claim | $1,975–$2,450/mo all-inclusive |
| globalempire.com/it-answering-service/ | Vendor service page | Ticket in PSA with client/contract/priority, P1 escalation, contract and covered-hours check, security script | Process detail | Quote per program, no rate |
| callcenterusa.us/it-answering-service/ | Vendor service page | P1–P4 severity, on-call paging, ticket fields, surge cover | Process detail | Not published |
| assistbpo.com/industries/it-msp/after-hours-answering/ | Vendor service page | After-hours NOC line, RMM alert triage, escalation tree, morning report | Two offices | Not published on page |
| southernvoices.com/industries/it-services/ | Vendor service page | After-hours/overflow tickets, P1 escalation, EN/ES, "agents don't troubleshoot" | 30+ years | "Plans start at $33" |
| amessagecenter.com/it-msp-answering-service | Vendor service page | Triage, dispatch, PagerDuty/Slack, status updates | "since 1962" | Custom quote; per-call plans elsewhere |
| getnextphone.com/blog/answering-service-for-it-companies (updated 24 Nov 2026) | AI vendor guide | AI answering, Zapier to PSA | 1.4M-call dataset | AI flat from $199/mo |
| usehailey.com/ai-receptionist/it-services | AI vendor page | AI triage, PSA tickets | — | From $199/mo (500 min), $0.25/extra min |

## Buyer questions (questions/bpo_questions.tsv + results)
- What does it cost, and how is time billed (bpo-002, bpo-012, bpo-007 nights/weekends)?
- Can tickets go straight into ConnectWise/Autotask/HaloPSA? (every result above)
- Will agents troubleshoot? (southernvoices, answerfirst imply yes/no differently)
- How are P1s escalated and what if the engineer does not answer (bpo-066 pattern)?
- After-hours only, or overflow too?
- MSP lead gen/appointment setting (bpo-059, bpo-060) — out of scope for this page; B2B card links to /industries/b2b-technology.

## Information gain (ours)
1. **Caller verification as a security control**, sourced to CISA/FBI joint advisory AA23-320A (Scattered Spider targets contracted IT help desks; actors pose as employees to get passwords reset and MFA moved). The page states the line never actions access changes and matches callers to the MSP's authorized-contact list. None of the 9 results cite it.
2. **Decision tables written for MSP calls**: call-type → priority table including security events, access requests and known-outage holding messages; may/may-not table; ticket field list for email-to-ticket parsing; a 90-day PSA export method for choosing after-hours vs overflow.

## Facts used (facts.md)
- A2/A3 per-agent-hour ranges; billing wording copied from /services/after-hours-overflow FAQ (neutral: proposal states how time is counted, minimum, night/holiday pricing). Handle-time worked examples from the five trade pages (facts B1, unconfirmed) are NOT extended here.
- After-hours FAQ (live): agents can work inside help desk software with role-based access and create tickets — kept conditional ("where a login is provided").
- Not claimed: troubleshooting, remote access, password resets, PSA integrations built by us, response-time guarantees, BAA/PCI, Spanish, team size, clients or results.

## Brief (BRIEF §4)
- Reader: owner or service manager of a 2–30 engineer MSP whose after-hours line is an engineer's mobile or voicemail.
- Decision: whether to forward the support line after hours (and/or overflow) to a live answering service, and what it must do.
- Target query: it answering service; supporting: msp answering service, after hours help desk answering service.
- Current URL: none (new). Competitor examples above.
- Missing answer in results: verification and access-change rule tied to a published federal advisory; a ticket field spec; a data method for after-hours vs overflow.
- Verified differentiator: published per-agent-hour rates (most MSP pages hide price).
- Conversion: /contact ("client count, call volume and on-call setup").
- Links in: answering hub (auto "by trade" list), /services/after-hours-overflow triage table row, footer "Answering by trade", /services/customer-service intro (help desk paragraph), /services index (auto). Links out: /pricing, /services/after-hours-overflow, /services/answering-services (related), /services/customer-service (related), /industries/b2b-technology.
- Title (rendered): "IT Answering Service for MSP After-Hours Calls | Callbrisk" (58). Meta 159 chars. One H1.
- JSON-LD: Service + BreadcrumbList via OfferingPage (site pattern). No FAQPage.
