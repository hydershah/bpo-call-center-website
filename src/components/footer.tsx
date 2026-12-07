import Link from "next/link";
import { industries, posts, services } from "@/data";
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
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-slate-400 transition-colors hover:text-white">
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}


export function Footer() {
  return (
    <footer className="bg-ink text-slate-400">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_3fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-6">{site.description}</p>
            <ButtonLink href="/contact" className="mt-6" arrow>
              Get a Free Quote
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
          <div className="grid grid-cols-2 gap-10 md:grid-cols-3">
            <FooterColumn
              title="Services"
              links={services.map((s) => ({ name: s.name, href: `/services/${s.slug}` }))}
            />
            <FooterColumn
              title="Industries"
              links={[
                ...industries.map((i) => ({ name: i.name, href: `/industries/${i.slug}` })),
                { name: "All industries →", href: "/industries" },
              ]}
            />
            <FooterColumn
              title="Company"
              links={[
                { name: "How It Works", href: "/how-it-works" },
                { name: "Pricing", href: "/pricing" },
                { name: "Compliance & Security", href: "/compliance" },
                { name: "About Us", href: "/about" },
                ...(posts.length ? [{ name: "Guides", href: "/blog" }] : []),
                { name: "Contact", href: "/contact" },
              ]}
            />
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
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
