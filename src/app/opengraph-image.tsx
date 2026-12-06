import { ogSize, rootOgAlt, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = rootOgAlt;

export default function Image() {
  return renderOg({ title: "Call center outsourcing that turns conversations into revenue", eyebrow: "Outsourced call center" });
}
