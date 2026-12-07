import Link from "next/link";
import type { Metadata } from "next";
import { sortedPosts } from "@/data";
import { CtaBand, PageHero } from "@/components/sections";
import { Section } from "@/components/ui";
import { readingMinutes } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Lead Generation Guides: Roofing, HVAC, Mortgage",
  description:
    "Guides for roofing, HVAC and mortgage teams: where leads come from, how to qualify and call them, and the calling rules that apply, with every source linked.",
  path: "/blog",
});

const fmt = (d: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${d}T00:00:00Z`),
  );

export default function BlogIndex() {
  const posts = sortedPosts();
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", path: "/blog" }]}
        eyebrow="Resources"
        title="Lead generation guides for roofing, HVAC and mortgage teams"
        subtitle="Where leads come from, how to qualify and call them, and the rules that apply. Every figure links to its source."
        secondaryCta={null}
      />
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
