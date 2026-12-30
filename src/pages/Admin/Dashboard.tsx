import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LogOut, Plus, Edit, Trash2, Search, X, 
  FileText, Briefcase, Settings, Menu, MessageSquare, UserPlus, Users, RefreshCw
} from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchServices, fetchBlogs, fetchWorks, fetchTestimonials, fetchJobs, fetchApplications, API_BASE_URL } from "@/lib/api";
import AdminForm from "@/components/Admin/AdminForm";
import crevionLogo from "@/assets/crevion_ads_logo.webp";

const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("services");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Queries
  const { data: services } = useQuery({ queryKey: ["services"], queryFn: fetchServices });
  const { data: blogs } = useQuery({ queryKey: ["blogs"], queryFn: fetchBlogs });
  const { data: works } = useQuery({ queryKey: ["works"], queryFn: fetchWorks });
  const { data: testimonials } = useQuery({ queryKey: ["testimonials"], queryFn: fetchTestimonials });
  const { data: jobs } = useQuery({ queryKey: ["jobs"], queryFn: fetchJobs });
  const { data: applications } = useQuery({
    queryKey: ["applications"],
    queryFn: () => fetchApplications(admin?.token || ""),
    enabled: !!admin?.token,
  });

  // Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: async ({ id, type }: { id: string, type: string }) => {
      const response = await fetch(`${API_BASE_URL}/${type}/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${admin?.token}`
        }
      });
      if (!response.ok) throw new Error("Delete failed");
      return response.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [variables.type] });
      const singular = variables.type === "works" ? "project" : variables.type.slice(0, -1);
      toast.success(`${singular} deleted successfully`);
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      deleteMutation.mutate({ id, type: activeTab });
    }
  };

  const syncServicesMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`${API_BASE_URL}/services/seed`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${admin?.token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to sync services");
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      toast.success(data?.message || "Services synced!");
    },
    onError: (err: any) => {
      toast.error(err.message || "Failed to sync services");
    },
  });

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
    toast.success("Logged out successfully");
  };

  const getActiveData = () => {
    switch (activeTab) {
      case "services": return services;
      case "blogs": return blogs;
      case "works": return works;
      case "testimonials": return testimonials;
      case "jobs": return jobs;
      case "applications": return applications;
      default: return [];
    }
  };

  const navItems = [
    { id: "services", label: "Services", icon: Settings, count: services?.length || 0 },
    { id: "blogs", label: "Blogs", icon: FileText, count: blogs?.length || 0 },
    { id: "works", label: "Projects", icon: Briefcase, count: works?.length || 0 },
    { id: "testimonials", label: "Testimonials", icon: MessageSquare, count: testimonials?.length || 0 },
    { id: "jobs", label: "Hiring", icon: UserPlus, count: jobs?.length || 0 },
    { id: "applications", label: "Applications", icon: Users, count: applications?.length || 0 },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6FF] text-[#111111] flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-zinc-200 bg-white/95 backdrop-blur-xl sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <img
            src={crevionLogo}
            alt="CrevionAds"
            width={120}
            height={59}
            className="h-9 w-auto object-contain"
          />
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F2E8FF] text-[#34236C]">
            Admin
          </span>
        </div>
        <button 
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="p-2 text-[#4B5563] hover:text-[#111111]"
        >
          {isMobileSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed md:relative inset-y-0 left-0 w-64 border-r border-zinc-200 bg-white p-6 flex flex-col z-50 transition-transform duration-300 transform
        ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <div className="mb-8 hidden md:flex items-center justify-between pb-5 border-b border-zinc-100">
          <img
            src={crevionLogo}
            alt="CrevionAds"
            width={130}
            height={64}
            className="h-10 w-auto object-contain"
          />
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F2E8FF] text-[#34236C]">
            Admin
          </span>
        </div>

        <nav className="space-y-1.5 flex-grow">
          {navItems.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setIsMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? "bg-[#34236C] text-white shadow-sm"
                  : "text-[#6B7280] hover:bg-[#F5F2FF] hover:text-[#34236C]"
              }`}
            >
              <span className="flex items-center gap-3">
                <tab.icon size={19} />
                <span className="font-medium text-sm">{tab.label}</span>
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  activeTab === tab.id
                    ? "bg-white/20 text-white"
                    : "bg-[#F5F2FF] text-[#34236C]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#6B7280] hover:bg-red-50 hover:text-red-600 transition-all mt-auto"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 overflow-x-hidden">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold capitalize text-[#111111]">
              {activeTab === "works" ? "Projects" : activeTab === "jobs" ? "Hiring" : activeTab} Management
            </h1>
            <p className="text-[#6B7280] text-sm mt-1">Manage your website&apos;s dynamic content</p>
          </div>
          
          {activeTab !== "applications" && (
            <div className="flex flex-wrap items-center gap-2.5">
              {activeTab === "services" && (
                <button
                  type="button"
                  disabled={syncServicesMutation.isPending}
                  onClick={() => syncServicesMutation.mutate()}
                  className="bg-white border border-[#34236C]/25 hover:bg-[#F2E8FF] text-[#34236C] font-semibold flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl shadow-sm transition-colors text-sm disabled:opacity-60"
                >
                  <RefreshCw size={16} className={syncServicesMutation.isPending ? "animate-spin" : ""} />
                  <span>{syncServicesMutation.isPending ? "Syncing..." : "Sync 6 + 36 Services"}</span>
                </button>
              )}
              <button 
                onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
                className="bg-[#34236C] hover:bg-[#231550] text-white font-semibold flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl shadow-sm transition-colors"
              >
                <Plus size={20} /> Add New {activeTab === "works" ? "project" : activeTab.slice(0, -1)}
              </button>
            </div>
          )}
        </header>

        {/* Content Table Container */}
        <div className="bg-white overflow-x-auto border border-zinc-200/90 shadow-sm rounded-2xl">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#F8F6FF]">
                <th className="px-6 py-4 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                  {activeTab === "testimonials"
                    ? "Client Name"
                    : activeTab === "jobs"
                      ? "Position"
                      : activeTab === "applications"
                        ? "Applicant"
                        : "Title"}
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                  {activeTab === "testimonials"
                    ? "Company & Role"
                    : activeTab === "jobs"
                      ? "Mode & Experience"
                      : activeTab === "applications"
                        ? "Position & Contact"
                        : "Category"}
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#6B7280] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {getActiveData()?.map((item: any) => (
                <tr key={item._id} className="hover:bg-[#F8F6FF]/60 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <img src={item.image} className="w-10 h-10 rounded-lg object-cover bg-zinc-100 shrink-0" alt="" />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-[#F5F2FF] flex items-center justify-center text-[#34236C] shrink-0">
                          <FileText size={18} />
                        </div>
                      )}
                      <span className="font-medium text-sm text-[#111111] line-clamp-1">
                        {activeTab === "testimonials" || activeTab === "applications"
                          ? item.name
                          : activeTab === "jobs"
                            ? item.position
                            : item.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#6B7280] text-xs">
                    {activeTab === "applications" ? (
                      <div className="space-y-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#F5F2FF] text-[#34236C] font-medium">
                          {item.position}{item.workMode ? ` (${item.workMode})` : ""}
                        </span>
                        <div className="text-[#111111] font-medium">{item.phone}</div>
                        <div className="text-[#6B7280] line-clamp-2 max-w-xs">{item.address}</div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md bg-[#F5F2FF] text-[#34236C] font-medium">
                          {activeTab === "testimonials" 
                            ? `${item.company} (${item.role})` 
                            : activeTab === "jobs"
                              ? `${item.workMode} • ${item.experience}${item.isActive === false ? " (Closed)" : ""}`
                              : (item.slug || item.category || "N/A")}
                        </span>
                        {activeTab === "services" && item.parentService?.title && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-800">
                            Inner of {item.parentService.title}
                          </span>
                        )}
                        {activeTab === "blogs" && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                              item.status === "Draft"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {item.status === "Draft" ? "Draft" : "Published"}
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-[#6B7280] text-xs whitespace-nowrap">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {activeTab === "services" && !item.parentService && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingItem({ parentService: item._id });
                            setIsModalOpen(true);
                          }}
                          title={`Add inner service under ${item.title}`}
                          className="px-2.5 py-1.5 hover:bg-[#F2E8FF] rounded-lg text-xs font-semibold text-[#34236C] transition-colors inline-flex items-center gap-1"
                        >
                          <Plus size={14} />
                          <span>Inner</span>
                        </button>
                      )}
                      {activeTab !== "applications" && (
                        <button 
                          onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                          className="p-2 hover:bg-[#F5F2FF] rounded-lg text-[#6B7280] hover:text-[#34236C] transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(item._id)}
                        className="p-2 hover:bg-red-50 rounded-lg text-[#6B7280] hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!getActiveData() || getActiveData()?.length === 0) && (
            <div className="py-20 text-center text-[#6B7280] flex flex-col items-center gap-3">
              <div className="p-4 rounded-full bg-[#F5F2FF] text-[#34236C]">
                <Search size={32} className="opacity-40" />
              </div>
              <p>No items found. Click &quot;Add New&quot; to create one.</p>
            </div>
          )}
        </div>
      </main>

      {/* Modal Container */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-2xl bg-white text-[#111111] border border-zinc-200 rounded-3xl p-5 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6 sticky top-0 bg-white pt-1 pb-4 z-10 border-b border-zinc-100">
                <h2 className="text-xl md:text-2xl font-bold font-display text-[#111111]">
                  {(() => {
                    const label = activeTab === "works" ? "project" : activeTab.slice(0, -1);
                    return editingItem ? `Edit ${label}` : `Add New ${label}`;
                  })()}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 bg-zinc-100 rounded-full text-[#6B7280] hover:text-[#111111] transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <AdminForm 
                type={activeTab} 
                initialData={editingItem}
                onClose={() => { setIsModalOpen(false); setEditingItem(null); }} 
                onSuccess={() => {
                  queryClient.invalidateQueries({ queryKey: [activeTab] });
                  setEditingItem(null);
                }}
                token={admin?.token || ""}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
