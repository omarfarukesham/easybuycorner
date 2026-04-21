"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { HeroSlide } from "@/data/heroBanners";

export default function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  return (
    <div className="group relative h-full overflow-hidden rounded-2xl">
      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {slides.map((slide, i) => (
            <div key={slide.id} className="relative h-full min-w-0 flex-[0_0_100%]">
              <div className={cn("relative h-full w-full overflow-hidden", slide.bgClass, slide.textClass)}>
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover opacity-25 mix-blend-luminosity"
                />
                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden />

                <div className="relative z-10 grid h-full grid-cols-1 items-center gap-6 p-6 sm:grid-cols-2 sm:p-10 lg:p-14">
                  <div className="space-y-4">
                    {slide.eyebrow && (
                      <p className="text-sm font-medium opacity-90">{slide.eyebrow}</p>
                    )}
                    <h2 className="text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
                      {slide.title}
                    </h2>
                    {slide.description && (
                      <p className="text-sm opacity-90 sm:text-base">{slide.description}</p>
                    )}
                    <div className="pt-2">
                      <Link
                        href={slide.ctaHref}
                        className="inline-flex items-center gap-2 rounded-full bg-white/95 px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-white"
                      >
                        {slide.ctaLabel}
                        <span aria-hidden>→</span>
                      </Link>
                    </div>
                  </div>

                  {slide.badge && (
                    <div className="hidden sm:flex sm:items-center sm:justify-end">
                      <div className="text-right">
                        <p className="text-sm uppercase tracking-wider opacity-80">
                          {slide.badge.split(" ").slice(0, -1).join(" ")}
                        </p>
                        <p className="mt-1 text-5xl font-extrabold leading-none lg:text-7xl">
                          {slide.badge.split(" ").slice(-1)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={scrollPrev}
        className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-slate-900 opacity-0 backdrop-blur transition hover:bg-white group-hover:opacity-100 sm:flex"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={scrollNext}
        className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-slate-900 opacity-0 backdrop-blur transition hover:bg-white group-hover:opacity-100 sm:flex"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              selectedIndex === i ? "w-8 bg-white" : "w-4 bg-white/50 hover:bg-white/70",
            )}
          />
        ))}
      </div>
    </div>
  );
}
