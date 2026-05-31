import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Rating from "@/components/ui/Rating";
import AddToCartButton from "@/components/product/AddToCartButton";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-slate-50"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {discount > 0 && (
          <div className="absolute left-3 top-3">
            <Badge tone="accent">−{discount}%</Badge>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {product.brand}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="mt-1 line-clamp-2 text-base font-semibold text-slate-900 hover:text-primary"
        >
          {product.name}
        </Link>
        <div className="mt-2">
          <Rating value={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-slate-900">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-slate-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-4 flex-1" />

        <AddToCartButton product={product} className="w-full" />
      </div>
    </article>
  );
}
