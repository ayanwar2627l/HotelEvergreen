import { motion } from "framer-motion";
import {
  Wifi,
  Wind,
  Car,
  Utensils,
  BellRing,
  Clock,
  Compass,
  Plane,
} from "lucide-react";
import { AMENITIES_DATA } from "@/data/hotelData";

const ICON_MAP = {
  Wifi,
  Wind,
  Car,
  Utensils,
  BellRing,
  Clock,
  Compass,
  Plane,
};

const AmenitiesSection = () => {
  return (
    <section id="amenities" className="py-20 sm:py-28 lg:py-32 bg-[#F5F2EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#2C4C32] font-semibold mb-3">
            Amenities &amp; Facilities
          </p>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-medium text-[#1C241E] mb-4">
            Thoughtful Essentials{" "}
            <span className="italic text-[#2C4C32]">for Every Stay</span>
          </h2>
          <p className="text-[#5A6258] text-sm sm:text-base font-light leading-relaxed">
            Every amenity at Hotel Evergreen is curated to make your visit to
            Valmiki Nagar effortless and comfortable.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {AMENITIES_DATA.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Clock;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="group rounded-[24px] bg-[#FAF8F3] border border-[#E3DAC9] p-6 sm:p-7 transition-all duration-300 hover:border-[#2C4C32]/40 hover:shadow-[0_16px_40px_rgba(27,48,34,0.07)] hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#EAE4D7] group-hover:bg-[#2C4C32] text-[#2C4C32] group-hover:text-[#FAF8F3] flex items-center justify-center transition-colors duration-300 mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-cormorant text-2xl font-medium text-[#1C241E] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5A6258] leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
