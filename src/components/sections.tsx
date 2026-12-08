import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/seo";
import type { FAQ, Industry, Offering, TitledText } from "@/lib/types";
import { Icon, type IconName } from "./icons";
import { ButtonLink, CheckList, Container, Eyebrow, JsonLd, Section, SectionHeader, cn } from "./ui";

export type Crumb = { name: string; path: string };

/** "2026-12-08" -> "December 8, 2026" (UTC, so the date never shifts by time zone). */
export const formatDate = (d: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${d}T00:00:00Z`),
  );

export function Breadcrumbs({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb">
        <ol className={cn("flex flex-wrap items-center gap-1.5 text-sm", dark ? "text-slate-400" : "text-slate-500")}>
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={cn("inline-flex min-h-11 items-center", dark ? "text-slate-200" : "text-slate-700")}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className={cn("inline-flex min-h-11 items-center", dark ? "hover:text-white" : "hover:text-brand-700")}>
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

// Inner-page hero: the homepage's dark Helpware fold (serif H1, orange button, underlined text link).
export function PageHero({
  crumbs,
  eyebrow,
  title,
  subtitle,
  aside,
  primaryCta = { label: "Get a free quote", href: "/contact" },
  secondaryCta = { label: "See pricing", href: "/pricing" },
  updated,
}: {
  /** ISO date of the last content review; renders a visible "Updated" line. */
  updated?: string;
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  subtitle: string;
  aside?: ReactNode;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string } | null;
}) {
  return (
    <section className="bg-ink text-slate-300">
      <Container className="pt-6 pb-16 md:pt-8 md:pb-24">
        <Breadcrumbs items={crumbs} dark />
        <div className={cn("mt-10 grid items-center gap-12 md:mt-14", aside ? "lg:grid-cols-[1.25fr_1fr]" : undefined)}>
          <div className="max-w-4xl">
            {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
            <h1 className="mt-4 text-[40px] leading-[44px] font-normal text-white md:text-[56px] md:leading-[60px] lg:text-[64px] lg:leading-[68px]">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">{subtitle}</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <ButtonLink href={primaryCta.href} size="lg" className="w-full sm:w-auto">
                {primaryCta.label}
              </ButtonLink>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex min-h-11 items-center font-medium text-white underline underline-offset-[5px] hover:text-brand-300"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
            {updated && (
              <p className="mt-6 text-sm text-slate-400">
                Updated <time dateTime={updated}>{formatDate(updated)}</time> by the {site.name} team
              </p>
            )}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}

// "On this page" jump links under the hero: one anchor per H2 section (SEO protocol TOC; Google can show them as
// jump links). Every id must exist on a <Section id> below it.
export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  if (items.length < 3) return null;
  return (
    <nav aria-label="On this page" className="border-b border-slate-200 bg-white">
      <Container className="flex items-center gap-x-6 overflow-x-auto py-2 whitespace-nowrap">
        <span className="text-xs font-semibold tracking-[0.08em] text-slate-600 uppercase">On this page</span>
        <ul className="flex gap-x-5">
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} className="inline-flex min-h-11 items-center text-sm font-medium text-slate-700 hover:text-brand-600">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  description,
  tone = "white",
}: {
  faqs: FAQ[];
  title?: ReactNode;
  description?: string;
  tone?: "white" | "muted";
}) {
  if (!faqs.length) return null;
  return (
    <Section tone={tone} id="faq">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeader align="left" eyebrow="FAQ" title={title} description={description} />
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f, i) => (
            <details key={f.q} className="group py-1" open={i === 0}>
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left">
                <h3 className="text-[17px] leading-7 font-semibold">{f.q}</h3>
                <Plus
                  className="mt-1 h-5 w-5 flex-none text-brand-600 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-6 leading-7 text-slate-600">
                <InlineLinks text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function CtaBand({
  title = "Ready to scale your calling program?",
  description = "Tell us about your goals, volumes and target customers. We'll come back with a staffing plan, a pricing model that fits, and a launch timeline.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="px-5 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[20px] bg-ink px-6 py-14 md:px-16 md:py-20">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-[32px] leading-9 text-white md:text-5xl md:leading-[52px]">{title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">{description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg">
                Get a free quote
              </ButtonLink>
              <ButtonLink href="/how-it-works" size="lg" variant="white">
                How it works
              </ButtonLink>
            </div>
          </div>
          <CheckList dark items={site.trustPoints} className="text-[15px]" />
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid({
  items,
  columns = 3,
  dark,
}: {
  items: (TitledText & { icon?: IconName })[];
  columns?: 2 | 3;
  dark?: boolean;
}) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", columns === 3 && (items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"))}>
      {items.map((b, i) => (
        <div
          key={b.title}
          className={cn(
            "rounded-xl border p-7",
            dark ? "border-ink-line bg-ink-soft" : "border-slate-200 bg-white",
          )}
        >
          <span
            className={cn(
              "flex h-6 items-center text-sm font-semibold",
              dark ? "text-brand-500" : "text-brand-600",
            )}
          >
            {b.icon ? <Icon name={b.icon} className="h-5 w-5" /> : String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={cn("mt-4 text-lg font-semibold", dark && "text-white")}>{b.title}</h3>
          <p className={cn("mt-2.5 text-base leading-7", dark ? "text-slate-400" : "text-slate-600")}>{b.text}</p>
        </div>
      ))}
    </div>
  );
}

export function ProcessSteps({ steps }: { steps: TitledText[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-xl border border-slate-200 bg-white p-7">
          <span className="text-xs font-semibold tracking-[0.08em] text-brand-600 uppercase">Step {i + 1}</span>
          <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
          <p className="mt-2.5 text-base leading-7 text-slate-600">{s.text}</p>
          {i < steps.length - 1 && (
            <span
              className="absolute top-1/2 -right-4 hidden h-px w-6 bg-slate-300 lg:block"
              aria-hidden="true"
            />
          )}
        </li>
      ))}
    </ol>
  );
}

export function OfferingCard({ offering, href }: { offering: Offering; href: string }) {
  return (
    <Link
      href={href}
      className="group flex h-full gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-ink sm:flex-col sm:gap-0 sm:p-6"
    >
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-md bg-slate-100 text-ink transition-colors group-hover:bg-brand-600 group-hover:text-white sm:h-11 sm:w-11">
        <Icon name={offering.icon} className="h-5 w-5" />
      </span>
      <div className="flex flex-1 flex-col">
        <h3 className="text-lg font-semibold sm:mt-5">{offering.name}</h3>
        <p className="mt-1.5 flex-1 text-base leading-7 text-slate-600 sm:mt-2">{offering.shortDescription}</p>
        <span className="mt-5 hidden text-sm font-semibold text-brand-600 sm:block">
          Learn more <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </Link>
  );
}

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-ink"
    >
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-md bg-slate-100 text-ink transition-colors group-hover:bg-brand-600 group-hover:text-white">
        <Icon name={industry.icon} className="h-5 w-5" />
      </span>
      <span>
        <span className="block font-semibold text-ink">{industry.name}</span>
        <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-600">{industry.shortDescription}</span>
      </span>
    </Link>
  );
}

export function LinkPills({ links, title }: { links: { name: string; href: string }[]; title: string }) {
  if (!links.length) return null;
  return (
    <div>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="inline-flex min-h-11 items-center rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:border-ink hover:text-ink"
          >
            {l.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Renders plain copy that may contain internal markdown-style links, e.g. "see [our pricing](/pricing)".
 * Only site-relative paths become links; anything else is left as text.
 */
export function InlineLinks({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-600">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last === 0) return <>{text}</>;
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function Prose({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={cn("space-y-5 text-lg leading-8 text-slate-600", className)}>
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)}>
          <InlineLinks text={p} />
        </p>
      ))}
    </div>
  );
}

export { Container };
