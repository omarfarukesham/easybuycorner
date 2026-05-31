export type ProductCategory =
  | "electronics"
  | "skincare"
  | "coffee"
  | "grooming";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  category: ProductCategory;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  image: string;
  gallery: string[];
  highlights: string[];
  featured?: boolean;
}
