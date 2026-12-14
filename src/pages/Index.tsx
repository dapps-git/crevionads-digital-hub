import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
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
const HiringSection = lazy(() =>
  import("@/components/HiringSection").then((m) => ({ default: m.HiringSection }))
);
const TestimonialsSection = lazy(() =>
  import("@/components/TestimonialsSection").then((m) => ({
    default: m.TestimonialsSection,
  }))
);
const Footer = lazy(() =>
  import("@/components/Footer").then((m) => ({ default: m.Footer }))
);

interface DeferredSectionProps {
  id?: string;
  minHeight?: string;
  children: React.ReactNode;
}

const DeferredSection = ({ id, minHeight = "240px", children }: DeferredSectionProps) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (visible) {
    return <Suspense fallback={null}>{children}</Suspense>;
  }

  return <div ref={ref} id={id} style={{ minHeight }} aria-hidden="true" />;
};

const Index = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <SEO
        title="Leading Web & AI Development Agency in Kerala, India | CrevionAds"
        description="CrevionAds is the premier digital marketing, AI app development, and Web Design agency mainly focusing in India, Kerala. We build performance-driven solutions."
        canonical="https://www.crevionads.com/"
      />
      <Navbar />
      <main>
        <HeroSection />
        <YearsStatSection />
        <Suspense fallback={null}>
          <SelectedWorksSection />
        </Suspense>
        <DeferredSection minHeight="320px">
          <ClientsTrustSection />
        </DeferredSection>
        <DeferredSection id="services" minHeight="360px">
          <ServicesShowcaseSection />
        </DeferredSection>
        <DeferredSection id="blog" minHeight="360px">
          <BlogSection />
        </DeferredSection>
        <DeferredSection id="careers" minHeight="200px">
          <HiringSection />
        </DeferredSection>
        <DeferredSection id="testimonials" minHeight="320px">
          <TestimonialsSection />
        </DeferredSection>
      </main>
      <DeferredSection id="contact" minHeight="360px">
        <Footer />
      </DeferredSection>
    </div>
  );
};

export default Index;
