import Image from "next/image";
import Link from "next/link";
import type { SideBanner as SideBannerType } from "@/data/heroBanners";

export default function SideBanner({ banner }: { banner: SideBannerType }) {
  const content = (
    <div className="relative h-full w-full">
      <Image
        src={banner.image}
        alt={banner.alt ?? ""}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-fit"
      />
    </div>
  );

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-100">
      {banner.href ? (
        <Link href={banner.href} className="block h-full w-full">
          {content}
        </Link>
      ) : (
        content
      )}
    </div>
  );
}
