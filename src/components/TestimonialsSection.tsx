import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTestimonials } from "@/lib/api";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  image?: string;
  rating: number;
}

const PLACEHOLDER_TESTIMONIALS: Testimonial[] = [
  {
    _id: "p1",
    name: "Arjun Menon",
    role: "CEO",
    company: "NovaTech Solutions",
    quote:
      "CrevionAds transformed our digital presence completely. Their AI-driven campaigns delivered 3x more leads within the first month. The team is brilliant and always ahead of the curve.",
    rating: 5,
  },
  {
    _id: "p2",
    name: "Priya Nair",
    role: "Marketing Director",
    company: "BloomRetail",
    quote:
      "Working with CrevionAds was a game-changer. Their branding strategy gave us a fresh identity that resonates perfectly with our audience. Results speak for themselves.",
    rating: 5,
  },
  {
    _id: "p3",
    name: "Rahul Krishnan",
    role: "Founder",
    company: "StartupForge",
    quote:
      "Exceptional work on our web platform. The team understood our vision from day one and delivered a product that exceeded every expectation. Highly recommend!",
    rating: 5,
  },
  {
    _id: "p4",
    name: "Sneha George",
    role: "Head of Growth",
    company: "EduConnect",
    quote:
      "The SEO and content strategy from CrevionAds took us from page 5 to page 1 on Google in just 8 weeks. Their approach is methodical, data-driven, and incredibly effective.",
    rating: 5,
  },
  {
    _id: "p5",
    name: "Arun Thomas",
    role: "CTO",
    company: "FinEdge",
    quote:
      "Their app development team built our fintech solution with precision and care. Security, performance, and UX — they nailed all three. Outstanding technical depth.",
    rating: 5,
  },
  {
    _id: "p6",
    name: "Divya Pillai",
    role: "Brand Manager",
    company: "SilkRoute Fashion",
    quote:
      "CrevionAds crafted a visual identity for us that's both timeless and modern. Their creative team truly understands brand storytelling at its finest.",
    rating: 5,
  },
];

const AvatarInitials = ({ name }: { name: string }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="w-11 h-11 rounded-full bg-[#34236C] text-white font-display font-semibold text-sm flex items-center justify-center flex-shrink-0">
      {initials}
    </div>
  );
};

export const TestimonialsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const { data: apiTestimonials } = useQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
  });

  const testimonials: Testimonial[] =
    apiTestimonials && apiTestimonials.length > 0
      ? apiTestimonials
      : PLACEHOLDER_TESTIMONIALS;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="testimonials"
      className="bg-[#F8F6FF] py-20 md:py-24 font-sans overflow-hidden border-t border-zinc-100"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B7280] mb-3">
              Client Reviews
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
              Trusted by founders and
              <br />
              growing brands<span className="text-[#6A00FF]">.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
              Real feedback from businesses we&apos;ve helped launch, design, and scale.
            </p>

            {/* Swipe / Scroll Controls */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll reviews left"
                className="w-11 h-11 rounded-full border border-zinc-200 hover:border-[#34236C] bg-white hover:bg-[#F5F2FF] text-[#111111] hover:text-[#34236C] flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll reviews right"
                className="w-11 h-11 rounded-full border border-zinc-200 hover:border-[#34236C] bg-white hover:bg-[#F5F2FF] text-[#111111] hover:text-[#34236C] flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Swipeable Review Cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar cursor-grab active:cursor-grabbing"
        >
          {testimonials.map((item, idx) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="snap-start flex-shrink-0 w-[85vw] sm:w-[360px] lg:w-[400px] bg-white rounded-[24px] p-7 border border-zinc-200/80 shadow-[0_8px_28px_-12px_rgba(52,35,108,0.10)] flex flex-col justify-between"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#FFD500] text-[#FFD500]"
                    />
                  ))}
                </div>

                {/* Quote (5 lines default + Read more ->) */}
                <div className="mb-7">
                  <p
                    className={`text-sm sm:text-[15px] text-[#374151] leading-relaxed ${
                      expandedIds[item._id] ? "" : "line-clamp-5"
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  {item.quote.length > 170 && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(item._id)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#34236C] hover:text-[#6A00FF] transition-colors"
                    >
                      <span>{expandedIds[item._id] ? "Show less" : "Read more"}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          expandedIds[item._id] ? "-rotate-90" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-zinc-100">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <AvatarInitials name={item.name} />
                )}
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-semibold text-[#111111] truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] truncate">
                    {item.role}
                    {item.company ? `, ${item.company}` : ""}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
