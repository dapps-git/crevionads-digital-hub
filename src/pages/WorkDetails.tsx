import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { fetchWorkById } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Skeleton } from "@/components/ui/skeleton";
import crevionLogo from "@/assets/crevion_ads_logo.webp";

const WorkDetails = () => {
  const { workId } = useParams();
  const navigate = useNavigate();
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { data: work, isLoading, error } = useQuery({
    queryKey: ["work", workId],
    queryFn: () => fetchWorkById(workId as string),
    enabled: !!workId,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setLightboxIndex(null);
  }, [workId]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
        <Navbar />
        <main className="relative pt-20 pb-16 overflow-hidden">
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 lg:px-10">
            <div className="mb-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="inline-flex items-center p-1.5 text-[#6B7280] hover:text-[#111111] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 border border-zinc-200/80 bg-white overflow-hidden items-stretch">
              <Skeleton className="w-full min-h-[220px] sm:min-h-[360px] md:min-h-[460px] rounded-none bg-zinc-200/70" />
              <div className="p-3.5 sm:p-8 lg:p-14 flex flex-col justify-center bg-white border-l border-zinc-100">
                <Skeleton className="h-6 sm:h-9 lg:h-10 w-3/4 mb-2 bg-zinc-200/70" />
                <Skeleton className="h-3 sm:h-4 w-1/3 mb-3 sm:mb-5 bg-zinc-200/70" />
                <div className="w-12 sm:w-28 h-[1px] bg-zinc-200 mb-3 sm:mb-8" />
                <Skeleton className="h-3.5 sm:h-4 w-28 sm:w-36 mb-2 sm:mb-3 bg-zinc-200/70" />
                <div className="space-y-2">
                  <Skeleton className="h-2.5 sm:h-3.5 w-full bg-zinc-200/70" />
                  <Skeleton className="h-2.5 sm:h-3.5 w-full bg-zinc-200/70" />
                  <Skeleton className="h-2.5 sm:h-3.5 w-5/6 bg-zinc-200/70" />
                  <Skeleton className="h-2.5 sm:h-3.5 w-2/3 bg-zinc-200/70" />
                </div>
                <Skeleton className="mt-4 sm:mt-6 h-3 sm:h-4 w-28 bg-zinc-200/70" />
              </div>
            </div>

            <div className="mt-4 sm:mt-5 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {Array.from({ length: 3 }).map((_, idx) => (
                <Skeleton
                  key={idx}
                  className="rounded-xl sm:rounded-2xl aspect-[4/3] w-full bg-zinc-200/70"
                />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !work) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4 font-sans">
        <h1 className="text-3xl font-display font-bold text-[#111111] mb-4">Project Not Found</h1>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2.5 rounded-full bg-[#34236C] text-white text-sm font-semibold hover:bg-[#231550] transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Main image on the left, remaining mockups (up to 5) in the grid below
  const extraMockups: { label: string; src: string }[] = [];
  if (work.laptopImage) extraMockups.push({ label: "Desktop View", src: work.laptopImage });
  if (work.mobileImage) extraMockups.push({ label: "Mobile View", src: work.mobileImage });
  if (Array.isArray(work.mockups)) {
    work.mockups.forEach((src: string, idx: number) => {
      if (src) extraMockups.push({ label: `Mockup ${idx + 1}`, src });
    });
  }
  const bottomMockups = extraMockups.slice(0, 5);
  const allLightboxImages: { label: string; src: string }[] = [
    ...(work?.image ? [{ label: work.title || "Main Image", src: work.image }] : []),
    ...bottomMockups,
  ];

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title={`${work.title} - Project Mockups | CrevionAds`}
        description={work.description || `View mockups and details of ${work.title} created by CrevionAds.`}
        canonical={`https://www.crevionads.com/work/${workId}`}
      />
      <Navbar />

      <main className="relative pt-20 pb-16 overflow-hidden">
        {/* Subtle Diagonal Crevion Logo Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-0"
        >
          <div className="flex items-center gap-16 -rotate-[32deg] opacity-[0.08] scale-110">
            {[0, 1, 2, 3, 4].map((n) => (
              <img
                key={n}
                src={crevionLogo}
                alt=""
                className="w-56 sm:w-72 h-auto object-contain shrink-0"
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="mb-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="inline-flex items-center p-1.5 text-[#6B7280] hover:text-[#111111] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Top Split: Main Image Left + Project Overview Right (Mobile & Desktop) */}
          <div className="grid grid-cols-2 border border-zinc-200/80 bg-white overflow-hidden items-stretch">
            {/* Left Side: Main Image */}
            <div className="bg-white flex items-center justify-center overflow-hidden min-h-[220px] sm:min-h-[360px] md:min-h-[460px]">
              {work.image && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="w-full h-full cursor-zoom-in focus:outline-none"
                  aria-label={`View ${work.title} full image`}
                >
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-contain sm:object-cover"
                  />
                </button>
              )}
            </div>

            {/* Right Side: Title, Category, Divider & Overview */}
            <div className="p-3.5 sm:p-8 lg:p-14 flex flex-col justify-center bg-white border-l border-zinc-100">
              <h1
                className="text-lg sm:text-3xl lg:text-4xl font-medium text-[#111111] tracking-[-0.01em] leading-tight mb-1"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {work.title}
              </h1>

              {work.category && (
                <p className="text-[10px] sm:text-xs lg:text-sm text-[#4B5563] font-medium mb-2 sm:mb-4">
                  {work.category}
                </p>
              )}

              <div className="w-12 sm:w-28 h-[1px] bg-zinc-300 mb-3 sm:mb-8" />

              <h2 className="text-[11px] sm:text-sm lg:text-base font-semibold text-[#111111] mb-1.5 sm:mb-3">
                Brand Overview
              </h2>

              {work.description && (
                <div>
                  <p
                    className={`text-[9.5px] sm:text-xs lg:text-sm text-[#374151] leading-[1.5] sm:leading-[1.75] whitespace-pre-line ${showFullDesc ? "" : "line-clamp-6 sm:line-clamp-8"
                      }`}
                  >
                    {work.description.split(/(\*\*[^*]+\*\*)/g).map((part: string, i: number) =>
                      part.startsWith("**") && part.endsWith("**") ? (
                        <strong key={i} className="font-semibold text-[#111111]">
                          {part.slice(2, -2)}
                        </strong>
                      ) : (
                        part
                      )
                    )}
                  </p>
                  {work.description.length > 220 && (
                    <button
                      type="button"
                      onClick={() => setShowFullDesc((v) => !v)}
                      className="mt-1.5 text-[10px] sm:text-xs font-semibold text-[#6A00FF] hover:underline"
                    >
                      {showFullDesc ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>
              )}

              {work.link && (
                <div className="mt-3 sm:mt-6">
                  <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] sm:text-xs lg:text-sm font-semibold text-[#111111] hover:text-[#6A00FF] transition-colors"
                  >
                    Visit Live Project
                    <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Section: Existing / Uploaded Mockups Grid */}
          {bottomMockups.length > 0 && (
            <div className="mt-4 sm:mt-5 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {bottomMockups.map((item, idx) => {
                const targetIndex = (work.image ? 1 : 0) + idx;
                return (
                  <button
                    key={`${item.label}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(targetIndex)}
                    aria-label={`View ${item.label} full image`}
                    className="rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-zinc-200/70 aspect-[4/3] cursor-zoom-in focus:outline-none group"
                  >
                    <img
                      src={item.src}
                      alt={`${work.title} - ${item.label}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Fullscreen Image Lightbox */}
      {lightboxIndex !== null && allLightboxImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close full view"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {allLightboxImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + allLightboxImages.length) % allLightboxImages.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % allLightboxImages.length
                  );
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </>
          )}

          <img
            src={allLightboxImages[lightboxIndex].src}
            alt={allLightboxImages[lightboxIndex].label}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[92vw] max-h-[86vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default WorkDetails;
