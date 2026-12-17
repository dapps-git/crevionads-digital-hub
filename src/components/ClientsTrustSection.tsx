import React from "react";

const logoModules = import.meta.glob("../clients/*.{webp,png,PNG,jpg,jpeg,svg}", {
  eager: true,
  query: "?url",
  import: "default",
});

const priorityOrder = [
  "connect-and-go",
  "mistora",
  "arcix-pharma",
  "01-sercher",
  "04-midway-mandi",
  "bmr-restaurant",
  "clearcargo",
  "02-jack-rider",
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
  return (
    <section className="py-12 md:py-16 bg-white border-b border-zinc-100 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <p className="text-center text-sm sm:text-base font-medium text-[#111111] tracking-tight mb-7">
          Trusted by brands worldwide:
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 w-full">
          {logos.map((logo) => {
            const lowerName = logo.filename.toLowerCase();
            const isWesternBakery = lowerName.includes("western");
            const isExtraLargePadded =
              lowerName.includes("connect-and-go") ||
              lowerName.includes("mistora") ||
              lowerName.includes("bmr-restaurant") ||
              lowerName.includes("arcix-pharma") ||
              lowerName.includes("aquapool") ||
              lowerName.includes("orange-child-development") ||
              lowerName.includes("tabir");
            const isLarge =
              lowerName.includes("srflames") ||
              lowerName.includes("mgm-group") ||
              lowerName.includes("04-midway-mandi");
            const cleanName = logo.filename
              .replace(/\.[^/.]+$/, "")
              .replace(/[-_]/g, " ");

            const sizeClass = isExtraLargePadded
              ? "max-h-20 sm:max-h-24 scale-[1.35]"
              : isLarge
                ? "max-h-14 sm:max-h-16 scale-125"
                : isWesternBakery
                  ? "max-h-14 sm:max-h-16 scale-110"
                  : "max-h-10 sm:max-h-12";

            return (
              <div
                key={logo.filename}
                className="h-24 sm:h-28 flex items-center justify-center p-3 sm:p-4 rounded-xl bg-white hover:bg-[#F8F5FF] transition-colors duration-200 overflow-hidden"
              >
                <img
                  src={logo.url}
                  alt={cleanName}
                  width={120}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className={`object-contain ${sizeClass}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
