import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SideBanner as SideBannerType } from "@/data/heroBanners";

export default function SideBanner({ banner }: { banner: SideBannerType }) {
  return (
    <Link
      href={banner.ctaHref}
      className={cn(
        "group relative block flex-1 overflow-hidden rounded-2xl",
        banner.bgClass,
        banner.textClass ?? "text-slate-900",
      )}
    >
      <div className="absolute inset-0 opacity-20">
        <Image
          src={banner.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover mix-blend-luminosity"
        />
      </div>

      {banner.badge && (
        <span className="absolute right-4 top-4 z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-center text-[10px] font-bold uppercase leading-tight text-slate-900 shadow-md">
          {banner.badge.split(" ").map((part, i) => (
            <span key={i} className="block">
              {part}
            </span>
          ))}
        </span>
      )}

      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-xl font-bold leading-tight sm:text-2xl">
            {banner.title}
            {banner.highlight && (
              <span className="ml-1 font-extrabold">{banner.highlight}</span>
            )}
          </h3>
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition group-hover:bg-white">
            {banner.ctaLabel}
            <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
