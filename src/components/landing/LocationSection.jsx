import { motion } from "framer-motion";
import { MapPin, Navigation, Clock } from "lucide-react";
import { HOTEL_INFO } from "@/data/hotelData";

const LocationSection = () => {
  return (
    <section id="location" className="py-20 sm:py-28 lg:py-32 bg-[#F5F2EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Location Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#2C4C32] font-semibold mb-3">
              Find Us
            </p>
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-medium text-[#1C241E] mb-5">
              In the Heart of{" "}
              <span className="italic text-[#2C4C32]">Valmiki Nagar</span>
            </h2>
            <p className="text-[#5A6258] text-sm sm:text-base leading-relaxed font-light mb-8">
              Located in Valmiki Nagar, West Champaran, Bihar, Hotel Evergreen
              provides easy access for visitors arriving to explore the natural
              landscapes and Valmiki Tiger Reserve.
            </p>

            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4 p-5 rounded-[20px] bg-[#FAF8F3] border border-[#E3DAC9]">
                <div className="w-10 h-10 rounded-full bg-[#EAE4D7] flex items-center justify-center flex-shrink-0 text-[#2C4C32]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-semibold text-[#1C241E]">
                    Address
                  </h3>
                  <p className="text-sm text-[#5A6258] mt-0.5">
                    {HOTEL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-[20px] bg-[#FAF8F3] border border-[#E3DAC9]">
                <div className="w-10 h-10 rounded-full bg-[#EAE4D7] flex items-center justify-center flex-shrink-0 text-[#2C4C32]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-semibold text-[#1C241E]">
                    Reception &amp; Dining Hours
                  </h3>
                  <p className="text-sm text-[#5A6258] mt-0.5">
                    {HOTEL_INFO.hours.reception} · {HOTEL_INFO.hours.restaurant}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={HOTEL_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2C4C32] hover:bg-[#1B3022] text-[#FAF8F3] text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <Navigation className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
          </motion.div>

          {/* Right: Embedded Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[28px] overflow-hidden border border-[#D9C5A0] bg-[#FAF8F3] shadow-[0_20px_50px_rgba(27,48,34,0.08)] h-[360px] sm:h-[440px]">
              <iframe
                title="Hotel Evergreen Valmiki Nagar Location Map"
                src={HOTEL_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
