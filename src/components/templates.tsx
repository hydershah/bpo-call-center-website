import Link from "next/link";
import { getIndustry, getOfferingLink, industries, industryGroups, serviceCategories } from "@/data";
import { renderMarkdown } from "@/lib/markdown";
import { serviceSchema } from "@/lib/seo";
import type { Industry, Location, Offering } from "@/lib/types";
import { Icon } from "./icons";
import {
  CtaBand,
  FaqSection,
  FeatureGrid,
  IndustryCard,
  LinkPills,
  OfferingCard,
  OnThisPage,
  PageHero,
  ProcessSteps,
  Prose,
  type Crumb,
} from "./sections";
import { ButtonLink, CheckList, JsonLd, Section, SectionHeader } from "./ui";

function IncludedCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-7 lg:sticky lg:top-28">
      <p className="text-lg font-semibold text-ink">{title}</p>
      <CheckList items={items} className="mt-5 text-base" />
      <ButtonLink href="/contact" className="mt-7 w-full">
        Get a custom quote
      </ButtonLink>
    </div>
  );
}

/** Long-form buyer guide: markdown body with a sticky table of contents built from its ## headings. */
function GuideSection({ md, title }: { md: string; title: string }) {
  const { html, toc } = renderMarkdown(md);
  return (
    <Section id="guide">
      <h2 className="text-[32px] leading-9 font-normal md:text-[40px] md:leading-[44px]">{title}</h2>
      <div className="mt-10 grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label="Guide contents" className="sticky top-28">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">In this guide</p>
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
        </aside>
        <article className="prose-article min-w-0 max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </Section>
  );
}

export function OfferingPage({
  offering,
  basePath,
  crumbs,
  subOfferings,
  subOfferingsTitle,
}: {
  offering: Offering;
  /** "/services", "/technology", or a nested parent such as "/services/answering-services". */
  basePath: string;
  crumbs: Crumb[];
  /** Child pages listed in their own section, e.g. answering services by trade. */
  subOfferings?: { offering: Offering; href: string }[];
  subOfferingsTitle?: string;
}) {
  const path = `${basePath}/${offering.slug}`;
  const related = offering.relatedServices
    .map(getOfferingLink)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const isAi = offering.category === "ai";
  const lower = offering.name.toLowerCase().replace(/\bai\b/g, "AI");
  const relatedIndustries = offering.relatedIndustries
    .map(getIndustry)
    .filter((x): x is Industry => Boolean(x));

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: offering.h1,
          description: offering.metaDescription,
          path,
          serviceType: offering.primaryKeyword,
        })}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow={serviceCategories[offering.category].label}
        title={offering.h1}
        subtitle={offering.heroSubtitle}
        updated={offering.updated}
      />
      <OnThisPage
        items={[
          { id: "overview", label: "Overview" },
          ...(offering.guide ? [{ id: "guide", label: "Guide" }] : []),
          { id: "benefits", label: "Benefits" },
          { id: "process", label: "Process" },
          ...(subOfferings?.length ? [{ id: "by-trade", label: "By trade" }] : []),
          ...(relatedIndustries.length ? [{ id: "industries", label: "Industries" }] : []),
          ...(offering.faqs.length ? [{ id: "faq", label: "FAQ" }] : []),
        ]}
      />

      <Section id="overview">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-[32px] leading-9 font-normal md:text-[40px] md:leading-[44px]">{offering.overviewTitle ?? `What is ${lower}?`}</h2>
            <Prose paragraphs={offering.intro} className="mt-6" />
            <div className="mt-12">
              <h2 className="text-2xl leading-8 font-normal md:text-[28px] md:leading-9">Measures to agree for your program</h2>
              <p className="mt-3 text-slate-600">
                The measures a program can track for you, agreed before the pilot starts.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {offering.metrics.map((m) => (
                  <li
                    key={m}
                    className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-base font-medium text-slate-800"
                  >
                    <Icon name="bar-chart" className="h-4 w-4 flex-none text-brand-600" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <IncludedCard title={`What's included`} items={offering.included} />
          </div>
        </div>
      </Section>

      {offering.guide && (
        <GuideSection md={offering.guide} title={offering.guideTitle ?? `${offering.name}: the buyer's guide`} />
      )}

      <Section tone="muted" id="benefits">
        <SectionHeader
          eyebrow="Benefits"
          title={offering.benefitsTitle ?? (isAi ? `Benefits of ${lower}` : `Why outsource ${lower} to us`)}
          description="What a Callbrisk program gives your team."
        />
        <div className="mt-14">
          <FeatureGrid items={offering.benefits} />
        </div>
      </Section>

      <Section id="process">
        <SectionHeader
          eyebrow="Process"
          title={offering.processTitle ?? (isAi ? `How we deploy ${lower}` : `How our ${lower} program works`)}
          description="How a program starts, from criteria to a pilot decision."
        />
        <div className="mt-14">
          <ProcessSteps steps={offering.process} />
        </div>
      </Section>

      {subOfferings && subOfferings.length > 0 && (
        <Section tone="muted" id="by-trade">
          <SectionHeader
            eyebrow="By trade"
            title={subOfferingsTitle ?? `${offering.name} by trade`}
            description="Call types, dispatch rules and pricing differ by trade; each page covers one."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {subOfferings.map((r) => (
              <OfferingCard key={r.href} offering={r.offering} href={r.href} />
            ))}
          </div>
        </Section>
      )}

      {relatedIndustries.length > 0 && (
        <Section tone="muted" id="industries">
          <SectionHeader
            eyebrow="Industries"
            title={`${offering.name} for your industry`}
            description="Scripts and qualification criteria differ by vertical; each page explains how."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedIndustries.map((i) => (
              <IndustryCard key={i.slug} industry={i} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/industries" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-600 hover:text-brand-700">
              See all industries →
            </Link>
          </div>
        </Section>
      )}

      {related.length > 0 && (
        <Section>
          <SectionHeader eyebrow="Related" title="Pair it with" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <OfferingCard key={r.href} offering={r.offering} href={r.href} />
            ))}
          </div>
        </Section>
      )}

      <FaqSection faqs={offering.faqs} tone="muted" title={`${offering.name} FAQs`} />
      <CtaBand />
    </>
  );
}

export function IndustryPage({ industry }: { industry: Industry }) {
  const path = `/industries/${industry.slug}`;
  const related = industry.relatedServices
    .map(getOfferingLink)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const siblings = industries.filter((i) => i.group === industry.group && i.slug !== industry.slug);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: industry.h1,
          description: industry.metaDescription,
          path,
          serviceType: industry.primaryKeyword,
          audience: `${industry.name} businesses`,
        })}
      />
      <PageHero
        crumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path },
        ]}
        eyebrow={industryGroups[industry.group]}
        title={industry.h1}
        subtitle={industry.heroSubtitle}
        updated={industry.updated}
      />
      <OnThisPage
        items={[
          { id: "overview", label: "Overview" },
          ...(industry.guide ? [{ id: "guide", label: "Guide" }] : []),
          { id: "challenges", label: "Challenges" },
          { id: "approach", label: "Our approach" },
          { id: "compliance", label: "Compliance" },
          ...(related.length ? [{ id: "services", label: "Services" }] : []),
          ...(industry.faqs.length ? [{ id: "faq", label: "FAQ" }] : []),
        ]}
      />

      <Section id="overview">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-[32px] leading-9 font-normal md:text-[40px] md:leading-[44px]">
              {industry.introTitle ?? `${industry.name} lead generation by phone`}
            </h2>
            <Prose paragraphs={industry.intro} className="mt-6" />
          </div>
          <IncludedCard
            title="How we help"
            items={industry.solutions.map((s) => s.title)}
          />
        </div>
      </Section>

      {industry.guide && (
        <GuideSection md={industry.guide} title={industry.guideTitle ?? `${industry.name} leads: the buyer's guide`} />
      )}

      <Section tone="muted" id="challenges">
        <SectionHeader
          eyebrow="The challenge"
          title={industry.challengesTitle ?? `What makes ${industry.name.toLowerCase()} outreach hard`}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {industry.challenges.map((c, i) => (
            <div key={c.title} className="rounded-xl border border-slate-200 bg-white p-7">
              <span className="text-xs font-semibold tracking-[0.08em] text-slate-600 uppercase">Challenge {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2.5 text-base leading-7 text-slate-600">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="approach">
        <SectionHeader
          eyebrow="Our approach"
          title={industry.approachTitle ?? `How we help ${industry.name.toLowerCase()} teams`}
        />
        <div className="mt-12">
          <FeatureGrid items={industry.solutions} />
        </div>
      </Section>

      <Section tone="dark" id="compliance">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeader
            dark
            align="left"
            eyebrow="Compliance"
            title={industry.complianceTitle ?? "Calling rules to know (not legal advice)"}
            description={
              industry.complianceDescription ??
              "What the rules say and what a program can include. Your counsel reviews scripts, disclosures and consent language before calling starts."
            }
          />
          <CheckList dark items={industry.compliance} className="text-base leading-7" />
        </div>
      </Section>

      {related.length > 0 && (
        <Section id="services">
          <SectionHeader eyebrow="Services" title={industry.servicesTitle ?? `Services for ${industry.name.toLowerCase()} companies`} />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <OfferingCard key={r.href} offering={r.offering} href={r.href} />
            ))}
          </div>
          {siblings.length > 0 && (
            <div className="mt-14">
              <LinkPills
                title={`More ${industryGroups[industry.group].toLowerCase()} industries`}
                links={siblings.map((s) => ({ name: s.name, href: `/industries/${s.slug}` }))}
              />
            </div>
          )}
        </Section>
      )}

      <FaqSection faqs={industry.faqs} tone="muted" title={`${industry.name} FAQs`} />
      <CtaBand title={`Let's build your ${industry.name.toLowerCase()} program`} />
    </>
  );
}

export function LocationPage({ location }: { location: Location }) {
  const path = `/locations/${location.slug}`;
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: location.h1,
          description: location.metaDescription,
          path,
          serviceType: location.primaryKeyword,
        })}
      />
      <PageHero
        crumbs={[
          { name: "Locations", path: "/locations" },
          { name: location.name, path },
        ]}
        eyebrow={`${location.model} delivery`}
        title={location.h1}
        subtitle={location.heroSubtitle}
        updated={location.updated}
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-[32px] leading-9 font-normal md:text-[40px] md:leading-[44px]">Why choose {location.model.toLowerCase()} delivery?</h2>
            <Prose paragraphs={location.intro} className="mt-6" />
            <h3 className="mt-12 text-xl font-semibold">Best for</h3>
            <CheckList items={location.bestFor} className="mt-5" />
          </div>
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            {[
              { label: "Typical market rate", value: location.typicalRate },
              { label: "Time zone coverage", value: location.timeZones },
              { label: "Languages", value: location.languages.join(", ") },
            ].map((f) => (
              <div key={f.label} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm font-medium text-slate-500">{f.label}</p>
                <p className="mt-1.5 text-lg font-semibold text-ink">{f.value}</p>
              </div>
            ))}
            <ButtonLink href="/contact" className="w-full" arrow>
              Compare delivery options
            </ButtonLink>
          </div>
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeader eyebrow="Benefits" title={`Advantages of ${location.model.toLowerCase()} delivery from ${location.name}`} />
        <div className="mt-12">
          <FeatureGrid items={location.benefits} />
        </div>
      </Section>
      {location.guide && <GuideSection md={location.guide} title={location.guideTitle ?? `${location.model} delivery: the buyer's guide`} />}
      <FaqSection faqs={location.faqs} title={`${location.name} call center FAQs`} />
      <CtaBand />
    </>
  );
}
