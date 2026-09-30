import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The download route reads PDFs from /private at runtime via a dynamic path,
  // which file tracing can't see, so bundle them into that function explicitly.
  outputFileTracingIncludes: {
    "/api/library/download": ["./private/library/**/*"],
  },
};

export default nextConfig;
