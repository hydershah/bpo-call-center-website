import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTechnology, technologies } from "@/data";
import { OfferingPage } from "@/components/templates";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return technologies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/technology/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getTechnology(slug);
  if (!s) return {};
  return buildMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/technology/${s.slug}`,
    ownImage: true,
    keywords: [s.primaryKeyword, ...s.secondaryKeywords],
  });
}

export default async function TechnologyPage({ params }: PageProps<"/technology/[slug]">) {
  const { slug } = await params;
  const s = getTechnology(slug);
  if (!s) notFound();
  return (
    <OfferingPage
      offering={s}
      basePath="/technology"
      crumbs={[
        { name: "AI & Technology", path: "/technology" },
        { name: s.name, path: `/technology/${s.slug}` },
      ]}
    />
  );
}
