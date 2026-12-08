import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";
import { ogSize, rootOgAlt } from "./og";

/**
 * Builds page metadata with a canonical URL and Open Graph / Twitter tags.
 * Pages get the root `/opengraph-image` by default: setting `openGraph` here would otherwise drop it.
 * Routes with their own `opengraph-image.tsx` pass `ownImage`, because an explicit `images`
 * overrides even a same-segment image file in this Next version.
 */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle,
  publishedTime,
  keywords,
  ownImage,
}: {
  /** True when the route has its own opengraph-image file. */
  ownImage?: boolean;
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Use the title as-is, without the "| Brand" template. */
  absoluteTitle?: boolean;
  publishedTime?: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: "en_US",
      ...(publishedTime ? { publishedTime } : {}),
      ...(ownImage ? {} : { images: [{ url: absoluteUrl("/opengraph-image"), ...ogSize, type: "image/png", alt: rootOgAlt }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

// ---------- JSON-LD builders (schema.org) ----------

export const orgId = () => `${site.url}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId(),
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    description: site.description,
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.social.length ? { sameAs: site.social } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: absoluteUrl("/contact"),
      availableLanguage: ["English"],
      ...(site.phone ? { telephone: site.phone } : {}),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": orgId() },
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  audience,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  audience?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: { "@id": orgId() },
    ...(audience ? { audience: { "@type": "BusinessAudience", audienceType: audience } } : {}),
  };
}

export function articleSchema({
  title,
  description,
  path,
  date,
  modified,
}: {
  title: string;
  description: string;
  path: string;
  date: string;
  /** Last substantive revision; defaults to the publish date. */
  modified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    dateModified: modified ?? date,
    mainEntityOfPage: absoluteUrl(path),
    url: absoluteUrl(path),
    image: absoluteUrl(`${path}/opengraph-image`),
    author: { "@type": "Organization", name: `${site.name} Editorial Team`, url: site.url },
    publisher: { "@id": orgId() },
    inLanguage: "en-US",
  };
}

export function itemListSchema(items: { name: string; path: string }[], name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

/** Page-level schema for static pages (AboutPage, ContactPage, WebPage), tied to the WebSite node. */
export function webPageSchema({
  type = "WebPage",
  name,
  description,
  path,
  dateModified,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": orgId() },
    inLanguage: "en-US",
    ...(dateModified ? { dateModified } : {}),
  };
}
