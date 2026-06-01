"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";

type Step = "form" | "success";

const MOCK_OTP = "123456";
const SHIPPING_FEE = 80;

export default function CheckoutView() {
  const { items, totals, clearCart, isHydrated } = useCart();
  const [step, setStep] = useState<Step>("form");
  const [orderId, setOrderId] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpVerified, setOtpVerified] = useState(false);

  const phoneIsValid = /^01\d{9}$/.test(phone);

  const handleSendOtp = () => {
    if (!phoneIsValid) {
      setOtpError("Mobile number must be 11 digits and start with 01.");
      return;
    }
    setOtpError(null);
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim() === MOCK_OTP) {
      setOtpVerified(true);
      setOtpError(null);
    } else {
      setOtpError("Incorrect code. For testing, use 123456.");
    }
  };

  const handleChangeNumber = () => {
    setOtpSent(false);
    setOtpVerified(false);
    setOtpCode("");
    setOtpError(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!otpVerified) return;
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

          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
              Mobile number
              <span aria-hidden className="ml-0.5 text-red-500">*</span>
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="phone"
                name="mobile"
                type="tel"
                inputMode="numeric"
                placeholder="01XXXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))}
                maxLength={11}
                readOnly={otpSent}
                required
                className={`w-full rounded-xl border bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 ${
                  otpVerified ? "border-emerald-400 bg-emerald-50" : "border-slate-300"
                } ${otpSent && !otpVerified ? "bg-slate-50" : ""}`}
              />
              {otpVerified ? (
                <span className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-100 px-4 py-2.5 text-sm font-semibold text-emerald-800">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Verified
                </span>
              ) : otpSent ? (
                <button
                  type="button"
                  onClick={handleChangeNumber}
                  className="shrink-0 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Change
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="shrink-0 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-50"
                  disabled={!phoneIsValid}
                >
                  Send OTP
                </button>
              )}
            </div>

            {otpSent && !otpVerified && (
              <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <label htmlFor="otp" className="block text-xs font-medium text-slate-700">
                  Enter the 6-digit code sent to {phone}
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-center font-mono text-base tracking-[0.4em] text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="shrink-0 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                    disabled={otpCode.length !== 6}
                  >
                    Verify
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  Demo mode — use code <span className="font-mono font-semibold">123456</span>. SMS gateway not connected yet.
                </p>
              </div>
            )}

            {otpError && <p className="text-xs font-medium text-red-600">{otpError}</p>}
          </div>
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
          <Row label="Shipping" value={formatPrice(SHIPPING_FEE)} />
        </dl>
        <div className="flex items-baseline justify-between border-t border-slate-200 pt-4">
          <span className="text-base font-semibold text-slate-900">Total</span>
          <span className="text-2xl font-bold text-slate-900">
            {formatPrice(totals.subtotal + SHIPPING_FEE)}
          </span>
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={submitting || !otpVerified}>
          {submitting
            ? "Placing order…"
            : otpVerified
              ? `Place order · ${formatPrice(totals.subtotal + SHIPPING_FEE)}`
              : "Verify mobile to continue"}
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
