import type { Product, ProductCategory } from "@/types/product";

const BASE = process.env.NEXT_PUBLIC_API_BASE || "https://easybuy-server.vercel.app";

function mapProduct(p: any): Product {
  return {
    id: p._id || p.id,
    slug: p.slug,
    name: p.name,
    description: p.description || "",
    longDescription: p.longDescription || "",
    category: p.category,
    brand: p.brand || "",
    price: p.price ?? 0,
    originalPrice: p.originalPrice,
    rating: p.rating ?? 0,
    reviewCount: p.reviewCount ?? 0,
    stock: p.stock ?? 0,
    image: p.image || "",
    gallery: p.gallery || [],
    highlights: p.highlights || [],
    featured: p.featured,
  };
}

export async function getProducts(category?: ProductCategory): Promise<Product[]> {
  try {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    const res = await fetch(`${BASE}/api/products?${params.toString()}`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = await res.json();
    const items = json?.data || json || [];
    return items.map(mapProduct);
  } catch (err) {
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  try {
    const res = await fetch(`${BASE}/api/products/${encodeURIComponent(slug)}`, { next: { revalidate: 60 } });
    if (!res.ok) return undefined;
    const json = await res.json();
    const p = json?.product || json;
    return p ? mapProduct(p) : undefined;
  } catch (err) {
    return undefined;
  }
}

export async function getFeaturedProducts(limit?: number): Promise<Product[]> {
  try {
    const params = new URLSearchParams();
    params.set("featured", "true");
    if (typeof limit === "number") params.set("limit", String(limit));
    const res = await fetch(`${BASE}/api/products?${params.toString()}`);
    if (!res.ok) return [];
    const json = await res.json();
    const items = json?.data || json || [];
    return items.map(mapProduct);
  } catch (err) {
    return [];
  }
}

export async function getRelatedProducts(product: Product, limit = 2): Promise<Product[]> {
  try {
    const params = new URLSearchParams();
    params.set("category", product.category as string);
    params.set("limit", String(limit + 1));
    const res = await fetch(`${BASE}/api/products?${params.toString()}`);
    if (!res.ok) return [];
    const json = await res.json();
    const items = json?.data || json || [];
    const mapped = items.map(mapProduct).filter((p) => p.id !== product.id);
    return mapped.slice(0, limit);
  } catch (err) {
    return [];
  }
}
