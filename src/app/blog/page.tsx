import Link from "next/link";
import type { Metadata } from "next";
import { sortedPosts } from "@/data";
import { CtaBand, PageHero } from "@/components/sections";
import { JsonLd, Section } from "@/components/ui";
import { readingMinutes, renderMarkdown } from "@/lib/markdown";
import { buildMetadata, itemListSchema, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Call Center Outsourcing & Lead Generation Guides",
  description:
    "Guides on call center outsourcing costs, pay-per-call, appointment setting and lead qualification, plus lead playbooks for roofing, HVAC and mortgage teams.",
  path: "/blog",
});

const fmt = (d: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${d}T00:00:00Z`),
  );


// Reading paths by buyer task; every link is a post or money page on this site.
const pathsMd = `| If you are trying to... | Read first | Then |
|---|---|---|
| Budget for an outsourced team | [Call center outsourcing cost](/blog/call-center-outsourcing-cost) | [Pricing and rate card](/pricing) |
| Price an answering line | [Answering service cost](/blog/answering-service-cost) | [Best answering services for small business](/blog/best-answering-services-small-business), [for HVAC companies](/blog/best-answering-services-hvac), [for property managers](/blog/best-answering-services-property-management) |
| Decide between hiring a receptionist and outsourcing the phones | [In-house vs virtual receptionist cost](/blog/in-house-receptionist-vs-virtual-receptionist-cost) | [Virtual receptionist services](/services/virtual-receptionist) |
| Decide which tenant maintenance calls wake the on-call tech | [Property maintenance emergency list](/blog/property-maintenance-emergency-list) | [Property management answering service](/services/answering-services/property-management) |
| Send your calls to an answering service | [How to forward calls to an answering service](/blog/how-to-forward-calls-to-an-answering-service) | [After-hours and overflow answering](/services/after-hours-overflow) |
| Price appointment setting or pay per call | [Appointment setting cost](/blog/appointment-setting-cost), [what is pay per call](/blog/what-is-pay-per-call) | [Appointment setting services](/services/appointment-setting), [pay per call campaigns](/services/pay-per-call) |
| Decide whether to buy solar appointments or set your own | [Buying solar appointments vs setting your own](/blog/buying-solar-appointments-vs-setting-your-own) | [Solar leads and appointment setting for installers](/industries/solar) |
| Decide what kind of call center you need | [Inbound vs outbound call centers](/blog/inbound-vs-outbound-call-center) | [How to choose a call center outsourcing company](/blog/how-to-choose-call-center-outsourcing-company) |
| Turn more leads into sales calls | [Lead qualification process](/blog/lead-qualification-process) | [Lead generation services](/services/lead-generation) |
| Find leads in a specific trade or market | [Roofing leads](/blog/how-to-get-roofing-leads), [HVAC leads](/blog/how-to-get-hvac-leads), [mortgage leads](/blog/how-to-generate-mortgage-leads), [mortgage trigger leads](/blog/mortgage-trigger-leads) | [Industry programs](/industries) |
| Check whether a mortgage lead deal or calling practice is legal | [Mortgage lead generation laws](/blog/mortgage-lead-generation-laws) | [Phone lead generation programs](/services/lead-generation) |`;

export default function BlogIndex() {
  const posts = sortedPosts();
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", path: "/blog" }]}
        eyebrow="Resources"
        title="Call center and lead generation guides"
        subtitle="Callbrisk's guides answer what outsourced calling costs, which model fits and how to turn leads into booked calls, with published prices, worked arithmetic and the federal calling rules linked to their source."
        secondaryCta={{ label: "See pricing", href: "/pricing" }}
      />
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          name: "Call center outsourcing and lead generation guides",
          description: "Guides on call center outsourcing costs, answering services, appointment setting, pay per call and lead generation by industry.",
          path: "/blog",
        })}
      />
      <JsonLd data={itemListSchema(posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })), "Callbrisk guides")} />
      <Section>
        <h2 className="text-[28px] leading-8 font-normal md:text-[32px] md:leading-9">Where to start, by what you need to decide</h2>
        <div className="prose-article mt-8 max-w-4xl" dangerouslySetInnerHTML={{ __html: renderMarkdown(pathsMd).html }} />
      </Section>
      <Section>
        {first && (
          <Link
            href={`/blog/${first.slug}`}
            className="group grid gap-8 rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-50 to-white p-8 transition-all hover:border-brand-300 md:grid-cols-[1.4fr_1fr] md:p-12"
          >
            <div>
              <span className="text-xs font-semibold tracking-wider text-brand-600 uppercase">
                Featured · {first.category}
              </span>
              <h2 className="mt-3 text-3xl leading-tight font-semibold group-hover:text-brand-700 md:text-4xl">
                {first.title}
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">{first.excerpt}</p>
              <p className="mt-6 text-sm text-slate-500">
                <time dateTime={first.date}>{fmt(first.date)}</time> · {readingMinutes(first.body)} min read
              </p>
            </div>
            <div className="flex items-end justify-end">
              <span className="inline-flex h-11 items-center rounded-full bg-brand-600 px-5 text-sm font-semibold text-white">
                Read the guide →
              </span>
            </div>
          </Link>
        )}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-brand-300 hover:shadow-[0_18px_40px_-24px_rgb(36_71_240/0.35)]"
            >
              <span className="text-xs font-semibold tracking-wider text-brand-600 uppercase">{p.category}</span>
              <h2 className="mt-3 text-xl leading-7 font-semibold group-hover:text-brand-700">{p.title}</h2>
              <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">{p.excerpt}</p>
              <p className="mt-6 text-sm text-slate-500">
                <time dateTime={p.date}>{fmt(p.date)}</time> · {readingMinutes(p.body)} min read
              </p>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
