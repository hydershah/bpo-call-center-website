import type { Metadata } from "next";
import { serviceCategories, services } from "@/data";
import { CtaBand, OfferingCard, PageHero } from "@/components/sections";
import { JsonLd, Section } from "@/components/ui";
import { buildMetadata, itemListSchema } from "@/lib/seo";
import type { Offering } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Outsourced Call Center Services",
  description:
    "Explore outsourced call center services: outbound calling, lead generation, appointment setting, live transfers, pay-per-call, answering and customer service.",
  path: "/services",
});

export default function ServicesPage() {
  const groups: Offering["category"][] = ["sales", "cx", "back-office"];
  return (
    <>
      <JsonLd
        data={itemListSchema(
          services.map((s) => ({ name: s.name, path: `/services/${s.slug}` })),
          "Outsourced call center services",
        )}
      />
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title="Outsourced call center services"
        subtitle="One partner for acquisition, conversion and retention: outbound and inbound calling, lead qualification, appointments, live transfers, answering services and back-office support."
      />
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
      <CtaBand />
    </>
  );
}
