import { products } from "@/data/products";
import type { Product, ProductCategory } from "@/types/product";

export async function getProducts(category?: ProductCategory): Promise<Product[]> {
  if (!category) return products;
  return products.filter((product) => product.category === category);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((product) => product.slug === slug);
}

export async function getFeaturedProducts(limit?: number): Promise<Product[]> {
  const featured = products.filter((product) => product.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export async function getRelatedProducts(product: Product, limit = 2): Promise<Product[]> {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
