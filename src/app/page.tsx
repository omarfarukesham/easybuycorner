import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import HeroSection from "@/components/home/HeroSection";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import FeaturesStrip from "@/components/home/FeaturesStrip";
import Newsletter from "@/components/home/Newsletter";
import ProductGrid from "@/components/product/ProductGrid";
import { getFeaturedProducts } from "@/services/product.service";

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div className="space-y-16 py-6 sm:py-8 lg:space-y-24">
      <Container>
        <HeroSection />
      </Container>

      <Container>
        <FeaturesStrip />
      </Container>

      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Shop by collection"
          title="Three categories, endless essentials"
          description="From a breezy summer evening to a radiant morning routine — we've got you covered."
        />
        <CategoryShowcase />
      </Container>

      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Bestsellers"
          title="Featured products"
          description="Top-rated picks our customers love most."
          action={{ label: "View all", href: "/products" }}
        />
        <ProductGrid products={featured} />
      </Container>

      <Container>
        <Newsletter />
      </Container>
    </div>
  );
}
