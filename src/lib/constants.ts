import type { ProductCategory } from "@/types/product";

export const APP_NAME = "Easy Buy Corner";
export const APP_TAGLINE = "Shop smart. Live easy.";
export const CURRENCY = "USD";
export const FREE_SHIPPING_THRESHOLD = 75;
export const FLAT_SHIPPING = 6.99;
export const TAX_RATE = 0.08;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Skin Care", href: "/categories/skincare" },
  { label: "About", href: "/about" },
] as const;

export const SHOP_CATEGORIES: ReadonlyArray<{ label: string; slug: ProductCategory }> = [
  { label: "Electronics", slug: "electronics" },
  { label: "Skin Care", slug: "skincare" },
];
