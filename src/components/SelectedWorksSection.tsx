import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface ShowcaseWork {
  id: string;
  name: string;
  image: string;
}

const showcaseWorks: ShowcaseWork[] = [
  { id: "sercher", name: "Sercher", image: "/works/sercher.webp" },
  { id: "jack-rider", name: "Jack Rider Tours & Travels", image: "/works/jack-rider.webp" },
  { id: "midway-mandi", name: "Midway Mandi Restaurant", image: "/works/midway-mandi.webp" },
  { id: "logos-books", name: "LOGOS Books", image: "/works/logos-books.webp" },
  { id: "food-menu", name: "Digital Food Menu App", image: "/works/food-menu.webp" },
  { id: "milemakers", name: "MileMakers Travel", image: "/works/milemakers.webp" },
  { id: "jack-rider-mobile", name: "Jack Rider Mobile Experience", image: "/works/jack-rider-mobile.webp" },
  { id: "jack-rider-web", name: "Jack Rider Tours Website", image: "/works/jack-rider-web.webp" },
  { id: "sunbird-power", name: "Sunbird Power Solutions", image: "/works/sunbird-power.webp" },
];

export const SelectedWorksSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 380;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id="work" className="bg-white py-12 md:py-16 border-b border-zinc-100 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
        <div className="relative flex flex-col items-center justify-center text-center mb-7">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Our Projects<span className="text-[#6A00FF]">.</span>
          </h2>

          {/* Scroll / Swipe Controls */}
          <div className="mt-3 md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll works left"
              className="p-1.5 text-[#111111]/70 hover:text-[#6A00FF] transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll works right"
              className="p-1.5 text-[#111111]/70 hover:text-[#6A00FF] transition-colors duration-200"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll / Swipe Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory touch-pan-x pb-4 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {showcaseWorks.map((work) => (
            <div
              key={work.id}
              className="snap-start snap-always flex-shrink-0 w-[290px] sm:w-[330px] lg:w-[360px] h-[430px] sm:h-[470px] rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(0,0,0,0.14)]"
            >
              <img
                src={work.image}
                alt={`${work.name} website mockup`}
                width={360}
                height={470}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover object-center select-none"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
