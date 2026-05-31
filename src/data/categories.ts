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
      "Smart gadgets, grooming devices, and everyday electronics that make life easier and more stylish.",
    image: "/images/categories/electricCategory.png",
    accent: "from-primary/90 to-primary-hover/90",
  },
  {
    slug: "skincare",
    name: "Skin Care",
    tagline: "Glow, naturally.",
    description:
      "Gentle, effective skincare essentials made for fresh, healthy, and confident everyday care.",
    image: "/images/categories/skincareCategories.png",
    accent: "from-accent/90 to-accent-hover/90",
  },
  {
    slug: "coffee",
    name: "Coffee",
    tagline: "Rich taste. Premium moments.",
    description:
      "Premium coffee selections with bold aroma, smooth flavor, and café-style comfort at home.",
    image: "/images/categories/coffeeCategory.png",
    accent: "from-amber-700/90 to-yellow-600/90",
  },
];
