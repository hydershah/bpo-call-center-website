import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { answeringTradePath, answeringTrades, answeringTradesParent, getAnsweringTrade, getService } from "@/data";
import { OfferingPage } from "@/components/templates";
import { buildMetadata } from "@/lib/seo";

// Trade-specific answering service pages: /services/answering-services/<trade>.
// Only the answering-services parent has child pages; every other combination 404s.
export function generateStaticParams() {
  return answeringTrades.map((t) => ({ slug: answeringTradesParent, trade: t.slug }));
}

function resolve(slug: string, trade: string) {
  if (slug !== answeringTradesParent) return null;
  const parent = getService(slug);
  const t = getAnsweringTrade(trade);
  return parent && t ? { parent, t } : null;
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]/[trade]">): Promise<Metadata> {
  const { slug, trade } = await params;
  const r = resolve(slug, trade);
  if (!r) return {};
  return buildMetadata({
    title: r.t.metaTitle,
    description: r.t.metaDescription,
    path: answeringTradePath(r.t.slug),
    ownImage: true,
    keywords: [r.t.primaryKeyword, ...r.t.secondaryKeywords],
  });
}

export default async function AnsweringTradePage({ params }: PageProps<"/services/[slug]/[trade]">) {
  const { slug, trade } = await params;
  const r = resolve(slug, trade);
  if (!r) notFound();
  return (
    <OfferingPage
      offering={r.t}
      basePath={`/services/${r.parent.slug}`}
      crumbs={[
        { name: "Services", path: "/services" },
        { name: r.parent.name, path: `/services/${r.parent.slug}` },
        { name: r.t.name, path: answeringTradePath(r.t.slug) },
      ]}
    />
  );
}
