import { Hero } from "@/components/Hero";
import { PricingSection } from "@/components/PricingSection";
import { ChecksSection } from "@/components/ChecksSection";
import { AccessoriesSection } from "@/components/AccessoriesSection";
import { CarSalesSection } from "@/components/CarSalesSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PricingSection />
      <ChecksSection />
      <AccessoriesSection />
      <CarSalesSection />
    </>
  );
}
