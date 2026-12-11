import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { API_BASE_URL } from "@/lib/api";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Lock, Mail, Loader2 } from "lucide-react";
import crevionLogo from "@/assets/crevion_ads_logo.webp";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        login(data);
        toast.success("Welcome back, Admin!");
        navigate("/admin/dashboard");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      toast.error("Something went wrong. Is the backend running?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 font-sans"
      style={{
        background:
          "radial-gradient(circle at 18% 25%, rgba(145, 75, 255, 0.22) 0%, rgba(145, 75, 255, 0) 52%), radial-gradient(circle at 85% 78%, rgba(255, 224, 0, 0.25) 0%, rgba(255, 224, 0, 0) 52%), linear-gradient(135deg, #F5F2FF 0%, #FFFFFF 55%, #FFFBEB 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img
            src={crevionLogo}
            alt="CrevionAds"
            width={180}
            height={89}
            className="h-14 w-auto mx-auto mb-4 object-contain"
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] mb-1.5">
            Admin Portal<span className="text-[#6A00FF]">.</span>
          </h1>
          <p className="text-[#6B7280] text-sm">Secure access for CrevionAds management</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-[0_16px_44px_-14px_rgba(52,35,108,0.16)] border border-zinc-200/80">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#111111] ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F8F6FF] border border-zinc-200 rounded-xl py-3 pl-11 pr-4 text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#6A00FF]/30 focus:border-[#6A00FF] transition-all"
                  placeholder="admin@crevionads.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#111111] ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] w-5 h-5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#F8F6FF] border border-zinc-200 rounded-xl py-3 pl-11 pr-4 text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#6A00FF]/30 focus:border-[#6A00FF] transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#34236C] hover:bg-[#231550] text-white py-3.5 rounded-xl flex items-center justify-center gap-2 font-bold transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
