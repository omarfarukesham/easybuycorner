import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `${APP_NAME} is a small ecommerce store for electronics and clean skincare.`,
};

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          About us
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Everyday essentials, thoughtfully chosen.
        </h1>
        <p className="text-lg leading-relaxed text-slate-700">
          {APP_NAME} is a small, independent shop built around two simple ideas: great
          tech should make your space more comfortable, and good skincare should feel
          like a small daily ritual. We pick a tight, focused range so you can shop
          with confidence — nothing we wouldn&apos;t use ourselves.
        </p>

        <div className="grid gap-6 pt-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-6">
            <p className="text-3xl font-bold text-slate-900">2</p>
            <p className="mt-1 text-sm text-slate-600">Focused categories</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-6">
            <p className="text-3xl font-bold text-slate-900">4.8★</p>
            <p className="mt-1 text-sm text-slate-600">Average rating</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-6">
            <p className="text-3xl font-bold text-slate-900">30d</p>
            <p className="mt-1 text-sm text-slate-600">Easy returns</p>
          </div>
        </div>
      </div>
    </Container>
  );
}
