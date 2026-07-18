# Pitfalls, gotchas, and governance

## Next.js-specific gotchas

- **`<Link>` across zones** — use a plain `<a>`; `<Link>` prefetch/soft-nav can't cross zones.
- **Missing `assetPrefix`** on a remote, or the **third (static) rewrite** on the host → the zone's
  CSS/JS 404s.
- **`react-dom/server` in an App Router route handler** → Turbopack blocks it. Emit an HTML string
  for fragments.
- **`rewrites()` destinations bake at build time** for `next start` — build with the env set for
  production; dev re-evaluates per request.
- **Server Actions across zones** need `experimental.serverActions.allowedOrigins`.
- **Route-segment `dynamic`/`revalidate`** are incompatible with `cacheComponents: true`; use
  `await connection()` if you have that flag on.

## Cross-cutting concerns

- **Bundle/dependency duplication** — independent builds ship their own React runtime. Multi-Zones
  accepts this (mitigate by grouping co-visited pages); Module Federation dedupes via `shared`
  singletons but reintroduces version coordination.
- **CSS isolation vs theming** — global CSS bleeds between apps. Use CSS Modules / naming
  conventions, or Shadow DOM for hard isolation — then ship design **tokens** (CSS custom
  properties) so theming still pierces boundaries.
- **Design-system versioning** — never publish MFEs as npm packages the host imports at build time
  (that's lockstep releases = the monolith again). Share a **versioned design-system package** +
  Renovate; keep domain logic OUT of shared libs.
- **Cross-app contracts** — integrate via **routing** and a **shared event contract** (custom
  events), not by reaching into another app's internals. Centralize event definitions in one place.
- **SSR + hydration (Module Federation)** — dynamically importing a remote with `ssr: true` after
  the host was built causes hydration mismatches. Multi-Zones sidesteps this (each zone SSRs itself).
- **Auth/session across apps** — a single shared domain (Multi-Zones) makes cookie/session sharing
  natural; cross-origin setups need explicit token propagation.

## Why not Module Federation on the Next.js App Router

`@module-federation/nextjs-mf` is in **maintenance mode, Pages-Router/Webpack-only, Turbopack-
incompatible, EOL ~end 2026** (per the MF core team). MF 2.0 is great for Rspack/Vite/non-Next, not
the Next App Router. Native Federation is Angular-only. For Next.js → **Multi-Zones + remote
components**. Only use MF if pinned to Pages Router + Webpack or embedding non-Next remotes.

## The prerequisite check

Don't adopt micro-frontends without: **5+ teams that are genuinely blocked on one frontend**, and
**independent CI/CD automation per team**. Below that bar, a modular monolith is faster and cheaper.
