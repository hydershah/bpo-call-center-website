import { industries, industryGroups, serviceCategories, services, technologies } from "@/data";
import type { IconName } from "./icons";

export type NavLink = { name: string; href: string; icon?: IconName; description?: string };
export type NavColumn = { title: string; href?: string; links: NavLink[] };

export function serviceColumns(): NavColumn[] {
  const by = (cat: "sales" | "cx" | "back-office") =>
    services
      .filter((s) => s.category === cat)
      .map((s) => ({ name: s.name, href: `/services/${s.slug}`, icon: s.icon }));
  const columns: NavColumn[] = [
    { title: serviceCategories.sales.label, links: by("sales") },
    { title: serviceCategories.cx.label, links: [...by("cx"), ...by("back-office")] },
    {
      title: serviceCategories.ai.label,
      href: "/technology",
      links: technologies.map((t) => ({ name: t.name, href: `/technology/${t.slug}`, icon: t.icon })),
    },
  ];
  // Skip any empty column.
  return columns.filter((c) => c.links.length > 0);
}

export function industryColumns(): NavColumn[] {
  return (Object.keys(industryGroups) as (keyof typeof industryGroups)[])
    .map((group) => ({
      title: industryGroups[group],
      links: industries
        .filter((i) => i.group === group)
        .map((i) => ({ name: i.name, href: `/industries/${i.slug}`, icon: i.icon })),
    }))
    .filter((c) => c.links.length > 0);
}

export const companyLinks: NavLink[] = [
  { name: "How it works", href: "/how-it-works", description: "From discovery call to pilot to full program" },
  { name: "Pricing", href: "/pricing", description: "Hourly, per-lead, pay-per-call and hybrid models" },
  { name: "Compliance & security", href: "/compliance", description: "TCPA and Do Not Call rules, HIPAA with BAAs, PCI DSS card payments" },
  { name: "Locations", href: "/locations", description: "Onshore, nearshore and offshore delivery models" },
  { name: "About us", href: "/about", description: "How we work and what we believe" },
  { name: "Blog & guides", href: "/blog", description: "Pricing, lead generation and call center outsourcing guides" },
];
