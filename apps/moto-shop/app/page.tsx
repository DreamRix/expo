import Hero from "@/components/Hero";
import VehicleSelector from "@/components/VehicleSelector";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import ServicesSection from "@/components/ServicesSection";
import BihrBanner from "@/components/BihrBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <VehicleSelector />
      <CategoryGrid />
      <FeaturedProducts />
      <ServicesSection />
      <BihrBanner />
    </>
  );
}
