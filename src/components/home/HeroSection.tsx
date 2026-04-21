import Link from "next/link";
import { SHOP_CATEGORIES } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="rounded-2xl border bg-gradient-to-r from-sky-100 to-cyan-50 p-8">
      <p className="text-sm font-medium uppercase tracking-wide text-sky-800">Easy Buy Corner</p>
      <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Gadgets, tools, kitchen items, and home essentials in one place.
      </h1>
      <p className="mt-4 max-w-2xl text-slate-700">
        Browse practical products for everyday needs with straightforward pricing and quick checkout.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/products"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Shop Products
        </Link>
        <Link
          href="/categories"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
        >
          Browse Categories
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {SHOP_CATEGORIES.map((category) => (
          <span key={category.slug} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
            {category.label}
          </span>
        ))}
      </div>
    </section>
  );
}
