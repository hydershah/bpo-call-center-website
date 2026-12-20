import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Logo } from "./logo";
import { ButtonLink, Container } from "./ui";
import { site } from "@/lib/site";
import { Icon } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { industriesMenu, primaryLinks, servicesMenu, type NavMenu } from "./nav-data";

function MenuPanel({ menu, promo }: { menu: NavMenu; promo?: boolean }) {
  return (
    <div className="invisible absolute top-full left-1/2 z-50 w-[620px] -translate-x-1/2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
      <div className="rounded-b-2xl border border-t-0 border-slate-200 bg-white p-4 shadow-[0_32px_64px_-24px_rgb(15_23_42/0.3)]">
        <ul className="grid grid-cols-2 gap-1">
          {menu.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex gap-3 rounded-xl px-3 py-2.5 hover:bg-brand-50">
                {l.icon && <Icon name={l.icon} className="mt-0.5 h-5 w-5 flex-none text-brand-500" />}
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">{l.name}</span>
                  {l.description && <span className="mt-0.5 block text-sm leading-5 text-slate-500">{l.description}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between gap-4 border-t border-slate-100 px-3 pt-3">
          <Link href={menu.all.href} className="text-sm font-semibold text-brand-600 hover:text-brand-700">
            {menu.all.name} →
          </Link>
          {promo && (
            <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-brand-700">
              Not sure which fits? Tell us your goals
            </Link>
          )}
        </div>
      </div>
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
  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-ink">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo dark />
        <nav aria-label="Main" className="hidden h-full items-center lg:flex">
          <div className="group relative flex h-full items-center">
            <NavTrigger label={servicesMenu.label} href={servicesMenu.href} />
            <MenuPanel menu={servicesMenu} promo />
          </div>
          <div className="group relative flex h-full items-center">
            <NavTrigger label={industriesMenu.label} href={industriesMenu.href} />
            <MenuPanel menu={industriesMenu} />
          </div>
          {primaryLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center px-3.5 text-[15px] font-medium text-slate-300 hover:text-white"
            >
              {l.name}
            </Link>
          ))}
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
          <MobileMenu menus={[servicesMenu, industriesMenu]} links={primaryLinks} />
        </div>
      </Container>
    </header>
  );
}
