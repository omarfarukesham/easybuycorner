import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

export default function CategoryShowcase() {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/categories/${category.slug}`}
          className="group relative overflow-hidden rounded-3xl bg-gray-100 shadow-sm transition hover:shadow-md"
        >
          <div className="relative aspect-4/3 w-full">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div
              className={cn(
                "absolute inset-0 bg-linear-to-br opacity-90 mix-blend-multiply",
                category.accent,
              )}
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent"
              aria-hidden
            />
          </div>

          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              {category.tagline}
            </p>
            <h3 className="mt-1 text-3xl font-bold">{category.name}</h3>
            <p className="mt-2 max-w-md text-sm text-white/90">
              {category.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">
              Shop now
              <span
                className="transition group-hover:translate-x-1"
                aria-hidden
              >
                →
              </span>
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
