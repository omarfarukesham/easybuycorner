import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import type { ProductCategory } from "@/types/product";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryDetailsPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((product) => product.category === (slug as ProductCategory));

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">{category.name}</h1>
      <p className="text-slate-600">{category.description}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoryProducts.map((product) => (
          <article key={product.id} className="rounded-lg border bg-white p-4">
            <h2 className="text-lg font-semibold">{product.name}</h2>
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
