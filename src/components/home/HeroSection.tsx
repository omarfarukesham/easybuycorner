import HeroCarousel from "@/components/home/HeroCarousel";
import SideBanner from "@/components/home/SideBanner";
import { heroSlides, sideBanners } from "@/data/heroBanners";

export default function HeroSection() {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="h-[320px] sm:h-[380px] lg:h-[320px]">
          <HeroCarousel slides={heroSlides} />
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:h-[320px]">
        {sideBanners.map((banner) => (
          <div key={banner.id} className="h-[150px] sm:h-[180px] lg:h-1/2">
            <SideBanner banner={banner} />
          </div>
        ))}
      </div>
    </section>
  );
}
