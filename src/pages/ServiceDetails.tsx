import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchServiceBySlug, fetchWorks } from "@/lib/api";
import { findCatalogServiceBySlug } from "@/data/servicesCatalog";

const normalizeText = (value?: string) =>
  (value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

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
        <main className="pt-16 pb-16">
          <section className="py-4 md:py-8">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
              <div className="mb-4">
                <Link
                  to="/#services"
                  aria-label="Back to services"
                  className="inline-flex items-center p-1 text-[#6B7280] hover:text-[#34236C] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div key={idx} className="block">
                    <Skeleton className="aspect-[4/3] w-full rounded-xl bg-zinc-200/70" />
                    <div className="mt-2 flex justify-end">
                      <Skeleton className="w-4 h-4 rounded bg-zinc-200/70" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !service) {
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

  const normalizedSlug = normalizeText(serviceSlug);
  const normalizedTitle = normalizeText(service.title);

  const matchingWorks = (works || []).filter((w: any) => {
    const workCat = normalizeText(w.category);
    if (!workCat) return false;
    return (
      workCat === normalizedTitle ||
      workCat === normalizedSlug ||
      workCat.includes(normalizedTitle) ||
      normalizedTitle.includes(workCat)
    );
  });

  const subServices = Array.isArray(service.subServices) ? service.subServices : [];
  const backTarget = service.parentService?.slug
    ? `/services/${service.parentService.slug}`
    : "/#services";
  const backLabel = service.parentService?.title
    ? `Back to ${service.parentService.title}`
    : "Back to services";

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

      <main className="pt-16 pb-16">
        <section className="py-4 md:py-8">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
            <div className="mb-6">
              <Link
                to={backTarget}
                aria-label={backLabel}
                className="inline-flex items-center gap-1.5 p-1 text-xs font-semibold text-[#6B7280] hover:text-[#34236C] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {service.parentService?.title && <span>{service.parentService.title}</span>}
              </Link>
            </div>

            {/* Inner Services Grid (when this is a Main Service with sub-services) */}
            {subServices.length > 0 && (
              <div className="mb-12">
                <div className="mb-6">
                  <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111]">
                    {service.title} Services<span className="text-[#6A00FF]">.</span>
                  </h1>
                  {service.desc && (
                    <p className="text-sm text-[#6B7280] mt-1.5 max-w-2xl">{service.desc}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {subServices.map((sub: any) => (
                    <Link
                      key={sub._id || sub.slug}
                      to={`/services/${sub.slug}`}
                      className="group block rounded-2xl border border-zinc-200/80 bg-white overflow-hidden hover:border-[#6A00FF]/40 hover:shadow-[0_12px_30px_-12px_rgba(52,35,108,0.18)] transition-all duration-300"
                    >
                      {sub.image ? (
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F2FF]">
                          <img
                            src={sub.image}
                            alt={sub.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </div>
                      ) : (
                        <div
                          className="aspect-[4/3] w-full p-5 flex items-end"
                          style={{
                            background:
                              "linear-gradient(135deg, #F2E8FF 0%, #FFFFFF 60%, #FFFBEB 100%)",
                          }}
                        >
                          <span className="font-display text-xl font-bold text-[#34236C]">
                            {sub.title}
                          </span>
                        </div>
                      )}
                      <div className="p-4 flex items-center justify-between gap-2">
                        <div>
                          <h2 className="font-display text-base font-semibold text-[#111111] group-hover:text-[#6A00FF] transition-colors">
                            {sub.title}
                          </h2>
                          {sub.desc && (
                            <p className="text-xs text-[#6B7280] line-clamp-2 mt-0.5">
                              {sub.desc}
                            </p>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#111111]/60 group-hover:text-[#6A00FF] group-hover:translate-x-1 transition-all shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {matchingWorks.length > 0 ? (
              <div>
                {subServices.length > 0 && (
                  <h2 className="font-display text-xl sm:text-2xl font-medium text-[#111111] mb-6">
                    Featured Projects<span className="text-[#6A00FF]">.</span>
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {matchingWorks.map((work: any) => (
                    <Link
                      key={work._id}
                      to={`/work/${work._id}`}
                      aria-label={work.title}
                      className="group block"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden flex items-center justify-center">
                        <img
                          src={work.image}
                          alt={work.title}
                          loading="lazy"
                          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="mt-2 flex justify-end">
                        <ArrowRight className="w-4 h-4 text-[#111111]/70 group-hover:text-[#6A00FF] group-hover:translate-x-1 transition-all duration-200" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : subServices.length === 0 ? (
              <div className="max-w-xl mx-auto text-center py-12 px-6">
                <p className="text-sm text-[#6B7280] mb-5">
                  No projects have been added under <strong>{service.title}</strong> yet.
                </p>
                <a
                  href="https://wa.me/918113908262"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#34236C] hover:bg-[#231550] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Start a {service.title} Project
                </a>
              </div>
            ) : null}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetails;
