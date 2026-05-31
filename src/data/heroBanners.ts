export interface HeroSlide {
  id: string;
  image: string;
  alt?: string;
  href?: string;
}

export interface SideBanner {
  id: string;
  image: string;
  alt?: string;
  href?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    image: "/banners/VGRtimmer.png",
    alt: "Featured promotion",
    href: "/products",
  },
  {
    id: "slide-2",
    image: "/banners/banner1.png",
    alt: "Featured promotion",
    href: "/products",
  },
  {
    id: "slide-3",
    image: "/banners/banner3.png",
    alt: "Featured promotion",
    href: "/products",
  },
];

export const sideBanners: SideBanner[] = [
  {
    id: "side-1",
    image: "/images/categories/electricCategory.png",
    alt: "Featured product",
    href: "/products",
  },
  {
    id: "side-2",
    image: "/images/categories/skincareCategories.png",
    alt: "Featured product",
    href: "/products",
  },
];
