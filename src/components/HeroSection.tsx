import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface HeroSlide {
  id: string;
  lines: string[];
  items: string[];
}

const heroSlides: HeroSlide[] = [
  {
    id: "main",
    lines: ["We design", "Develop", "Deliver"],
    items: [
      "UI/UX design",
      "App development",
      "Websites",
      "SEO & Marketing",
      "Graphic Design",
    ],
  },
  {
    id: "web-dev",
    lines: ["Web", "Development"],
    items: ["Static", "Dynamic", "ERP", "E-Commerce"],
  },
  {
    id: "seo",
    lines: ["SEO", "Management"],
    items: ["Technical SEO", "On-Page", "Local SEO", "Search Growth"],
  },
  {
    id: "graphic-design",
    lines: ["Graphic", "Designing"],
    items: ["Branding", "Logo Design", "Social Media", "Print & Packaging"],
  },
  {
    id: "ui-ux",
    lines: ["UI / UX", "Design"],
    items: ["Wireframing", "Prototyping", "Web & App UI", "Design Systems"],
  },
];

export const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeIndex];

  return (
    <section
      id="home"
      className="bg-white pt-16 pb-10 px-4 sm:px-6 lg:px-8 font-sans"
    >
      <div className="max-w-[1440px] mx-auto">
        <div
          className="relative min-h-[78vh] md:min-h-[82vh] rounded-[28px] md:rounded-[36px] overflow-hidden flex flex-col items-center justify-center text-center px-6 py-20"
          style={{
            background:
              "radial-gradient(circle at 16% 42%, rgba(145, 75, 255, 0.52) 0%, rgba(145, 75, 255, 0) 56%), radial-gradient(circle at 86% 74%, rgba(255, 224, 0, 0.46) 0%, rgba(255, 224, 0, 0) 54%), radial-gradient(circle at 55% 14%, rgba(106, 0, 255, 0.24) 0%, rgba(106, 0, 255, 0) 50%), linear-gradient(135deg, #F2E8FF 0%, #FFFFFF 50%, #FFFBEB 100%)",
          }}
        >
          {/* Slide Content */}
          <div className="relative w-full flex items-center justify-center min-h-[300px] sm:min-h-[340px]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, x: 48 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -48 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center w-full"
              >
                {/* Headline */}
                <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem] font-medium tracking-[-0.035em] text-[#111111] leading-[1.06] mb-10">
                  {currentSlide.lines.map((line, i) => (
                    <span key={line} className="block">
                      {line}
                      {i < currentSlide.lines.length - 1 ? null : null}
                    </span>
                  ))}
                </h1>

                {/* Service Labels (Plain Text, No Button Format) */}
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 max-w-2xl">
                  {currentSlide.items.map((item) => (
                    <a
                      key={item}
                      href="#services"
                      className="text-xs sm:text-sm font-semibold text-[#34236C]/85 hover:text-[#34236C] tracking-wide transition-colors duration-200"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
