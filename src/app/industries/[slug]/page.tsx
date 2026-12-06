import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustry, industries } from "@/data";
import { IndustryPage } from "@/components/templates";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = getIndustry(slug);
  if (!i) return {};
  return buildMetadata({
    title: i.metaTitle,
    description: i.metaDescription,
    path: `/industries/${i.slug}`,
    ownImage: true,
    keywords: [i.primaryKeyword, ...i.secondaryKeywords],
  });
}

export default async function IndustryRoute({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const i = getIndustry(slug);
  if (!i) notFound();
  return <IndustryPage industry={i} />;
}
