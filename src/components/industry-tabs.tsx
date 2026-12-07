"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "./ui";

export type IndustryTab = {
  slug: string;
  name: string;
  shortDescription: string;
  challenges: string[];
  solutions: string[];
};

// Smith.ai "Tailored to your practice areas" tabs, one tab per live industry page.
export function IndustryTabs({ items }: { items: IndustryTab[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  if (!item) return null;
  return (
    <div>
      <div role="tablist" aria-label="Industries" className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <button
            key={it.slug}
            type="button"
            role="tab"
            id={`ind-tab-${it.slug}`}
            aria-selected={i === active}
            aria-controls="ind-panel"
            onClick={() => setActive(i)}
            className={cn(
              "h-11 rounded-full border px-5 text-[15px] font-medium transition-colors",
              i === active ? "border-ink bg-ink text-white" : "border-slate-300 text-slate-700 hover:border-slate-500",
            )}
          >
            {it.name}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="ind-panel"
        aria-labelledby={`ind-tab-${item.slug}`}
        className="mt-6 grid gap-6 rounded-xl bg-slate-50 p-6 md:p-10 lg:grid-cols-[1fr_1fr_1fr]"
      >
        <div>
          <h3 className="font-serif text-[28px] leading-8 font-normal">{item.name}</h3>
          <p className="mt-3 text-[15px] leading-6 text-slate-600">{item.shortDescription}</p>
          <Link
            href={`/industries/${item.slug}`}
            className="mt-6 inline-flex h-11 items-center rounded-md border border-brand-600 px-4 text-[15px] font-semibold text-brand-600 hover:bg-white"
          >
            Read the {item.name.toLowerCase()} page →
          </Link>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold tracking-[0.08em] text-slate-600 uppercase">What gets in the way</p>
          <ul className="mt-3 divide-y divide-slate-200 text-[15px] leading-6">
            {item.challenges.map((c) => (
              <li key={c} className="py-2.5">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold tracking-[0.08em] text-brand-600 uppercase">How we run the calls</p>
          <ul className="mt-3 divide-y divide-slate-200 text-[15px] leading-6">
            {item.solutions.map((c) => (
              <li key={c} className="py-2.5">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
