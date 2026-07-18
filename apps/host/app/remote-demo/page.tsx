import { Card, ZoneBadge } from "@repo/ui";

// Dynamic because it fetches the remote fragment on every request.
export const dynamic = "force-dynamic";

const STORE_URL = process.env.STORE_URL ?? "http://localhost:3001";

export default async function RemoteDemoPage() {
  let fragment =
    '<p style="opacity:.6">remote unavailable — is the store zone running on :3001?</p>';
  let ok = false;
  try {
    const res = await fetch(`${STORE_URL}/fragment`, { cache: "no-store" });
    if (res.ok) {
      fragment = await res.text();
      ok = true;
    }
  } catch {
    // store down — keep the graceful fallback
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <ZoneBadge zone="host" />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">Remote components</h1>
      <p className="mt-2 text-sm text-neutral-500">
        This page is rendered by the <strong>host</strong>, but the two blocks below come from the{" "}
        <strong>store</strong> zone.
      </p>

      <section className="mt-10">
        <h2 className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
          1 · Server-fetched fragment
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          The host fetches <code>{STORE_URL}/fragment</code> on the server and injects the HTML.
          Renders, but carries no JS (a picture, not a program). Status:{" "}
          <span className={ok ? "text-emerald-600" : "text-red-600"}>
            {ok ? "embedded ✓" : "offline"}
          </span>
        </p>
        <Card className="mt-4">
          <div dangerouslySetInnerHTML={{ __html: fragment }} />
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
          2 · Interactive iframe widget
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          An <code>&lt;iframe&gt;</code> of <code>{STORE_URL}/widget</code> — the store&apos;s React
          hydrates and runs inside the host page. Click it.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
          <iframe
            src={`${STORE_URL}/widget`}
            title="Store widget"
            style={{ width: "100%", height: 260, border: "none", display: "block" }}
          />
        </div>
      </section>
    </main>
  );
}
