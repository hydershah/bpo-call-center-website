import { getLocation, locations } from "@/data";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Call center delivery location";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLocation(slug);
  return renderOg({ title: l?.h1 ?? "Call Center Locations", eyebrow: l ? `${l.model} delivery` : "Locations" });
}
