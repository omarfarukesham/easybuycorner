import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import CheckoutView from "@/components/cart/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order securely at Easy Buy Corner.",
};

export default function CheckoutPage() {
  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Checkout</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Complete your order
        </h1>
      </div>
      <CheckoutView />
    </Container>
  );
}
