import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { fetchBlogs } from "@/lib/api";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export const BlogSection = () => {
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  if (isLoading) {
    return (
      <div className="py-20 text-center text-[#6B7280] bg-white font-sans">
        <div className="inline-block w-7 h-7 border-4 border-[#34236C] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm">Loading insights...</p>
      </div>
    );
  }

  if (error || !blogs || blogs.length === 0) {
    return null;
  }

  return (
    <section id="blog" className="bg-white py-20 md:py-24 font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B7280] mb-3">
              Digital Insights
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
              Guides to planning, building
              <br />
              and growing brands<span className="text-[#6A00FF]">.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
              Practical advice on web development, SEO, marketing, design and launch growth.
            </p>

            {/* Swipe / Scroll Buttons */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll articles left"
                className="w-11 h-11 rounded-full border border-zinc-200 hover:border-[#34236C] bg-white hover:bg-[#F5F2FF] text-[#111111] hover:text-[#34236C] flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll articles right"
                className="w-11 h-11 rounded-full border border-zinc-200 hover:border-[#34236C] bg-white hover:bg-[#F5F2FF] text-[#111111] hover:text-[#34236C] flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Swipeable Cards aligned with Title */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar cursor-grab active:cursor-grabbing"
        >
        {blogs.map((blog: any, i: number) => (
          <motion.div
            key={blog._id || i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="snap-start flex-shrink-0 w-[82vw] sm:w-[340px] lg:w-[380px] group"
          >
            <Link to={`/blog/${blog.slug}`} className="block">
              {/* Thumbnail */}
              <div className="overflow-hidden rounded-[20px] aspect-[16/10] bg-zinc-100 mb-4 shadow-sm">
                <img
                  src={
                    blog.image ||
                    "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b"
                  }
                  alt={blog.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Title */}
              <h3 className="font-display text-base sm:text-lg font-semibold text-[#111111] group-hover:text-[#34236C] transition-colors duration-200 line-clamp-2 leading-snug mb-1.5">
                {blog.title}
              </h3>

              {/* Date */}
              <p className="text-xs text-[#6B7280] font-medium">
                {new Date(blog.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </Link>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
};
