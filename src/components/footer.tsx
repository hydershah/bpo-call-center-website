import Link from "next/link";
import { answeringTradePath, industries, locations, services, technologies } from "@/data";
import { site } from "@/lib/site";
import { Logo } from "./logo";
import { ButtonLink, Container } from "./ui";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function FooterColumn({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-brand-500">{title}</p>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-11 items-center text-sm text-slate-400 transition-colors hover:text-white">
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const featuredIndustrySlugs = [
  "medicare",
  "final-expense",
  "auto-insurance",
  "mortgage",
  "debt-settlement",
  "solar",
  "roofing",
  "hvac",
  "home-services",
  "healthcare",
  "legal",
  "b2b-technology",
];

// Trade answering pages, linked site-wide so they sit one click from every page.
const answeringByTrade = [
  { name: "Plumbing answering", slug: "plumbing" },
  { name: "HVAC answering", slug: "hvac" },
  { name: "Property management answering", slug: "property-management" },
  { name: "Contractor answering", slug: "contractors" },
  { name: "Real estate answering", slug: "real-estate" },
  { name: "IT & MSP answering", slug: "it-msp" },
  { name: "Electrician answering", slug: "electrician" },
  { name: "Restoration answering", slug: "restoration" },
  { name: "Roofing answering", slug: "roofing" },
  { name: "Pest control answering", slug: "pest-control" },
].map((t) => ({ name: t.name, href: answeringTradePath(t.slug) }));

// Belkins footer columns over Helpware's giant fading wordmark.
export function Footer() {
  const featuredIndustries = featuredIndustrySlugs
    .map((slug) => industries.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  return (
    <footer className="overflow-hidden bg-ink text-slate-400">
      <Container className="pt-16 pb-8 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_3fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-6">{site.description}</p>
            <ButtonLink href="/contact" className="mt-6">
              Get a quote
            </ButtonLink>
            {(site.email || site.phone) && (
              <div className="mt-6 space-y-1 text-sm">
                {site.phone && (
                  <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="block hover:text-white">
                    {site.phone}
                  </a>
                )}
                {site.email && (
                  <a href={`mailto:${site.email}`} className="block hover:text-white">
                    {site.email}
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <FooterColumn
              title="Services"
              links={services.map((s) => ({ name: s.name, href: `/services/${s.slug}` }))}
            />
            <div className="space-y-8">
              <FooterColumn
                title="Industries"
                links={[
                  ...featuredIndustries.map((i) => ({ name: i.name, href: `/industries/${i.slug}` })),
                  { name: "All industries →", href: "/industries" },
                ]}
              />
              <FooterColumn title="Answering by trade" links={answeringByTrade} />
            </div>
            <FooterColumn
              title="AI & Technology"
              links={[
                { name: "AI & technology overview", href: "/technology" },
                ...technologies.map((t) => ({ name: t.name, href: `/technology/${t.slug}` })),
                ...locations.map((l) => ({ name: `${l.model} delivery`, href: `/locations/${l.slug}` })),
              ]}
            />
            <FooterColumn
              title="Company"
              links={[
                { name: "How it works", href: "/how-it-works" },
                { name: "Pricing", href: "/pricing" },
                { name: "Compliance & security", href: "/compliance" },
                { name: "Locations", href: "/locations" },
                { name: "Blog & guides", href: "/blog" },
                { name: "About us", href: "/about" },
                { name: "Contact", href: "/contact" },
              ]}
            />
          </div>
        </div>
        <p
          aria-hidden="true"
          className="mt-16 bg-gradient-to-b from-[#5a5a5a] to-ink-soft bg-clip-text text-[20.5vw] leading-[0.8] font-extrabold tracking-[-0.035em] whitespace-nowrap text-transparent uppercase md:mt-24 xl:text-[268px]"
        >
          {site.name}.
        </p>
        <div className="mt-8 flex flex-col gap-4 border-t border-ink-line pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of service
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
