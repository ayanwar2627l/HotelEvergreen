import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { HOTEL_INFO } from "@/data/hotelData";

const BookingCtaSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F5F2EB] px-3 sm:px-5 lg:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto relative rounded-[30px] sm:rounded-[36px] overflow-hidden bg-[#1B3022] text-[#FAF8F3] px-6 py-16 sm:px-12 sm:py-24 text-center"
      >
        {/* Background Texture Photo */}
        <img
          src="/images/uploaded/valmiki-forest-trail.jpg"
          alt="Valmiki Nagar forest corridor"
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B3022]/85 via-[#1B3022]/80 to-[#111E15]/95 pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#D9C5A0] font-semibold mb-4">
            Reservations &amp; Enquiries
          </p>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] mb-5">
            Your Next Stay{" "}
            <span className="italic text-[#D9C5A0]">Starts Here.</span>
          </h2>
          <p className="text-[#FAF8F3]/80 text-base sm:text-lg font-light leading-relaxed mb-10">
            Make your visit to Valmiki Nagar comfortable and memorable. Reach
            our front desk directly for room availability and reservations.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={HOTEL_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#FAF8F3] hover:bg-[#EAE4D7] text-[#1C241E] text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 shadow-lg"
            >
              <Phone className="w-4 h-4 text-[#2C4C32]" />
              <span>Call to Book · {HOTEL_INFO.phone}</span>
            </a>

            <a
              href={HOTEL_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#2C4C32] hover:bg-[#3A6342] text-[#FAF8F3] border border-white/20 text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BookingCtaSection;
