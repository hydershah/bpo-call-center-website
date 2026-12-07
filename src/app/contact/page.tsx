import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { services } from "@/data";
import { Breadcrumbs } from "@/components/sections";
import { CheckList, Container } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us: Get a Free Call Center Quote",
  description:
    "Tell us about your calling program and get a free, no-obligation quote with a recommended staffing model, pricing structure and launch plan.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-white">
      <Container className="grid gap-14 pt-6 pb-16 md:pt-8 md:pb-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <h1 className="mt-8 text-[40px] leading-[44px] font-normal md:text-[56px] md:leading-[60px]">Get a free quote for your calling program</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Share a few details and we will come back with a recommended approach.
          </p>
          <h2 className="mt-12 text-lg font-semibold">What happens next</h2>
          <ol className="mt-5 space-y-5">
            {[
              ["Discovery call", "A 20–30 minute conversation about your goals, customers and current funnel."],
              ["Tailored proposal", "Recommended services, delivery model, pricing structure and launch plan."],
              ["Pilot & launch", "Scripts, compliance setup and agent training, then a pilot to test results before you scale."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{t}</span>
                  <span className="mt-1 block text-slate-600">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6">
            <CheckList items={site.trustPoints} />
            {(site.phone || site.email) && (
              <div className="mt-6 space-y-1 border-t border-slate-100 pt-5 text-sm">
                {site.phone && (
                  <p>
                    Call us: <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="font-semibold text-brand-700">{site.phone}</a>
                  </p>
                )}
                {site.email && (
                  <p>
                    Email: <a href={`mailto:${site.email}`} className="font-semibold text-brand-700">{site.email}</a>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="self-start rounded-xl border border-slate-200 bg-white p-6 md:p-10">
          <ContactForm serviceOptions={services.map((s) => s.name)} />
        </div>
      </Container>
    </section>
  );
}
