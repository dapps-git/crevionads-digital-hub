import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";

const Services = () => {
  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title="Our Services | Digital Marketing, Web, Software, Branding, Video & AI | CrevionAds"
        description="Explore CrevionAds core services: Digital Marketing, Website Development, Software Development, Branding & Creative Design, Video Production, and AI & Automation."
        keywords="Digital Marketing Kerala, Website Development, Software Development, Branding, Video Production, AI Automation"
        canonical="https://www.crevionads.com/services"
      />
      <Navbar />

      <main className="pt-16">
        <ServicesShowcaseSection />
      </main>

      <Footer />
    </div>
  );
};

export default Services;

