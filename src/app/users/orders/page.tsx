import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import MyOrdersView from "@/components/orders/MyOrdersView";

export const metadata: Metadata = {
  title: "My orders",
  description: "Track the status of your Easy Buy Corner orders.",
};

export default function MyOrdersPage() {
  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Account
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          My orders
        </h1>
      </div>
      <MyOrdersView />
    </Container>
  );
}