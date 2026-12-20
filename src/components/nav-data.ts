import { answeringTradePath, getIndustry, getService } from "@/data";
import type { IconName } from "./icons";

export type NavLink = { name: string; href: string; icon?: IconName; description?: string };
export type NavMenu = { label: string; href: string; links: NavLink[]; all: NavLink };

/**
 * The header shows a short menu (AUDIT-2026-12-19 fix plan, step 2): the main buyer services, a handful of
 * industries, then Pricing, How it works and Guides, with Contact as the button. Every other page stays one
 * click from its hub (/services, /industries, /technology, /blog) and from the footer.
 */
const serviceLink = (slug: string, name: string, description: string): NavLink => {
  const s = getService(slug);
  if (!s) throw new Error(`nav: unknown service ${slug}`);
  return { name, href: `/services/${s.slug}`, icon: s.icon, description };
};

const industryLink = (slug: string, name: string, description: string): NavLink => {
  const i = getIndustry(slug);
  if (!i) throw new Error(`nav: unknown industry ${slug}`);
  return { name, href: `/industries/${i.slug}`, icon: i.icon, description };
};

export const servicesMenu: NavMenu = {
  label: "Services",
  href: "/services",
  links: [
    serviceLink("answering-services", "Answering service", "Live agents answer in your name and reach on-call staff"),
    serviceLink("virtual-receptionist", "Virtual receptionist", "Callers greeted, transferred and booked"),
    serviceLink("appointment-setting", "Appointment setting", "Qualified sales meetings booked on your reps' calendars"),
    serviceLink("telemarketing", "Telemarketing", "B2B and B2C calling programs inside the calling rules"),
    serviceLink("outbound-call-center", "Outbound call center", "Calling campaigns for sales, follow-up and renewals"),
    serviceLink("customer-service", "Customer service", "Phone, email, chat and SMS support teams"),
  ],
  all: { name: "All services", href: "/services" },
};

export const industriesMenu: NavMenu = {
  label: "Industries",
  href: "/industries",
  links: [
    industryLink("home-services", "Home improvement", "Lead sources checked; leads qualified and booked"),
    industryLink("solar", "Solar", "Appointments and transfers screened before reps go"),
    industryLink("roofing", "Roofing", "Storm and retail leads qualified, inspections booked"),
    {
      name: "Real estate",
      href: answeringTradePath("real-estate"),
      icon: "home",
      description: "Showing requests and listing calls captured",
    },
    {
      name: "Property management",
      href: answeringTradePath("property-management"),
      icon: "building",
      description: "Tenant maintenance calls sorted by your rules",
    },
    industryLink("financial-services", "Lending & financial services", "Mortgage, loan, debt and tax lead follow-up"),
  ],
  all: { name: "All industries", href: "/industries" },
};

/** Plain top-level links after the two menus. Contact is the header button, not a link here. */
export const primaryLinks: NavLink[] = [
  { name: "Pricing", href: "/pricing" },
  { name: "How it works", href: "/how-it-works" },
  { name: "Guides", href: "/blog" },
];
