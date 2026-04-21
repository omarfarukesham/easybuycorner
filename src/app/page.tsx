import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

const featuredProducts = products.filter((product) => product.featured).slice(0, 4);

export default function HomePage() {
  return (
    <div className="space-y-12">
      <HeroSection />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-sky-700 hover:underline">
            View all
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <article key={product.id} className="rounded-lg border bg-white p-4">
              <p className="text-sm uppercase tracking-wide text-slate-500">{product.category}</p>
              <h3 className="mt-1 text-lg font-semibold">{product.name}</h3>
              <p className="mt-2 line-clamp-2 text-slate-600">{product.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold">{formatPrice(product.price)}</span>
                <Link href={`/products/${product.slug}`} className="text-sm text-sky-700 hover:underline">
                  Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
