import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocation, locations } from "@/data";
import { LocationPage } from "@/components/templates";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) return {};
  return buildMetadata({
    title: l.metaTitle,
    description: l.metaDescription,
    path: `/locations/${l.slug}`,
    ownImage: true,
    keywords: [l.primaryKeyword],
  });
}

export default async function LocationRoute({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) notFound();
  return <LocationPage location={l} />;
}
