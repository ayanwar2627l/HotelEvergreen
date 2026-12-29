import { motion } from "framer-motion";
import { WHY_CHOOSE_DATA } from "@/data/hotelData";

const WhyChooseSection = () => {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#1B3022] text-[#FAF8F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D9C5A0] font-semibold mb-4">
              The Evergreen Promise
            </p>
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-medium mb-6">
              Why Guests Choose{" "}
              <span className="italic text-[#D9C5A0]">Hotel Evergreen</span>
            </h2>
            <p className="text-[#FAF8F3]/75 text-sm sm:text-base leading-relaxed font-light max-w-md">
              We focus on what truly matters during a journey to Valmiki
              Nagar—genuine hospitality, restful rooms, and a peaceful base
              surrounded by nature.
            </p>
          </motion.div>

          {/* Right 4 Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_DATA.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="rounded-[24px] bg-white/[0.04] border border-white/10 p-6 sm:p-7 hover:bg-white/[0.07] transition-colors duration-300"
              >
                <span className="font-cormorant text-2xl text-[#D9C5A0] block mb-4">
                  {item.number}
                </span>
                <h3 className="font-cormorant text-2xl font-medium text-[#FAF8F3] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#FAF8F3]/75 leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
