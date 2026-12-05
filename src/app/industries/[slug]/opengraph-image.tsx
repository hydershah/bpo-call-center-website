import { getIndustry, industries } from "@/data";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Industry call center and lead generation services";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = getIndustry(slug);
  return renderOg({ title: i?.h1 ?? "Industries We Serve", eyebrow: "Industries" });
}
