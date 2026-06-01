"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

type ShippingZone = "inside" | "outside";

const SHIPPING_OPTIONS: { id: ShippingZone; label: string; fee: number }[] = [
  { id: "inside", label: "Inside Dhaka City", fee: 80 },
  { id: "outside", label: "Outside Dhaka", fee: 120 },
];

export default function CartView() {
  const { items, totals, updateQuantity, removeItem, isHydrated } = useCart();
  const [zone, setZone] = useState<ShippingZone>("inside");
  const shippingFee = SHIPPING_OPTIONS.find((o) => o.id === zone)!.fee;
  const orderTotal = totals.subtotal + shippingFee;

  if (!isHydrated) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary-hover">
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path strokeLinecap="round" d="M3 7h11v8H3zM14 10h4l3 3v2h-7" />
            <circle cx="6.5" cy="17" r="1.5" />
            <circle cx="17.5" cy="17" r="1.5" />
          </svg>
        </div>
        <h2 className="mt-4 text-xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-slate-600">
          Discover curated essentials across electronics and skincare.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href="/products">
            <Button size="lg">Start shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const freeShippingGap = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        {freeShippingGap > 0 ? (
          <div className="rounded-2xl bg-primary-soft p-4 text-sm text-primary-hover">
            You&apos;re {formatPrice(freeShippingGap)} away from free shipping!
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/70">
              <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
            You&apos;ve unlocked free shipping! 🎉
          </div>
        )}

        <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-4 p-4 sm:p-5">
              <Link href={`/products/${product.slug}`} className="relative h-24 w-24 flex-none overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">{product.brand}</p>
                    <Link href={`/products/${product.slug}`} className="font-semibold text-slate-900 hover:text-primary">
                      {product.name}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="text-sm text-slate-500 hover:text-red-600"
                    aria-label={`Remove ${product.name}`}
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-full border border-slate-200">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="h-9 w-9 text-slate-700 hover:bg-slate-50"
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      className="h-9 w-9 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-semibold text-slate-900">
                    {formatPrice(product.price * quantity)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
        <dl className="space-y-2 text-sm text-slate-700">
          <div className="flex justify-between">
            <dt>Subtotal ({totals.itemCount} items)</dt>
            <dd className="font-medium">{formatPrice(totals.subtotal)}</dd>
          </div>
        </dl>

        <fieldset className="space-y-2 border-t border-slate-200 pt-4">
          <legend className="mb-2 text-sm font-semibold text-slate-900">Shipping</legend>
          {SHIPPING_OPTIONS.map((option) => {
            const checked = zone === option.id;
            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-sm transition ${
                  checked
                    ? "border-primary bg-primary-soft/40"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="shipping-zone"
                    value={option.id}
                    checked={checked}
                    onChange={() => setZone(option.id)}
                    className="h-4 w-4 accent-primary"
                  />
                  <span className="font-medium text-slate-800">{option.label}</span>
                </span>
                <span className="font-semibold text-slate-900">{formatPrice(option.fee)}</span>
              </label>
            );
          })}
        </fieldset>

        <div className="flex items-baseline justify-between border-t border-slate-200 pt-4">
          <span className="text-base font-semibold text-slate-900">Total</span>
          <span className="text-2xl font-bold text-slate-900">{formatPrice(orderTotal)}</span>
        </div>
        <Link href="/checkout" className="block">
          <Button size="lg" className="w-full">Proceed to checkout</Button>
        </Link>
        <Link href="/products" className="block text-center text-sm font-medium text-slate-600 hover:text-slate-900">
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
