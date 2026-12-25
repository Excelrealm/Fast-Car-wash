import { Hero } from "@/components/Hero";
import { PricingSection } from "@/components/PricingSection";
import { ChecksSection } from "@/components/ChecksSection";
import { AccessoriesSection } from "@/components/AccessoriesSection";
import { TestimonialsSection, type Testimonial } from "@/components/TestimonialsSection";
import { CarSalesSection } from "@/components/CarSalesSection";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

async function getApprovedTestimonials(): Promise<Testimonial[]> {
  try {
    const admin = createSupabaseAdminClient();
    const { data } = await admin
      .from("testimonials")
      .select("id, name, location, vehicle, rating, message, source, featured, created_at")
      .eq("approved", true)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(6);

    return (data ?? []) as Testimonial[];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const testimonials = await getApprovedTestimonials();

  return (
    <>
      <Hero />
      <PricingSection />
      <TestimonialsSection initialTestimonials={testimonials} />
      <ChecksSection />
      <AccessoriesSection />
      <CarSalesSection />
    </>
  );
}
