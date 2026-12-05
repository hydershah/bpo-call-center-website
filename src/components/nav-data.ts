import { industries, industryGroups, serviceCategories, services, technologies } from "@/data";
import type { IconName } from "./icons";

export type NavLink = { name: string; href: string; icon?: IconName; description?: string };
export type NavColumn = { title: string; href?: string; links: NavLink[] };

export function serviceColumns(): NavColumn[] {
  const by = (cat: "sales" | "cx" | "back-office") =>
    services
      .filter((s) => s.category === cat)
      .map((s) => ({ name: s.name, href: `/services/${s.slug}`, icon: s.icon }));
  return [
    { title: serviceCategories.sales.label, links: by("sales") },
    { title: serviceCategories.cx.label, links: [...by("cx"), ...by("back-office")] },
    {
      title: serviceCategories.ai.label,
      href: "/technology",
      links: technologies.map((t) => ({ name: t.name, href: `/technology/${t.slug}`, icon: t.icon })),
    },
  ];
}

export function industryColumns(): NavColumn[] {
  return (Object.keys(industryGroups) as (keyof typeof industryGroups)[]).map((group) => ({
    title: industryGroups[group],
    links: industries
      .filter((i) => i.group === group)
      .map((i) => ({ name: i.name, href: `/industries/${i.slug}`, icon: i.icon })),
  }));
}

export const companyLinks: NavLink[] = [
  { name: "How It Works", href: "/how-it-works", description: "From discovery call to live program in weeks" },
  { name: "Pricing", href: "/pricing", description: "Hourly, per-lead, pay-per-call and hybrid models" },
  { name: "Compliance & Security", href: "/compliance", description: "TCPA, DNC, HIPAA-aligned and PCI-aware workflows" },
  { name: "Locations", href: "/locations", description: "Onshore, nearshore and offshore delivery" },
  { name: "Blog", href: "/blog", description: "Guides on pricing, lead gen and operations" },
  { name: "About Us", href: "/about", description: "How we work and what we believe" },
];
