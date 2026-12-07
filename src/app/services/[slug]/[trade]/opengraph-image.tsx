import { answeringTrades, answeringTradesParent, getAnsweringTrade } from "@/data";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Answering service by trade";

export function generateStaticParams() {
  return answeringTrades.map((t) => ({ slug: answeringTradesParent, trade: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string; trade: string }> }) {
  const { trade } = await params;
  const t = getAnsweringTrade(trade);
  return renderOg({ title: t?.h1 ?? "Answering Services by Trade", eyebrow: "Answering services" });
}
