import Link from "next/link";
import { Card, ZoneBadge } from "@repo/ui";
import { products } from "@/lib/products";

export default function StorePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <ZoneBadge zone="store" />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">Store</h1>
      <p className="mt-2 text-sm text-neutral-500">
        This whole section is served by a <strong>separate Next.js app</strong> (the store zone,
        :3001), proxied under the host&apos;s domain via Multi-Zones. Navigation <em>within</em>{" "}
        this zone is a soft (client-side) navigation.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {products.map((p) => (
          <li key={p.slug}>
            <Link href={`/store/${p.slug}`}>
              <Card className="transition-colors hover:border-neutral-400 dark:hover:border-neutral-600">
                <div className="flex items-baseline justify-between">
                  <span className="font-medium">{p.name}</span>
                  <span className="font-mono text-sm text-neutral-500">${p.price}</span>
                </div>
                <p className="mt-2 text-sm text-neutral-500">{p.blurb}</p>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
