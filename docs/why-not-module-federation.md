# Why not Webpack Module Federation (for the Next.js App Router)

If you've read older micro-frontend tutorials, they almost all reach for **Webpack Module
Federation** via `@module-federation/nextjs-mf`. For a **Next.js App Router** app in 2026, that is
the wrong choice. Here's the honest status.

## The status of `@module-federation/nextjs-mf`

- It is in **maintenance mode** by the Module Federation core team's own statement: _"No new or
  active development will take place from the core team."_ (github.com/module-federation/core issue
  #3153.)
- It only ever supported the **Pages Router** — **the App Router was never supported.**
- It is a **Webpack plugin**, and **Next 16 defaults to Turbopack**, which it does not work with.
- Expected wind-down around **end of 2026** (tests removed from CI).

The architectures also genuinely conflict: React Server Components / server-first rendering don't
ship as the client-side federatable chunks Module Federation expects.

## What about Module Federation 2.0 / Native Federation?

- **Module Federation 2.0** (stable April 2026) is excellent — but its wins land on
  **Rspack / Vite / Modern.js / React (non-Next)**. It does **not** add App Router / RSC support.
- **Native Federation** is an **Angular-ecosystem** project. Not a Next.js solution.

## So what should you use with Next.js?

- **Multi-Zones** — the only first-party, App-Router/Turbopack-compatible, actively maintained
  composition model. (Optionally managed via **Vercel Microfrontends**, GA since Oct 2025 — but
  that's a paid, Vercel-hosted layer; the underlying Multi-Zones primitive is portable.)
- **Remote components** — server-fetched fragments or iframes (as this repo demonstrates).

## When Module Federation _is_ still the right tool

- You're locked to the **Pages Router + Webpack** and accept no forward path.
- Your remotes are **not Next.js** (Rspack/Vite/Modern.js) — use **MF 2.0** there.
- You genuinely need a **live singleton runtime shared across remotes** and can pay the
  SSR/hydration complexity — again, outside the Next App Router.

Sources: github.com/module-federation/core#3153, module-federation.io/guide/framework/nextjs,
vercel.com/docs/microfrontends, InfoQ "Module Federation 2.0 reaches stable" (2026).
