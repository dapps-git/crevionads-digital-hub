import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { YearsStatSection } from "@/components/YearsStatSection";
import { ClientsTrustSection } from "@/components/ClientsTrustSection";

const About = () => {
  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title="About Us | CrevionAds Digital & AI Agency in Kerala"
        description="Learn about CrevionAds — our journey, 500+ projects delivered, global clients, and offices in Calicut (HiLITE Business Park) and Valanchery, Kerala."
        keywords="About CrevionAds, digital agency Calicut, branding agency Kerala, HiLITE Business Park agency"
        canonical="https://www.crevionads.com/about"
      />
      <Navbar />

      <main className="pt-20">
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-8 pb-4">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6A00FF] mb-3">
            About CrevionAds
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-[#111111] leading-[1.12] max-w-3xl">
            Designing brands, software &amp; growth systems that scale<span className="text-[#6A00FF]">.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] mt-4 max-w-2xl leading-relaxed">
            From our Head Office at HiLITE Business Park, Calicut and our Valanchery studio,
            CrevionAds partners with ambitious businesses across India and the Middle East to
            deliver high-converting websites, custom software, branding, video production, and AI automation.
          </p>
        </section>

        <YearsStatSection />
        <ClientsTrustSection />
      </main>

      <Footer />
    </div>
  );
};

export default About;

