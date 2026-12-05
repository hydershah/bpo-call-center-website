import type { Metadata } from "next";
import { CtaBand, FaqSection, FeatureGrid, PageHero } from "@/components/sections";
import { Section, SectionHeader } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import type { FAQ } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Compliance & Data Security",
  description:
    "How we run compliant calling programs: TCPA and Telemarketing Sales Rule controls, DNC scrubbing, consent capture, HIPAA-aligned workflows and data security.",
  path: "/compliance",
});

const faqs: FAQ[] = [
  {
    q: "Is outbound calling legal under the TCPA?",
    a: "Yes, when it follows the rules. The TCPA and Telemarketing Sales Rule regulate how and when businesses can call or text consumers, including consent for autodialed, prerecorded or artificial-voice calls, Do Not Call requirements, calling hours and caller ID. We build those controls into every program, and your counsel approves scripts and consent language.",
  },
  {
    q: "Do you scrub against the Do Not Call list?",
    a: "Yes. Outbound lists are scrubbed against the National Do Not Call Registry, applicable state lists and our internal and client-specific do-not-call lists before dialing. Opt-out requests made on a call are honored and recorded promptly so the number is suppressed going forward.",
  },
  {
    q: "Can you handle protected health information?",
    a: "We support healthcare and health-insurance programs with HIPAA-aligned workflows: minimum-necessary data access, role-based permissions, secure systems and staff training on handling protected health information. Specific contractual requirements are agreed with each client before launch.",
  },
  {
    q: "Do you give legal advice on compliance?",
    a: "No. We design operations to follow applicable rules and we document our controls, but we are not your lawyers. We work alongside your legal or compliance team, who approve scripts, disclosures and consent language for your program.",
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
        subtitle="Regulated industries are our home turf. Consent, Do Not Call, disclosures, recording and data protection are designed into every workflow, not bolted on."
        secondaryCta={{ label: "How it works", href: "/how-it-works" }}
      />
      <Section>
        <SectionHeader
          eyebrow="Calling compliance"
          title="Controls built into every outbound program"
          description="We operate around the rules that govern telemarketing in the United States, and the industry-specific requirements of your market."
        />
        <div className="mt-14">
          <FeatureGrid
            items={[
              { icon: "file-check", title: "Consent verification", text: "We confirm and record consent where the TCPA requires it, and keep consent records available for audit." },
              { icon: "filter", title: "DNC scrubbing", text: "National, state, internal and client do-not-call lists are scrubbed before dialing; opt-outs are honored promptly." },
              { icon: "clock", title: "Calling-hour controls", text: "Calls are restricted to permitted hours based on the consumer's local time zone and applicable state rules." },
              { icon: "mic", title: "Recording & disclosures", text: "Calls are recorded where permitted, with required disclosures and two-party consent notices built into scripts." },
              { icon: "bot", title: "AI & prerecorded voice rules", text: "AI-voice and soundboard workflows are configured with the consent and live-agent requirements that apply to them." },
              { icon: "clipboard-check", title: "Script governance", text: "Version-controlled scripts approved by your compliance team, with QA monitoring for adherence on every call." },
            ]}
          />
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeader
          dark
          eyebrow="Industry rules"
          title="Built for regulated markets"
          description="We tailor controls to the requirements of each industry we serve, working with your compliance team."
        />
        <div className="mt-14">
          <FeatureGrid
            dark
            items={[
              { icon: "heart-pulse", title: "Medicare & health insurance", text: "Workflows designed around CMS marketing rules for Medicare, including required disclaimers and scope-of-appointment practices." },
              { icon: "landmark", title: "Lending & debt", text: "Scripts reviewed for lending and debt-relief rules such as the Telemarketing Sales Rule's advance-fee provisions." },
              { icon: "stethoscope", title: "Healthcare", text: "HIPAA-aligned handling of protected health information with minimum-necessary access and staff training." },
              { icon: "lock", title: "Payments", text: "PCI DSS-aware payment handling, such as pausing recordings or routing card capture to secure systems." },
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
              { icon: "users", title: "Trained people", text: "Background-screened agents trained on privacy, security and acceptable-use policies." },
            ]}
          />
        </div>
      </Section>
      <FaqSection faqs={faqs} tone="muted" title="Compliance FAQs" />
      <CtaBand />
    </>
  );
}
