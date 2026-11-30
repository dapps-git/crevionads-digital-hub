import { useEffect, useState } from "react";

interface HeroSlide {
  id: string;
  lines: string[];
  items: string[];
}

const heroSlides: HeroSlide[] = [
  {
    id: "main",
    lines: ["We are", "here for"],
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

const heroStats = [
  { value: "3+", label: "Years of Experience" },
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Brands Scaled" },
];

export const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % heroSlides.length);
        setFading(false);
      }, 350);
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
          className="relative min-h-[78vh] md:min-h-[82vh] rounded-[28px] md:rounded-[36px] overflow-hidden flex flex-col items-center justify-between text-center px-6 pt-20 pb-12 sm:pb-14"
          style={{
            background:
              "radial-gradient(circle at 16% 42%, rgba(145, 75, 255, 0.52) 0%, rgba(145, 75, 255, 0) 56%), radial-gradient(circle at 86% 74%, rgba(255, 224, 0, 0.46) 0%, rgba(255, 224, 0, 0) 54%), radial-gradient(circle at 55% 14%, rgba(106, 0, 255, 0.24) 0%, rgba(106, 0, 255, 0) 50%), linear-gradient(135deg, #F2E8FF 0%, #FFFFFF 50%, #FFFBEB 100%)",
          }}
        >
          {/* Slide Content (zero-JS-blocking LCP) */}
          <div className="relative w-full flex-1 flex items-center justify-center min-h-[260px] sm:min-h-[300px]">
            <div
              className={`flex flex-col items-center justify-center w-full transition-all duration-500 ease-out ${
                fading ? "opacity-0 -translate-x-4" : "opacity-100 translate-x-0"
              }`}
            >
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-bold tracking-[-0.035em] text-[#111111] leading-[1.06] mb-8">
                {currentSlide.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>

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
            </div>
          </div>

          {/* Hero Stats Row */}
          <div className="w-full max-w-3xl mx-auto pt-8 mt-6 border-t border-[#34236C]/10 grid grid-cols-3 gap-4 sm:gap-10">
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#34236C] mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-[11px] md:text-xs font-medium text-[#111111]/70 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
