import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import crevionLogo from "@/assets/crevion_ads_logo.webp";

interface TechTool {
  name: string;
  icon?: string;
  svg?: JSX.Element;
}

const techTools: TechTool[] = [
  {
    name: "Adobe Photoshop",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect width="24" height="24" rx="5" fill="#001E36" />
        <text x="4.2" y="16.5" fill="#31A8FF" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
          Ps
        </text>
      </svg>
    ),
  },
  {
    name: "Adobe Illustrator",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect width="24" height="24" rx="5" fill="#330000" />
        <text x="5.2" y="16.5" fill="#FF9A00" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
          Ai
        </text>
      </svg>
    ),
  },
  { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" },
  {
    name: "Canva",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="11" fill="#00C4CC" />
        <path
          d="M15.2 14.3c-.7 1.1-1.9 1.8-3.3 1.8-2.2 0-3.8-1.7-3.8-4.1 0-2.5 1.7-4.2 3.9-4.2 1.4 0 2.5.6 3.1 1.6l-1.5.9c-.3-.5-.9-.9-1.6-.9-1.2 0-2.1 1-2.1 2.6 0 1.5.9 2.5 2.1 2.5.8 0 1.4-.4 1.8-1l1.4.8z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "CapCut",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M5 7l10 5-10 5V7z" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M19 7l-10 5 10 5V7z" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  { name: "Claude AI", icon: "https://cdn.simpleicons.org/anthropic/191919" },
  { name: "Antigravity", icon: "https://cdn.simpleicons.org/googlegemini/4285F4" },
  {
    name: "AWS",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M6.5 13.5c3.5 2.4 7.8 2.4 11.2.2"
          stroke="#FF9900"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M16.2 12.6l2.1.6-.7 2"
          stroke="#FF9900"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="4.5" y="11" fill="#232F3E" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
          AWS
        </text>
      </svg>
    ),
  },
  { name: "Namecheap", icon: "https://cdn.simpleicons.org/namecheap/DE3723" },
  { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/000000" },
  { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/000000" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
  { name: "Google Analytics", icon: "https://cdn.simpleicons.org/googleanalytics/E37400" },
  { name: "Google Search Console", icon: "https://cdn.simpleicons.org/googlesearchconsole/458CF5" },
  { name: "Semrush", icon: "https://cdn.simpleicons.org/semrush/FF642D" },
  { name: "Meta Ads", icon: "https://cdn.simpleicons.org/meta/0467DF" },
  { name: "Google Ads", icon: "https://cdn.simpleicons.org/googleads/4285F4" },
  { name: "WordPress", icon: "https://cdn.simpleicons.org/wordpress/21759B" },
  { name: "Shopify", icon: "https://cdn.simpleicons.org/shopify/7AB55C" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/company/crevion-ads/",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/crevion.ads?utm_source=qr",
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/share/193DC9qBVu/?mibextid=wwXIfr",
  },
];

const officeLocations = {
  valanchery: {
    label: "CrevionAds Office (KPM Arcade, Valanchery)",
    mapsUrl: "https://www.google.com/maps/place/Crevion+ads/@10.8897471,76.0622695,15z",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7835.943613249726!2d76.06226949357908!3d10.8897471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7b78e229683c3%3A0x88e1cb4c8d402fb0!2sCrevion%20ads!5e0!3m2!1sen!2sin!4v1786528575768!5m2!1sen!2sin",
  },
  calicut: {
    label: "CrevionAds Office (Phase 2, 1st Floor, HiLITE Business Park, Calicut)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=HiLITE+Business+Park,+Kozhikode,+Kerala",
    embedUrl:
      "https://maps.google.com/maps?q=HiLITE+Business+Park,+Kozhikode,+Kerala&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
} as const;

export const Footer = () => {
  const [activeLocation, setActiveLocation] = useState<keyof typeof officeLocations | null>(null);
  const currentLocation = activeLocation ? officeLocations[activeLocation] : null;

  return (
    <footer id="contact" className="bg-[#FFD500] text-[#111111] font-sans overflow-hidden">
      {/* ── Tools Train Animation Strip (Icons Only) ── */}
      <div className="border-b border-[#111111]/15 bg-[#FFE14D]/60 py-4 overflow-hidden">
        <div className="animate-marquee-train items-center gap-6">
          {[...techTools, ...techTools].map((tool, index) => (
            <div
              key={`${tool.name}-${index}`}
              title={tool.name}
              className="w-11 h-11 rounded-full bg-white/95 border border-[#111111]/10 shadow-sm flex items-center justify-center flex-shrink-0 transition-transform duration-200 hover:scale-110"
            >
              {tool.svg ? (
                tool.svg
              ) : (
                <img
                  src={tool.icon}
                  alt={tool.name}
                  loading="lazy"
                  width={20}
                  height={20}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-5 h-5 object-contain"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Main Footer Content ── */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-8">
        {/* Top Row: CTA + Social Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#111111]/15 items-center">
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-[#111111]/85 max-w-md leading-relaxed mb-7 font-medium">
              Ready to turn your idea into a digital experience? Share your goals with us, and let&apos;s start building something meaningful together.
            </p>
            <a
              href="https://wa.me/918113908262?text=Hi%20I%20would%20like%20to%20start%20a%20project%20with%20CrevionAds"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#34236C] hover:bg-[#231550] text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-lg hover:scale-[1.02]"
            >
              Start a Project
            </a>
          </div>

          {/* Social Links (Full-width row style matching reference) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="border-t border-[#111111]/20">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-4 border-b border-[#111111]/20 text-base sm:text-lg font-semibold text-[#111111] hover:text-[#34236C] transition-colors group"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Info Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-12 border-b border-[#111111]/15">
          {/* Navigation */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#111111]/75">
              <li>
                <a href="#home" className="hover:text-[#111111] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#111111] transition-colors">
                  Our projects
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#111111] transition-colors">
                  Our services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#111111] transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918113908262"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#111111] hover:text-[#34236C] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Sales Enquiries */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-4">
              Sales Enquiries
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#111111]/80">
              <li>
                <a
                  href="mailto:crevionads@gmail.com"
                  className="hover:text-[#34236C] transition-colors break-all"
                >
                  crevionads@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918113908262"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#34236C] transition-colors"
                >
                  🇮🇳 +91 81139 08262
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917907470108"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#34236C] transition-colors"
                >
                  🇮🇳 +91 79074 70108
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971542545909"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#34236C] transition-colors"
                >
                  🇦🇪 +971 54 254 5909
                </a>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-4">
              Locations
            </h3>
            <div className="space-y-3.5 text-sm font-medium text-[#111111]/80 leading-relaxed">
              <button
                type="button"
                onClick={() => setActiveLocation("calicut")}
                className="flex items-start gap-2 text-left hover:text-[#34236C] transition-colors group"
              >
                <MapPin className="w-4 h-4 text-[#34236C] flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <span>
                  <span className="block font-semibold text-[#111111]">Head Office</span>
                  HiLITE Business Park,
                  <br />
                  Phase 2, 1st Floor,
                  <br />
                  Calicut, Kerala
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveLocation("valanchery")}
                className="flex items-start gap-2 text-left hover:text-[#34236C] transition-colors group"
              >
                <MapPin className="w-4 h-4 text-[#34236C] flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <span>
                  CrevionAds
                  <br />
                  1st Floor, KPM Arcade,
                  <br />
                  Calicut Rd, Valanchery,
                  <br />
                  Kerala 676552
                </span>
              </button>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#111111]/75">
              <li>
                <a href="#" className="hover:text-[#111111] transition-colors">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#111111] transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Logo & Copyright (Mobile: Logo first, then Copyright) */}
        <div className="pt-6 flex flex-col-reverse md:flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#111111]/75 text-center sm:text-left">
            <p>© 2026 Crevion.ads. All rights reserved.</p>
            <p>Developed &amp; Designed in Kerala, India</p>
          </div>

          <div className="flex justify-center">
            <img
              src={crevionLogo}
              alt="CrevionAds"
              width={360}
              height={178}
              loading="lazy"
              className="h-28 sm:h-40 md:h-48 lg:h-56 w-auto object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* Google Maps Popover Modal */}
      {currentLocation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setActiveLocation(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#0a0616] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center px-5 py-4 border-b border-white/5 bg-white/5 gap-3">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <MapPin size={14} className="text-amber-400 flex-shrink-0" />
                <span>{currentLocation.label}</span>
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={currentLocation.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 transition-colors text-xs font-bold uppercase tracking-wider border border-amber-400/20 rounded-md px-2.5 py-1 bg-amber-400/10"
                >
                  Open Maps ↗
                </a>
                <button
                  type="button"
                  onClick={() => setActiveLocation(null)}
                  className="text-zinc-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-wider border border-white/10 rounded-md px-2.5 py-1 bg-white/5"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="aspect-[16/10] w-full">
              <iframe
                key={activeLocation}
                src={currentLocation.embedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={currentLocation.label}
              />
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
