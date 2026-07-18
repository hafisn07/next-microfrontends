# Remote components — embedding one app's UI inside another's page

Two patterns, depending on whether you need interactivity.

## Pattern A — server-fetched HTML fragment (SSR-safe, no client JS)

The remote exposes a route handler that returns a self-contained HTML string; the host fetches it on
the server and injects it.

**Remote** (`app/fragment/route.tsx`):

```tsx
export const dynamic = "force-dynamic";

function fragmentHtml() {
  // Return a SELF-CONTAINED, INLINE-STYLED string — the host shares none of your CSS.
  return `<div style="...">...</div>`;
}

export function GET() {
  return new Response(fragmentHtml(), {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}
```

**Host** (a Server Component):

```tsx
export const dynamic = "force-dynamic";
const REMOTE = process.env.REMOTE_URL ?? "http://localhost:3001";

export default async function Page() {
  let html = "<p>remote unavailable</p>";
  try {
    const res = await fetch(`${REMOTE}/fragment`, { cache: "no-store" });
    if (res.ok) html = await res.text();
  } catch {}
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
```

**Critical gotcha:** do **NOT** use `react-dom/server` (`renderToString`) inside an App Router route
handler — **Turbopack blocks it**. Emit the HTML string directly (or render on a normal page and use
Pattern B). Also: `dangerouslySetInnerHTML` trusts the remote's markup — only embed a remote you
control, or sanitize.

## Pattern B — interactive iframe widget (real hydrated React, isolated)

The remote serves a normal page (a `"use client"` component that hydrates); the host embeds it.

**Remote** (`app/widget/page.tsx`): a standard interactive client component page.

**Host**:

```tsx
<iframe
  src={`${REMOTE}/widget`}
  title="Remote widget"
  style={{ width: "100%", height: 260, border: "none" }}
/>
```

- Inside the iframe it's a real React app → buttons work, state lives in the remote's code.
- Trade-off: iframe isolation (separate document; sizing, deep-linking, and shared state are manual;
  use `postMessage` for host↔iframe communication).
- The remote must allow being framed by the host origin (don't set `X-Frame-Options: DENY` on it).

## Choosing

- Read-only, SEO-relevant, simple → **fragment**.
- Needs interactivity / its own runtime, isolation is fine → **iframe**.
- Whole pages/sections rather than a widget → use **Multi-Zones** instead.
