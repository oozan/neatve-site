import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Requests arriving on blog.neatve.com are served by this same app/deployment.
// This maps that subdomain onto the existing /blogs routes so nothing needs
// a separate project: blog.neatve.com/ -> /blogs, blog.neatve.com/some-post
// -> /blogs/some-post. A link to any other real section of the site (the
// footer's Company/Contact/etc. links) sends the visitor to the real page
// on neatve.com instead of a blog 404.
const BLOG_HOST = "blog.neatve.com";

const MAIN_SITE_ROUTES = new Set([
  "app",
  "archive",
  "company",
  "contact",
  "dev",
  "developer-guide",
  "privacy",
  "terms",
]);

export function middleware(request: NextRequest) {
  const hostname = (request.headers.get("host") ?? "").split(":")[0];

  if (hostname !== BLOG_HOST) {
    return NextResponse.next();
  }

  const { pathname, search } = request.nextUrl;

  // Framework internals, the API route, and shared static assets serve as-is.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/brand") ||
    pathname.startsWith("/archive/") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  // Already a blog path (e.g. the footer's own "/blogs" link) — pass through.
  if (pathname === "/blogs" || pathname.startsWith("/blogs/")) {
    return NextResponse.next();
  }

  // The subdomain's root shows the blog list.
  if (pathname === "/") {
    return NextResponse.rewrite(new URL("/blogs", request.url));
  }

  const firstSegment = pathname.split("/")[1];

  // A link to a real section of the main site — send the visitor there
  // instead of treating it as a (nonexistent) blog post slug.
  if (MAIN_SITE_ROUTES.has(firstSegment)) {
    return NextResponse.redirect(`https://neatve.com${pathname}${search}`);
  }

  // Anything else is a blog post slug.
  return NextResponse.rewrite(new URL(`/blogs${pathname}`, request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
