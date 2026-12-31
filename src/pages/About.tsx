import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { ClientsTrustSection } from "@/components/ClientsTrustSection";
import { CREVION_FAQS, ServicePageExtras } from "@/components/ServicePageExtras";
import { SERVICES_CATALOG } from "@/data/servicesCatalog";

const aboutFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CREVION_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const About = () => {
  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title="About Us | CrevionAds Software Development & Digital Marketing Agency in Kerala"
        description="CrevionAds is a technology, software development and digital marketing agency in Kerala, India. Head office at HiLITE Business Park, Calicut & studio in Valanchery, Malappuram."
        keywords="About CrevionAds, software development company Calicut, digital marketing agency Kerala, HiLITE Business Park Calicut"
        canonical="https://www.crevionads.com/about"
        schemaData={aboutFaqSchema}
      />
      <Navbar />

      <main className="pt-20 pb-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          {/* Hero / About Intro */}
          <section className="pt-8 pb-14 border-b border-zinc-100 max-w-4xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6A00FF] mb-3">
              About CrevionAds
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-[#111111] leading-[1.12] mb-6">
              Technology, Creativity &amp; Digital Growth Under One Roof<span className="text-[#6A00FF]">.</span>
            </h1>

            <div className="space-y-4 text-sm sm:text-base text-[#4B5563] leading-relaxed">
              <p>
                CrevionAds is a technology, software development and digital marketing agency in
                Kerala, India.
              </p>
              <p>
                With a focus on innovation, creativity and practical business solutions, we bring
                technology and marketing together under one roof. Our services cover everything
                from website development and custom software to search engine optimisation, online
                advertising, branding and business automation.
              </p>
              <p>
                We understand that every business has different goals and challenges. That&apos;s
                why we focus on understanding your requirements before developing solutions that
                support your business objectives.
              </p>
              <p>
                From the initial discussion to development, launch and ongoing support, our team
                works closely with clients to deliver reliable digital solutions.
              </p>
              <p>
                Our head office is located at HiLITE Business Park, Calicut, with an additional
                studio in Valanchery, Malappuram. We serve businesses across Kerala, India and
                international markets, including the GCC.
              </p>
            </div>
          </section>

          {/* Our Services Overview (with bullet points & links) */}
          <section className="py-14 border-b border-zinc-100">
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111] mb-8">
              Our Services<span className="text-[#6A00FF]">.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SERVICES_CATALOG.map((service, idx) => (
                <div
                  key={service.slug}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-5 hover:border-[#6A00FF]/40 transition-colors"
                >
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#6A00FF]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#111111]">
                      {service.title}
                    </h3>
                    {(service.introParagraphs || [service.desc]).map((p, pIdx) => (
                      <p key={pIdx} className="text-sm text-[#4B5563] leading-relaxed">
                        {p}
                      </p>
                    ))}

                    {service.bulletPoints && service.bulletPoints.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        {service.bulletPoints.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#374151]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#6A00FF] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#34236C] hover:text-[#6A00FF] transition-colors"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <ServicePageExtras />
        </div>

        <div className="mt-12">
          <ClientsTrustSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
