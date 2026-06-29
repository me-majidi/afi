import type { NextConfig } from "next";

// Phase 0 ships a fully static export so we get a public staging URL on
// GitHub Pages with zero extra vendor credentials. When Phase 1 (AFI-3) adds
// server-side Claude calls, flip `output` off and move staging to a server
// runtime (Vercel/Render) — see docs/adr/0001-stack-decision.md.
//
// PAGES_BASE_PATH is set by the deploy workflow to "/<repo>" so assets resolve
// under https://<user>.github.io/<repo>/. Empty for local builds.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
