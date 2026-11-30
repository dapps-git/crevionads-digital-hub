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
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Our Services<span className="text-[#6A00FF]">.</span>
          </h2>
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
