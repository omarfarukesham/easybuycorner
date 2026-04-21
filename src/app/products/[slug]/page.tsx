import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

type ProductDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="space-y-4">
      <p className="text-sm uppercase tracking-wide text-slate-500">{product.category}</p>
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="max-w-2xl text-slate-700">{product.description}</p>
      <p className="text-xl font-semibold">{formatPrice(product.price)}</p>
      <p className="text-sm text-slate-600">Stock: {product.stock}</p>
    </section>
  );
}
