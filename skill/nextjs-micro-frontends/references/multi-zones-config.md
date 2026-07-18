# Multi-Zones — the exact config (Next.js 15/16, App Router)

A zone is a normal Next.js app that owns a path prefix. The **host** (default zone, owns `/*`)
proxies prefixes to the **remote** zones. Each zone deploys independently.

## Host (`next.config.ts`) — THREE rewrites per zone

```ts
const STORE_URL = process.env.STORE_URL ?? "http://localhost:3001";

const nextConfig = {
  async rewrites() {
    return [
      { source: "/store", destination: `${STORE_URL}/store` },
      { source: "/store/:path+", destination: `${STORE_URL}/store/:path+` },
      { source: "/store-static/:path+", destination: `${STORE_URL}/store-static/:path+` },
    ];
  },
  // If any zone uses Server Actions, allow the user-facing origin:
  experimental: { serverActions: { allowedOrigins: ["your-domain.com"] } },
};
```

- The bare path + the `:path+` subtree + the **static-asset** prefix are all required.
- `destination` must include scheme + host. Point it at `localhost:<port>` in dev, the real domain
  in prod.

## Remote (`next.config.ts`) — set `assetPrefix`

```ts
const nextConfig = { assetPrefix: "/store-static" };
```

- This namespaces the zone's `/_next/...` assets so they don't collide with the host or other zones.
- **Next 15+ needs no extra remote-side static rewrite** (older versions did).
- Put the zone's pages under the prefix path, e.g. `app/store/page.tsx` → `/store`.

## Cross-zone links: use `<a>`, not `<Link>`

```tsx
<a href="/store">Store</a>          // ✅ hard navigation across zones
<Link href="/store">Store</Link>    // ❌ prefetch/soft-nav can't cross zones
```

Within a zone, `<Link>` works normally (soft navigation).

## The build-time gotcha (important)

`rewrites()` resolves its `destination` **at build time** for `next start` (baked into
`routes-manifest.json`). So:

- `next dev` re-evaluates per request → local dev "just works".
- For production/`next start`, **build each app with the env set** (e.g.
  `STORE_URL=https://store.acme.com next build`).

## Rules

- Each path prefix must be unique to one zone (two zones can't both serve `/store`).
- Keep frequently co-visited pages in the same zone (cross-zone navigation is a full page load).
- For dynamic/feature-flag routing instead of static rewrites, use `proxy.ts` with
  `NextResponse.rewrite` (higher latency; use only when you need the dynamism).
