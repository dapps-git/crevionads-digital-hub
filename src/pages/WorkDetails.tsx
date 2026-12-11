import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { fetchWorkById } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import crevionLogo from "@/assets/crevion_ads_logo.webp";

const WorkDetails = () => {
  const { workId } = useParams();
  const navigate = useNavigate();

  const { data: work, isLoading, error } = useQuery({
    queryKey: ["work", workId],
    queryFn: () => fetchWorkById(workId as string),
    enabled: !!workId,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [workId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#34236C] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[#6B7280] text-sm font-medium">Loading project...</p>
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

  // Collect up to 5 optional mockup images
  const rawImages: { label: string; src: string }[] = [];
  if (work.image) rawImages.push({ label: "Showcase", src: work.image });
  if (work.laptopImage) rawImages.push({ label: "Desktop View", src: work.laptopImage });
  if (work.mobileImage) rawImages.push({ label: "Mobile View", src: work.mobileImage });
  if (Array.isArray(work.mockups)) {
    work.mockups.forEach((src: string, idx: number) => {
      if (src) rawImages.push({ label: `Mockup ${idx + 1}`, src });
    });
  }
  const mockupItems = rawImages.slice(0, 5);

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title={`${work.title} - Project Mockups | CrevionAds`}
        description={work.description || `View mockups and details of ${work.title} created by CrevionAds.`}
        canonical={`https://www.crevionads.com/work/${workId}`}
      />
      <Navbar />

      <main className="relative pt-20 pb-14 overflow-hidden">
        {/* Subtle Diagonal Crevion Logo Watermark (bottom-left to top-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-0"
        >
          <div className="flex items-center gap-16 -rotate-[32deg] opacity-[0.12] scale-110">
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

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
          <div className="mb-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="inline-flex items-center p-1.5 text-[#6B7280] hover:text-[#111111] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <h1
              className="text-4xl sm:text-5xl font-medium tracking-[0.02em] text-[#111111] leading-[1.1] text-center"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {work.title}
              <span className="text-[#6A00FF]">.</span>
            </h1>

            <div className="w-7" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Description & Link */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              {work.description && (
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed whitespace-pre-line mb-6">
                  {work.description}
                </p>
              )}

              {work.link && (
                <a
                  href={work.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#6A00FF] transition-colors"
                >
                  Visit Live Project
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Right Column: Staggered Editorial Mockups (varying sizes & alignments, up to 5) */}
            <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-8">
              {mockupItems.map((item, idx) => {
                const layoutVariants = [
                  "w-full sm:w-[92%] sm:ml-auto",
                  "w-[82%] sm:w-[58%] mr-auto",
                  "w-[88%] sm:w-[74%] ml-auto",
                  "w-[75%] sm:w-[52%] mr-auto sm:ml-10",
                  "w-full sm:w-[88%] mx-auto",
                ];
                const variantClass = layoutVariants[idx % layoutVariants.length];

                return (
                  <div
                    key={`${item.label}-${idx}`}
                    className={`${variantClass} overflow-hidden rounded-2xl bg-white`}
                  >
                    <img
                      src={item.src}
                      alt={`${work.title} - ${item.label}`}
                      loading={idx === 0 ? "eager" : "lazy"}
                      className="w-full max-h-[380px] object-contain"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default WorkDetails;
