# Micro-frontends: a decision guide

Micro-frontends (MFE) extend the microservices idea to the frontend: let **vertical,
stream-aligned teams own a business domain end-to-end and deploy independently.** The driver is
**organizational, not technical** (Conway's Law). Adopt them for that reason or not at all.

## First question: should you even do this?

- **< 3 teams / one small app → don't.** Use a modular monolith (one repo, feature folders). MFE
  overhead (duplicate runtimes, cross-app contracts, governance) isn't worth it.
- **5+ teams blocked on a single frontend → yes.**
- **No CI/CD maturity → not yet.** Independent deployment automation is a prerequisite.

Even big companies reverse course when the fit is wrong — Spotify moved _away_ from its iframe MFE
desktop model back to a more consolidated codebase. MFE is a scaling tool, not a universal good.

## Two independent axes (don't conflate them)

1. **Runtime composition** — _how the UI is stitched together at runtime._
2. **Source organization** — _where the code lives (monorepo vs polyrepo)._

"Micro-frontend" is a deployment/runtime decision. "Monorepo vs polyrepo" is a DevEx/governance
decision. **Monorepo ≠ mono-deploy** — Turborepo/Nx affected pipelines deploy each app
independently from one repo (this is how Vercel runs its own microfrontends).

## Composition options (and when to use each)

| Approach                                        | Use when                                                                               | Notes                                                                                                 |
| ----------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Next.js Multi-Zones**                         | All Next.js, boundaries are page/section, SSR/SEO matters, you want the lightest setup | First-party, App-Router/Turbopack-compatible. **This repo's primary demo.**                           |
| **Remote components** (fragment fetch / iframe) | You need to embed one app's UI _inside another's page_                                 | Fragment = no JS (SSR-safe); iframe = real hydration, isolated. **Also demoed here.**                 |
| **Webpack Module Federation**                   | Legacy **Pages Router + Webpack**, or **non-Next** remotes (via MF 2.0 on Rspack/Vite) | **EOL for the Next App Router** — see [why-not-module-federation.md](./why-not-module-federation.md). |
| **single-spa** (+ qiankun)                      | You must run **multiple frameworks** on one page, or migrate frameworks                | Client-side orchestrator; used by Deutsche Telekom, DAZN-style setups.                                |
| **Web Components**                              | Framework-agnostic embedding with real style isolation                                 | Used by IKEA; standards-based.                                                                        |
| **Server-side / edge composition**              | Content/commerce, first-paint + SEO critical, many fragments                           | Zalando (Tailor), American Express (One App), AWS reference patterns.                                 |

## Repo strategy

| Strategy                                                                     | Best when                                                                                                                                              |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Monorepo (Turborepo/Nx)**                                                  | One org, mostly one stack, shared design system, a platform team exists. Independent deploys via affected pipelines.                                   |
| **Polyrepo** (one repo per MFE)                                              | Teams need hard autonomy, different cadences/stacks, or strict security isolation. Shared code ships as versioned packages.                            |
| **Vertical Self-Contained Systems** (one repo per squad = MFE + its own BFF) | Fully micro-split orgs where each squad owns frontend **and** a dedicated backend. See [polyrepo-and-vertical-scs.md](./polyrepo-and-vertical-scs.md). |

**Turborepo vs Nx:** Turborepo is the lean, Next-native pick (what Vercel uses). Nx wins at true
enterprise scale — module-boundary enforcement, code generators, distributed task execution (Nx
Agents), release orchestration.

## What large companies actually use (cited)

- **Zalando** — server-side streaming fragments (Mosaic/Tailor → Interface Framework).
- **American Express** — SSR runtime (One App + Holocron modules, independently deployed).
- **IKEA** — Web Components + **Self-Contained Systems** (team owns backend + frontend of a vertical).
- **DAZN** — client-side runtime orchestrator across ~5 vertical domains.
- **Vercel** — **Multi-Zones in a Turborepo monorepo**, independent deploys (the model this repo shows).

Sources: martinfowler.com/articles/micro-frontends, micro-frontends.org, engineering.zalando.com,
github.com/americanexpress/one-app, InfoQ (DAZN/IKEA), vercel.com/blog/how-vercel-adopted-microfrontends.

## The one-screen decision tree

```
< 3 teams?                          → modular monolith (don't do MFE)
Multiple frameworks / migration?    → single-spa (+ qiankun)
All Next.js, page/section split?    → Multi-Zones            ← this repo
Embed one app's UI in another page? → remote component (fragment or iframe)  ← this repo
Same framework, runtime component sharing, non-Next? → Module Federation 2.0 (Rspack/Vite)
Squads own frontend + dedicated backend? → vertical SCS, one repo per squad
Just learning?                      → Multi-Zones, 2 apps, local rewrites
```
