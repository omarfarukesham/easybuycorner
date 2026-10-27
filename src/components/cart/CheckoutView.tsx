"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import OtpLoginModal from "@/components/auth/OtpLoginModal";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";
import { getApiErrorCode, getApiErrorMessage } from "@/lib/api";
import {
  submitOrder,
  type CreateOrderResponse,
  type ShippingAddress,
  type ShippingZone,
} from "@/lib/orderApi";

type Step = "form" | "success";

const SHIPPING_FEES: Record<ShippingZone, number> = {
  inside: 80,
  outside: 120,
};

interface OutOfStockEntry {
  productId: string;
  available: number;
}

export default function CheckoutView() {
  const { items, totals, clearCart, isHydrated } = useCart();
  const { user, isLoggedIn, isHydrated: authHydrated, logout } = useAuth();

  const [step, setStep] = useState<Step>("form");
  const [confirmedOrder, setConfirmedOrder] = useState<CreateOrderResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [outOfStock, setOutOfStock] = useState<OutOfStockEntry[]>([]);
  const [loginOpen, setLoginOpen] = useState(false);

  const [zone, setZone] = useState<ShippingZone>("inside");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const shippingFee = SHIPPING_FEES[zone];
  const displayTotal = totals.subtotal + shippingFee;

  const updateField = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isLoggedIn || submitting) return;

    setSubmitting(true);
    setSubmitError(null);
    setOutOfStock([]);

    const shippingAddress: ShippingAddress = {
      firstName: form.firstName.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      ...(form.lastName.trim() && { lastName: form.lastName.trim() }),
      ...(form.state.trim() && { state: form.state.trim() }),
      ...(form.zip.trim() && { zip: form.zip.trim() }),
    };

    try {
      const order = await submitOrder({
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
        })),
        shippingAddress,
        shippingZone: zone,
      });
      setConfirmedOrder(order);
      clearCart();
      setStep("success");
    } catch (err) {
      const code = getApiErrorCode(err);
      const status = (err as { status?: number }).status;
      if (status === 401) {
        setSubmitError("Your session expired. Please log in again.");
        setLoginOpen(true);
      } else if (code === "OUT_OF_STOCK") {
        const details = (err as { details?: OutOfStockEntry[] }).details ?? [];
        setOutOfStock(details);
        setSubmitError(
          "Some items are no longer available in the quantity you selected.",
        );
      } else {
        setSubmitError(getApiErrorMessage(err, "Could not place your order."));
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!isHydrated || !authHydrated) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        Loading…
      </div>
    );
  }

  if (step === "success" && confirmedOrder) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white">
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-emerald-900">Thanks for your order!</h2>
        <p className="mt-2 text-emerald-800">
          Order <span className="font-mono font-semibold">{confirmedOrder.orderId}</span> is{" "}
          <span className="font-semibold capitalize">{confirmedOrder.status}</span>.
        </p>
        <p className="mt-1 text-emerald-800">
          Total{" "}
          <span className="font-semibold">{formatPrice(confirmedOrder.total)}</span> — Cash on Delivery.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/users/orders">
            <Button size="lg">View my orders</Button>
          </Link>
          <Link href="/products">
            <Button size="lg" variant="outline">Continue shopping</Button>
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
          {isLoggedIn && user ? (
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-medium text-emerald-900">Verified mobile</p>
                  <p className="font-mono text-sm font-semibold text-emerald-900">{user.mobile}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                className="text-xs font-medium text-emerald-800 hover:text-emerald-900"
              >
                Use a different number
              </button>
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <div>
                <p className="font-semibold text-amber-900">Verify your mobile number to continue</p>
                <p className="mt-1 text-sm text-amber-800">
                  We use your mobile number to confirm delivery. We&apos;ll send a 6-digit code via SMS.
                </p>
              </div>
              <Button type="button" size="md" onClick={() => setLoginOpen(true)}>
                Login with mobile
              </Button>
            </div>
          )}
        </Section>

        <Section title="Shipping address">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="First name"
              name="firstName"
              value={form.firstName}
              onChange={(e) => updateField("firstName", e.target.value)}
              required
            />
            <Field
              label="Last name"
              name="lastName"
              value={form.lastName}
              onChange={(e) => updateField("lastName", e.target.value)}
            />
          </div>
          <Field
            label="Address"
            name="address"
            placeholder="House, road, area"
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
            required
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="City"
              name="city"
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              required
            />
            <Field
              label="District"
              name="state"
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
            />
            <Field
              label="Postcode"
              name="zip"
              value={form.zip}
              onChange={(e) => updateField("zip", e.target.value)}
            />
          </div>
        </Section>

        <Section title="Shipping zone">
          <fieldset className="space-y-2">
            <legend className="sr-only">Shipping zone</legend>
            {(["inside", "outside"] as ShippingZone[]).map((z) => {
              const checked = zone === z;
              const label = z === "inside" ? "Inside Dhaka City" : "Outside Dhaka";
              return (
                <label
                  key={z}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                    checked
                      ? "border-primary bg-primary-soft/40"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="shippingZone"
                      value={z}
                      checked={checked}
                      onChange={() => setZone(z)}
                      className="h-4 w-4 accent-primary"
                    />
                    <span className="font-medium text-slate-800">{label}</span>
                  </span>
                  <span className="font-semibold text-slate-900">
                    {formatPrice(SHIPPING_FEES[z])}
                  </span>
                </label>
              );
            })}
            <p className="text-xs text-slate-500">
              Server confirms the final shipping fee on submit.
            </p>
          </fieldset>
        </Section>

        <Section title="Payment">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-primary bg-primary-soft/40 p-4">
            <input
              type="radio"
              name="payment"
              value="cod"
              defaultChecked
              className="mt-0.5 h-4 w-4 accent-primary"
            />
            <span className="flex flex-1 flex-col">
              <span className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">Cash on Delivery</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                  Available
                </span>
              </span>
              <span className="mt-1 text-sm text-slate-600">
                Pay with cash when your order arrives at your address.
              </span>
            </span>
          </label>
          <p className="text-xs text-slate-500">
            Online payment (bKash, Nagad, Card) coming soon.
          </p>
        </Section>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
        <ul className="space-y-3 border-b border-slate-200 pb-4">
          {items.map(({ product, quantity }) => {
            const oos = outOfStock.find((o) => o.productId === product.id);
            return (
              <li key={product.id} className="flex gap-3">
                <div className="relative h-14 w-14 flex-none overflow-hidden rounded-lg bg-slate-100">
                  <Image src={product.image} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col text-sm">
                  <span className="font-medium text-slate-900 line-clamp-1">{product.name}</span>
                  <span className="text-slate-500">Qty {quantity}</span>
                  {oos && (
                    <span className="mt-0.5 text-xs font-semibold text-red-600">
                      {oos.available > 0
                        ? `Only ${oos.available} left`
                        : "Out of stock"}
                    </span>
                  )}
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  {formatPrice(product.price * quantity)}
                </span>
              </li>
            );
          })}
        </ul>
        <dl className="space-y-2 text-sm text-slate-700">
          <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
          <Row label="Shipping" value={formatPrice(shippingFee)} />
        </dl>
        <div className="flex items-baseline justify-between border-t border-slate-200 pt-4">
          <span className="text-base font-semibold text-slate-900">Total</span>
          <span className="text-2xl font-bold text-slate-900">{formatPrice(displayTotal)}</span>
        </div>
        <p className="text-[11px] text-slate-500">
          Final total is confirmed by the server after submit.
        </p>

        {submitError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {submitError}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={submitting || !isLoggedIn}
        >
          {submitting
            ? "Placing order…"
            : isLoggedIn
              ? `Place order · ${formatPrice(displayTotal)}`
              : "Login to continue"}
        </Button>
      </aside>

      <OtpLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        title="Login to checkout"
      />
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
      <span className="mb-1 block font-medium text-slate-700">
        {label}
        {props.required && (
          <span aria-hidden className="ml-0.5 text-red-500">*</span>
        )}
      </span>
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