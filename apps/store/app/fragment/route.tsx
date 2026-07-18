import { products } from "@/lib/products";

// The "remote component" as a server-rendered HTML FRAGMENT. It is emitted as a
// self-contained, inline-styled STRING — NOT via react-dom/server, which
// Turbopack blocks inside App Router route handlers by design. The host fetches
// this and embeds it with dangerouslySetInnerHTML.
export const dynamic = "force-dynamic";

function fragmentHtml() {
  const rows = products
    .slice(0, 3)
    .map(
      (p) =>
        `<li style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(120,120,120,.2)"><span>${p.name}</span><span style="font-family:ui-monospace,monospace;opacity:.7">$${p.price}</span></li>`,
    )
    .join("");
  return `
<div style="font-family:ui-sans-serif,system-ui,sans-serif;border:1px solid rgba(120,120,120,.3);border-radius:12px;padding:20px;max-width:420px">
  <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.6">Rendered by the store zone</div>
  <div style="margin-top:8px;font-weight:600">Featured products</div>
  <ul style="list-style:none;margin:12px 0 0;padding:0">${rows}</ul>
  <div style="margin-top:12px;font-size:12px;opacity:.6">generated at ${new Date().toISOString()}</div>
</div>`.trim();
}

export function GET() {
  return new Response(fragmentHtml(), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      // Handy if a browser fetches it directly (server-to-server needs none).
      "access-control-allow-origin": "*",
    },
  });
}
