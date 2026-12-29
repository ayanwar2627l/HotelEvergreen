import { motion } from "framer-motion";
import { MapPin, Clock, Sparkles } from "lucide-react";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 lg:py-32 bg-[#F5F2EB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Non-Overlapping Editorial Photography Grid */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4"
          >
            <div className="sm:col-span-8 relative rounded-[26px] overflow-hidden aspect-[4/5] bg-[#1B3022] shadow-[0_20px_50px_rgba(27,48,34,0.12)]">
              <img
                src="/images/uploaded/evergreen-entrance-lights.jpg"
                alt="Warmly lit entrance and reception of Hotel Evergreen at dusk"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="sm:col-span-4 flex flex-col gap-4">
              <div className="relative rounded-[22px] overflow-hidden flex-1 min-h-[160px] bg-[#1B3022] shadow-[0_16px_40px_rgba(27,48,34,0.1)]">
                <img
                  src="/images/uploaded/valmiki-canopy-sky.jpg"
                  alt="Forest canopy surrounding Valmiki Nagar"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="relative rounded-[22px] overflow-hidden flex-1 min-h-[160px] bg-[#1B3022] shadow-[0_16px_40px_rgba(27,48,34,0.1)]">
                <img
                  src="/images/uploaded/valmiki-green-waterway.jpg"
                  alt="Serene green waterway in Valmiki Nagar"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#2C4C32] font-semibold mb-4">
              About Hotel Evergreen
            </p>

            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-medium text-[#1C241E] mb-7">
              Your Comfort,{" "}
              <span className="italic text-[#2C4C32]">Our Priority.</span>
            </h2>

            <div className="w-16 h-[1px] bg-[#B89352] mb-7" />

            <div className="space-y-5 text-[#5A6258] text-base sm:text-[17px] leading-relaxed font-light">
              <p>
                Nestled in the serene town of Valmiki Nagar in West Champaran,
                Bihar, Hotel Evergreen offers a calm, welcoming retreat for
                travellers, families, and nature enthusiasts visiting the
                Valmiki Tiger Reserve region.
              </p>
              <p>
                Thoughtfully designed to balance quiet comfort with genuine
                regional hospitality, our property pairs clean, restful rooms
                and on-site dining with attentive 24/7 reception—so every guest
                feels cared for from arrival to departure.
              </p>
            </div>

            {/* Factual Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-[#D9C5A0]/60">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EAE4D7] flex items-center justify-center flex-shrink-0 text-[#2C4C32]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-cormorant text-lg font-semibold text-[#1C241E]">
                    Valmiki Nagar
                  </p>
                  <p className="text-xs text-[#5A6258]">West Champaran, Bihar</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EAE4D7] flex items-center justify-center flex-shrink-0 text-[#2C4C32]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-cormorant text-lg font-semibold text-[#1C241E]">
                    24/7 Front Desk
                  </p>
                  <p className="text-xs text-[#5A6258]">Round-the-clock care</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EAE4D7] flex items-center justify-center flex-shrink-0 text-[#2C4C32]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-cormorant text-lg font-semibold text-[#1C241E]">
                    Clean &amp; Restful
                  </p>
                  <p className="text-xs text-[#5A6258]">Family-friendly stays</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
