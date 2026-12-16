import type { Metadata } from "next";
import { CtaBand, FaqSection, FeatureGrid, PageHero } from "@/components/sections";
import { JsonLd, Section, SectionHeader } from "@/components/ui";
import { renderMarkdown } from "@/lib/markdown";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Compliance, TCPA & Data Security",
  description:
    "How we build calling programs around TCPA and Telemarketing Sales Rule rules: DNC scrubbing, consent capture, HIPAA workflows with BAAs and data security.",
  path: "/compliance",
});

const faqs: FAQ[] = [
  {
    q: "Is outbound calling legal under the TCPA?",
    a: "Yes, when it follows the rules. The TCPA and Telemarketing Sales Rule regulate how and when businesses can call or text consumers, including prior express written consent for prerecorded or artificial-voice marketing calls and for marketing calls or texts sent with an autodialer as the TCPA defines it, Do Not Call requirements, calling hours and caller ID. We build those controls into our programs, and your counsel approves scripts and consent language.",
  },
  {
    q: "Do you scrub against the Do Not Call list?",
    a: "Our standard procedure is to scrub outbound lists against the National Do Not Call Registry, applicable state lists and your internal do-not-call list before dialing, and to process opt-out requests well within the 10-business-day legal limit.",
  },
  {
    q: "Can you handle protected health information?",
    a: "Yes, under a business associate agreement. We sign a business associate agreement before handling patient data and work with unique logins, role-based access, minimum-necessary use and trained agents. Specific contractual requirements are agreed with each client before launch.",
  },
  {
    q: "Do you give legal advice on compliance?",
    a: "No. We design operations to follow applicable rules, but we are not your lawyers. We work alongside your legal or compliance team, who approve scripts, disclosures and consent language for your program.",
  },
];


const E310_4 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4";
const E310_5 = "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.5";
const E64 = "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200";
// Read on eCFR and fcc.gov, 8 Dec 2026. Summaries, not legal advice.
const rulesMd = `| Rule | What it requires, in short | Source |
|---|---|---|
| Calling hours | Telemarketing calls to homes only from 8 in the morning to 9 at night, the called person's local time, unless they agreed otherwise | [16 CFR 310.4(c)](${E310_4}); [47 CFR 64.1200(c)(1)](${E64}) |
| Do Not Call Registry | Registered numbers are suppressed using a registry download no older than 31 days | [47 CFR 64.1200(c)(2)](${E64}) |
| Company-specific opt-outs | A person who asks not to be called again by you is not called again | [47 CFR 64.1200(d)](${E64}) |
| Abandoned calls | Once a person answers and finishes their greeting, a representative must be on the line within 2 seconds or the call is abandoned; the safe harbor caps abandonment at 3% of answered calls per campaign, measured per 30-day period | [16 CFR 310.4(b)(1)(iv), (b)(4)](${E310_4}) |
| Opening disclosures | Sales calls name the seller, say the call is a sales call and say what is offered; charity calls name the charity and say a donation is being asked for | [16 CFR 310.4(d), (e)](${E310_4}) |
| Record keeping | Sellers and telemarketers keep required call and consent records for five years | [16 CFR 310.5](${E310_5}) |
| AI and prerecorded voices | The FCC treats voices made by AI as "artificial" for TCPA purposes, so prerecorded-call consent rules apply | [FCC 24-17](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf) |
| Debt relief fees | No fee until at least one debt is settled or changed under a signed agreement and a payment is made under it | [16 CFR 310.4(a)(5)](${E310_4}) |

States add their own rules, such as shorter calling windows, attempt limits and registration for telemarketers, so programs load state rules per campaign. Industry pages cover sector rules, for example [Medicare TPMO requirements](/industries/medicare), the [debt relief fee rule](/industries/debt-settlement) and [charitable calling](/industries/nonprofit). If you buy leads or appointments, check which company the consent names: the TCPA's written-consent definition authorizes calls by "the seller", which our guide to [buying solar appointments or setting your own](/blog/buying-solar-appointments-vs-setting-your-own) works through for installers.`;

export default function CompliancePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Compliance & Security", path: "/compliance" }]}
        eyebrow="Compliance & Security"
        title="Compliance-first calling programs"
        subtitle="A TCPA-compliant call center builds consent, Do Not Call suppression, calling hours, disclosures and recording into every program. Callbrisk designs workflows around those rules, and your counsel approves the scripts."
        secondaryCta={{ label: "How it works", href: "/how-it-works" }}
        updated="2026-12-08"
      />
      <JsonLd
        data={webPageSchema({
          name: "Call center compliance: TCPA and Telemarketing Sales Rule",
          description: "The federal calling rules a TCPA-compliant call center program is built around, with primary sources.",
          path: "/compliance",
          dateModified: "2026-12-08",
        })}
      />
      <Section>
        <SectionHeader
          align="left"
          eyebrow="The rules in numbers"
          title="Federal rules every outbound program follows"
          description="A plain-English summary with links to the regulation text. Not legal advice; your counsel approves scripts and consent language."
        />
        <div className="prose-article mt-10 max-w-4xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(rulesMd).html }} />
      </Section>
      <Section>
        <SectionHeader
          eyebrow="Calling compliance"
          title="Controls built into our outbound programs"
          description="Our programs are designed around the rules that govern telemarketing in the United States, and the industry-specific requirements of your market."
        />
        <div className="mt-14">
          <FeatureGrid
            items={[
              { icon: "file-check", title: "Consent verification", text: "Our standard procedure is to record the consent language and source for each lead." },
              { icon: "filter", title: "DNC scrubbing", text: "Our standard procedure is to scrub against the National DNC Registry, state lists and your internal list before dialing, and to process opt-outs well within the 10-business-day legal limit." },
              { icon: "clock", title: "Calling-hour controls", text: "Programs can restrict calls to permitted hours based on the consumer's local time zone and applicable state rules." },
              { icon: "mic", title: "Recording & disclosures", text: "Calls can be recorded where permitted, with required disclosures and two-party consent notices included in scripts." },
              { icon: "bot", title: "AI & prerecorded voice rules", text: "A program can include AI-voice or soundboard workflows. Where it does, the consent and live-agent requirements that apply to them are built into the script." },
              { icon: "clipboard-check", title: "Script governance", text: "Version-controlled scripts approved by your compliance team, with QA monitoring for adherence." },
            ]}
          />
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeader
          dark
          eyebrow="Industry rules"
          title="Built for regulated markets"
          description="We tailor controls to the requirements of your industry, working with your compliance team."
        />
        <div className="mt-14">
          <FeatureGrid
            dark
            items={[
              { icon: "heart-pulse", title: "Medicare & health insurance", text: "A program can follow current CMS marketing rules for Medicare, including the required disclaimer." },
              { icon: "landmark", title: "Lending & debt", text: "Scripts built around lending and debt-relief rules such as the Telemarketing Sales Rule's advance-fee provisions." },
              { icon: "stethoscope", title: "Healthcare", text: "We sign a business associate agreement before handling patient data, with role-based access, minimum-necessary use and trained agents." },
              { icon: "lock", title: "Payments", text: "PCI DSS card-payment handling, such as pausing recordings or routing card capture to secure systems." },
              { icon: "gavel", title: "Legal intake", text: "Agents gather facts and schedule consultations; they never give legal advice or form attorney-client relationships." },
              { icon: "scale", title: "State laws", text: "Awareness of state telemarketing and mini-TCPA laws, including registration and calling-time restrictions where applicable." },
            ]}
          />
        </div>
      </Section>
      <Section>
        <SectionHeader
          eyebrow="Data security"
          title="Protecting your customers' data"
          description="Security practices that keep your data and your customers' information safe."
        />
        <div className="mt-14">
          <FeatureGrid
            items={[
              { icon: "lock", title: "Least-privilege access", text: "Role-based access with only the data each agent needs, and access reviews when programs change." },
              { icon: "shield-check", title: "Encryption", text: "Data encrypted in transit and at rest within our systems and approved vendors." },
              { icon: "users", title: "Trained people", text: "Background-checked agents trained on privacy, security and acceptable-use policies." },
            ]}
          />
        </div>
      </Section>
      <FaqSection faqs={faqs} tone="muted" title="Compliance FAQs" />
      <CtaBand />
    </>
  );
}
