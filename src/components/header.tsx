import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Logo } from "./logo";
import { ButtonLink, Container } from "./ui";
import { site } from "@/lib/site";
import { Icon } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { companyLinks, industryColumns, serviceColumns, type NavColumn } from "./nav-data";

function MegaPanel({
  columns,
  footer,
  promo,
}: {
  columns: NavColumn[];
  footer?: { label: string; href: string };
  promo?: boolean;
}) {
  return (
    <div className="invisible absolute inset-x-0 top-full z-50 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
      <Container>
        <div className="rounded-b-2xl border border-t-0 border-slate-200 bg-white p-7 shadow-[0_32px_64px_-24px_rgb(15_23_42/0.3)]">
          <div className="flex gap-8">
            {columns.map((col) => (
              <div key={col.title} className="min-w-0 flex-1">
                <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {col.href ? (
                    <Link href={col.href} className="hover:text-brand-600">
                      {col.title}
                    </Link>
                  ) : (
                    col.title
                  )}
                </p>
                <ul className="space-y-0.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                      >
                        {l.icon && <Icon name={l.icon} className="h-4 w-4 flex-none text-brand-500" />}
                        <span className="truncate">{l.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {promo && (
              <div className="flex w-64 flex-none flex-col justify-between rounded-xl bg-ink p-5 text-slate-300">
                <div>
                  <p className="text-base font-semibold text-white">Not sure where to start?</p>
                  <p className="mt-2 text-sm leading-6">
                    Tell us your goals and we&apos;ll recommend the right mix of services, staffing model and pricing.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-brand-600 text-sm font-semibold text-white hover:bg-brand-500"
                >
                  Book a discovery call
                </Link>
              </div>
            )}
          </div>
          {footer && (
            <div className="mt-5 border-t border-slate-100 pt-4">
              <Link href={footer.href} className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                {footer.label} →
              </Link>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

function NavTrigger({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1 px-3.5 text-[15px] font-medium text-slate-300 transition-colors hover:text-white group-hover:text-white"
    >
      {label}
      <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-hover:rotate-180" aria-hidden="true" />
    </Link>
  );
}

export function Header() {
  const services = serviceColumns();
  const industries = industryColumns();
  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-ink">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo dark />
        <nav aria-label="Main" className="hidden h-full items-center lg:flex">
          <div className="group flex h-full items-center">
            <NavTrigger label="Services" href="/services" />
            <MegaPanel columns={services} footer={{ label: "View all services", href: "/services" }} promo />
          </div>
          <div className="group flex h-full items-center">
            <NavTrigger label="Industries" href="/industries" />
            <MegaPanel columns={industries} footer={{ label: "View all industries", href: "/industries" }} />
          </div>
          <Link href="/technology" className="inline-flex min-h-11 items-center px-3.5 text-[15px] font-medium text-slate-300 hover:text-white">
            AI &amp; Technology
          </Link>
          <Link href="/pricing" className="inline-flex min-h-11 items-center px-3.5 text-[15px] font-medium text-slate-300 hover:text-white">
            Pricing
          </Link>
          <div className="group relative flex h-full items-center">
            <NavTrigger label="Company" href="/about" />
            <div className="invisible absolute top-full left-1/2 z-50 w-[420px] -translate-x-1/2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-b-2xl border border-t-0 border-slate-200 bg-white p-3 shadow-[0_24px_64px_-16px_rgb(15_23_42/0.25)]">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-xl px-4 py-3 hover:bg-slate-50">
                      <span className="block text-sm font-semibold text-ink">{l.name}</span>
                      <span className="mt-0.5 block text-sm text-slate-500">{l.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-2 sm:gap-5">
          {site.phone && (
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hidden min-h-11 items-center text-[15px] font-medium text-white xl:flex">
              {site.phone}
            </a>
          )}
          <Link href="/contact" className="hidden min-h-11 items-center gap-2 text-[15px] font-medium text-white hover:text-brand-300 xl:flex">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            Contact us
          </Link>
          <ButtonLink href="/contact" className="px-4 sm:px-5">
            Get a quote
          </ButtonLink>
          <MobileMenu services={services} industries={industries} company={companyLinks} />
        </div>
      </Container>
    </header>
  );
}
