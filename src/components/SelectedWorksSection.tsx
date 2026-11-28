import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export interface ShowcaseWork {
  id: string;
  name: string;
  image: string;
}

const showcaseWorks: ShowcaseWork[] = [
  { id: "sercher", name: "Sercher", image: "/works/sercher.jpg" },
  { id: "jack-rider", name: "Jack Rider Tours & Travels", image: "/works/jack-rider.jpg" },
  { id: "midway-mandi", name: "Midway Mandi Restaurant", image: "/works/midway-mandi.jpg" },
  { id: "logos-books", name: "LOGOS Books", image: "/works/logos-books.jpg" },
];

export const SelectedWorksSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id="work" className="bg-white py-20 md:py-24 font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B7280] mb-3">
              Selected Works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
              Apps and websites
              <br />
              we&apos;ve built<span className="text-[#6A00FF]">.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
              Recent mobile apps, websites and web platforms, each one designed, built and launched by our in-house team.
            </p>

            {/* Scroll / Swipe Controls */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll works left"
                className="w-11 h-11 rounded-full border border-zinc-200 hover:border-[#6A00FF] bg-white hover:bg-[#F5F2FF] text-[#111111] hover:text-[#6A00FF] flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll works right"
                className="w-11 h-11 rounded-full border border-zinc-200 hover:border-[#6A00FF] bg-white hover:bg-[#F5F2FF] text-[#111111] hover:text-[#6A00FF] flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll / Swipe Carousel aligned with Title */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
        {showcaseWorks.map((work, idx) => (
          <motion.div
            key={work.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="snap-start flex-shrink-0 w-[290px] sm:w-[330px] lg:w-[360px] h-[430px] sm:h-[470px] rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(0,0,0,0.14)] group"
          >
            <img
              src={work.image}
              alt={`${work.name} website mockup`}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
};
