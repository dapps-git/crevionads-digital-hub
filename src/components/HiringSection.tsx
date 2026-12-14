import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Briefcase, Clock, MapPin, X } from "lucide-react";
import { fetchJobs, submitJobApplication } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

interface JobItem {
  _id: string;
  position: string;
  experience: string;
  workMode: string;
  description: string;
  isActive?: boolean;
}

export const HiringSection = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [applicant, setApplicant] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const { data: jobs, isLoading } = useQuery<JobItem[]>({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });

  const activeJobs = (jobs || []).filter((job) => job.isActive !== false);

  if (isLoading) {
    return (
      <section id="careers" className="bg-white py-12 md:py-16 border-b border-zinc-100 font-sans">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-10">
            <Skeleton className="h-9 w-64 mx-auto mb-3 bg-zinc-200/70" />
            <Skeleton className="h-4 w-80 mx-auto bg-zinc-200/70" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-200/80 p-6 bg-white space-y-4"
              >
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20 rounded-full bg-zinc-200/70" />
                  <Skeleton className="h-6 w-24 rounded-full bg-zinc-200/70" />
                </div>
                <Skeleton className="h-6 w-3/4 bg-zinc-200/70" />
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-full bg-zinc-200/70" />
                  <Skeleton className="h-3.5 w-5/6 bg-zinc-200/70" />
                </div>
                <Skeleton className="h-10 w-32 rounded-full bg-zinc-200/70" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (activeJobs.length === 0) {
    return null;
  }

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenApply = (job: JobItem) => {
    setSelectedJob(job);
    setApplicant({ name: "", phone: "", address: "" });
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;

    const trimmedName = applicant.name.trim();
    const trimmedPhone = applicant.phone.trim();
    const trimmedAddress = applicant.address.trim();

    submitJobApplication({
      jobId: selectedJob._id,
      position: selectedJob.position,
      workMode: selectedJob.workMode,
      name: trimmedName,
      phone: trimmedPhone,
      address: trimmedAddress,
    }).catch(() => {});

    const message = [
      `Hi CrevionAds, I would like to apply for the *${selectedJob.position}* (${selectedJob.workMode}) position.`,
      ``,
      `*Name:* ${trimmedName}`,
      `*Phone:* ${trimmedPhone}`,
      `*Address:* ${trimmedAddress}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/918113908262?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSelectedJob(null);
  };

  return (
    <section id="careers" className="bg-white py-12 md:py-16 border-b border-zinc-100 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#6A00FF] bg-[#F5F2FF] px-3.5 py-1.5 rounded-full mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            We&apos;re Hiring
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Join Our Team<span className="text-[#6A00FF]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] mt-2 max-w-xl mx-auto">
            Explore open roles and build impactful digital experiences with CrevionAds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeJobs.map((job) => {
            const isExpanded = !!expandedIds[job._id];
            const isLong = (job.description || "").length > 140;

            return (
              <div
                key={job._id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 hover:border-[#6A00FF]/40 hover:shadow-[0_14px_34px_-14px_rgba(52,35,108,0.18)] transition-all duration-300"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F2E8FF] text-[#34236C]">
                      <MapPin className="w-3 h-3 text-[#6A00FF]" />
                      {job.workMode}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-zinc-100 text-[#4B5563]">
                      <Clock className="w-3 h-3" />
                      {job.experience}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#111111] tracking-tight mb-2.5">
                    {job.position}
                  </h3>

                  <p
                    className={`text-sm text-[#4B5563] leading-relaxed whitespace-pre-line ${
                      isExpanded ? "" : "line-clamp-3"
                    }`}
                  >
                    {job.description}
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(job._id)}
                      className="mt-1.5 text-xs font-semibold text-[#6A00FF] hover:underline"
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100">
                  <button
                    type="button"
                    onClick={() => handleOpenApply(job)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#34236C] hover:bg-[#6A00FF] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Apply Now
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Application Form Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="relative w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6A00FF]">
                  Apply for Position
                </span>
                <h3 className="font-display text-xl font-semibold text-[#111111] mt-0.5">
                  {selectedJob.position}
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {selectedJob.workMode} • {selectedJob.experience}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close application form"
                className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#111111] hover:bg-zinc-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#4B5563] uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={applicant.name}
                  onChange={(e) => setApplicant((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your name"
                  className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-xl px-4 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-0"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#4B5563] uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={applicant.phone}
                  onChange={(e) => setApplicant((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="Enter your phone number"
                  className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-xl px-4 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-0"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#4B5563] uppercase tracking-wider">
                  Address
                </label>
                <textarea
                  required
                  rows={3}
                  value={applicant.address}
                  onChange={(e) => setApplicant((prev) => ({ ...prev, address: e.target.value }))}
                  placeholder="Enter your address"
                  className="w-full bg-[#F8F6FF] border border-zinc-200 text-[#111111] rounded-xl px-4 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-0 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="flex-1 px-4 py-2.5 rounded-full border border-zinc-200 text-[#6B7280] hover:bg-zinc-100 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#34236C] hover:bg-[#6A00FF] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Send via WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

