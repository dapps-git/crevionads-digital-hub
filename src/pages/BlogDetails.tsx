import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { htmlOrTextToRows, rowsToHtml } from "@/components/Admin/BlogTableEditor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, Calendar, User, ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { fetchBlogBySlug, fetchBlogs } from "@/lib/api";

const BlogDetails = () => {
  const { blogSlug } = useParams<{ blogSlug: string }>();
  const navigate = useNavigate();

  const { data: blog, isLoading, error } = useQuery({
    queryKey: ["blog", blogSlug],
    queryFn: () => fetchBlogBySlug(blogSlug || ""),
    enabled: !!blogSlug,
  });

  const { data: allBlogs } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [blogSlug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-9 h-9 border-4 border-[#34236C] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#6B7280] text-sm font-medium">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog || error) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4 font-sans">
        <h1 className="text-3xl font-display font-medium text-[#111111] mb-4">
          Blog Post Not Found
        </h1>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 rounded-full bg-[#34236C] text-white text-sm font-semibold"
        >
          Return Home
        </button>
      </div>
    );
  }

  const stripHtml = (html: string) => html.replace(/<[^>]*>/g, "");
  const canonical = blog.canonicalUrl?.trim() || `https://www.crevionads.com/blog/${blogSlug}`;
  const seoTitle = blog.seoTitle?.trim() || `${blog.title} | CrevionAds Blog`;
  const metaDescription =
    blog.metaDescription?.trim() || stripHtml(blog.content || "").substring(0, 160);
  const ogImage = blog.ogImage?.trim() || blog.image || undefined;
  const keywordsList = [
    blog.focusKeyword,
    ...(Array.isArray(blog.secondaryKeywords) ? blog.secondaryKeywords : []),
  ]
    .filter(Boolean)
    .join(", ");

  const articleSchema =
    blog.enableArticleSchema !== false
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: blog.seoTitle?.trim() || blog.title,
          description: metaDescription,
          image: ogImage ? [ogImage] : undefined,
          author: {
            "@type": "Person",
            name: blog.author || "CrevionAds",
          },
          publisher: {
            "@type": "Organization",
            name: "CrevionAds",
            url: "https://www.crevionads.com",
          },
          datePublished: blog.createdAt,
          dateModified: blog.updatedAt || blog.createdAt,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonical,
          },
        }
      : null;

  // Prioritize explicitly linked related blogs if provided, otherwise fall back to recent blogs
  const otherBlogs = (allBlogs || []).filter((b: any) => b.slug !== blogSlug);
  const selectedRelated = Array.isArray(blog.relatedBlogSlugs) && blog.relatedBlogSlugs.length > 0
    ? otherBlogs.filter((b: any) => blog.relatedBlogSlugs.includes(b.slug))
    : [];
  const sidebarBlogs = (selectedRelated.length > 0 ? selectedRelated : otherBlogs).slice(0, 5);

  const internalLinks = Array.isArray(blog.internalLinks)
    ? blog.internalLinks.filter((l: any) => l?.url)
    : [];
  const externalLinks = Array.isArray(blog.externalLinks)
    ? blog.externalLinks.filter((l: any) => l?.url)
    : [];

  return (
    <div className="min-h-screen bg-white text-[#111111] pt-20 font-sans">
      <SEO
        title={seoTitle}
        description={metaDescription}
        canonical={canonical}
        type="article"
        ogImage={ogImage}
        keywords={keywordsList || undefined}
        schemaData={articleSchema}
      />
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-10 md:py-16">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center text-[#6B7280] hover:text-[#34236C] transition-colors mb-6 group text-xs font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="mr-2 h-3.5 w-3.5 transform group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Title + Featured Image + Content */}
          <article className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {blog.category && (
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F2E8FF] text-[#34236C] mb-3">
                  {blog.category}
                </span>
              )}

              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-medium text-[#111111] mb-4 leading-[1.18] tracking-[-0.03em]">
                {blog.title}
              </h1>

              {blog.excerpt && (
                <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-5">
                  {blog.excerpt}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280] mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#34236C]" />
                  {new Date(blog.createdAt).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                {blog.author && (
                  <>
                    <span className="w-px h-3 bg-zinc-200" />
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#34236C]" />
                      {blog.author}
                    </span>
                  </>
                )}
              </div>

              {blog.image && (
                <div className="rounded-[20px] overflow-hidden mb-8 aspect-[16/9] bg-zinc-100 shadow-sm">
                  <img
                    src={blog.image}
                    alt={blog.imageAlt?.trim() || blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div
                className="prose prose-zinc max-w-none text-[#374151] leading-relaxed text-base sm:text-[17px] whitespace-pre-line
                [&_h2]:font-display [&_h2]:text-2xl sm:[&_h2]:text-[1.75rem] [&_h2]:font-bold [&_h2]:text-[#111111] [&_h2]:tracking-tight [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:leading-snug
                [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#111111] [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:leading-snug
                [&_p]:my-3
                [&_strong]:text-[#111111] [&_strong]:font-semibold
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-4 [&_li]:my-1.5
                [&_blockquote]:border-l-4 [&_blockquote]:border-[#34236C] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[#4B5563] [&_blockquote]:my-4
                [&_table]:w-full [&_table]:border-collapse [&_table]:my-6
                [&_th]:border [&_th]:border-zinc-300 [&_th]:bg-[#F5F2FF] [&_th]:px-4 [&_th]:py-2.5 [&_th]:text-left [&_th]:text-xs [&_th]:font-bold [&_th]:uppercase [&_th]:text-[#34236C]
                [&_td]:border [&_td]:border-zinc-300 [&_td]:px-4 [&_td]:py-2.5 [&_td]:text-sm
                [&_a]:text-[#6A00FF] [&_a]:underline [&_a]:font-medium hover:[&_a]:text-[#34236C]
                [&_.blog-box]:rounded-xl [&_.blog-box]:border [&_.blog-box]:border-[#34236C]/20 [&_.blog-box]:bg-[#F8F6FF] [&_.blog-box]:p-5 [&_.blog-box]:my-5
                [&_img]:rounded-xl [&_img]:shadow-sm [&_img]:max-w-md [&_img]:w-full [&_img]:max-h-[360px] [&_img]:object-contain"
                dangerouslySetInnerHTML={{
                  __html: /<(h[1-4]|p|ul|ol|blockquote|table|div)\b/i.test(blog.content || "")
                    ? (blog.content || "").replace(/\n\n+/g, "<br /><br />")
                    : rowsToHtml(htmlOrTextToRows(blog.content || "")),
                }}
              />

              {/* Optional Internal & External Links */}
              {(internalLinks.length > 0 || externalLinks.length > 0) && (
                <div className="mt-10 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {internalLinks.length > 0 && (
                    <div>
                      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#6B7280] mb-3">
                        Explore More on CrevionAds
                      </h2>
                      <ul className="space-y-2">
                        {internalLinks.map((lnk: any, idx: number) => {
                          const raw = (lnk.url || "").trim();
                          const internalPath = raw
                            .replace(/^https?:\/\/(www\.)?crevionads\.com/i, "")
                            .trim();
                          const isExternal = /^https?:\/\//i.test(internalPath);
                          const toPath = internalPath.startsWith("/") ? internalPath : `/${internalPath}`;
                          return (
                            <li key={idx}>
                              {isExternal ? (
                                <a
                                  href={raw}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34236C] hover:underline"
                                >
                                  <ArrowRight className="w-3.5 h-3.5" />
                                  {lnk.label || raw}
                                </a>
                              ) : (
                                <Link
                                  to={toPath}
                                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34236C] hover:underline"
                                >
                                  <ArrowRight className="w-3.5 h-3.5" />
                                  {lnk.label || toPath}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {externalLinks.length > 0 && (
                    <div>
                      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#6B7280] mb-3">
                        External Resources
                      </h2>
                      <ul className="space-y-2">
                        {externalLinks.map((lnk: any, idx: number) => (
                          <li key={idx}>
                            <a
                              href={lnk.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34236C] hover:underline"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              {lnk.label || lnk.url}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </article>

          {/* Right Column: Related / Recent Blogs Sidebar */}
          {sidebarBlogs.length > 0 && (
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="font-display text-base font-semibold text-[#111111] mb-5">
                  {selectedRelated.length > 0 ? "Related blogs" : "Recent blogs"}
                </h2>

                <div className="flex flex-col gap-5">
                  {sidebarBlogs.map((item: any) => (
                    <Link
                      key={item._id || item.slug}
                      to={`/blog/${item.slug}`}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-20 h-14 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                        <img
                          src={
                            item.image ||
                            "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b"
                          }
                          alt={item.imageAlt || item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="text-xs sm:text-sm font-medium text-[#111111] group-hover:text-[#34236C] transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetails;
