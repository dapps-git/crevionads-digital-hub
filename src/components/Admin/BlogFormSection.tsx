import React, { useState } from "react";
import { Loader2, Upload, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { BlogRichEditor } from "@/components/Admin/BlogRichEditor";

interface BlogFormSectionProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  handleImageUpload: (
    e: React.ChangeEvent<HTMLInputElement>,
    field?: "image" | "mobileImage" | "laptopImage" | "ogImage"
  ) => void;
  allBlogs: any[];
  isEditing: boolean;
  isLoading: boolean;
  onClose: () => void;
  onSubmitWithStatus: (status: "Draft" | "Published") => void;
}

const BLOG_CATEGORIES = [
  "Web Development",
  "AI & Automation",
  "Digital Marketing",
  "SEO",
  "Branding",
  "App Development",
  "UI/UX Design",
  "Case Study",
  "Tech & Business",
];

export const BlogFormSection = ({
  formData,
  setFormData,
  handleChange,
  handleImageUpload,
  allBlogs,
  isEditing,
  isLoading,
  onClose,
  onSubmitWithStatus,
}: BlogFormSectionProps) => {
  const [showAdvancedSeo, setShowAdvancedSeo] = useState(false);

  const availableRelatedBlogs = (allBlogs || []).filter(
    (b: any) => b.slug !== formData.slug
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-xl font-bold text-[#111111]">
              {isEditing ? "Edit Blog" : "Create New Blog"}
            </h3>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F2E8FF] text-[#34236C]">
              <Sparkles className="w-3 h-3 text-[#6A00FF]" />
              SEO Ready
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            Create, edit and publish your blog content.
          </p>
        </div>
      </div>

      {/* 01. Basic Information */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#34236C]">
          01. Basic Information
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">
              Blog Title <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter blog title"
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">
              URL Slug <span className="text-red-500">*</span>
            </label>
            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              placeholder="e.g. top-software-companies-in-kerala"
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-[#374151]">
            Short Description / Excerpt <span className="text-red-500">*</span>
          </label>
          <textarea
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            required
            rows={2}
            placeholder="Write a concise summary of the article..."
            className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            >
              <option value="">Select category</option>
              {BLOG_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">Author</label>
            <input
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Author name"
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>
        </div>
      </div>

      {/* 02. Featured Image */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#34236C]">
          02. Featured Image
        </h4>

        <div className="rounded-xl border-2 border-dashed border-zinc-200 bg-[#F8F6FF]/60 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {formData.image ? (
              <img
                src={formData.image}
                alt={formData.imageAlt || "Blog cover preview"}
                className="w-28 h-16 rounded-lg object-cover border border-zinc-200 bg-white shrink-0"
              />
            ) : (
              <div className="w-28 h-16 rounded-lg bg-[#F2E8FF] flex items-center justify-center text-[#34236C] shrink-0">
                <Upload className="w-5 h-5" />
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-[#111111]">
                Upload Blog Cover Image
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">
                Recommended: 1200 × 630 px · WebP
              </p>
            </div>
          </div>

          <div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "image")}
              className="hidden"
              id="blog-cover-upload"
            />
            <label
              htmlFor="blog-cover-upload"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#34236C] hover:bg-[#6A00FF] text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Image
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Or paste cover image URL..."
            className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:ring-0"
          />
          <input
            name="imageAlt"
            value={formData.imageAlt}
            onChange={handleChange}
            placeholder="Image alt text (for SEO)"
            className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:ring-0"
          />
        </div>
      </div>

      {/* 03. Blog Content */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#34236C]">
          03. Blog Content
        </h4>
        <BlogRichEditor
          value={formData.content || ""}
          onChange={(html) => setFormData((prev: any) => ({ ...prev, content: html }))}
        />
      </div>

      {/* 04. SEO Settings */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#34236C]">
          04. SEO Settings
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151] flex justify-between">
              <span>SEO Title</span>
              <span className="text-[#6B7280]">{(formData.seoTitle || "").length}/60</span>
            </label>
            <input
              name="seoTitle"
              value={formData.seoTitle}
              onChange={handleChange}
              placeholder="Custom SEO title"
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">Focus Keyword</label>
            <input
              name="focusKeyword"
              value={formData.focusKeyword}
              onChange={handleChange}
              placeholder="Primary keyword"
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-[#374151] flex justify-between">
            <span>Meta Description</span>
            <span className="text-[#6B7280]">{(formData.metaDescription || "").length}/160</span>
          </label>
          <textarea
            name="metaDescription"
            value={formData.metaDescription}
            onChange={handleChange}
            rows={2}
            placeholder="Meta description for search engines..."
            className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">Secondary Keywords</label>
            <input
              name="secondaryKeywords"
              value={formData.secondaryKeywords}
              onChange={handleChange}
              placeholder="keyword 1, keyword 2, ..."
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">Canonical URL</label>
            <input
              name="canonicalUrl"
              value={formData.canonicalUrl}
              onChange={handleChange}
              placeholder="https://www.crevionads.com/blog/..."
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>
        </div>

        {/* Collapsible Advanced Links & Schema */}
        <div className="border-t border-zinc-100 pt-3">
          <button
            type="button"
            onClick={() => setShowAdvancedSeo((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#34236C] hover:text-[#6A00FF]"
          >
            {showAdvancedSeo ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            Advanced Links, Tags &amp; Schema
          </button>

          {showAdvancedSeo && (
            <div className="mt-3 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280]">Tags (comma-separated)</label>
                  <input
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="seo, marketing, web"
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-0"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280]">OG Image URL</label>
                  <input
                    name="ogImage"
                    value={formData.ogImage}
                    onChange={handleChange}
                    placeholder="Defaults to cover image"
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280]">Internal Links (Label | /path)</label>
                  <textarea
                    name="internalLinksText"
                    value={formData.internalLinksText}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Our Services | /#services"
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-0"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280]">External Links (Label | https://...)</label>
                  <textarea
                    name="externalLinksText"
                    value={formData.externalLinksText}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Google Search Central | https://developers.google.com/search"
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-0"
                  />
                </div>
              </div>

              {availableRelatedBlogs.length > 0 && (
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280]">Related Blogs</label>
                  <div className="max-h-28 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-2 rounded-lg bg-[#F8F6FF] border border-zinc-200">
                    {availableRelatedBlogs.map((b: any) => {
                      const checked = (formData.relatedBlogSlugs || []).includes(b.slug);
                      return (
                        <label
                          key={b._id}
                          className="flex items-center gap-2 text-xs text-[#374151] cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              const current = formData.relatedBlogSlugs || [];
                              const next = e.target.checked
                                ? [...current, b.slug]
                                : current.filter((s: string) => s !== b.slug);
                              setFormData((prev: any) => ({ ...prev, relatedBlogSlugs: next }));
                            }}
                          />
                          <span className="truncate">{b.title}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs text-[#374151] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!formData.includeInSitemap}
                    onChange={(e) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        includeInSitemap: e.target.checked,
                      }))
                    }
                  />
                  <span>Include in XML Sitemap</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[#374151] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!formData.enableArticleSchema}
                    onChange={(e) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        enableArticleSchema: e.target.checked,
                      }))
                    }
                  />
                  <span>Enable Article JSON-LD Schema</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 05. Publishing Settings */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#34236C]">
          05. Publishing Settings
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#374151]">Publish Date</label>
            <input
              type="date"
              name="publishDate"
              value={formData.publishDate}
              onChange={handleChange}
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-1">
          <label className="flex items-center gap-2 text-sm text-[#111111] cursor-pointer">
            <input
              type="checkbox"
              checked={formData.showOnHomepage !== false}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  showOnHomepage: e.target.checked,
                }))
              }
              className="rounded border-zinc-300"
            />
            <span>Show on homepage</span>
          </label>

          <label className="flex items-center gap-2 text-sm text-[#111111] cursor-pointer">
            <input
              type="checkbox"
              checked={!!formData.isFeatured}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  isFeatured: e.target.checked,
                }))
              }
              className="rounded border-zinc-300"
            />
            <span>Mark as featured blog</span>
          </label>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-xl border border-zinc-200 text-[#6B7280] hover:bg-zinc-100 transition-colors text-sm font-medium"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={isLoading}
          onClick={() => onSubmitWithStatus("Draft")}
          className="flex-1 px-5 py-2.5 rounded-xl border border-[#34236C]/25 bg-[#F8F6FF] hover:bg-[#F2E8FF] text-[#34236C] font-semibold text-sm transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Draft"}
        </button>
        <button
          type="button"
          disabled={isLoading}
          onClick={() => onSubmitWithStatus("Published")}
          className="flex-1 px-5 py-2.5 rounded-xl bg-[#34236C] hover:bg-[#6A00FF] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Publish Blog"}
        </button>
      </div>
    </div>
  );
};

