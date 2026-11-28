const showcaseServices = [
  {
    id: "web-design",
    title: "Web Design",
    image: "/services/web-design.webp",
  },
  {
    id: "ux-ui-design",
    title: "UX/UI Design",
    image: "/services/ux-ui-design.webp",
  },
  {
    id: "app-develop",
    title: "App Development",
    image: "/services/app-develop.webp",
  },
  {
    id: "web-development",
    title: "Web Development",
    image: "/services/web-development.webp",
  },
];

export const ServicesShowcaseSection = () => {
  return (
    <section id="services" className="bg-white py-20 md:py-24 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B7280] mb-3">
              Our Services
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.16]">
              App and web development
              <br />
              for growing businesses<span className="text-[#6A00FF]">.</span>
            </h2>
          </div>

          <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
            From the first wireframe to launch and long-term support, all in-house.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {showcaseServices.map((service) => (
            <div
              key={service.id}
              className="rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] aspect-square"
            >
              <img
                src={service.image}
                alt={service.title}
                width={360}
                height={360}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
