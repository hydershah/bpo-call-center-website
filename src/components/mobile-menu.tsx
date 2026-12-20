"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavLink, NavMenu } from "./nav-data";

function Group({ menu }: { menu: NavMenu }) {
  return (
    <details className="group border-b border-slate-100 py-1">
      <summary className="flex cursor-pointer items-center justify-between py-3 text-base font-semibold text-ink">
        {menu.label}
        <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
        {menu.links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="block rounded-lg py-1.5 text-[15px] text-slate-700 hover:text-brand-700">
              {l.name}
            </Link>
          </li>
        ))}
        <li>
          <Link href={menu.all.href} className="block rounded-lg py-1.5 text-[15px] font-semibold text-brand-700 hover:text-brand-600">
            {menu.all.name} →
          </Link>
        </li>
      </ul>
    </details>
  );
}

export function MobileMenu({ menus, links }: { menus: NavMenu[]; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-ink-line"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-10"
        >
          <nav aria-label="Mobile">
            {menus.map((m) => (
              <Group key={m.href} menu={m} />
            ))}
            <ul className="py-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block border-b border-slate-100 py-3.5 text-base font-semibold text-ink">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 flex h-12 items-center justify-center rounded-md bg-brand-600 font-semibold text-white"
            >
              Get a quote
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
