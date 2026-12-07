import { NextResponse, type NextRequest } from "next/server";
import { LAUNCH } from "@/data/launch";

// Unknown and held slugs must get a real 404. With Cache Components a page's notFound() runs after the static
// shell has streamed with a 200 on the first request, so the check happens here, before rendering.
const allowed = new Set([
  ...LAUNCH.industries.map((s) => `/industries/${s}`),
  ...LAUNCH.services.map((s) => `/services/${s}`),
  ...LAUNCH.posts.map((s) => `/blog/${s}`),
]);

export function proxy(request: NextRequest) {
  if (allowed.has(request.nextUrl.pathname.replace(/\/$/, ""))) return NextResponse.next();
  // No route matches this path, so Next serves its static 404 page.
  return NextResponse.rewrite(new URL("/_held", request.url), { status: 404 });
}

export const config = { matcher: ["/industries/:slug", "/services/:slug", "/blog/:slug"] };
