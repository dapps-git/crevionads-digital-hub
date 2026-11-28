import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const logoModules = import.meta.glob("../clients/*.{png,PNG,jpg,jpeg,svg}", {
  eager: true,
  query: "?url",
  import: "default",
});

const priorityOrder = [
  "01-sercher",
  "02-jack-rider",
  "03-orient-energy",
  "04-midway-mandi",
  "06-logos-books",
];

const logos = Object.entries(logoModules)
  .map(([path, mod]: [string, any]) => {
    const filename = path.split("/").pop() || "";
    const url = mod.default || mod;
    return { filename, url };
  })
  .filter((item) => {
    const name = item.filename.toLowerCase();
    return (
      !name.includes("copy") &&
      !name.includes("image.png") &&
      !name.includes("cars.png") &&
      !name.includes("img_6265")
    );
  })
  .sort((a, b) => {
    const aIdx = priorityOrder.findIndex((p) => a.filename.toLowerCase().includes(p));
    const bIdx = priorityOrder.findIndex((p) => b.filename.toLowerCase().includes(p));
    if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
    if (aIdx !== -1) return -1;
    if (bIdx !== -1) return 1;
    return a.filename.localeCompare(b.filename);
  });

export const ClientsTrustSection = () => {
  const [showAll, setShowAll] = useState(false);
  const initialCount = 18; // 3 full rows of 6 on desktop, 6 full rows of 3 on mobile
  const visibleLogos = showAll ? logos : logos.slice(0, initialCount);

  return (
    <section className="py-16 md:py-24 bg-white font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Centered Header */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-sm sm:text-base font-medium text-[#111111] tracking-tight mb-10"
        >
          Trusted by brands worldwide:
        </motion.p>

        {/* Clean Bordered Logo Grid (3 in a row on mobile/tablet, 6 on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 lg:grid-cols-6 border-t border-l border-zinc-200 max-w-5xl mx-auto"
        >
          {visibleLogos.map((logo) => {
            const isAquaPool = logo.filename.toLowerCase().includes("aquapool");
            const isWesternBakery = logo.filename.toLowerCase().includes("western");
            const cleanName = logo.filename
              .replace(/\.[^/.]+$/, "")
              .replace(/[-_]/g, " ");

            return (
              <div
                key={logo.filename}
                className="border-r border-b border-zinc-200 h-24 sm:h-28 flex items-center justify-center p-4 sm:p-6 bg-white hover:bg-[#F8F5FF] transition-colors duration-300"
              >
                <img
                  src={logo.url}
                  alt={cleanName}
                  loading="lazy"
                  className={`object-contain transition-transform duration-300 hover:scale-105 ${
                    isAquaPool
                      ? "max-h-16 sm:max-h-20 scale-125"
                      : isWesternBakery
                        ? "max-h-14 sm:max-h-16 scale-110"
                        : "max-h-10 sm:max-h-12"
                  }`}
                />
              </div>
            );
          })}
        </motion.div>

        {/* Show All Logos Button (->) */}
        {logos.length > initialCount && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#34236C] hover:text-[#6A00FF] transition-colors duration-200 group"
            >
              <span>{showAll ? "Show fewer brands" : `View all ${logos.length} brands`}</span>
              <ArrowRight
                className={`w-4 h-4 transition-transform duration-300 ${
                  showAll ? "-rotate-90" : "group-hover:translate-x-1"
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
