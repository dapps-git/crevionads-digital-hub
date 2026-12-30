import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { fetchWorks } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { SelectedWorksSection } from "@/components/SelectedWorksSection";
import { Skeleton } from "@/components/ui/skeleton";

const Projects = () => {
  const { data: works, isLoading } = useQuery({
    queryKey: ["works"],
    queryFn: fetchWorks,
  });

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title="Our Projects & Portfolio | CrevionAds"
        description="Explore CrevionAds client projects across website development, branding, digital marketing, software, video production, and AI automation."
        keywords="CrevionAds portfolio, web development projects Kerala, branding work, digital marketing case studies"
        canonical="https://www.crevionads.com/projects"
      />
      <Navbar />

      <main className="pt-16">
        <SelectedWorksSection />

        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 md:py-16">
          <div className="mb-8">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B7280] mb-2">
              All Client Work
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#111111]">
              Explore by Project<span className="text-[#6A00FF]">.</span>
            </h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx}>
                  <Skeleton className="aspect-[4/3] w-full rounded-xl bg-zinc-200/70" />
                  <Skeleton className="h-4 w-2/3 mt-3 bg-zinc-200/70" />
                </div>
              ))}
            </div>
          ) : Array.isArray(works) && works.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {works.map((work: any) => (
                <Link
                  key={work._id}
                  to={`/work/${work._id}`}
                  className="group block"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F8F6FF] flex items-center justify-center">
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#111111] group-hover:text-[#6A00FF] transition-colors line-clamp-1">
                        {work.title}
                      </h3>
                      {work.category && (
                        <p className="text-xs text-[#6B7280]">{work.category}</p>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#111111]/70 group-hover:text-[#6A00FF] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#6B7280]">No projects added yet.</p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;

