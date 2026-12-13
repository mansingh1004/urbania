import { ContactSection } from "@/components/ContactSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { FAQ } from "@/components/FAQ";
import { FleetSection } from "@/components/FleetSection";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { RoutesSection } from "@/components/RoutesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { Testimonials } from "@/components/Testimonials";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { faqs } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FleetSection />
      <WhyChooseUs />
      <ServicesSection />
      <DestinationsSection />
      <RoutesSection />
      <GallerySection />
      <Testimonials />
      <FAQ items={faqs} />
      <ContactSection />
    </>
  );
}
