import { NextResponse, type NextRequest } from "next/server";
import { industries, locations, posts, services, technologies } from "@/data";

// Unknown slugs must get a real 404. With Cache Components a page's notFound() runs after the static
// shell has streamed with a 200 on the first request, so the check happens here, before rendering.
const allowed = new Set([
  ...services.map((s) => `/services/${s.slug}`),
  ...technologies.map((t) => `/technology/${t.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
  ...locations.map((l) => `/locations/${l.slug}`),
  ...posts.map((p) => `/blog/${p.slug}`),
]);

export function proxy(request: NextRequest) {
  if (allowed.has(request.nextUrl.pathname.replace(/\/$/, ""))) return NextResponse.next();
  // No route matches this path, so Next serves its static 404 page.
  return NextResponse.rewrite(new URL("/_held", request.url), { status: 404 });
}

export const config = {
  matcher: ["/services/:slug", "/technology/:slug", "/industries/:slug", "/locations/:slug", "/blog/:slug"],
};
