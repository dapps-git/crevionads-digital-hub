import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { fetchServices } from "@/lib/api";
import { SERVICES_CATALOG } from "@/data/servicesCatalog";

interface ServiceItem {
  _id?: string;
  id?: string;
  title: string;
  slug?: string;
  desc?: string;
  image?: string;
}

const fallbackServices: ServiceItem[] = [
  {
    id: "web-design",
    slug: "web-design",
    title: "Web Design",
    image: "/services/web-design.webp",
  },
  {
    id: "ux-ui-design",
    slug: "ux-ui-design",
    title: "UX/UI Design",
    image: "/services/ux-ui-design.webp",
  },
  {
    id: "app-develop",
    slug: "app-development",
    title: "App Development",
    image: "/services/app-develop.webp",
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    image: "/services/web-development.webp",
  },
];

const getFallbackImage = (title: string, slug?: string): string | undefined => {
  const key = `${slug || ""} ${title}`.toLowerCase();
  if (key.includes("web design")) return "/services/web-design.webp";
  if (key.includes("ui") || key.includes("ux")) return "/services/ux-ui-design.webp";
  if (key.includes("app")) return "/services/app-develop.webp";
  if (key.includes("web development") || key.includes("web dev")) return "/services/web-development.webp";
  return undefined;
};

export const ServicesShowcaseSection = () => {
  const { data: apiServices } = useQuery<ServiceItem[]>({
    queryKey: ["services"],
    queryFn: fetchServices,
  });

  const services: ServiceItem[] = SERVICES_CATALOG.map((cat) => {
    const dbMatch = Array.isArray(apiServices)
      ? apiServices.find(
          (s: any) =>
            !s.parentService &&
            (s.slug?.toLowerCase() === cat.slug ||
              s.title?.toLowerCase() === cat.title.toLowerCase())
        )
      : undefined;

    return dbMatch
      ? {
          ...cat,
          ...dbMatch,
          slug: dbMatch.slug || cat.slug,
        }
      : {
          id: cat.slug,
          slug: cat.slug,
          title: cat.title,
          desc: cat.desc,
        };
  });

  return (
    <section id="services" className="bg-white py-12 md:py-16 border-b border-zinc-100 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-7">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Our Services<span className="text-[#6A00FF]">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const cardImage = service.image || getFallbackImage(service.title, service.slug);
            const targetPath = service.slug ? `/services/${service.slug}` : undefined;

            const cardContent = cardImage ? (
              <div className="relative rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] aspect-square group bg-[#F5F2FF]">
                <img
                  src={cardImage}
                  alt={service.title}
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {!service.image && (
                  <div className="sr-only">{service.title}</div>
                )}
              </div>
            ) : (
              <div
                className="relative rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] aspect-square p-7 flex flex-col justify-between group border border-[#34236C]/10"
                style={{
                  background:
                    "radial-gradient(circle at 18% 25%, rgba(145, 75, 255, 0.35) 0%, rgba(145, 75, 255, 0) 60%), radial-gradient(circle at 85% 80%, rgba(255, 224, 0, 0.4) 0%, rgba(255, 224, 0, 0) 58%), linear-gradient(135deg, #F2E8FF 0%, #FFFFFF 55%, #FFFBEB 100%)",
                }}
              >
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#111111] tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <div className="w-10 h-1 rounded-full bg-[#6A00FF]" />
                </div>
                {service.desc && (
                  <p className="text-sm text-[#111111]/75 line-clamp-4 leading-relaxed">
                    {service.desc}
                  </p>
                )}
              </div>
            );

            return targetPath ? (
              <Link
                key={service._id || service.id || service.slug || index}
                to={targetPath}
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A00FF] rounded-[24px]"
              >
                {cardContent}
              </Link>
            ) : (
              <div key={service._id || service.id || index}>{cardContent}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
