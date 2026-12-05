"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavColumn, NavLink } from "./nav-data";

function Group({ title, columns }: { title: string; columns: NavColumn[] }) {
  return (
    <details className="group border-b border-slate-100 py-1">
      <summary className="flex cursor-pointer items-center justify-between py-3 text-base font-semibold text-ink">
        {title}
        <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-5 pb-4">
        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">{col.title}</p>
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block rounded-lg py-1.5 text-[15px] text-slate-700 hover:text-brand-700">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export function MobileMenu({
  services,
  industries,
  company,
}: {
  services: NavColumn[];
  industries: NavColumn[];
  company: NavLink[];
}) {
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
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-slate-100"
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
            <Group title="Services" columns={services} />
            <Group title="Industries" columns={industries} />
            <ul className="py-2">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block border-b border-slate-100 py-3.5 text-base font-semibold text-ink">
                    {l.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/technology" className="block border-b border-slate-100 py-3.5 text-base font-semibold text-ink">
                  AI & Technology
                </Link>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 flex h-12 items-center justify-center rounded-full bg-brand-600 font-semibold text-white"
            >
              Get a Free Quote
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
