"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Rating from "@/components/ui/Rating";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

export default function ProductDetailView({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  const [justAdded, setJustAdded] = useState(false);

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleAdd = () => {
    addItem(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100">
          <Image
            src={activeImage}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
            priority
          />
          {discount > 0 && (
            <div className="absolute left-4 top-4">
              <Badge tone="accent">−{discount}% off</Badge>
            </div>
          )}
        </div>
        {product.gallery.length > 1 && (
          <div className="mt-4 flex gap-3">
            {product.gallery.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(src)}
                className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 transition ${
                  activeImage === src ? "border-primary" : "border-transparent hover:border-slate-300"
                }`}
                aria-label="View image"
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {product.brand}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-3">
            <Rating value={product.rating} reviewCount={product.reviewCount} size="md" />
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-slate-900">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-lg text-slate-500 line-through">{formatPrice(product.originalPrice)}</span>
          )}
          {product.stock > 0 ? (
            <Badge tone="success">In stock</Badge>
          ) : (
            <Badge tone="neutral">Out of stock</Badge>
          )}
        </div>

        <p className="leading-relaxed text-slate-700">{product.longDescription}</p>

        <ul className="space-y-2 text-sm text-slate-700">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span className="mt-1.5 inline-block h-1.5 w-1.5 flex-none rounded-full bg-primary" aria-hidden />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="h-11 w-11 rounded-l-full text-lg font-medium text-slate-700 hover:bg-slate-50"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-10 text-center text-base font-semibold">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              className="h-11 w-11 rounded-r-full text-lg font-medium text-slate-700 hover:bg-slate-50"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <Button size="lg" onClick={handleAdd} disabled={product.stock === 0}>
            {product.stock === 0 ? "Out of stock" : justAdded ? "Added ✓" : "Add to cart"}
          </Button>
          <Link href="/cart">
            <Button size="lg" variant="outline">
              View cart
            </Button>
          </Link>
        </div>

        <div className="grid gap-3 rounded-2xl bg-slate-50 p-5 text-sm text-slate-700 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-slate-900">Free shipping</p>
            <p className="text-slate-600">On orders over $75</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">30-day returns</p>
            <p className="text-slate-600">Easy and free</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Secure payment</p>
            <p className="text-slate-600">Encrypted checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
}
