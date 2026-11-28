import { motion } from "framer-motion";

const showcaseServices = [
  {
    id: "web-design",
    title: "Web Design",
    image: "/services/web-design.jpg",
  },
  {
    id: "ux-ui-design",
    title: "UX/UI Design",
    image: "/services/ux-ui-design.jpg",
  },
  {
    id: "app-develop",
    title: "App Development",
    image: "/services/app-develop.jpg",
  },
  {
    id: "web-development",
    title: "Web Development",
    image: "/services/web-development.jpg",
  },
];

export const ServicesShowcaseSection = () => {
  return (
    <section id="services" className="bg-white py-20 md:py-24 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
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

        {/* 4 Exact Service Card Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {showcaseServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-[24px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-transform duration-300 aspect-square"
            >
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
