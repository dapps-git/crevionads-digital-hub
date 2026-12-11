import React, { Suspense, lazy } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { YearsStatSection } from "@/components/YearsStatSection";
import { SEO } from "@/components/SEO";

const SelectedWorksSection = lazy(() =>
  import("@/components/SelectedWorksSection").then((m) => ({
    default: m.SelectedWorksSection,
  }))
);
const ClientsTrustSection = lazy(() =>
  import("@/components/ClientsTrustSection").then((m) => ({
    default: m.ClientsTrustSection,
  }))
);
const ServicesShowcaseSection = lazy(() =>
  import("@/components/ServicesShowcaseSection").then((m) => ({
    default: m.ServicesShowcaseSection,
  }))
);
const BlogSection = lazy(() =>
  import("@/components/BlogSection").then((m) => ({ default: m.BlogSection }))
);
const TestimonialsSection = lazy(() =>
  import("@/components/TestimonialsSection").then((m) => ({
    default: m.TestimonialsSection,
  }))
);
const Footer = lazy(() =>
  import("@/components/Footer").then((m) => ({ default: m.Footer }))
);

const Index = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <SEO
        title="Leading Web & AI Development Agency in Kerala, India | CrevionAds"
        description="CrevionAds is the premier digital marketing, AI app development, and Web Design agency mainly focusing in India, Kerala. We build performance-driven solutions."
        canonical="https://www.crevionads.com/"
      />
      <Navbar />
      <HeroSection />
      <YearsStatSection />
      <Suspense fallback={null}>
        <SelectedWorksSection />
        <ClientsTrustSection />
        <ServicesShowcaseSection />
        <BlogSection />
        <TestimonialsSection />
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
