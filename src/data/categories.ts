import type { ProductCategory } from "@/types/product";

export interface Category {
  slug: ProductCategory;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
}

export const categories: Category[] = [
  {
    slug: "electronics",
    name: "Electronics",
    tagline: "Cool tech. Cooler prices.",
    description:
      "Smart appliances, fans, and gadgets that make everyday life a little easier.",
    image: "/images/fan2.jpg",
    accent: "from-sky-500/90 to-indigo-600/90",
  },
  {
    slug: "skincare",
    name: "Skin Care",
    tagline: "Glow, naturally.",
    description:
      "Gentle, effective routines crafted with clean ingredients for everyday confidence.",
    image: "/images/product1.png",
    accent: "from-rose-400/90 to-amber-400/90",
  },
];
