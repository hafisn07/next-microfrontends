import Link from "next/link";
import { Card, ZoneBadge } from "@repo/ui";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <ZoneBadge zone="host" />
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance">
        Next.js micro-frontends, done the native way
      </h1>
      <p className="mt-4 text-neutral-500">
        This is the <strong>host</strong> zone (:3000). It composes independently-deployed Next.js
        apps two ways: whole <strong>zones</strong> via Multi-Zones, and{" "}
        <strong>remote components</strong> embedded into a host page.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card>
          <h2 className="font-medium">1 · A remote zone</h2>
          <p className="mt-2 text-sm text-neutral-500">
            <code>/store</code> is served entirely by the <strong>store app</strong> (:3001),
            proxied under this domain. Cross-zone links use a plain <code>&lt;a&gt;</code> (a hard
            navigation) — <code>&lt;Link&gt;</code> can&apos;t cross zones.
          </p>
          {/* Cross-zone link MUST be a plain <a>, not <Link>. */}
          <a
            href="/store"
            className="mt-4 inline-flex h-9 items-center rounded-md bg-neutral-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
          >
            Visit the store zone →
          </a>
        </Card>
        <Card>
          <h2 className="font-medium">2 · Remote components</h2>
          <p className="mt-2 text-sm text-neutral-500">
            A host page that embeds a server-rendered fragment from the store plus an interactive
            iframe widget the store owns.
          </p>
          <Link
            href="/remote-demo"
            className="mt-4 inline-flex h-9 items-center rounded-md border border-neutral-300 px-4 text-sm font-medium dark:border-neutral-700"
          >
            See the embed demo →
          </Link>
        </Card>
      </div>

      <p className="mt-10 text-sm text-neutral-500">
        Same domain, independent deploys. See <code>docs/</code> for when to use this, monorepo vs
        polyrepo, and why not Module Federation on the App Router.
      </p>
    </main>
  );
}
