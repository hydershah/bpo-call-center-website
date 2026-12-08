import type { Metadata } from "next";
import { answeringTradePath, answeringTrades, serviceCategories, services } from "@/data";
import { CtaBand, OfferingCard, PageHero } from "@/components/sections";
import { JsonLd, Section } from "@/components/ui";
import { renderMarkdown } from "@/lib/markdown";
import { buildMetadata, itemListSchema } from "@/lib/seo";
import type { Offering } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Outsourced Call Center Services for Sales & CX",
  description:
    "Explore outsourced call center services: outbound calling, lead generation, appointment setting, live transfers, pay-per-call, answering and customer service.",
  path: "/services",
});


const pickMd = `| If the problem is... | Start with | Billed |
|---|---|---|
| Reps spend their day prospecting instead of selling | [Cold calling](/services/cold-calling) or [B2B lead generation](/services/b2b-lead-generation) | Per agent hour |
| Leads arrive but nobody calls them fast enough | [Lead generation services](/services/lead-generation) | Per agent hour or per qualified lead |
| Closers want conversations, not lists | [Appointment setting](/services/appointment-setting) or [live transfers](/services/live-transfers) | Per hour, per appointment or per transfer |
| Ads drive calls and you want to pay only for good ones | [Pay per call](/services/pay-per-call) | Per qualifying call |
| The sale can close on the phone | [Telesales](/services/telesales) or [telemarketing](/services/telemarketing) | Per agent hour or hybrid |
| Customers wait on hold or get voicemail | [Inbound call center](/services/inbound-call-center), [customer service](/services/customer-service) or [live chat](/services/live-chat-support) | Per agent hour |
| The office misses calls at night or at peak | [Answering service](/services/answering-services) or [after-hours and overflow](/services/after-hours-overflow) | Set in the proposal |
| Customers cancel or never buy a second product | [Customer retention](/services/customer-retention) or [upselling and cross-selling](/services/upselling-cross-selling) | Per agent hour or hybrid |
| An AI model needs labelled training data | [Data annotation](/services/data-annotation) | Per annotator hour or per item |

Every program starts with a written proposal at the published hourly ranges ($25–$45 onshore, $8–$18 nearshore, $6–$14 offshore) or a per-result price; see [pricing](/pricing).`;

export default function ServicesPage() {
  const groups: Offering["category"][] = ["sales", "cx", "back-office"];
  return (
    <>
      <JsonLd
        data={itemListSchema(
          [
            ...services.map((s) => ({ name: s.name, path: `/services/${s.slug}` })),
            ...answeringTrades.map((t) => ({ name: t.name, path: answeringTradePath(t.slug) })),
          ],
          "Outsourced call center services",
        )}
      />
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title="Outsourced call center services"
        subtitle="One partner for acquisition, conversion and retention: outbound and inbound calling, lead qualification, appointments, live transfers, answering services and back-office support."
      />
      <Section>
        <h2 className="text-[28px] leading-8 font-normal md:text-[32px] md:leading-9">Which call center service fits your problem?</h2>
        <div className="prose-article mt-8 max-w-4xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(pickMd).html }} />
      </Section>
      {groups.map((g, idx) => {
        const items = services.filter((s) => s.category === g);
        if (!items.length) return null;
        return (
          <Section key={g} tone={idx % 2 ? "muted" : "white"} className="!py-16 md:!py-20">
            <h2 className="text-[28px] leading-8 font-normal md:text-[32px] md:leading-9">{serviceCategories[g].label}</h2>
            <p className="mt-3 max-w-2xl text-lg text-slate-600">{serviceCategories[g].blurb}</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((s) => (
                <OfferingCard key={s.slug} offering={s} href={`/services/${s.slug}`} />
              ))}
            </div>
          </Section>
        );
      })}
      <Section tone="muted" className="!py-16 md:!py-20">
        <h2 className="text-[28px] leading-8 font-normal md:text-[32px] md:leading-9">Answering services by trade</h2>
        <p className="mt-3 max-w-2xl text-lg text-slate-600">
          Emergency rules, dispatch and call flows for plumbers, HVAC companies, property managers, contractors and real
          estate agents.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {answeringTrades.map((t) => (
            <OfferingCard key={t.slug} offering={t} href={answeringTradePath(t.slug)} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
