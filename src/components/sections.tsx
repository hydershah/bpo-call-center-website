import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { site } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";
import type { FAQ, Industry, Offering, TitledText } from "@/lib/types";
import { Icon, type IconName } from "./icons";
import { ButtonLink, CheckList, Container, Eyebrow, JsonLd, Section, SectionHeader, cn } from "./ui";

export type Crumb = { name: string; path: string };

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
                <span aria-current="page" className={dark ? "text-slate-200" : "text-slate-700"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className={dark ? "hover:text-white" : "hover:text-brand-700"}>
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

export function PageHero({
  crumbs,
  eyebrow,
  title,
  subtitle,
  icon,
  aside,
  primaryCta = { label: "Get a Free Quote", href: "/contact" },
  secondaryCta = { label: "See pricing", href: "/pricing" },
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  subtitle: string;
  icon?: IconName;
  aside?: ReactNode;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string } | null;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-50/70 to-white">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative py-14 md:py-20">
        <Breadcrumbs items={crumbs} />
        <div className={cn("mt-8 grid items-center gap-12", aside ? "lg:grid-cols-[1.25fr_1fr]" : undefined)}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              {icon && (
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <Icon name={icon} className="h-5 w-5" />
                </span>
              )}
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            </div>
            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold md:text-[56px]">{title}</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 md:text-xl md:leading-9">{subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={primaryCta.href} size="lg" arrow>
                {primaryCta.label}
              </ButtonLink>
              {secondaryCta && (
                <ButtonLink href={secondaryCta.href} size="lg" variant="secondary">
                  {secondaryCta.label}
                </ButtonLink>
              )}
            </div>
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  description,
  tone = "white",
}: {
  faqs: FAQ[];
  title?: string;
  description?: string;
  tone?: "white" | "muted";
}) {
  if (!faqs.length) return null;
  return (
    <Section tone={tone} id="faq">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeader align="left" eyebrow="FAQ" title={title} description={description} />
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((f, i) => (
            <details key={f.q} className="group px-6 py-1" open={i === 0}>
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left">
                <h3 className="text-[17px] leading-7 font-semibold">{f.q}</h3>
                <Plus
                  className="mt-1 h-5 w-5 flex-none text-brand-600 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-6 leading-7 text-slate-600">{f.a}</p>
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
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-ink px-6 py-14 md:px-16 md:py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-brand-600/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold text-white md:text-[42px] md:leading-[1.1]">{title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">{description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" arrow>
                Get a Free Quote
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
    <div className={cn("grid gap-5 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
      {items.map((b, i) => (
        <div
          key={b.title}
          className={cn(
            "rounded-2xl border p-7 transition-colors",
            dark ? "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]" : "border-slate-200 bg-white hover:border-brand-200",
          )}
        >
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold",
              dark ? "bg-brand-500/15 text-brand-300" : "bg-brand-50 text-brand-700",
            )}
          >
            {b.icon ? <Icon name={b.icon} className="h-5 w-5" /> : String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={cn("mt-5 text-lg font-semibold", dark && "text-white")}>{b.title}</h3>
          <p className={cn("mt-2.5 leading-7", dark ? "text-slate-400" : "text-slate-600")}>{b.text}</p>
        </div>
      ))}
    </div>
  );
}

export function ProcessSteps({ steps }: { steps: TitledText[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-2xl border border-slate-200 bg-white p-7">
          <span className="text-sm font-semibold text-brand-600">Step {i + 1}</span>
          <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
          <p className="mt-2.5 leading-7 text-slate-600">{s.text}</p>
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
      className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_18px_40px_-20px_rgb(36_71_240/0.35)] sm:flex-col sm:gap-0 sm:p-6"
    >
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white sm:h-11 sm:w-11">
        <Icon name={offering.icon} className="h-5 w-5" />
      </span>
      <div className="flex flex-1 flex-col">
        <h3 className="text-lg font-semibold sm:mt-5">{offering.name}</h3>
        <p className="mt-1.5 flex-1 text-[15px] leading-7 text-slate-600 sm:mt-2">{offering.shortDescription}</p>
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
      className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-[0_18px_40px_-24px_rgb(36_71_240/0.35)]"
    >
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
        <Icon name={industry.icon} className="h-5 w-5" />
      </span>
      <span>
        <span className="block font-semibold text-ink">{industry.name}</span>
        <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-500">{industry.shortDescription}</span>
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
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:border-brand-300 hover:text-brand-700"
          >
            {l.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Prose({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={cn("space-y-5 text-lg leading-8 text-slate-600", className)}>
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}

export { Container };
