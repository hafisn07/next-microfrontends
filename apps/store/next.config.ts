import type { NextConfig } from "next";

const HOST_URL = process.env.HOST_URL ?? "http://localhost:3000";

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ["@repo/ui"],
  // Multi-Zones: prefix this zone's assets so they don't collide with the host
  // or other zones. The host proxies /store-static/* back to this app.
  // (Next 15+ no longer needs the extra remote-side static rewrite.)
  assetPrefix: "/store-static",
  experimental: {
    serverActions: { allowedOrigins: [new URL(HOST_URL).host] },
  },
};

export default nextConfig;
