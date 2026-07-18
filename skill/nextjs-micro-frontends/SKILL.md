---
name: nextjs-micro-frontends
description: Use when adding micro-frontends, remote pages/zones, or remote components to a Next.js App Router project; when choosing a composition or repo strategy for splitting a frontend across teams; when deciding whether to use Module Federation with Next.js; or when setting up a lightweight micro-frontend to learn. Triggers on "micro frontend", "microfrontend", "remote component", "remote app", "Multi-Zones", "module federation nextjs", "host and remote apps", "split the frontend across teams".
---

# Next.js micro-frontends

## Overview

Micro-frontends (MFE) let independent teams own and deploy parts of one frontend. For the
**Next.js App Router**, the native, maintained approaches are **Multi-Zones** (page/section-level)
and **remote components** (embed one app's UI inside another's page). **Do NOT use Webpack Module
Federation on the App Router** — it is end-of-life, Pages-Router/Webpack-only, and Turbopack-
incompatible (see `references/pitfalls-governance.md`).

MFE is a sociotechnical tool, not a default: **< 3 teams → don't** (use a modular monolith);
**5+ teams blocked on one frontend → yes**; **no CI/CD maturity → not yet**.

## The process — do these IN ORDER

### 1. Analyze the repo first (don't skip, even if the user is in a hurry)

Understand the project before recommending anything:

- Next.js version, and **App Router (`app/`) or Pages Router (`pages/`)** — this changes everything.
- Package manager, monorepo tooling (Turborepo / Nx / none), existing apps/zones, deploy target
  (Vercel / self-host).
- **Greenfield** (new) vs **brownfield** (adding MFE to an existing app).

Report what you found in one short summary, then proceed.

### 2. Interview the user (decide, don't assume)

Ask the questions in `references/decision-tree.md`, in order. The load-bearing branches:

- How many teams share this frontend? **< 3 → advise a modular monolith and STOP.**
- One framework, or several / a migration? **Several → single-spa (out of scope for this skill).**
- All Next.js, boundaries are page/section? → **Multi-Zones.**
- Embed one app's UI inside another's page? → **remote component.**
- Do squads own a dedicated backend per MFE? → **vertical Self-Contained Systems, one repo per squad.**
- Monorepo or polyrepo? Vercel or self-host? Is SSR/SEO critical for the split content?

### 3. Implement the chosen pattern

- **Multi-Zones** → `references/multi-zones-config.md` (host's three rewrites, remote `assetPrefix`,
  `<a>` for cross-zone links, `serverActions.allowedOrigins`). Brownfield: add the zone wiring
  without touching existing routes.
- **Remote component** → `references/component-embed-patterns.md` (server fragment fetch, or an
  iframe when you need interactivity).
- **Repo strategy** (mono / poly / vertical-SCS) → `references/polyrepo-vertical-scs.md`.
- If the user asked for **Module Federation on the App Router**, explain why not and steer to
  Multi-Zones — unless they are on **Pages Router + Webpack** or their remotes are **non-Next**.

Then **verify**: build, boot the zones, and confirm the proxied path is served by the remote and any
embed renders.

## Quick reference

| Situation                                          | Approach                                 |
| -------------------------------------------------- | ---------------------------------------- |
| All Next.js, split by page/section                 | **Multi-Zones**                          |
| Embed one app's UI in another's page               | **Remote component** (fragment / iframe) |
| Multiple frameworks on one page / migration        | single-spa (not this skill)              |
| Pages Router + Webpack legacy, or non-Next remotes | Module Federation 2.0                    |
| < 3 teams / one small app                          | Modular monolith (don't do MFE)          |
| Just learning                                      | Multi-Zones, 2 apps, local rewrites      |

## Common mistakes

Full list in `references/pitfalls-governance.md`. The ones that bite first:

- Using `<Link>` instead of a plain `<a>` across zones (prefetch/soft-nav can't cross zones).
- Forgetting the remote's `assetPrefix`, or the host's **third** (static-asset) rewrite.
- Calling `react-dom/server` in an App Router route handler — **Turbopack blocks it**; emit an HTML
  string instead for fragments.
- Expecting `rewrites()` destinations to be runtime — they **bake at build time** for `next start`,
  so build with the env set for production (dev re-evaluates per request).
- Bundle/dependency duplication; design-system lockstep releases; CSS isolation; SSR hydration
  mismatches; auth/session across origins.
