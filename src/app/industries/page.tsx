import type { Metadata } from "next";
import { industries, industryGroups } from "@/data";
import { CtaBand, IndustryCard, PageHero } from "@/components/sections";
import { JsonLd, Section } from "@/components/ui";
import { renderMarkdown } from "@/lib/markdown";
import { buildMetadata, itemListSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries: Lead Gen & Call Center Programs",
  description:
    "Call center and lead generation programs for insurance, lending, solar, roofing, HVAC, home services, healthcare, legal and B2B, per agent hour or per result.",
  path: "/industries",
});


const changesMd = `| Industry group | What changes on the call | Rules that shape the script | Example pages |
|---|---|---|---|
| Insurance | Screening before a licensed hand-off; seasonal peaks | State licensing; CMS marketing rules for Medicaid plans | [Final expense](/industries/final-expense), [life](/industries/life-insurance), [auto](/industries/auto-insurance), [Medicaid](/industries/medicaid) |
| Lending and financial | Speed to contact on shared leads; licensed loan officers take over | TSR, TCPA consent, debt relief fee rule | [Lending hub](/industries/financial-services), [personal lending](/industries/personal-lending), [debt settlement](/industries/debt-settlement) |
| Home services | In-home appointments with every decision-maker present; storm and seasonal surges | TCPA consent, state calling windows | [Roofing](/industries/roofing), [HVAC](/industries/hvac), [solar](/industries/solar) |
| Healthcare and hearing | Older callers, reminders and recall; no clinical advice | Privacy rules, practice-approved scripts | [Patient acquisition](/industries/healthcare), [hearing aids](/industries/hearing-aids) |
| Other | B2B meetings, legal inquiries, donor calls, retail support | ABA model rules for law firms, TSR charitable disclosures | [SaaS sales outsourcing](/industries/b2b-technology), [law firms](/industries/legal), [nonprofits](/industries/nonprofit) |

Schools and training programs that need inquiry follow-up can use our [lead qualification](/services/lead-qualification) and [inbound call center](/services/inbound-call-center) services.

An independent insurance agency that only needs its phones covered when a storm or a wave of renewal notices swamps the office can use [after-hours and overflow answering](/services/after-hours-overflow). Lenders and brokers who want their own inquiries called, qualified and handed to a loan officer can see our [phone lead generation programs](/services/lead-generation).

Programs are billed per agent hour at the published ranges or per result; see [pricing](/pricing) and the federal rules summary on our [compliance page](/compliance).`;

export default function IndustriesPage() {
  const groups = Object.keys(industryGroups) as (keyof typeof industryGroups)[];
  return (
    <>
      <JsonLd
        data={itemListSchema(
          industries.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })),
          "Industries",
        )}
      />
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries"
        title="Call center & lead generation services by industry"
        subtitle="Every market buys differently. We build scripts, qualification criteria and compliance controls around how your customers decide, and the rules your industry plays by."
      />
      <Section>
        <h2 className="text-[28px] leading-8 font-normal md:text-[32px] md:leading-9">How delivery changes by industry</h2>
        <div className="prose-article mt-8 max-w-4xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(changesMd).html }} />
      </Section>
      {groups.map((g, idx) => {
        const items = industries.filter((i) => i.group === g);
        if (!items.length) return null;
        return (
          <Section key={g} tone={idx % 2 ? "muted" : "white"} className="!py-14 md:!py-16">
            <h2 className="text-[28px] leading-8 font-normal md:text-[32px] md:leading-9">{industryGroups[g]}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((i) => (
                <IndustryCard key={i.slug} industry={i} />
              ))}
            </div>
          </Section>
        );
      })}
      <CtaBand title="Don't see your industry?" description="Tell us who you sell to and we'll tell you whether we can help and how we'd approach it." />
    </>
  );
}
