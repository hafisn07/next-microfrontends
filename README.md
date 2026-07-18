# next-microfrontends

A production-grade, **runnable** showcase of micro-frontends with **Next.js 16 (App Router)** —
plus a **Claude skill** you can install to apply the pattern to your own project.

It demonstrates the two native techniques (no Webpack Module Federation, which is
[end-of-life for the App Router](./docs/why-not-module-federation.md)):

1. **Multi-Zones** — the host app proxies a path prefix (`/store/*`) to a _separate_, independently
   deployed Next.js app. Same domain, independent deploys.
2. **Remote components** — a host page embeds a server-rendered **fragment** from another app and an
   **interactive iframe widget** it owns.

> **Micro-frontends are a sociotechnical tool, not a default.** Rule of thumb: **< 3 teams → don't**
> (use a modular monolith); **5+ teams blocked on one frontend → yes.** See [docs/decision-guide.md](./docs/decision-guide.md).

## What's in the repo

```
apps/
  host/     :3000  owns /*        — the shell/default zone (+ /remote-demo embed page)
  store/    :3001  owns /store/*  — the remote zone (+ /fragment and /widget for embedding)
packages/
  ui/       shared design system used by both zones (@repo/ui)
docs/       the decision framework, why-not-Module-Federation, mono/poly/vertical-SCS
skill/      the installable `nextjs-micro-frontends` Claude skill
```

Turborepo + pnpm. Everything runs with **zero external services** (in-memory data).

## Quick start

```bash
pnpm install
pnpm dev          # runs host (:3000) + store (:3001) together
```

Open:

- **http://localhost:3000** — the host.
- **http://localhost:3000/store** — served entirely by the _store_ app via Multi-Zones.
- **http://localhost:3000/remote-demo** — a host page embedding the store's fragment + iframe widget.

## How the Multi-Zones wiring works

- **Host** (`apps/host/next.config.ts`) rewrites three paths per zone to the store's origin:
  `/store`, `/store/:path+`, and `/store-static/:path+` (the zone's assets).
- **Store** (`apps/store/next.config.ts`) sets `assetPrefix: "/store-static"` so its assets never
  collide with the host or other zones. (Next 15+ needs no extra remote-side static rewrite.)
- **Cross-zone links use a plain `<a>`**, not `<Link>` — `<Link>` prefetch/soft-nav can't cross zones.
- Server Actions across zones need `experimental.serverActions.allowedOrigins`.

> **Gotcha:** `rewrites()` resolves its `destination` **at build time** for `next start` (baked into
> `routes-manifest.json`). `pnpm dev` re-evaluates per request, so local dev "just works"; for
> production you **build each app with `STORE_URL`/`HOST_URL` set** to the deployed domains.

## Monorepo ≠ mono-deploy

This is one repo for easy cloning, but each app is **independently deployable** — you deploy `host`
and `store` as separate deployments/domains and point `STORE_URL` at the store's domain. Turborepo's
affected-graph lets CI build/deploy only what changed. For true team autonomy (per-squad repos,
dedicated backends), see [docs/polyrepo-and-vertical-scs.md](./docs/polyrepo-and-vertical-scs.md).

## The skill

`skill/nextjs-micro-frontends/` is a Claude skill that, run on any project, **analyzes the repo →
interviews you → implements** the right pattern (greenfield or brownfield). Install it:

```bash
cp -r skill/nextjs-micro-frontends ~/.claude/skills/
```

Then an agent will pick it up when you ask to add micro-frontends / remote pages / remote components
to a Next.js project — or when you just want a lightweight setup to learn.

## Scripts

| Script                    | Description                                                        |
| ------------------------- | ------------------------------------------------------------------ |
| `pnpm dev`                | Run all zones (turbo)                                              |
| `pnpm build`              | Build all apps                                                     |
| `pnpm lint` / `typecheck` | Across the workspace                                               |
| `pnpm test:e2e`           | Playwright: builds + boots both zones, verifies the proxy + embeds |

## License

[MIT](./LICENSE)
