import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The download route reads PDFs from /private at runtime via a dynamic path,
  // which file tracing can't see, so bundle them into that function explicitly.
  outputFileTracingIncludes: {
    "/api/library/download": ["./private/library/**/*"],
  },
  // People guess /blog, but the blog lives at /blogs.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "neatve.com" }],
        destination: "https://www.neatve.com/:path*",
        permanent: true,
      },
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
    ];
  },
  // WordPress Playground fetches the plugin demo from another origin.
  async headers() {
    return [
      {
        source: "/demo/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

export default nextConfig;
