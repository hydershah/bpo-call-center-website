import { getPost, posts } from "@/data";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Call center outsourcing guide";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  return renderOg({ title: p?.title ?? "Call Center Outsourcing Guides", eyebrow: p?.category ?? "Blog" });
}
