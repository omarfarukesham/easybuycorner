"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";

type Step = "form" | "success";

export default function CheckoutView() {
  const { items, totals, clearCart, isHydrated } = useCart();
  const [step, setStep] = useState<Step>("form");
  const [orderId, setOrderId] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const id = `EBC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      setOrderId(id);
      clearCart();
      setStep("success");
      setSubmitting(false);
    }, 700);
  };

  if (!isHydrated) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        Loading…
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white">
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-emerald-900">Thanks for your order!</h2>
        <p className="mt-2 text-emerald-800">
          Order <span className="font-mono font-semibold">{orderId}</span> is confirmed.
          A receipt is on its way to your email.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/products">
            <Button size="lg">Continue shopping</Button>
          </Link>
          <Link href="/">
            <Button size="lg" variant="outline">Back to home</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-slate-600">Add something to your cart before checking out.</p>
        <div className="mt-6 flex justify-center">
          <Link href="/products">
            <Button size="lg">Shop products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-8">
        <Section title="Contact">
          <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
        </Section>

        <Section title="Shipping address">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="First name" name="firstName" required />
            <Field label="Last name" name="lastName" required />
          </div>
          <Field label="Address" name="address" placeholder="123 Main Street" required />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="City" name="city" required />
            <Field label="State" name="state" required />
            <Field label="ZIP" name="zip" required />
          </div>
          <Field label="Phone" name="phone" type="tel" placeholder="(555) 123-4567" required />
        </Section>

        <Section title="Payment">
          <Field label="Card number" name="card" placeholder="1234 1234 1234 1234" required inputMode="numeric" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Expiration (MM/YY)" name="expiry" placeholder="MM/YY" required />
            <Field label="CVC" name="cvc" placeholder="123" required inputMode="numeric" />
          </div>
          <p className="text-xs text-slate-500">
            Demo form — no real charge. Submitting clears your cart and shows a confirmation.
          </p>
        </Section>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
        <ul className="space-y-3 border-b border-slate-200 pb-4">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-3">
              <div className="relative h-14 w-14 flex-none overflow-hidden rounded-lg bg-slate-100">
                <Image src={product.image} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col text-sm">
                <span className="font-medium text-slate-900 line-clamp-1">{product.name}</span>
                <span className="text-slate-500">Qty {quantity}</span>
              </div>
              <span className="text-sm font-semibold text-slate-900">
                {formatPrice(product.price * quantity)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 text-sm text-slate-700">
          <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
          <Row label="Shipping" value={totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)} />
          <Row label="Estimated tax" value={formatPrice(totals.tax)} />
        </dl>
        <div className="flex items-baseline justify-between border-t border-slate-200 pt-4">
          <span className="text-base font-semibold text-slate-900">Total</span>
          <span className="text-2xl font-bold text-slate-900">{formatPrice(totals.total)}</span>
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Placing order…" : `Place order · ${formatPrice(totals.total)}`}
        </Button>
      </aside>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...props
}: {
  label: string;
  name: string;
  type?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "name">) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-700">{label}</span>
      <input
        name={name}
        type={type}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        {...props}
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt>{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
