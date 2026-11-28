import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { YearsStatSection } from "@/components/YearsStatSection";
import { SelectedWorksSection } from "@/components/SelectedWorksSection";
import { ClientsTrustSection } from "@/components/ClientsTrustSection";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";
import { BlogSection } from "@/components/BlogSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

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
      <SelectedWorksSection />
      <ClientsTrustSection />
      <ServicesShowcaseSection />
      <BlogSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default Index;
