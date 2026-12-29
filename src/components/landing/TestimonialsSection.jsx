import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/hotelData";

const TestimonialsSection = () => {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#FAF8F3] border-t border-[#E3DAC9]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#2C4C32] font-semibold mb-3">
            Guest Stories
          </p>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-medium text-[#1C241E]">
            Words from Our{" "}
            <span className="italic text-[#2C4C32]">Guests</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS_DATA.map((review, idx) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="rounded-[26px] bg-[#F5F2EB] border border-[#E3DAC9] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-[#B89352]/70 mb-5" strokeWidth={1.4} />
                <p className="font-cormorant italic text-xl sm:text-2xl text-[#1C241E] leading-relaxed mb-6">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <footer className="pt-5 border-t border-[#E3DAC9]">
                <p className="text-sm font-semibold text-[#1C241E]">
                  {review.name}
                </p>
                <p className="text-xs text-[#5A6258] mt-0.5">{review.location}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
