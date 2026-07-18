import Link from "next/link";
import { ZoneBadge } from "@repo/ui";

export default function StoreRoot() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-start justify-center gap-4 px-6">
      <ZoneBadge zone="store" />
      <h1 className="text-3xl font-semibold tracking-tight">Store zone</h1>
      <p className="text-neutral-500">
        This is the store micro-frontend running standalone on <code>:3001</code>. In the showcase
        it&apos;s mounted under the host&apos;s domain at <code>/store</code> via Multi-Zones.
      </p>
      <Link
        href="/store"
        className="inline-flex h-9 items-center rounded-md bg-neutral-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
      >
        Enter the store →
      </Link>
    </main>
  );
}
