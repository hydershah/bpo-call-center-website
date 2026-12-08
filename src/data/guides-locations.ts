import type { Location } from "@/lib/types";

/**
 * Location guides and review dates (December 2026 rank-readiness pass). Model-level only: where agents
 * physically sit, team size and languages staffed are owner facts not yet confirmed, so nothing here adds them.
 */
const costTable = (rate: string, fullTime: string, extended: string, allDay: string) => `| Coverage | Hours a month | Cost at ${rate} per agent hour |
|---|---|---|
| One full-time agent, 40 hours a week | about 173 | ${fullTime} |
| One agent, 50 hours a week (e.g. weekdays 8 a.m.–6 p.m.) | about 217 | ${extended} |
| One seat staffed around the clock, 7 days | about 728 (24 × 7 × 52 ÷ 12) | ${allDay} |

A seat staffed around the clock needs several people on rotation; the hours, not the headcount, drive the bill. Exact rates, and how time is counted, are set in your written proposal.`;

export const locationGuides: Record<string, Partial<Location>> = {
  "united-states": {
    updated: "2026-12-08",
    guideTitle: "Onshore delivery: cost and fit",
    guide: `## What onshore coverage costs per month

${costTable("$25–$45", "$4,333–$7,800", "$5,417–$9,750", "$18,200–$32,760")}

## When onshore is worth the higher rate

| Onshore usually wins when... | Look at nearshore or offshore when... |
|---|---|
| Agents must hold state insurance licenses | The work is scripted qualification or service |
| A contract or regulator requires U.S.-based handling | Volume is high and each call is worth little |
| One closed sale or kept account is worth a lot | You need night coverage at a lower rate |
| Customers expect a domestic experience | A blended team can send only complex calls onshore |

## Questions to ask any onshore provider

- Are agents employees or contractors, and who supervises them day to day?
- Which states can licensed agents sell in, if your program needs licensing?
- How is quality reviewed, and how often do you see the results?

Compare all three models on the [locations overview](/locations), or see programs that often need onshore agents: [Medicare call center](/industries/medicare), [life insurance call center](/industries/life-insurance) and [B2B appointment setting](/services/b2b-appointment-setting).`,
  },
  "latin-america": {
    updated: "2026-12-08",
    guideTitle: "Nearshore delivery: cost and fit",
    guide: `## What nearshore coverage costs per month

${costTable("$8–$18", "$1,387–$3,120", "$1,733–$3,900", "$5,824–$13,104")}

## When nearshore fits

| Nearshore usually fits when... | Consider another model when... |
|---|---|
| You want U.S.-aligned working hours at a lower rate than onshore | Agents must hold U.S. state licenses |
| Calls are scripted service, qualification or appointment setting | A contract requires U.S.-only data handling |
| You want to visit or meet the team without long-haul travel | The lowest possible hourly rate matters most |

## Questions to ask about any nearshore team

- Which hours and time zones will the team actually cover?
- How is English fluency tested before an agent joins your program?
- Where is call and customer data stored, and under which agreement?

Compare models on the [locations overview](/locations); typical nearshore programs include [customer service outsourcing](/services/customer-service), [appointment setting](/services/appointment-setting) and [inbound call center services](/services/inbound-call-center).`,
  },
  philippines: {
    updated: "2026-12-08",
    guideTitle: "Offshore delivery: cost and fit",
    guide: `## What offshore coverage costs per month

${costTable("$6–$14", "$1,040–$2,427", "$1,300–$3,033", "$4,368–$10,192")}

## Time zones in practice

The Philippines runs on UTC+8 with no daylight saving time, so U.S. Eastern business hours fall overnight in Manila: 9 a.m. Eastern is 10 p.m. there during U.S. standard time. Offshore teams serving U.S. customers therefore work night shifts by design, which also makes overnight U.S. coverage a daytime shift.

## When offshore fits

| Offshore usually fits when... | Consider another model when... |
|---|---|
| Volume is high and calls are scripted | Agents must hold U.S. state licenses |
| You need round-the-clock coverage at the lowest hourly rate | Contracts require U.S.-only data handling |
| A blended model sends complex calls to an onshore team | Each conversation is high value and highly nuanced |

Compare models on the [locations overview](/locations); see also [after-hours and overflow coverage](/services/after-hours-overflow), [live chat outsourcing](/services/live-chat-support) and [accent harmonization](/technology/accent-harmonizer).`,
  },
};
