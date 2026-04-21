import Link from "next/link";
import { categories } from "@/data/categories";

export default function CategoriesPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Categories</h1>
      <p className="text-slate-600">Shop by the type of products you need.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <article key={category.slug} className="rounded-lg border bg-white p-4">
            <h2 className="text-lg font-semibold">{category.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{category.description}</p>
            <Link href={`/categories/${category.slug}`} className="mt-3 inline-block text-sm text-sky-700 hover:underline">
              Explore {category.name}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
