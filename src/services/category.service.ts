import { categories as staticCategories } from "@/data/categories";

const BASE = process.env.NEXT_PUBLIC_API_BASE || "https://easybuy-server.vercel.app";

export interface Category {
  slug: string;
  name: string;
  tagline?: string;
  description?: string;
  image?: string;
  accent?: string;
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${BASE}/api/categories`, { next: { revalidate: 60 } });
    if (!res.ok) return staticCategories;
    const json = await res.json();
    const items = Array.isArray(json) ? json : json?.data || [];
    // Map API categories to the shape used by the UI, falling back to local static data for accents/images
    const mapped = items.map((c: any) => {
      const fallback = staticCategories.find((s) => s.slug === c.slug);
      return {
        slug: c.slug,
        name: c.name,
        tagline: c.tagline || fallback?.tagline || "",
        description: c.description || fallback?.description || "",
        image: c.image || fallback?.image || "",
        accent: fallback?.accent || "from-primary/90 to-primary-hover/90",
      };
    });
    return mapped;
  } catch (err) {
    return staticCategories;
  }
}
