import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "e-001",
    slug: "breeze-pro-tower-fan",
    name: "BreezePro Tower Fan",
    description:
      "Whisper-quiet tower fan with 3 speeds, remote, and 8-hour timer.",
    longDescription:
      "Stay cool on the hottest days with the BreezePro Tower Fan. Its bladeless tower design delivers a smooth, consistent airflow while running at just 35 dB — quiet enough for bedrooms and home offices. Includes a handy remote, programmable 8-hour timer, and a low-profile base that disappears into any room.",
    category: "electronics",
    brand: "AeroLux",
    price: 89.0,
    originalPrice: 119.0,
    rating: 4.7,
    reviewCount: 1284,
    stock: 24,
    image: "/images/fan2.jpg",
    gallery: ["/images/fan2.jpg", "/images/fan3.jpg"],
    highlights: [
      "3 adjustable speed modes",
      "Whisper-quiet 35 dB operation",
      "8-hour programmable timer",
      "Slim, space-saving tower design",
    ],
    featured: true,
  },
  {
    id: "e-002",
    slug: "nimbus-oscillating-cooler",
    name: "Nimbus Oscillating Cooler",
    description:
      "Wide-angle oscillating fan with cool-mist option for hot summer days.",
    longDescription:
      "The Nimbus Oscillating Cooler combines a powerful brushless motor with wide 90° oscillation to cool any room in minutes. The optional cool-mist feature adds gentle humidity on dry days, and the touch-panel controls make adjusting airflow effortless.",
    category: "electronics",
    brand: "AeroLux",
    price: 129.0,
    originalPrice: 159.0,
    rating: 4.6,
    reviewCount: 842,
    stock: 15,
    image: "/images/fan3.jpg",
    gallery: ["/images/fan3.jpg", "/images/fan2.jpg"],
    highlights: [
      "90° wide-angle oscillation",
      "Optional cool-mist humidifier",
      "Touch panel & remote control",
      "Energy-efficient brushless motor",
    ],
    featured: true,
  },
  {
    id: "s-001",
    slug: "glow-renewal-serum",
    name: "Glow Renewal Serum",
    description:
      "Lightweight brightening serum with vitamin C and hyaluronic acid.",
    longDescription:
      "Wake your skin up with the Glow Renewal Serum. This featherweight formula blends 10% vitamin C with hydrating hyaluronic acid and niacinamide to even skin tone, soften fine lines, and deliver a fresh, rested glow. Dermatologist-tested and suitable for daily use under SPF.",
    category: "skincare",
    brand: "Lumière",
    price: 34.0,
    originalPrice: 42.0,
    rating: 4.8,
    reviewCount: 2103,
    stock: 42,
    image: "/images/product1.png",
    gallery: ["/images/product1.png", "/images/product2.png"],
    highlights: [
      "10% stabilized vitamin C",
      "Hyaluronic acid + niacinamide",
      "Fragrance-free, vegan formula",
      "Dermatologist-tested",
    ],
    featured: true,
  },
  {
    id: "s-002",
    slug: "velvet-hydration-cream",
    name: "Velvet Hydration Cream",
    description:
      "Rich 48-hour moisturizer with squalane and ceramides for soft, calm skin.",
    longDescription:
      "The Velvet Hydration Cream is a cloud-soft moisturizer that locks in moisture for up to 48 hours. Squalane, ceramides, and shea butter work together to strengthen your skin barrier, while a silky finish leaves skin plump, calm, and ready for anything.",
    category: "skincare",
    brand: "Lumière",
    price: 46.0,
    rating: 4.9,
    reviewCount: 1567,
    stock: 31,
    image: "/images/product2.png",
    gallery: ["/images/product2.png", "/images/product1.png"],
    highlights: [
      "48-hour lasting hydration",
      "Squalane + ceramide complex",
      "Soothes dry, sensitive skin",
      "Non-comedogenic, cruelty-free",
    ],
    featured: true,
  },
];
