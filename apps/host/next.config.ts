import type { NextConfig } from "next";

// In dev these are the local zone ports; in production set them to the deployed
// domains of each zone (this is how one repo/monorepo still yields independent
// deploys — each zone has its own origin).
const STORE_URL = process.env.STORE_URL ?? "http://localhost:3001";
const HOST_URL = process.env.HOST_URL ?? "http://localhost:3000";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ["@repo/ui"],
  typedRoutes: true,
  // Server Actions across zones must allow the user-facing origin (Multi-Zones).
  experimental: {
    serverActions: { allowedOrigins: [new URL(HOST_URL).host] },
  },
  // Multi-Zones: proxy the /store zone. THREE rules per zone are required —
  // the bare path, the subtree, and the zone's prefixed static assets.
  async rewrites() {
    return [
      { source: "/store", destination: `${STORE_URL}/store` },
      { source: "/store/:path+", destination: `${STORE_URL}/store/:path+` },
      { source: "/store-static/:path+", destination: `${STORE_URL}/store-static/:path+` },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
