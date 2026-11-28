import { motion } from "framer-motion";

const stats = [
  { value: "3+", label: "Years of Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Brands Scaled" },
];

export const YearsStatSection = () => {
  return (
    <section
      id="about"
      className="bg-white py-16 md:py-24 px-6 sm:px-10 lg:px-16 border-b border-zinc-100 font-sans"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Eyebrow */}
          <div className="lg:col-span-4">
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280] pt-2">
              About Us
            </span>
          </div>

          {/* Right Editorial Content & Stats */}
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-[-0.03em] text-[#111111] leading-[1.18] mb-10 max-w-2xl"
            >
              We build websites, AI apps and marketing systems that help businesses grow.
            </motion.h2>

            {/* Two-column description */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-14 text-sm sm:text-[15px] text-[#6B7280] leading-relaxed"
            >
              <p>
                CrevionAds is a web development, AI software, and digital marketing agency in Kerala, India. Over the past 3+ years, we&apos;ve built high-converting websites, ERP platforms, and growth campaigns for ambitious businesses.
              </p>
              <p>
                Strategy, UI/UX design, development, SEO, and performance marketing all happen in-house. From the first call to long after launch, you work with one dedicated team that knows your brand inside out.
              </p>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-3 gap-4 sm:gap-12"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#34236C] mb-1.5 sm:mb-2">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-sm font-medium text-[#111111] leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
