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
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 to-white">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <h1 className="mt-8 text-4xl leading-[1.08] font-semibold md:text-[52px]">Get a free quote for your calling program</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Share a few details and a solutions specialist will come back within one business day with a recommended approach.
          </p>
          <h2 className="mt-12 text-lg font-semibold">What happens next</h2>
          <ol className="mt-5 space-y-5">
            {[
              ["Discovery call", "A 20–30 minute conversation about your goals, customers and current funnel."],
              ["Tailored proposal", "Recommended services, delivery model, pricing structure and launch plan."],
              ["Pilot & launch", "Scripts, compliance setup and agent training, then a pilot to prove results."],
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
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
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
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_30px_70px_-35px_rgb(15_23_42/0.35)] md:p-10">
          <ContactForm serviceOptions={services.map((s) => s.name)} />
        </div>
      </Container>
    </section>
  );
}
