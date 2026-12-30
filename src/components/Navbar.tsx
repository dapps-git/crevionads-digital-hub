import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchServices } from "@/lib/api";
import { SERVICES_CATALOG } from "@/data/servicesCatalog";
import lightHeroLogo from "@/assets/crevion_ads_logo.webp";
import darkBgLogo from "@/assets/crevionads_logo.webp";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const { data: services } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
  });

  const mainServices = SERVICES_CATALOG.map((cat) => {
    const dbMatch = (services || []).find(
      (s: any) =>
        !s.parentService &&
        (s.slug?.toLowerCase() === cat.slug ||
          s.title?.toLowerCase() === cat.title.toLowerCase())
    );
    return {
      _id: dbMatch?._id || cat.slug,
      title: dbMatch?.title || cat.title,
      slug: dbMatch?.slug || cat.slug,
    };
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      if (location.pathname === "/") {
        const sections = navLinks.map((link) => document.querySelector(link.href));
        let current = "";

        for (const section of sections) {
          if (section) {
            const sectionTop = (section as HTMLElement).offsetTop;
            if (window.scrollY >= sectionTop - 150) {
              current = "#" + section.id;
            }
          }
        }

        if (current) {
          setActiveSection(current);
        } else if (window.scrollY < 100) {
          setActiveSection("#home");
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
      return;
    }

    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isLightHero = location.pathname === "/" && !scrolled;
  const isLightBar = true;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightHero
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shadow-sm"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => smoothScroll(e, "#home")}
            className="flex-shrink-0 flex items-center"
          >
            <img
              src={isLightBar ? lightHeroLogo : darkBgLogo}
              alt="Crevion.ads"
              width={180}
              height={64}
              className={`h-14 md:h-16 w-auto object-contain transition-all duration-300 ${
                isLightBar ? "" : "brightness-110"
              }`}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-7 items-center">
            {navLinks.map((link) => {
              if (link.label === "Services") {
                return (
                  <div key={link.label} className="relative group py-2">
                    <Link
                      to={link.href}
                      className={`text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 flex items-center gap-1 ${
                        location.pathname.startsWith("/services")
                          ? isLightBar
                            ? "text-[#4A12B0]"
                            : "text-brand-primary"
                          : isLightBar
                            ? "text-[#111111] hover:text-[#6A00FF]"
                            : "text-zinc-200 hover:text-white"
                      }`}
                    >
                      {link.label}
                      <svg
                        className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180 opacity-80"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </Link>

                    {/* Dropdown */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-56 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 z-50">
                      <div className="p-2 border border-white/10 shadow-2xl backdrop-blur-2xl bg-[#0a0616]/95 rounded-xl flex flex-col gap-1">
                        {mainServices.length > 0 ? (
                          mainServices.map((service: any) => (
                            <Link
                              key={service._id}
                              to={`/services/${service.slug}`}
                              className="px-4 py-2.5 text-left text-[10px] font-bold uppercase tracking-wider text-zinc-300 hover:text-brand-primary hover:bg-white/5 rounded-lg transition-all duration-200"
                            >
                              {service.title}
                            </Link>
                          ))
                        ) : (
                          <span className="px-4 py-2 text-xs text-zinc-500 italic">
                            No services loaded
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              }

              if (link.href.startsWith("/")) {
                const isActiveRoute =
                  link.href === "/"
                    ? location.pathname === "/"
                    : location.pathname === link.href ||
                      (link.href === "/blogs" && location.pathname.startsWith("/blog"));
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-[#6A00FF] after:transition-all after:duration-300 ${
                      isActiveRoute
                        ? isLightBar
                          ? "text-[#4A12B0] after:w-full"
                          : "text-brand-primary after:w-full"
                        : isLightBar
                          ? "text-[#111111] hover:text-[#6A00FF] after:w-0 hover:after:w-full"
                          : "text-zinc-200 hover:text-white after:w-0 hover:after:w-full"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className={`text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-[#6A00FF] after:transition-all after:duration-300 ${
                    activeSection === link.href
                      ? isLightBar
                        ? "text-[#4A12B0] after:w-full"
                        : "text-brand-primary after:w-full"
                      : isLightBar
                        ? "text-[#111111] hover:text-[#6A00FF] after:w-0 hover:after:w-full"
                        : "text-zinc-200 hover:text-white after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 transition-colors ${
              isLightBar ? "text-[#111111]" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className={`md:hidden overflow-hidden border-t transition-all duration-200 ${
            isLightBar
              ? "bg-white/95 backdrop-blur-lg border-black/10"
              : "bg-[#0a0616]/95 backdrop-blur-lg border-white/10"
          }`}
        >
            <div className="px-6 py-5 flex flex-col gap-3">
              {navLinks.map((link) => {
                if (link.label === "Services") {
                  return (
                    <div key={link.label} className="flex flex-col gap-1.5 py-1">
                      <Link
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`text-base font-bold uppercase tracking-widest text-left py-1.5 transition-colors ${
                          isLightBar
                            ? "text-[#111111] hover:text-[#6A00FF]"
                            : "text-zinc-200 hover:text-white"
                        }`}
                      >
                        Services
                      </Link>
                      <div
                        className={`flex flex-col gap-2 pl-4 border-l ml-1 ${
                          isLightBar ? "border-black/15" : "border-white/10"
                        }`}
                      >
                        {mainServices.length > 0 ? (
                          mainServices.map((service: any) => (
                            <Link
                              key={service._id}
                              to={`/services/${service.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className={`text-xs font-bold uppercase tracking-wider py-1.5 transition-colors ${
                                isLightBar
                                  ? "text-[#4B445C] hover:text-[#6A00FF]"
                                  : "text-zinc-300 hover:text-brand-primary"
                              }`}
                            >
                              {service.title}
                            </Link>
                          ))
                        ) : (
                          <span className="text-xs text-zinc-500 italic py-1">
                            No services loaded
                          </span>
                        )}
                      </div>
                    </div>
                  );
                }

                if (link.href.startsWith("/")) {
                  return (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-base font-bold uppercase tracking-widest transition-colors py-1.5 ${
                        location.pathname === link.href
                          ? isLightBar
                            ? "text-[#6A00FF]"
                            : "text-brand-primary"
                          : isLightBar
                            ? "text-[#111111] hover:text-[#6A00FF]"
                            : "text-zinc-200 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                }

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => smoothScroll(e, link.href)}
                    className={`text-base font-bold uppercase tracking-widest transition-colors py-1.5 ${
                      activeSection === link.href
                        ? isLightBar
                          ? "text-[#6A00FF]"
                          : "text-brand-primary"
                        : isLightBar
                          ? "text-[#111111] hover:text-[#6A00FF]"
                          : "text-zinc-200 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
        </div>
      )}
    </header>
  );
};
