# Monorepo, polyrepo, and vertical Self-Contained Systems

This repo is a **monorepo** for easy cloning, but the composition (Multi-Zones + remote components)
is **identical** whether the apps live in one repo or many. Repo layout is a governance/DevEx
choice, decided by your team topology — not by the micro-frontend mechanics.

## Monorepo (this repo)

- One clone, shared tooling and design system (`@repo/ui`), atomic cross-cutting changes.
- **Still independently deployable:** deploy `host` and `store` as separate deployments, point the
  host's `STORE_URL` at the store's deployed domain. Turborepo/Nx affected pipelines build/deploy
  only what a change touches.
- Best when: one org, mostly one stack, a platform team, high collaboration.

## Polyrepo (one repo per micro-frontend)

The **same code, split across repos.** Each squad clones only their own repo — better git safety
(scoped access, smaller blast radius), clearer ownership, independent release cadence, and faster,
scoped CI.

The wiring is unchanged; the destinations become real domains via env:

```ts
// host repo — next.config.ts
const STORE_URL = process.env.STORE_URL!; // e.g. https://store.acme.com
async rewrites() {
  return [
    { source: "/store", destination: `${STORE_URL}/store` },
    { source: "/store/:path+", destination: `${STORE_URL}/store/:path+` },
    { source: "/store-static/:path+", destination: `${STORE_URL}/store-static/:path+` },
  ];
}
```

```ts
// store repo — next.config.ts
const nextConfig = { assetPrefix: "/store-static" };
```

**The cost of polyrepo** is shared-code drift. Solve it with a **versioned design-system package**
(publish `@acme/ui` to a private registry) and **automated update PRs (Renovate)** — _not_ by
forcing everyone into one repo.

## Vertical Self-Contained Systems (SCS) — the "squad owns a full slice" model

For a fully micro-split org where **each squad owns a micro-frontend AND its own dedicated backend
(a BFF)**:

- **Repo strategy: one repo per vertical (frontend + its BFF colocated), polyrepo across verticals.**
  Each squad gets atomic full-stack changes within their domain and full independence from others.
  This is the purest expression of the pattern (IKEA calls it Self-Contained Systems).
- **Composition:** loosest coupling that works — Multi-Zones (each vertical owns a route/zone) or
  remote components. Avoid build-time coupling across verticals.
- **A platform/enablement team owns the shared parts:** a thin app **shell/host** that composes the
  verticals, the routing + auth/session **contract**, and the **versioned design system**.
- **Explicit, versioned contracts** between shell and verticals (routing, auth token, cross-app
  events). That governance is where this model's real cost lives.
- **Anti-patterns:** a shared backend monolith (defeats the autonomy); tight build-time coupling
  between verticals; splitting one tightly-coupled UX flow (a checkout wizard) across squads.

```
acme-shell/            (platform team)  — host, composes zones, owns routing/auth contract
acme-ui/               (platform team)  — versioned design system package
acme-catalog/          (squad)          — MFE zone + its BFF
acme-checkout/         (squad)          — MFE zone + its BFF
acme-account/          (squad)          — MFE zone + its BFF
```

## Choosing: Turborepo vs Nx

- **Turborepo** — lean, Next-native, minimal config, Vercel-native remote caching. Great default.
- **Nx** — enterprise governance: `enforce-module-boundaries`, generators, **Nx Agents** distributed
  CI, release orchestration. Choose it when you need the architecture guardrails at scale.
