import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { getCategories } from "@/services/category.service";
import { getProducts } from "@/services/product.service";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse Easy Buy Corner product categories: Electronics and Skin Care.",
};

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Browse</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Categories
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Find what you need, fast. Two focused collections, every product chosen with care.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => {
          const count = products.filter((p) => p.category === category.slug).length;
          return (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-4/3 w-full">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className={cn("absolute inset-0 bg-linear-to-br opacity-85", category.accent)} aria-hidden />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                  {category.tagline}
                </p>
                <h2 className="mt-1 text-3xl font-bold">{category.name}</h2>
                <p className="mt-1 text-sm text-white/90">{count} products</p>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
