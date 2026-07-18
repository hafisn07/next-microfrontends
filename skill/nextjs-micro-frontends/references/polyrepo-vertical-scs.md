# Repo strategy — monorepo, polyrepo, vertical SCS

Repo layout is a governance/DevEx decision, decided by team topology (Conway's Law) — **not** by the
micro-frontend mechanics. The Multi-Zones / remote-component wiring is identical either way; only the
`destination` origins and repo boundaries change.

## Monorepo (Turborepo / Nx)

- One clone, shared tooling + design system, atomic cross-cutting changes.
- **Still independently deployable** — deploy each app separately and point the host's env at each
  remote's domain. Affected-graph pipelines build/deploy only what changed. (Vercel runs its own
  microfrontends this way.)
- Best when: one org, mostly one stack, a platform team, high collaboration.
- **Turborepo** = lean, Next-native default. **Nx** = enterprise governance (enforced module
  boundaries, generators, Nx Agents distributed CI, release orchestration).

## Polyrepo (one repo per micro-frontend)

- Same code, split across repos. Each squad clones only their own repo → scoped access (git safety),
  smaller blast radius, clear ownership, independent cadence, faster scoped CI.
- Cost: shared-code drift → solve with a **versioned design-system package** + Renovate, not by
  merging everyone into one repo.
- Best when: teams need hard autonomy, different cadences/stacks, or strict access isolation.

## Vertical Self-Contained Systems (each squad owns MFE + its own backend/BFF)

- **One repo per vertical (frontend + its BFF colocated), polyrepo across verticals.** Atomic
  full-stack changes within a domain, full independence across domains. (IKEA's model.)
- Compose at the UI layer (Multi-Zones or remote components); avoid build-time coupling between
  verticals.
- A **platform team** owns the thin shell/host, the routing + auth/session **contract**, and the
  **versioned design system**. Contracts between shell and verticals must be explicit and versioned.
- Anti-patterns: a shared backend monolith; tight build-time coupling; splitting one tightly-coupled
  UX flow (e.g. checkout) across squads.

```
acme-shell/       platform team  — host, composes zones, owns routing/auth contract
acme-ui/          platform team  — versioned design-system package
acme-catalog/     squad          — MFE zone + its BFF
acme-checkout/    squad          — MFE zone + its BFF
```

## Polyrepo wiring (same rewrites, real domains)

```ts
// host repo
const STORE_URL = process.env.STORE_URL!; // https://store.acme.com
async rewrites() {
  return [
    { source: "/store", destination: `${STORE_URL}/store` },
    { source: "/store/:path+", destination: `${STORE_URL}/store/:path+` },
    { source: "/store-static/:path+", destination: `${STORE_URL}/store-static/:path+` },
  ];
}
// store repo
const nextConfig = { assetPrefix: "/store-static" };
```
