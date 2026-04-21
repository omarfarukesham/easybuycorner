import Link from "next/link";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

export default function ProductsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Products</h1>
      <p className="text-slate-600">Browse all items available in Easy Buy Corner.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} className="rounded-lg border bg-white p-4">
            <p className="text-sm text-slate-500">{product.category}</p>
            <h2 className="mt-1 text-lg font-semibold">{product.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{product.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-semibold">{formatPrice(product.price)}</span>
              <Link href={`/products/${product.slug}`} className="text-sm text-sky-700 hover:underline">
                View
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
