import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import ProductGrid from "@/components/product/ProductGrid";
import { categories } from "@/data/categories";
import { getProducts } from "@/services/product.service";
import type { ProductCategory } from "@/types/product";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop all products",
  description: "Browse electronics and skincare products at Easy Buy Corner.",
};

const VALID: ProductCategory[] = ["electronics", "skincare"];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active =
    category && VALID.includes(category as ProductCategory)
      ? (category as ProductCategory)
      : undefined;

  const products = await getProducts(active);

  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Shop
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {active
            ? categories.find((c) => c.slug === active)?.name
            : "All Products"}
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Thoughtfully chosen essentials across electronics and clean skincare.
          Free shipping on orders over Tk.2000.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/products"
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition",
            !active
              ? "bg-primary text-white"
              : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50",
          )}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/products?category=${c.slug}`}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              active === c.slug
                ? "bg-primary text-white"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50",
            )}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <ProductGrid products={products} />
    </Container>
  );
}
