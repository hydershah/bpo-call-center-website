import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { answeringTradePath, answeringTrades, answeringTradesParent, getService, services } from "@/data";
import { OfferingPage } from "@/components/templates";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    ownImage: true,
    keywords: [s.primaryKeyword, ...s.secondaryKeywords],
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  return (
    <OfferingPage
      offering={s}
      basePath="/services"
      crumbs={[
        { name: "Services", path: "/services" },
        { name: s.name, path: `/services/${s.slug}` },
      ]}
      subOfferings={
        s.slug === answeringTradesParent
          ? answeringTrades.map((t) => ({ offering: t, href: answeringTradePath(t.slug) }))
          : undefined
      }
      subOfferingsTitle="Answering services by trade"
    />
  );
}
