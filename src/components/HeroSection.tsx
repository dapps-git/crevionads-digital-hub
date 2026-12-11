import { useEffect, useRef, useState } from "react";

interface HeroSlide {
  id: string;
  lines: string[];
  items: string[];
  gradient: string;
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
    gradient:
      "radial-gradient(circle at 16% 42%, rgba(145, 75, 255, 0.52) 0%, rgba(145, 75, 255, 0) 56%), radial-gradient(circle at 86% 74%, rgba(255, 224, 0, 0.46) 0%, rgba(255, 224, 0, 0) 54%), radial-gradient(circle at 55% 14%, rgba(106, 0, 255, 0.24) 0%, rgba(106, 0, 255, 0) 50%), linear-gradient(135deg, #F2E8FF 0%, #FFFFFF 50%, #FFFBEB 100%)",
  },
  {
    id: "web-dev",
    lines: ["Web", "Development"],
    items: ["Static", "Dynamic", "ERP", "E-Commerce"],
    gradient:
      "radial-gradient(circle at 20% 35%, rgba(145, 75, 255, 0.50) 0%, rgba(145, 75, 255, 0) 56%), radial-gradient(circle at 82% 68%, rgba(255, 224, 0, 0.44) 0%, rgba(255, 224, 0, 0) 54%), linear-gradient(135deg, #EFE5FF 0%, #FFFFFF 52%, #FFF9D6 100%)",
  },
  {
    id: "seo",
    lines: ["SEO", "Management"],
    items: ["Technical SEO", "On-Page", "Local SEO", "Search Growth"],
    gradient:
      "radial-gradient(circle at 18% 50%, rgba(145, 75, 255, 0.48) 0%, rgba(145, 75, 255, 0) 55%), radial-gradient(circle at 84% 62%, rgba(255, 224, 0, 0.48) 0%, rgba(255, 224, 0, 0) 55%), linear-gradient(135deg, #F3EAFF 0%, #FFFFFF 48%, #FFF8CC 100%)",
  },
  {
    id: "graphic-design",
    lines: ["Graphic", "Designing"],
    items: ["Branding", "Logo Design", "Social Media", "Print & Packaging"],
    gradient:
      "radial-gradient(circle at 22% 40%, rgba(145, 75, 255, 0.50) 0%, rgba(145, 75, 255, 0) 56%), radial-gradient(circle at 80% 72%, rgba(255, 224, 0, 0.45) 0%, rgba(255, 224, 0, 0) 54%), linear-gradient(135deg, #F0E6FF 0%, #FFFFFF 50%, #FFFAD9 100%)",
  },
  {
    id: "ui-ux",
    lines: ["UI / UX", "Design"],
    items: ["Wireframing", "Prototyping", "Web & App UI", "Design Systems"],
    gradient:
      "radial-gradient(circle at 16% 45%, rgba(145, 75, 255, 0.52) 0%, rgba(145, 75, 255, 0) 56%), radial-gradient(circle at 85% 70%, rgba(255, 224, 0, 0.46) 0%, rgba(255, 224, 0, 0) 54%), linear-gradient(135deg, #F2E8FF 0%, #FFFFFF 50%, #FFFBEB 100%)",
  },
];

const heroStats = [
  { value: "3+", label: "Years of Experience" },
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Brands Scaled" },
];

export const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          setActiveIndex((prev) => (prev + 1) % heroSlides.length);
        } else {
          setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
        }
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  return (
    <section
      id="home"
      className="bg-white pt-16 pb-8 border-b border-zinc-100 px-4 sm:px-6 lg:px-8 font-sans"
    >
      <div className="max-w-[1440px] mx-auto">
        <div
          className="relative h-[560px] sm:h-[620px] lg:h-[660px] rounded-[28px] md:rounded-[36px] overflow-hidden flex flex-col justify-between"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Horizontal Page-by-Page Slide Track */}
          <div
            className="flex flex-1 w-full transition-transform duration-700 ease-out will-change-transform"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {heroSlides.map((slide, idx) => {
              const HeadingTag = idx === 0 ? "h1" : "h2";
              return (
                <div
                  key={slide.id}
                  className="w-full shrink-0 flex flex-col items-center justify-between text-center px-6 pt-16 sm:pt-20 pb-8 sm:pb-12 h-[560px] sm:h-[620px] lg:h-[660px]"
                  style={{ background: slide.gradient }}
                >
                  <div className="flex-1 flex flex-col items-center justify-center w-full min-h-[260px] sm:min-h-[300px]">
                    <HeadingTag className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-bold tracking-[-0.035em] text-[#111111] leading-[1.06] mb-8">
                      {slide.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </HeadingTag>

                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 max-w-2xl">
                      {slide.items.map((item) => (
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
