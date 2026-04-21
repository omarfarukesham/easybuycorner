import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your items before checkout.",
};

export default function CartPage() {
  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Cart</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Your shopping cart
        </h1>
      </div>
      <CartView />
    </Container>
  );
}
