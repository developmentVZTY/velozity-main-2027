import type { NextConfig } from "next";

// Exported as plain files: the live server already serves static HTML at these
// same trailing-slash URLs and also owns /api/* and /admin.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  agentRules: false,
};

export default nextConfig;
