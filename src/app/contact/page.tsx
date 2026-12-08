import Link from "next/link";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { services } from "@/data";
import { Breadcrumbs } from "@/components/sections";
import { CheckList, Container, JsonLd } from "@/components/ui";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us: Get a Free Call Center Quote",
  description:
    "Ask Callbrisk for a call center proposal: what to include, what happens after you submit, and how per-agent-hour pricing is set in writing before you commit.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-white">
      <JsonLd
        data={webPageSchema({
          type: "ContactPage",
          name: "Get a call center outsourcing quote",
          description: "How to ask Callbrisk for a written call center proposal, what to include and what happens next.",
          path: "/contact",
          dateModified: "2026-12-08",
        })}
      />
      <Container className="grid gap-14 pt-6 pb-16 md:pt-8 md:pb-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <h1 className="mt-8 text-[40px] leading-[44px] font-normal md:text-[56px] md:leading-[60px]">Get a free quote for your calling program</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Callbrisk prices outbound, inbound and answering programs per agent hour, at the ranges on our{" "}
            <Link href="/pricing" className="font-semibold text-brand-700 underline">
              pricing page
            </Link>
            . Tell us what the calls are for and how many there are, and we will come back with a recommended approach and a
            written proposal.
          </p>
          <h2 className="mt-12 text-lg font-semibold">What happens next</h2>
          <ol className="mt-5 space-y-5">
            {[
              ["Your request is reviewed", "We read what you sent and note anything missing that the proposal will need."],
              ["Discovery call", "A 20–30 minute conversation about your goals, customers and current funnel."],
              ["Tailored proposal", "Recommended services, delivery model, pricing model, rate and launch plan, in writing. Any setup fee or minimum is itemized here, before you commit."],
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
          <h2 className="mt-12 text-lg font-semibold">Published rates at a glance</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-4 font-medium">Delivery model</th>
                  <th className="py-2 pr-4 font-medium">Per agent hour</th>
                  <th className="py-2 font-medium">One full-time agent, about 173 hours a month</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {[
                  ["Onshore", "$25–$45", "$4,333–$7,800"],
                  ["Nearshore", "$8–$18", "$1,387–$3,120"],
                  ["Offshore", "$6–$14", "$1,040–$2,427"],
                ].map(([m, r, t]) => (
                  <tr key={m} className="border-b border-slate-100">
                    <td className="py-2 pr-4 font-medium text-ink">{m}</td>
                    <td className="py-2 pr-4">{r}</td>
                    <td className="py-2">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            Ranges, not a quote. Per-lead, per-appointment and per-call prices are set in the proposal. Rates checked December 8, 2026.
          </p>
          <h2 className="mt-12 text-lg font-semibold">What to include so the proposal is accurate</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-slate-600">
            <li>What the calls are for: outbound sales, inbound sales or support, answering, or a mix.</li>
            <li>
              How much volume: agents or hours a week for outbound and inbound teams, or calls a month for an answering
              line.
            </li>
            <li>The hours and time zones you need covered, including nights, weekends or seasonal peaks.</li>
            <li>Who your callers or prospects are, and any licensing or calling rules that apply to them.</li>
            <li>The systems agents would work in, such as your CRM, scheduler, ticketing or dialer.</li>
            <li>How you will judge the pilot: appointments, qualified handoffs, answered calls or another result.</li>
          </ul>
          <p className="mt-5 text-slate-600">
            Please leave out customer records, card numbers and health details; a proposal does not need them. Not ready to
            talk yet? Compare{" "}
            <Link href="/locations" className="font-semibold text-brand-700 underline">
              onshore, nearshore and offshore options
            </Link>{" "}
            or read{" "}
            <Link href="/how-it-works" className="font-semibold text-brand-700 underline">
              how a program runs from discovery to pilot
            </Link>
            .
          </p>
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
