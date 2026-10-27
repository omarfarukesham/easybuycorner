import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import ProductDetailView from "@/components/product/ProductDetailView";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/product/ProductGrid";
import { getProductBySlug, getRelatedProducts, getProducts } from "@/services/product.service";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const prods = await getProducts();
  return prods.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 2);

  return (
    <Container className="py-8 sm:py-12">
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-900">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/categories/${product.category}`} className="hover:text-slate-900 capitalize">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">{product.name}</span>
      </nav>

      <ProductDetailView product={product} />

      {related.length > 0 && (
        <div className="mt-16 space-y-6">
          <SectionHeading
            eyebrow="You might also like"
            title="More from this collection"
          />
          <ProductGrid products={related} />
        </div>
      )}
    </Container>
  );
}
