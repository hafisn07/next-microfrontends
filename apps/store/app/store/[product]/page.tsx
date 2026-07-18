import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, ZoneBadge } from "@repo/ui";
import { getProduct } from "@/lib/products";

export default async function ProductPage({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params; // Next 16: params is async
  const item = getProduct(product);
  if (!item) notFound();

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <ZoneBadge zone="store" />
      <Link href="/store" className="mt-4 inline-block text-sm text-neutral-500 hover:underline">
        ← Back to store
      </Link>
      <Card className="mt-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-2xl font-semibold">{item.name}</h1>
          <span className="font-mono text-neutral-500">${item.price}</span>
        </div>
        <p className="mt-3 text-neutral-500">{item.blurb}</p>
      </Card>
    </main>
  );
}
