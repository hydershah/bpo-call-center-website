import { getTechnology, technologies } from "@/data";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Contact center AI technology";

export function generateStaticParams() {
  return technologies.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getTechnology(slug);
  return renderOg({ title: s?.h1 ?? "Outsourced Call Center Services", eyebrow: "AI & Technology" });
}
