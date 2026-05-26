import { Hero } from "@/components/home/hero";
import { TrustBand } from "@/components/home/trust-band";
import { Problem } from "@/components/home/problem";
import { HowItWorks } from "@/components/home/how-it-works";
import { ServicesPreview } from "@/components/home/services-preview";
import { NriBand } from "@/components/home/nri-band";
import { PricingPreview } from "@/components/home/pricing-preview";
import { Testimonials } from "@/components/home/testimonials";
import { CitiesPreview } from "@/components/home/cities-preview";
import { FaqPreview } from "@/components/home/faq-preview";
import { CtaBand } from "@/components/home/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBand />
      <Problem />
      <HowItWorks />
      <ServicesPreview />
      <NriBand />
      <PricingPreview />
      <Testimonials />
      <CitiesPreview />
      <FaqPreview />
      <CtaBand />
    </>
  );
}
