import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Globe,
  Layout,
  Megaphone,
  Palette,
  ShoppingCart,
  Smartphone,
  Video,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";
import { ServicePageExtras } from "@/components/ServicePageExtras";
import { fetchServiceBySlug, fetchWorks } from "@/lib/api";
import { findCatalogServiceBySlug } from "@/data/servicesCatalog";

const normalizeText = (value?: string) =>
  (value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const iconMap: Record<string, any> = {
  Smartphone,
  Globe,
  Palette,
  Megaphone,
  Database,
  Bot,
  ShoppingCart,
  Layout,
  Video,
};

const ServiceDetails = () => {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();

  const { data: apiService, isLoading: isServiceLoading, error } = useQuery({
    queryKey: ["service", serviceSlug],
    queryFn: async () => {
      try {
        return await fetchServiceBySlug(serviceSlug as string);
      } catch (err) {
        const catalogFallback = findCatalogServiceBySlug(serviceSlug);
        if (catalogFallback) return catalogFallback;
        throw err;
      }
    },
    enabled: !!serviceSlug,
    retry: false,
  });

  const catalogMatch = findCatalogServiceBySlug(serviceSlug);
  const service = apiService
    ? {
        ...apiService,
        subServices:
          Array.isArray(apiService.subServices) && apiService.subServices.length > 0
            ? apiService.subServices
            : catalogMatch?.subServices || [],
        parentService: apiService.parentService || catalogMatch?.parentService || null,
      }
    : null;

  const { data: works, isLoading: isWorksLoading } = useQuery({
    queryKey: ["works"],
    queryFn: fetchWorks,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceSlug]);

  const isLoading = isServiceLoading || isWorksLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
        <Navbar />
        <main className="pt-20 pb-16">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <Skeleton className="h-10 w-64 bg-zinc-200/70" />
                <Skeleton className="h-4 w-full bg-zinc-200/70" />
                <Skeleton className="h-4 w-5/6 bg-zinc-200/70" />
              </div>
              <div className="lg:col-span-6">
                <Skeleton className="aspect-[16/10] w-full rounded-3xl bg-zinc-200/70" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, idx) => (
                <Skeleton key={idx} className="h-36 w-full rounded-2xl bg-zinc-200/70" />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if ((error && !service) || !service) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4 font-sans">
        <h1 className="text-3xl font-display font-bold text-[#111111] mb-4">Service Not Found</h1>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2.5 rounded-full bg-[#34236C] text-white text-sm font-semibold hover:bg-[#231550] transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const subServices = Array.isArray(service.subServices) ? service.subServices : [];
  const normalizedSlug = normalizeText(serviceSlug);
  const normalizedTitle = normalizeText(service.title);
  const subTitles = subServices.map((s: any) => normalizeText(s.title));
  const subSlugs = subServices.map((s: any) => normalizeText(s.slug));

  const matchingWorks = (works || []).filter((w: any) => {
    const workCat = normalizeText(w.category);
    if (!workCat) return false;
    return (
      workCat === normalizedTitle ||
      workCat === normalizedSlug ||
      workCat.includes(normalizedTitle) ||
      normalizedTitle.includes(workCat) ||
      subTitles.some((st: string) => st && (workCat === st || workCat.includes(st) || st.includes(workCat))) ||
      subSlugs.some((ss: string) => ss && workCat === ss)
    );
  });

  const contentSections = Array.isArray(service.contentSections)
    ? service.contentSections.filter((sec: any) => sec?.heading || sec?.body || sec?.image)
    : [];

  const introParagraphs: string[] = Array.isArray((catalogMatch as any)?.introParagraphs)
    ? (catalogMatch as any).introParagraphs
    : [];
  const bulletPoints: string[] = Array.isArray((catalogMatch as any)?.bulletPoints)
    ? (catalogMatch as any).bulletPoints
    : [];

  const backTarget = service.parentService?.slug
    ? `/services/${service.parentService.slug}`
    : "/services";

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title={service.seoTitle?.trim() || `${service.title} | CrevionAds`}
        description={
          service.metaDescription?.trim() ||
          service.desc ||
          `Explore ${service.title} projects and solutions at CrevionAds.`
        }
        canonical={`https://www.crevionads.com/services/${serviceSlug}`}
      />
      <Navbar />

      <main className="pt-20 pb-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          {/* Breadcrumb / Back */}
          <div className="mb-6">
            <Link
              to={backTarget}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#34236C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{service.parentService?.title || "All Services"}</span>
            </Link>
          </div>

          {/* 1. Hero Split Section (Title + Brief Description Left, Featured Image Right) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-zinc-100">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
                {service.title}
                <span className="text-[#6A00FF]">.</span>
              </h1>
              {service.desc && (
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {service.desc}
                </p>
              )}
              {introParagraphs
                .filter((p) => p !== service.desc)
                .map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    {p}
                  </p>
                ))}
              {service.detailedContent && (
                <div className="text-sm sm:text-base text-[#4B5563] leading-relaxed whitespace-pre-line">
                  {service.detailedContent}
                </div>
              )}
              {bulletPoints.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {bulletPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#374151]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#6A00FF] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lg:col-span-6">
              {service.image ? (
                <div className="rounded-[24px] overflow-hidden shadow-[0_14px_36px_-14px_rgba(0,0,0,0.16)] bg-[#F5F2FF] aspect-[16/10]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="rounded-[24px] aspect-[16/10] p-8 flex items-end border border-[#34236C]/10"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 25%, rgba(145, 75, 255, 0.25) 0%, transparent 60%), linear-gradient(135deg, #F2E8FF 0%, #FFFFFF 60%, #FFFBEB 100%)",
                  }}
                >
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#34236C]">
                    {service.title}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* 2. Featured Projects Section */}
          <section className="py-14 border-b border-zinc-100">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111]">
                Featured Projects
              </h2>
              <Link
                to="/projects"
                className="px-5 py-2 rounded-full border border-[#34236C]/25 text-xs font-semibold text-[#34236C] hover:bg-[#34236C] hover:text-white transition-colors"
              >
                More Work
              </Link>
            </div>

            {matchingWorks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {matchingWorks.map((work: any) => (
                  <Link
                    key={work._id}
                    to={`/work/${work._id}`}
                    className="group block rounded-[22px] bg-white border border-zinc-200/80 p-5 text-[#111111] overflow-hidden hover:border-[#6A00FF]/40 hover:shadow-[0_18px_40px_-14px_rgba(52,35,108,0.16)] transition-all duration-300"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden rounded-xl bg-white mb-5 flex items-center justify-center">
                      <img
                        src={work.image}
                        alt={work.title}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-display text-xl font-medium text-[#111111] group-hover:text-[#6A00FF] transition-colors line-clamp-1">
                        {work.title}
                      </h3>
                      <span className="w-7 h-7 rounded-full bg-[#F2E8FF] text-[#34236C] flex items-center justify-center shrink-0 group-hover:bg-[#34236C] group-hover:text-white transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 -rotate-45" />
                      </span>
                    </div>
                    {work.category && (
                      <span className="inline-block px-3 py-1 rounded-full border border-zinc-200 text-[10px] font-semibold uppercase tracking-wider text-[#4B5563]">
                        {work.category}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-[#F8F6FF] border border-zinc-200/70 py-10 px-6 text-center">
                <p className="text-sm text-[#6B7280] mb-4">
                  No projects have been added under <strong>{service.title}</strong> yet.
                </p>
                <a
                  href="https://wa.me/918113908262"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#34236C] hover:bg-[#231550] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Start a {service.title} Project
                </a>
              </div>
            )}
          </section>

          {/* 3. Our Services (3-Column Editorial Inner Services Grid) */}
          {subServices.length > 0 && (
            <section className="py-14 border-b border-zinc-100">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#111111]">
                  Our Services
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                {subServices.map((sub: any) => {
                  const IconComp = iconMap[sub.icon] || Globe;
                  return (
                    <Link
                      key={sub._id || sub.slug}
                      to={`/services/${sub.slug}`}
                      className="group block space-y-3 p-4 -m-4 rounded-2xl hover:bg-[#F8F6FF]/70 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F2E8FF] flex items-center justify-center text-[#34236C]">
                        {sub.image ? (
                          <img
                            src={sub.image}
                            alt={sub.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <IconComp className="w-6 h-6" />
                        )}
                      </div>

                      <h3 className="font-display text-xl font-medium text-[#111111] group-hover:text-[#6A00FF] transition-colors flex items-center justify-between gap-2">
                        <span>{sub.title}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0" />
                      </h3>

                      {sub.desc && (
                        <p className="text-sm text-[#4B5563] leading-relaxed">
                          {sub.desc}
                        </p>
                      )}
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. Dynamic Alternating Content Sections (Added from Admin Panel) */}
          {contentSections.length > 0 && (
            <section className="pt-14 space-y-16">
              {contentSections.map((sec: any, idx: number) => {
                const isImageLeft = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div
                      className={`lg:col-span-6 ${
                        isImageLeft ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      {sec.image && (
                        <div className="max-w-md mx-auto rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(0,0,0,0.14)] bg-[#F5F2FF]">
                          <img
                            src={sec.image}
                            alt={sec.heading || service.title}
                            loading="lazy"
                            className="w-full max-h-[320px] object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div
                      className={`lg:col-span-6 space-y-4 ${
                        isImageLeft ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      {sec.heading && (
                        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111] leading-snug">
                          {sec.heading}
                        </h2>
                      )}
                      {sec.body && (
                        <div className="text-sm sm:text-base text-[#4B5563] leading-relaxed whitespace-pre-line">
                          {sec.body}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* 5. Why Choose, Approach, Industries, Vision & Mission, FAQ & CTA */}
          <ServicePageExtras />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetails;
