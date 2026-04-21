import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import ProductGrid from "@/components/product/ProductGrid";
import { categories } from "@/data/categories";
import { getProducts } from "@/services/product.service";
import type { ProductCategory } from "@/types/product";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: "Category" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryDetailsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = await getProducts(category.slug as ProductCategory);

  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{category.tagline}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">{category.description}</p>
      </div>
      <ProductGrid products={items} />
    </Container>
  );
}
