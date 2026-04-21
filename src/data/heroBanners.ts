export interface HeroSlide {
  id: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  badge?: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  bgClass: string;
  textClass?: string;
}

export interface SideBanner {
  id: string;
  title: string;
  highlight?: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  bgClass: string;
  textClass?: string;
  badge?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    eyebrow: "Let the",
    title: "Music Speak",
    description: "15 – 31 December",
    badge: "Mega Discount 50%",
    ctaLabel: "Shop Now",
    ctaHref: "/categories/electronics",
    image: "/banners/banner1.png",
    bgClass: "bg-linear-to-br from-teal-700 via-teal-800 to-slate-900",
    textClass: "text-white",
  },
  {
    id: "slide-2",
    eyebrow: "Glow up your",
    title: "Daily Ritual",
    description: "Fresh skincare arrivals",
    badge: "Up to 30% off",
    ctaLabel: "Shop Skincare",
    ctaHref: "/categories/skincare",
    image: "/banners/banner1.png",
    bgClass: "bg-linear-to-br from-rose-500 via-pink-500 to-amber-400",
    textClass: "text-white",
  },
  {
    id: "slide-3",
    eyebrow: "Stay cool with",
    title: "Smart Fans",
    description: "Quiet power, all summer",
    badge: "New arrivals",
    ctaLabel: "Explore",
    ctaHref: "/categories/electronics",
    image: "/banners/banner1.png",
    bgClass: "bg-linear-to-br from-indigo-700 via-sky-700 to-cyan-500",
    textClass: "text-white",
  },
];

export const sideBanners: SideBanner[] = [
  {
    id: "side-1",
    title: "Realme 5G",
    highlight: "11x5G",
    ctaLabel: "Pre-Book Now",
    ctaHref: "/products",
    image: "/banners/banner1.png",
    bgClass: "bg-linear-to-r from-sky-200 via-sky-100 to-amber-300",
    textClass: "text-slate-900",
  },
  {
    id: "side-2",
    title: "Panasonic Automatic",
    highlight: "Rice Cooker",
    ctaLabel: "Order Now",
    ctaHref: "/products",
    image: "/banners/banner1.png",
    bgClass: "bg-linear-to-r from-slate-800 via-purple-800 to-purple-500",
    textClass: "text-white",
    badge: "SALE 50%",
  },
];
