import { NextResponse } from "next/server";
import { entries } from "@/content/projects";

const slugs = new Set(entries.map((e) => e.slug));

/**
 * With Cache Components, a notFound() thrown at request time arrives after the
 * shell is sent, so an unknown case-study slug would answer 200 + noindex.
 * Checking the slug here, before rendering starts, gives crawlers a real 404.
 * Unknown slugs are rewritten to a path no route matches (the global 404 page).
 */
export function proxy(request) {
  const slug = request.nextUrl.pathname.split("/").pop();
  if (slugs.has(slug)) return;
  return NextResponse.rewrite(new URL("/_/missing/entry", request.url));
}

export const config = {
  matcher: ["/projects/:slug", "/bn/projects/:slug"],
};
