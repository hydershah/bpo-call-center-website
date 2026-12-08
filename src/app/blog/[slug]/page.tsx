import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOfferingLink, getPost, getRelatedPosts, posts } from "@/data";
import { Breadcrumbs, CtaBand, FaqSection, OfferingCard } from "@/components/sections";
import { ButtonLink, Container, JsonLd, Section, SectionHeader } from "@/components/ui";
import { readingMinutes, renderMarkdown } from "@/lib/markdown";
import { articleSchema, buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return buildMetadata({
    title: p.metaTitle,
    description: p.metaDescription,
    path: `/blog/${p.slug}`,
    ownImage: true,
    type: "article",
    publishedTime: p.date,
    keywords: [p.primaryKeyword],
  });
}

const fmt = (d: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${d}T00:00:00Z`),
  );

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const { html, toc } = renderMarkdown(post.body);
  const related = post.relatedServices
    .map(getOfferingLink)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const more = getRelatedPosts(post.slug);

  return (
    <>
      <JsonLd
        data={articleSchema({ title: post.title, description: post.metaDescription, path, date: post.date, modified: post.updated })}
      />
      <header className="border-b border-slate-200 bg-gradient-to-b from-brand-50/70 to-white">
        <Container className="max-w-4xl py-14 md:py-20">
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path },
            ]}
          />
          <p className="mt-8 text-sm font-semibold tracking-wider text-brand-600 uppercase">{post.category}</p>
          <h1 className="mt-3 text-4xl leading-[1.1] font-semibold md:text-[52px]">{post.title}</h1>
          <p className="mt-6 text-xl leading-9 text-slate-600">{post.excerpt}</p>
          <p className="mt-6 text-sm text-slate-500">
            By {site.name} Editorial Team · <time dateTime={post.date}>{fmt(post.date)}</time>
            {post.updated && post.updated !== post.date && (
              <>
                {" "}· Updated <time dateTime={post.updated}>{fmt(post.updated)}</time>
              </>
            )}{" "}
            · {readingMinutes(post.body)} min read
          </p>
          <p className="mt-4 text-base text-slate-700">
            Need the work done rather than a guide?{" "}
            <Link href="/pricing" className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
              See Callbrisk&apos;s per-hour rates
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
              ask for a written quote
            </Link>
            .
          </p>
        </Container>
      </header>

      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_260px]">
        <aside className="hidden lg:block">
          {toc.length > 0 && (
            <nav aria-label="Table of contents" className="sticky top-28">
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">On this page</p>
              <ol className="mt-4 space-y-2.5 border-l border-slate-200">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-sm leading-6 text-slate-600 hover:border-brand-500 hover:text-brand-700"
                    >
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </aside>
        <article className="prose-article min-w-0" dangerouslySetInnerHTML={{ __html: html }} />
        <aside className="hidden xl:block">
          <div className="sticky top-28 rounded-2xl bg-ink p-6 text-slate-300">
            <p className="text-lg font-semibold text-white">Get a custom quote</p>
            <p className="mt-2 text-sm leading-6">
              Share your volumes and goals. We&apos;ll recommend a staffing model and pricing that fits.
            </p>
            <ButtonLink href="/contact" className="mt-5 w-full" arrow>
              Talk to us
            </ButtonLink>
          </div>
        </aside>
      </Container>

      {related.length > 0 && (
        <Section tone="muted">
          <SectionHeader eyebrow="Related services" title="Put this guide into practice" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <OfferingCard key={r.href} offering={r.offering} href={r.href} />
            ))}
          </div>
        </Section>
      )}

      <FaqSection faqs={post.faqs} />

      {more.length > 0 && (
        <Section tone="muted">
          <SectionHeader eyebrow="Keep reading" title="More guides" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-7 hover:border-brand-300"
              >
                <span className="text-xs font-semibold tracking-wider text-brand-600 uppercase">{p.category}</span>
                <h3 className="mt-3 text-lg leading-7 font-semibold group-hover:text-brand-700">{p.title}</h3>
              </Link>
            ))}
          </div>
        </Section>
      )}
      <CtaBand />
    </>
  );
}
