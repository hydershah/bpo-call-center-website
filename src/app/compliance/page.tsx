import type { Metadata } from "next";
import { CtaBand, FaqSection, FeatureGrid, PageHero } from "@/components/sections";
import { Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Compliance & Data Security",
  description:
    "How we build calling programs around TCPA and Telemarketing Sales Rule requirements: DNC scrubbing, consent capture, HIPAA workflows with business associate agreements, and data security.",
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

export default function CompliancePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Compliance & Security", path: "/compliance" }]}
        eyebrow="Compliance & Security"
        icon="shield-check"
        title="Compliance-first calling programs"
        subtitle="Consent, Do Not Call, disclosures, recording and data protection are designed into our workflows, not bolted on."
        secondaryCta={{ label: "How it works", href: "/how-it-works" }}
      />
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
