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
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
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
                  activeImage === src
                    ? "border-primary"
                    : "border-transparent hover:border-slate-300"
                }`}
                aria-label="View image"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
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
            <Rating
              value={product.rating}
              reviewCount={product.reviewCount}
              size="md"
            />
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-slate-900">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-lg text-slate-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          {product.stock > 0 ? (
            <Badge tone="success">In stock</Badge>
          ) : (
            <Badge tone="neutral">Out of stock</Badge>
          )}
        </div>

        <p className="leading-relaxed text-slate-700">
          {product.longDescription}
        </p>

        <ul className="space-y-2 text-sm text-slate-700">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span
                className="mt-1.5 inline-block h-1.5 w-1.5 flex-none rounded-full bg-primary"
                aria-hidden
              />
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
            <span className="w-10 text-center text-base font-semibold">
              {quantity}
            </span>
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
            {product.stock === 0
              ? "Out of stock"
              : justAdded
                ? "Added ✓"
                : "Add to cart"}
          </Button>
          <Link href="/cart">
            <Button size="lg" variant="outline">
              View cart
            </Button>
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-gradient-to-r from-primary-soft via-white to-accent-soft px-5 py-4">
            <p className="text-sm font-semibold text-slate-950">
              Shop with confidence
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Reliable delivery, simple returns, and protected checkout.
            </p>
          </div>
          <div className="grid divide-y divide-slate-100 text-sm text-slate-700 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-start gap-3 p-4 transition hover:bg-slate-50">
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-primary-soft text-primary ring-1 ring-primary/10">
                <svg
                  aria-hidden
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 7h11v9H3z" />
                  <path d="M14 10h3l3 3v3h-6z" />
                  <path d="M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                  <path d="M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">Free shipping</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  On orders over Tk. 2000
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 transition hover:bg-slate-50">
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-accent-soft text-accent-foreground ring-1 ring-accent/20">
                <svg
                  aria-hidden
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 8a8 8 0 0 1 13.6-5.7L20 5" />
                  <path d="M20 2v3h-3" />
                  <path d="M20 16a8 8 0 0 1-13.6 5.7L4 19" />
                  <path d="M4 22v-3h3" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">7-day returns</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Easy and free
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 transition hover:bg-slate-50">
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                <svg
                  aria-hidden
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3 5 6v5c0 4.4 2.8 8.4 7 10 4.2-1.6 7-5.6 7-10V6z" />
                  <path d="m9 12 2 2 4-5" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">Secure payment</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Encrypted checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
