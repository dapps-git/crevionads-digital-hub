import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const WHY_CHOOSE = [
  {
    title: "Complete Digital Solutions Under One Roof",
    desc: "From software development and website creation to digital marketing and branding, we bring multiple digital services together.",
  },
  {
    title: "Business-Focused Approach",
    desc: "We understand your business requirements and develop solutions that match your goals and operational needs.",
  },
  {
    title: "Technology & Creativity",
    desc: "We combine technical development, creative thinking and marketing strategies to deliver complete digital experiences.",
  },
  {
    title: "SEO-Friendly Development",
    desc: "We consider search engine visibility, website structure, performance and user experience when developing websites.",
  },
  {
    title: "Dedicated Project Support",
    desc: "We maintain communication throughout the project, from initial planning to development and delivery.",
  },
  {
    title: "Solutions for Different Industries",
    desc: "We work with businesses across different sectors, understanding their individual requirements and digital challenges.",
  },
];

const APPROACH_STEPS = [
  {
    num: "01",
    title: "Understand",
    desc: "We begin by understanding your business, requirements, challenges and objectives.",
  },
  {
    num: "02",
    title: "Plan",
    desc: "We prepare a suitable strategy, project structure and development approach.",
  },
  {
    num: "03",
    title: "Design",
    desc: "Our team develops creative concepts, user interfaces and digital experiences based on the project requirements.",
  },
  {
    num: "04",
    title: "Develop",
    desc: "We turn the approved ideas into functional websites, software and digital solutions.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "We complete the required testing and prepare the solution for launch.",
  },
  {
    num: "06",
    title: "Support & Improve",
    desc: "We provide ongoing assistance and help identify opportunities for further improvement.",
  },
];

const INDUSTRIES = [
  "Education and Training",
  "Healthcare and Wellness",
  "Retail and Ecommerce",
  "Travel and Tourism",
  "Manufacturing and Industrial Businesses",
  "Real Estate",
  "Professional Services",
  "IT and Technology",
  "Hospitality",
  "Solar and Renewable Energy",
];

export const CREVION_FAQS = [
  {
    q: "1. What is CrevionAds?",
    a: "CrevionAds is a software development and digital marketing company in Kerala providing custom software, website development, branding, SEO, online advertising and AI automation services.",
  },
  {
    q: "2. Where is CrevionAds located?",
    a: "CrevionAds has its head office at HiLITE Business Park, Calicut, Kerala, and an additional studio in Valanchery, Malappuram.",
  },
  {
    q: "3. What services does CrevionAds offer?",
    a: "We offer custom software development, ERP and CRM development, website development, ecommerce solutions, SEO, Google Ads, Meta Ads, social media marketing, branding, AI automation and mobile app development.",
  },
  {
    q: "4. Does CrevionAds provide custom software development?",
    a: "Yes. We develop customised business software, ERP systems, CRM platforms, inventory management systems and workflow automation solutions based on business requirements.",
  },
  {
    q: "5. Does CrevionAds develop ecommerce websites?",
    a: "Yes. We develop ecommerce websites using platforms such as WordPress, WooCommerce and Shopify, along with custom ecommerce solutions.",
  },
  {
    q: "6. Does CrevionAds provide SEO services in Calicut?",
    a: "Yes. We provide SEO services including technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO and content optimisation.",
  },
  {
    q: "7. Does CrevionAds provide digital marketing services in Kerala?",
    a: "Yes. Our digital marketing services include Google Ads, Meta Ads, SEO, social media marketing, lead generation and local business promotion.",
  },
  {
    q: "8. Does CrevionAds work with international clients?",
    a: "Yes. We work with businesses across India and GCC markets, providing software development, website development and digital marketing solutions.",
  },
  {
    q: "9. Can CrevionAds develop ERP and CRM software?",
    a: "Yes. We develop business-specific ERP and CRM systems to help organisations manage operations, customer relationships and business workflows.",
  },
  {
    q: "10. How can I contact CrevionAds?",
    a: "You can contact our team through our official website, www.crevionads.com, or email us at info@crevionads.com to discuss your project requirements.",
  },
];

export const ServicePageExtras = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-16 pt-14">
      {/* Why Choose CrevionAds */}
      <section className="border-t border-zinc-100 pt-14">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111] mb-8">
          Why Choose CrevionAds<span className="text-[#6A00FF]">?</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-200/80 bg-[#F8F6FF]/50 p-6 space-y-2"
            >
              <h3 className="font-display text-lg font-semibold text-[#111111]">
                {item.title}
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-t border-zinc-100 pt-14">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111] mb-8">
          Our Approach<span className="text-[#6A00FF]">.</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-zinc-200/80 bg-white p-6 space-y-2"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-[#6A00FF]">
                {step.num}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#111111]">
                {step.title}
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="border-t border-zinc-100 pt-14">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111] mb-3">
          Industries We Serve<span className="text-[#6A00FF]">.</span>
        </h2>
        <p className="text-sm sm:text-base text-[#4B5563] mb-6 max-w-2xl">
          CrevionAds works with businesses from different industries, providing technology and
          digital marketing solutions based on their requirements.
        </p>
        <div className="flex flex-wrap gap-2.5">
          {INDUSTRIES.map((industry) => (
            <span
              key={industry}
              className="px-4 py-2 rounded-full bg-[#F5F2FF] border border-[#34236C]/15 text-xs sm:text-sm font-medium text-[#34236C]"
            >
              {industry}
            </span>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-t border-zinc-100 pt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-zinc-200/80 bg-[#F8F6FF]/60 p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#111111]">
            Our Vision
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            To become a trusted technology and digital growth partner for businesses by
            delivering innovative software, creative digital experiences and effective
            marketing solutions.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/80 bg-[#F8F6FF]/60 p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#111111]">
            Our Mission
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            Our mission is to help businesses grow through accessible technology, creative
            thinking and result-oriented digital strategies. We aim to build meaningful
            partnerships by understanding business challenges and delivering solutions that
            create long-term value.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-zinc-100 pt-14">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111] mb-8">
          Frequently Asked Questions About CrevionAds
        </h2>
        <div className="divide-y divide-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden bg-white">
          {CREVION_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8F6FF]/60 transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#111111]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#34236C] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#4B5563] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-[24px] bg-[#34236C] text-white p-8 sm:p-10 lg:p-12 space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
          Let&apos;s Build Something That Moves Your Business Forward.
        </h2>
        <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
          Looking for a software development company in Calicut or a digital marketing agency
          in Kerala? Whether you need a professional website, custom business software, an
          ecommerce platform, SEO or a complete digital marketing strategy, CrevionAds can
          help you plan and develop the right solution.
        </p>
        <p className="text-xs sm:text-sm italic text-[#FFD500]">
          CrevionAds – Technology, Creativity &amp; Digital Growth Under One Roof.
        </p>
        <div className="pt-2">
          <a
            href="https://wa.me/918113908262"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFD500] hover:bg-white text-[#111111] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Discuss Your Project
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};

