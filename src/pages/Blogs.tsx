import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Calendar } from "lucide-react";
import { fetchBlogs } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Skeleton } from "@/components/ui/skeleton";

const Blogs = () => {
  const { data: blogs, isLoading } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  const visibleBlogs = (blogs || []).filter((b: any) => b.status !== "Draft");

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans overflow-x-clip">
      <SEO
        title="Digital Insights & Blogs | CrevionAds"
        description="Guides to planning, building, SEO, digital marketing, and scaling modern brands by CrevionAds."
        canonical="https://www.crevionads.com/blogs"
      />
      <Navbar />

      <main className="pt-24 pb-16">
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-10">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B7280] mb-3">
              Digital Insights
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
              Guides to planning, building &amp; growing<span className="text-[#6A00FF]">.</span>
            </h1>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="space-y-3">
                  <Skeleton className="aspect-[16/10] w-full rounded-[20px] bg-zinc-200/70" />
                  <Skeleton className="h-4 w-24 bg-zinc-200/70" />
                  <Skeleton className="h-6 w-5/6 bg-zinc-200/70" />
                  <Skeleton className="h-4 w-full bg-zinc-200/70" />
                </div>
              ))}
            </div>
          ) : visibleBlogs.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#6B7280]">
              No published blogs yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleBlogs.map((blog: any) => (
                <Link
                  key={blog._id || blog.slug}
                  to={`/blog/${blog.slug}`}
                  className="group block rounded-[20px] border border-zinc-200/80 overflow-hidden bg-white hover:border-[#6A00FF]/40 hover:shadow-[0_14px_34px_-14px_rgba(52,35,108,0.16)] transition-all duration-300"
                >
                  <div className="overflow-hidden aspect-[16/10] bg-zinc-100">
                    <img
                      src={
                        blog.image ||
                        "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b"
                      }
                      alt={blog.imageAlt || blog.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] text-[#6B7280] mb-2">
                      {blog.category && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F2E8FF] text-[#34236C] font-semibold">
                          {blog.category}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(blog.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-semibold text-[#111111] group-hover:text-[#6A00FF] transition-colors line-clamp-2 mb-2">
                      {blog.title}
                    </h2>
                    {blog.excerpt && (
                      <p className="text-xs text-[#6B7280] line-clamp-2 mb-3">
                        {blog.excerpt}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#34236C] group-hover:text-[#6A00FF]">
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blogs;

