import React, { useState } from "react";
import { toast } from "sonner";
import { Loader2, ChevronDown, ChevronUp, CheckCircle2, Circle, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { API_BASE_URL, fetchBlogs, fetchServices } from "@/lib/api";
import { BlogFormSection } from "@/components/Admin/BlogFormSection";
import { ALL_CATALOG_SERVICE_TITLES } from "@/data/servicesCatalog";

interface AdminFormProps {
  type: string;
  initialData?: any;
  onClose: () => void;
  onSuccess: () => void;
  token: string;
}

const formatLinksToText = (links: any[]) => {
  if (!Array.isArray(links)) return "";
  return links
    .filter((l) => l?.url)
    .map((l) => (l.label ? `${l.label} | ${l.url}` : l.url))
    .join("\n");
};

const parseTextToLinks = (text: string) => {
  if (!text.trim()) return [];
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length >= 2) {
        return { label: parts[0], url: parts.slice(1).join("|").trim() };
      }
      return { label: parts[0], url: parts[0] };
    });
};

const compressImageToWebP = (file: File, maxWidth = 1200, quality = 0.82): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", quality));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const AdminForm = ({ type, initialData, onClose, onSuccess, token }: AdminFormProps) => {
  const isEditing = !!initialData?._id;
  const isAddingInnerService = !isEditing && type === "services" && !!initialData?.parentService;
  const [isLoading, setIsLoading] = useState(false);
  const [showSeoPanel, setShowSeoPanel] = useState(false);
  const [imageCompressed, setImageCompressed] = useState(false);

  const { data: allBlogs } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
    enabled: type === "blogs",
  });

  const { data: allServices } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
    enabled: type === "works" || type === "services",
  });

  const [formData, setFormData] = useState<any>({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    desc: initialData?.desc || "",
    description: initialData?.description || "",
    category: initialData?.category || "",
    image: initialData?.image || "",
    mobileImage: initialData?.mobileImage || "",
    laptopImage: initialData?.laptopImage || "",
    mockups: Array.isArray(initialData?.mockups) ? initialData.mockups : [],
    content: initialData?.content || "",
    detailedContent: initialData?.detailedContent || "",
    contentSections: Array.isArray(initialData?.contentSections)
      ? initialData.contentSections
      : [],
    icon: initialData?.icon || "Smartphone",
    parentService:
      initialData?.parentService?._id || initialData?.parentService || "",
    link: initialData?.link || "",
    author: initialData?.author || "",
    tags: initialData?.tags?.join(", ") || "",
    // Testimonial fields
    name: initialData?.name || "",
    role: initialData?.role || "",
    company: initialData?.company || "",
    quote: initialData?.quote || "",
    rating: initialData?.rating || 5,
    // Job / Hiring fields
    position: initialData?.position || "",
    experience: initialData?.experience || "",
    workMode: initialData?.workMode || "Onsite",
    isActive: initialData?.isActive !== false,
    // Blog Publishing & Excerpt fields
    excerpt: initialData?.excerpt || "",
    status: initialData?.status || "Published",
    publishDate: initialData?.publishDate || "",
    showOnHomepage: initialData?.showOnHomepage !== false,
    isFeatured: !!initialData?.isFeatured,
    // Optional Blog SEO fields
    seoTitle: initialData?.seoTitle || "",
    metaDescription: initialData?.metaDescription || "",
    focusKeyword: initialData?.focusKeyword || "",
    secondaryKeywords: initialData?.secondaryKeywords?.join(", ") || "",
    imageAlt: initialData?.imageAlt || "",
    canonicalUrl: initialData?.canonicalUrl || "",
    ogImage: initialData?.ogImage || "",
    internalLinksText: formatLinksToText(initialData?.internalLinks),
    externalLinksText: formatLinksToText(initialData?.externalLinks),
    relatedBlogSlugs: Array.isArray(initialData?.relatedBlogSlugs) ? initialData.relatedBlogSlugs : [],
    includeInSitemap: initialData?.includeInSitemap !== false,
    enableArticleSchema: initialData?.enableArticleSchema !== false,
  });

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: string = "image"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToWebP(file, 800, 0.8);
      setFormData((prev: any) => ({ ...prev, [fieldName]: compressed }));
      if (fieldName === "image") setImageCompressed(true);
      toast.success("Image compressed to WebP");
    } catch {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev: any) => ({ ...prev, [fieldName]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMultipleMockupUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const existingCount = (formData.mockups || []).length;
    const remainingSlots = Math.max(0, 5 - existingCount);
    if (remainingSlots === 0) {
      toast.error("Maximum 5 mockup images allowed");
      e.target.value = "";
      return;
    }
    const filesToProcess = files.slice(0, remainingSlots);
    try {
      const compressedList = await Promise.all(
        filesToProcess.map((file) => compressImageToWebP(file))
      );
      setFormData((prev: any) => ({
        ...prev,
        mockups: [...(prev.mockups || []), ...compressedList].slice(0, 5),
      }));
      toast.success(`${compressedList.length} mockup(s) added`);
    } catch {
      toast.error("Failed to process one or more mockups");
    }
    e.target.value = "";
  };

  const handleSectionImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    idx: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToWebP(file, 800, 0.8);
      setFormData((prev: any) => {
        const next = [...(prev.contentSections || [])];
        next[idx] = { ...next[idx], image: compressed };
        return { ...prev, contentSections: next };
      });
      toast.success("Section image attached");
    } catch {
      toast.error("Failed to process image");
    }
    e.target.value = "";
  };

  const addContentSection = () => {
    setFormData((prev: any) => ({
      ...prev,
      contentSections: [
        ...(prev.contentSections || []),
        { heading: "", body: "", image: "" },
      ],
    }));
  };

  const updateContentSection = (
    idx: number,
    field: "heading" | "body" | "image",
    value: string
  ) => {
    setFormData((prev: any) => {
      const next = [...(prev.contentSections || [])];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, contentSections: next };
    });
  };

  const removeContentSection = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      contentSections: (prev.contentSections || []).filter(
        (_: any, i: number) => i !== idx
      ),
    }));
  };

  const removeMockup = (index: number) => {
    setFormData((prev: any) => ({
      ...prev,
      mockups: (prev.mockups || []).filter((_: string, idx: number) => idx !== index),
    }));
  };

  const submitBlogWithStatus = async (targetStatus: "Draft" | "Published") => {
    if (!formData.title?.trim()) {
      toast.error("Please enter a Blog Title.");
      return;
    }

    const generatedSlug =
      formData.slug?.trim() ||
      formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    if (targetStatus === "Published" && (!generatedSlug || !formData.content?.trim())) {
      toast.error("Please fill in Blog Title, URL Slug, and Blog Content before publishing.");
      return;
    }

    setIsLoading(true);
    const payload: any = {
      ...formData,
      slug: generatedSlug,
      content: formData.content?.trim() || "<p>Draft</p>",
      status: targetStatus,
    };
    if (typeof payload.tags === "string") {
      payload.tags = payload.tags
        .split(",")
        .map((t: string) => t.trim())
        .filter(Boolean);
    }
    if (typeof payload.secondaryKeywords === "string") {
      payload.secondaryKeywords = payload.secondaryKeywords
        .split(",")
        .map((k: string) => k.trim())
        .filter(Boolean);
    }
    payload.internalLinks = parseTextToLinks(payload.internalLinksText || "");
    payload.externalLinks = parseTextToLinks(payload.externalLinksText || "");
    delete payload.internalLinksText;
    delete payload.externalLinksText;

    try {
      const url = isEditing
        ? `${API_BASE_URL}/blogs/${initialData._id}`
        : `${API_BASE_URL}/blogs`;
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast.success(
          targetStatus === "Draft"
            ? "Blog saved as draft!"
            : `Blog ${isEditing ? "updated" : "published"} successfully!`
        );
        onSuccess();
        onClose();
      } else {
        const data = await response.json();
        toast.error(data.message || "Failed to save blog");
      }
    } catch {
      toast.error("Error connecting to server");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const payload: any = { ...formData };
    if (type === "blogs") {
      if (typeof payload.tags === "string") {
        payload.tags = payload.tags
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean);
      }
      if (typeof payload.secondaryKeywords === "string") {
        payload.secondaryKeywords = payload.secondaryKeywords
          .split(",")
          .map((k: string) => k.trim())
          .filter(Boolean);
      }
      payload.internalLinks = parseTextToLinks(payload.internalLinksText || "");
      payload.externalLinks = parseTextToLinks(payload.externalLinksText || "");
      delete payload.internalLinksText;
      delete payload.externalLinksText;
    }

    try {
      const url = isEditing
        ? `${API_BASE_URL}/${type}/${initialData._id}`
        : `${API_BASE_URL}/${type}`;
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast.success(`${type.slice(0, -1)} ${isEditing ? "updated" : "added"} successfully!`);
        onSuccess();
        onClose();
      } else {
        const data = await response.json();
        toast.error(data.message || `Failed to ${isEditing ? "update" : "add"} item`);
      }
    } catch {
      toast.error("Error connecting to server");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "title" && type === "blogs" && !isEditing && !formData.slug) {
      const autoSlug = value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
      setFormData((prev: any) => ({ ...prev, title: value, slug: autoSlug }));
      return;
    }
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const toggleRelatedBlog = (slug: string) => {
    setFormData((prev: any) => {
      const current: string[] = prev.relatedBlogSlugs || [];
      const exists = current.includes(slug);
      return {
        ...prev,
        relatedBlogSlugs: exists ? current.filter((s) => s !== slug) : [...current, slug],
      };
    });
  };

  // Live SEO Checklist Status for Blogs
  const hasHeadings = /<h[1-3][^>]*>/i.test(formData.content || "") || /^#{1,3}\s/m.test(formData.content || "");
  const seoChecklist = [
    { label: "SEO title", done: !!formData.seoTitle?.trim() },
    { label: "Meta description", done: !!formData.metaDescription?.trim() },
    { label: "URL slug", done: !!formData.slug?.trim() },
    { label: "Focus keyword", done: !!formData.focusKeyword?.trim() },
    { label: "Secondary keywords", done: !!formData.secondaryKeywords?.trim() },
    { label: "H1, H2 and H3 headings", done: hasHeadings },
    { label: "Internal linking", done: !!formData.internalLinksText?.trim() },
    { label: "External linking", done: !!formData.externalLinksText?.trim() },
    { label: "Image alt text", done: !!formData.imageAlt?.trim() },
    {
      label: "Image compression",
      done: imageCompressed || formData.image?.startsWith("data:image/webp") || formData.image?.includes(".webp"),
    },
    { label: "Canonical URL", done: !!formData.canonicalUrl?.trim() || !!formData.slug?.trim() },
    { label: "Open Graph image & metadata", done: !!(formData.ogImage?.trim() || formData.image) },
    { label: "Article schema", done: !!formData.enableArticleSchema },
    { label: "XML sitemap", done: !!formData.includeInSitemap },
    { label: "Related blogs", done: (formData.relatedBlogSlugs?.length || 0) > 0 },
  ];

  const availableRelatedBlogs = (allBlogs || []).filter((b: any) => b.slug !== formData.slug);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* ──────────────── TESTIMONIALS FORM ──────────────── */}
      {type === "testimonials" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Client Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="e.g. Arjun Menon"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Role / Title</label>
              <input
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="e.g. CEO"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Company</label>
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="e.g. NovaTech Solutions"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Rating (1–5)</label>
              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Star{r !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-[#6B7280] uppercase tracking-wider">Testimonial Quote</label>
            <textarea
              name="quote"
              value={formData.quote}
              onChange={handleChange}
              required
              rows={4}
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0 resize-none"
              placeholder="What did the client say?"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-[#6B7280] uppercase tracking-wider">
              Client Photo (URL or Upload, optional)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="flex-1 bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="Photo URL or upload..."
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "image")}
                className="hidden"
                id="testimonial-img-upload"
              />
              <label
                htmlFor="testimonial-img-upload"
                className="px-4 py-2 bg-[#F2E8FF] hover:bg-[#e5d5ff] border border-[#34236C]/15 text-[#34236C] font-medium rounded-lg text-sm cursor-pointer transition-colors flex items-center justify-center whitespace-nowrap"
              >
                Choose File
              </label>
            </div>
          </div>
        </>
      )}

      {/* ──────────────── JOBS / HIRING FORM ──────────────── */}
      {type === "jobs" && (
        <>
          <div className="space-y-1">
            <label className="text-xs text-[#6B7280] uppercase tracking-wider">Position</label>
            <input
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
              placeholder="e.g. Senior UI/UX Designer"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Experience (Years)</label>
              <input
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="e.g. 2+ Years or Fresher"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Work Mode / Time</label>
              <select
                name="workMode"
                value={formData.workMode}
                onChange={handleChange}
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
              >
                <option value="Onsite">Onsite</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Online">Online</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-[#6B7280] uppercase tracking-wider">Job Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
              placeholder="Describe responsibilities, skills required, and role details..."
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-[#374151] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={!!formData.isActive}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  isActive: e.target.checked,
                }))
              }
              className="rounded border-zinc-300 bg-[#F8F6FF]"
            />
            <span>Active (visible on website)</span>
          </label>
        </>
      )}

      {/* ──────────────── BLOGS 5-SECTION FORM ──────────────── */}
      {type === "blogs" && (
        <BlogFormSection
          formData={formData}
          setFormData={setFormData}
          handleChange={handleChange}
          handleImageUpload={handleImageUpload}
          allBlogs={allBlogs || []}
          isEditing={isEditing}
          isLoading={isLoading}
          onClose={onClose}
          onSubmitWithStatus={submitBlogWithStatus}
        />
      )}

      {/* ──────────────── ALL OTHER TYPES ──────────────── */}
      {type !== "testimonials" && type !== "jobs" && type !== "blogs" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                {type === "works" ? "Project Title" : "Title"}
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder={type === "works" ? "Enter project name" : "Enter title"}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                {type === "works" ? "Select Service" : "URL Slug"}
              </label>
              {type === "works" ? (
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                  required
                >
                  <option value="">Select Service / Category</option>
                  {Array.from(
                    new Set([
                      ...ALL_CATALOG_SERVICE_TITLES,
                      "Web Design",
                      "UX/UI Design",
                      "App Development",
                      "Web Development",
                      "Graphic Design",
                      "Branding",
                      "Marketing",
                      "SEO",
                      ...((allServices || []).map((s: any) => s.title).filter(Boolean)),
                    ])
                  ).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                  placeholder="e-commerce-app"
                  required
                />
              )}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-[#6B7280] uppercase tracking-wider">
              {type === "works"
                ? "Project Main Photo (URL or Upload — WebP)"
                : "Image (URL or Upload — auto-compressed to WebP)"}
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="flex-1 bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="Image URL or click upload..."
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "image")}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="px-4 py-2 bg-[#F2E8FF] hover:bg-[#e5d5ff] border border-[#34236C]/15 text-[#34236C] font-medium rounded-lg text-sm cursor-pointer transition-colors flex items-center justify-center whitespace-nowrap"
              >
                Choose File
              </label>
            </div>
            {formData.image && formData.image.startsWith("data:image") && (
              <div className="mt-2 h-24 w-32 rounded-lg bg-[#F8F6FF] border border-zinc-200 text-[#111111] overflow-hidden relative">
                <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {type === "works" && (
            <>
              <div className="space-y-1">
                <label className="text-xs text-[#6B7280] uppercase tracking-wider">Mobile View Image</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    name="mobileImage"
                    value={formData.mobileImage || ""}
                    onChange={handleChange}
                    className="flex-1 bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                    placeholder="Mobile Image URL or upload..."
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, "mobileImage")}
                    className="hidden"
                    id="mobile-image-upload"
                  />
                  <label
                    htmlFor="mobile-image-upload"
                    className="px-4 py-2 bg-[#F2E8FF] hover:bg-[#e5d5ff] border border-[#34236C]/15 text-[#34236C] font-medium rounded-lg text-sm cursor-pointer transition-colors flex items-center justify-center whitespace-nowrap"
                  >
                    Choose File
                  </label>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#6B7280] uppercase tracking-wider">Laptop View Image</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    name="laptopImage"
                    value={formData.laptopImage || ""}
                    onChange={handleChange}
                    className="flex-1 bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                    placeholder="Laptop Image URL or upload..."
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, "laptopImage")}
                    className="hidden"
                    id="laptop-image-upload"
                  />
                  <label
                    htmlFor="laptop-image-upload"
                    className="px-4 py-2 bg-[#F2E8FF] hover:bg-[#e5d5ff] border border-[#34236C]/15 text-[#34236C] font-medium rounded-lg text-sm cursor-pointer transition-colors flex items-center justify-center whitespace-nowrap"
                  >
                    Choose File
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                  Extra Mockups Gallery (Up to 5 Images, Optional — WebP)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleMultipleMockupUpload}
                    className="hidden"
                    id="multiple-mockups-upload"
                  />
                  <label
                    htmlFor="multiple-mockups-upload"
                    className="px-4 py-2 bg-[#F2E8FF] hover:bg-[#e5d5ff] border border-[#34236C]/15 text-[#34236C] font-medium rounded-lg text-sm cursor-pointer transition-colors inline-flex items-center justify-center"
                  >
                    + Add Mockup Images
                  </label>
                  <span className="text-xs text-[#6B7280]">
                    {(formData.mockups || []).length} / 5 mockup(s) attached
                  </span>
                </div>
                {Array.isArray(formData.mockups) && formData.mockups.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-1">
                    {formData.mockups.map((src: string, idx: number) => (
                      <div
                        key={idx}
                        className="relative aspect-[4/3] rounded-lg overflow-hidden border border-zinc-200 bg-[#F8F6FF]"
                      >
                        <img src={src} alt={`Mockup ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeMockup(idx)}
                          aria-label="Remove mockup"
                          className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-white hover:bg-red-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {(type === "services" || type === "works") && (
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Short Description</label>
              <input
                name={type === "works" ? "description" : "desc"}
                value={type === "works" ? formData.description : formData.desc}
                onChange={handleChange}
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="Brief overview or description"
              />
            </div>
          )}

          {type === "services" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280] uppercase tracking-wider">Icon</label>
                  <select
                    name="icon"
                    value={formData.icon}
                    onChange={handleChange}
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                  >
                    <option value="Smartphone">Smartphone</option>
                    <option value="Globe">Globe</option>
                    <option value="Palette">Palette</option>
                    <option value="Megaphone">Megaphone</option>
                    <option value="Database">Database</option>
                    <option value="Bot">Bot</option>
                    <option value="ShoppingCart">ShoppingCart</option>
                    <option value="Layout">Layout</option>
                    <option value="Video">Video</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                    Parent Service (Optional — for Inner Service)
                  </label>
                  <select
                    name="parentService"
                    value={formData.parentService}
                    onChange={handleChange}
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                  >
                    <option value="">None (Main Service)</option>
                    {(allServices || [])
                      .filter(
                        (s: any) =>
                          !s.parentService && s._id !== initialData?._id
                      )
                      .map((s: any) => (
                        <option key={s._id} value={s._id}>
                          {s.title}
                        </option>
                      ))}
                  </select>
                  {isAddingInnerService && (
                    <p className="text-[11px] text-[#6A00FF] font-medium">
                      Creating an inner service — upload its image, SEO title &amp; description below, then assign projects to it under Projects.
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                    SEO Title (Service Page)
                  </label>
                  <input
                    name="seoTitle"
                    value={formData.seoTitle}
                    onChange={handleChange}
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                    placeholder="e.g. Branding Agency in Kerala | CrevionAds"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                    SEO Meta Description
                  </label>
                  <input
                    name="metaDescription"
                    value={formData.metaDescription}
                    onChange={handleChange}
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                    placeholder="Short SEO description for search engines..."
                  />
                </div>
              </div>
            </>
          )}

          {type === "blogs" && (
            <BlogTableEditor
              value={formData.content || ""}
              onChange={(html) => setFormData((prev: any) => ({ ...prev, content: html }))}
            />
          )}

          {type === "services" && (
            <>
              <div className="space-y-1">
                <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                  Detailed Content (Intro / Overview)
                </label>
                <textarea
                  name="detailedContent"
                  value={formData.detailedContent}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0 resize-y"
                  placeholder="Write detailed overview paragraphs for this service..."
                />
              </div>

              {/* Dynamic Alternating Content Sections (Image + Heading + Paragraphs) */}
              <div className="space-y-3 pt-2 border-t border-zinc-200">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <label className="text-xs font-bold text-[#34236C] uppercase tracking-wider block">
                      Content Sections (Image + Paragraphs)
                    </label>
                    <p className="text-[11px] text-[#6B7280]">
                      Displayed as alternating image &amp; text sections on the service page.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addContentSection}
                    className="px-3 py-1.5 rounded-lg bg-[#F2E8FF] hover:bg-[#e5d5ff] text-[#34236C] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    + Add Section
                  </button>
                </div>

                {(formData.contentSections || []).map((sec: any, idx: number) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-200 bg-[#F8F6FF]/60 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#34236C]">
                        Section #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeContentSection(idx)}
                        className="text-xs text-red-600 hover:underline font-medium"
                      >
                        Remove
                      </button>
                    </div>

                    <input
                      type="text"
                      value={sec.heading || ""}
                      onChange={(e) =>
                        updateContentSection(idx, "heading", e.target.value)
                      }
                      placeholder="Section heading (e.g. Leading Web Development Company in Kerala)"
                      className="w-full bg-white border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0"
                    />

                    <textarea
                      rows={4}
                      value={sec.body || ""}
                      onChange={(e) =>
                        updateContentSection(idx, "body", e.target.value)
                      }
                      placeholder="Write paragraphs for this section..."
                      className="w-full bg-white border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-0 resize-y"
                    />

                    <div className="flex flex-col sm:flex-row gap-2 items-center">
                      <input
                        type="text"
                        value={sec.image || ""}
                        onChange={(e) =>
                          updateContentSection(idx, "image", e.target.value)
                        }
                        placeholder="Section image URL or upload..."
                        className="flex-1 w-full bg-white border border-zinc-200 text-[#111111] rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:ring-0"
                      />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleSectionImageUpload(e, idx)}
                        className="hidden"
                        id={`service-sec-img-${idx}`}
                      />
                      <label
                        htmlFor={`service-sec-img-${idx}`}
                        className="px-3.5 py-2 bg-[#F2E8FF] hover:bg-[#e5d5ff] border border-[#34236C]/15 text-[#34236C] font-medium rounded-lg text-xs cursor-pointer transition-colors whitespace-nowrap"
                      >
                        Upload Image
                      </label>
                    </div>

                    {sec.image && (
                      <img
                        src={sec.image}
                        alt={sec.heading || `Section ${idx + 1}`}
                        className="h-24 w-auto rounded-lg object-cover border border-zinc-200 bg-white"
                      />
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {type === "works" && (
            <div className="space-y-1">
              <label className="text-xs text-[#6B7280] uppercase tracking-wider">Project Link (Optional)</label>
              <input
                name="link"
                value={formData.link}
                onChange={handleChange}
                className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                placeholder="https://..."
              />
            </div>
          )}

          {type === "blogs" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280] uppercase tracking-wider">Author</label>
                  <input
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                    placeholder="Author name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                    Tags (comma-separated)
                  </label>
                  <input
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                    placeholder="seo, marketing, web"
                  />
                </div>
              </div>

              {/* ──────────────── OPTIONAL BLOG SEO PANEL ──────────────── */}
              <div className="border border-zinc-200 rounded-xl bg-white/[0.02] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowSeoPanel((prev) => !prev)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#374151] hover:bg-zinc-100 transition-colors"
                >
                  <span>
                    SEO &amp; Publishing Options (Optional — {seoChecklist.filter((c) => c.done).length}/
                    {seoChecklist.length} configured)
                  </span>
                  {showSeoPanel ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {showSeoPanel && (
                  <div className="p-4 border-t border-zinc-200 space-y-4">
                    {/* Live SEO Checklist */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 rounded-lg bg-black/40 border border-white/5">
                      {seoChecklist.map((item) => (
                        <div key={item.label} className="flex items-center gap-1.5 text-[11px]">
                          {item.done ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
                          )}
                          <span className={item.done ? "text-[#111111]" : "text-[#6B7280]"}>
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider flex justify-between">
                          <span>SEO Title</span>
                          <span>{(formData.seoTitle || "").length}/60</span>
                        </label>
                        <input
                          name="seoTitle"
                          value={formData.seoTitle}
                          onChange={handleChange}
                          className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                          placeholder="Custom SEO title (optional)"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                          Focus Keyword
                        </label>
                        <input
                          name="focusKeyword"
                          value={formData.focusKeyword}
                          onChange={handleChange}
                          className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                          placeholder="e.g. web development kerala"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-[#6B7280] uppercase tracking-wider flex justify-between">
                        <span>Meta Description</span>
                        <span>{(formData.metaDescription || "").length}/160</span>
                      </label>
                      <textarea
                        name="metaDescription"
                        value={formData.metaDescription}
                        onChange={handleChange}
                        rows={2}
                        className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0 resize-none"
                        placeholder="Short summary for search engines (optional)"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                          Secondary Keywords (comma-separated)
                        </label>
                        <input
                          name="secondaryKeywords"
                          value={formData.secondaryKeywords}
                          onChange={handleChange}
                          className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                          placeholder="ui ux design, seo services"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                          Image Alt Text
                        </label>
                        <input
                          name="imageAlt"
                          value={formData.imageAlt}
                          onChange={handleChange}
                          className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                          placeholder="Describe the featured image"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                          Canonical URL
                        </label>
                        <input
                          name="canonicalUrl"
                          value={formData.canonicalUrl}
                          onChange={handleChange}
                          className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                          placeholder={
                            formData.slug
                              ? `https://www.crevionads.com/blog/${formData.slug}`
                              : "https://www.crevionads.com/blog/..."
                          }
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                          Open Graph (OG) Image URL
                        </label>
                        <div className="flex gap-2">
                          <input
                            name="ogImage"
                            value={formData.ogImage}
                            onChange={handleChange}
                            className="flex-1 bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-0"
                            placeholder="OG image URL or upload..."
                          />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, "ogImage")}
                            className="hidden"
                            id="og-image-upload"
                          />
                          <label
                            htmlFor="og-image-upload"
                            className="px-3 py-2 bg-[#F2E8FF] hover:bg-[#e5d5ff] border border-[#34236C]/15 text-[#34236C] font-medium rounded-lg text-xs cursor-pointer flex items-center"
                          >
                            Upload
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                          Internal Links (Label | /path, one per line)
                        </label>
                        <textarea
                          name="internalLinksText"
                          value={formData.internalLinksText}
                          onChange={handleChange}
                          rows={2}
                          className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-xs focus:outline-none focus:ring-0"
                          placeholder="Web Development Services | /services/web-development"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider">
                          External Links (Label | https://..., one per line)
                        </label>
                        <textarea
                          name="externalLinksText"
                          value={formData.externalLinksText}
                          onChange={handleChange}
                          rows={2}
                          className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-lg px-4 py-2 text-xs focus:outline-none focus:ring-0"
                          placeholder="Google Search Central | https://developers.google.com/search"
                        />
                      </div>
                    </div>

                    {/* Related Blogs Selector */}
                    {availableRelatedBlogs.length > 0 && (
                      <div className="space-y-2">
                        <label className="text-xs text-[#6B7280] uppercase tracking-wider block">
                          Related Blogs (Optional)
                        </label>
                        <div className="max-h-32 overflow-y-auto space-y-1.5 p-2.5 rounded-lg bg-black/30 border border-white/5">
                          {availableRelatedBlogs.map((b: any) => (
                            <label
                              key={b._id || b.slug}
                              className="flex items-center gap-2 text-xs text-[#374151] cursor-pointer hover:text-white"
                            >
                              <input
                                type="checkbox"
                                checked={(formData.relatedBlogSlugs || []).includes(b.slug)}
                                onChange={() => toggleRelatedBlog(b.slug)}
                                className="rounded border-white/20 bg-[#F8F6FF]"
                              />
                              <span className="line-clamp-1">{b.title}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Schema & Sitemap Toggles */}
                    <div className="flex flex-wrap gap-6 pt-1">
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
                          className="rounded border-white/20 bg-[#F8F6FF]"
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
                          className="rounded border-white/20 bg-[#F8F6FF]"
                        />
                        <span>Enable Article JSON-LD Schema</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </>
      )}

      {type !== "blogs" && (
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="order-2 sm:order-1 flex-1 px-4 py-3 rounded-xl border border-zinc-200 text-[#6B7280] hover:bg-zinc-100 transition-colors text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="order-1 sm:order-2 flex-1 btn-primary py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isEditing ? (
              `Update ${type.slice(0, -1)}`
            ) : (
              `Create ${type.slice(0, -1)}`
            )}
          </button>
        </div>
      )}
    </form>
  );
};

export default AdminForm;
