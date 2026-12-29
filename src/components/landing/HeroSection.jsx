import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  Calendar,
  MapPin,
  Phone,
  Users,
  BedDouble,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { HOTEL_INFO, ROOMS_DATA } from "@/data/hotelData";

const HERO_SLIDES = [
  {
    id: "hotel-night",
    src: "/images/uploaded/evergreen-night-facade.jpg",
    alt: "Full exterior view of Hotel Evergreen illuminated at night in Valmiki Nagar",
    label: "Hotel Exterior",
    badge: "Hotel Evergreen · Valmiki Nagar",
  },
  {
    id: "hotel-entrance",
    src: "/images/uploaded/evergreen-entrance-lights.jpg",
    alt: "Hotel Evergreen main entrance and reception",
    label: "Main Entrance",
    badge: "24/7 Reception & Hospitality",
  },
  {
    id: "scenic-view",
    src: "/images/uploaded/valmiki-forest-trail.jpg",
    alt: "Scenic forest corridor and sky in Valmiki Nagar",
    label: "Scenic View",
    badge: "Valmiki Nagar Surroundings",
  },
];

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS_DATA[1].id);
  const [guests, setGuests] = useState("2 Adults");
  const [nights, setNights] = useState(1);
  const [checkIn, setCheckIn] = useState("");

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollToRooms = (e) => {
    e.preventDefault();
    const el = document.querySelector("#rooms");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const current = HERO_SLIDES[activeSlide];
  const selectedRoom =
    ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[1];

  const numericPrice = Number(selectedRoom.price.replace(/[^0-9]/g, "")) || 0;
  const totalEstimate = `₹${(numericPrice * nights).toLocaleString("en-IN")}`;

  const bookingMessage = `Hello Hotel Evergreen, I would like to book the ${selectedRoom.name} (${selectedRoom.price}/night) for ${guests}, ${nights} ${
    nights === 1 ? "night" : "nights"
  } (est. ${totalEstimate})${
    checkIn ? ` starting ${checkIn}` : ""
  }. Please share availability.`;

  const dynamicWhatsappHref = `https://wa.me/7782935050?text=${encodeURIComponent(
    bookingMessage
  )}`;

  return (
    <section
      id="home"
      className="relative bg-[#F5F2EB] pt-4 sm:pt-7 lg:pt-10 pb-8 sm:pb-12 lg:pb-14 overflow-hidden"
    >
      {/* Subtle Decorative Radial Glow */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#2C4C32]/[0.04] blur-3xl pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/*
          Mobile order:
            1. Editorial Intro (order-1)
            2. Arch Hotel Showcase (order-2) -> completes the main mobile first screen
            3. Booking Console (order-3) -> appears directly below the main page on mobile
          Desktop (lg) grid:
            Left 6 cols: Intro (row 1) + Booking Console (row 2)
            Right 6 cols: Arch Hotel Showcase (rows 1-2)
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-x-10 lg:gap-y-6 items-center">
          {/* Block 1: Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:col-start-1 lg:col-span-6 lg:self-end flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE4D7]/85 border border-[#D9C5A0]/70 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#2C4C32] font-semibold mb-3.5 sm:mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#B89352] flex-shrink-0" />
              <span>Valmiki Nagar · West Champaran, Bihar</span>
            </div>

            <h1 className="font-cormorant text-[2.35rem] sm:text-5xl xl:text-[4.15rem] leading-[1.05] font-medium text-[#1C241E] tracking-tight mb-3 sm:mb-4">
              Experience Comfort.{" "}
              <span className="italic text-[#2C4C32] block">
                Embrace Nature.
              </span>
            </h1>

            <p className="text-[#5A6258] text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-light">
              Discover a welcoming stay at{" "}
              <span className="text-[#1C241E] font-medium">Hotel Evergreen</span>
              , Valmiki Nagar. Restful rooms, warm regional hospitality, and
              tranquil proximity to Valmiki Tiger Reserve.
            </p>
          </motion.div>

          {/* Block 2: Architectural Arch Hotel Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:row-span-2 flex flex-col items-center"
          >
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative w-full max-w-[340px] sm:max-w-[430px] lg:max-w-[490px] aspect-[3/4] rounded-t-[160px] sm:rounded-t-[210px] lg:rounded-t-[230px] rounded-b-[24px] sm:rounded-b-[28px] overflow-hidden bg-[#1B3022] border-[5px] sm:border-[6px] border-[#FAF8F3] shadow-[0_24px_60px_rgba(27,48,34,0.16)] group"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                  loading="eager"
                />
              </AnimatePresence>

              {/* Subtle Bottom Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-[#0E1811]/85 via-[#0E1811]/30 to-transparent pointer-events-none" />

              {/* Left / Right Arrows (visible on touch & hover) */}
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                aria-label="Previous view"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/20 text-white flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                aria-label="Next view"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/20 text-white flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Bottom Inside-Arch Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-2 text-[#FAF8F3]">
                <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] truncate">
                  {current.badge}
                </span>
                <span className="text-[11px] font-cormorant italic text-[#D9C5A0] flex-shrink-0">
                  0{activeSlide + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Clean Below-Arch Dynamic View Switcher */}
            <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center justify-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.13em] font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-[#2C4C32] text-[#FAF8F3] shadow-sm"
                        : "bg-[#FAF8F3] text-[#5A6258] border border-[#E3DAC9] hover:border-[#2C4C32]/40 hover:text-[#1C241E]"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? "bg-[#D9C5A0]" : "bg-[#B89352]/50"
                      }`}
                    />
                    <span>{slide.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Block 3: Interactive Quick-Booking Console (Below main page on mobile, left-bottom on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 lg:col-start-1 lg:col-span-6 lg:self-start w-full pt-2 lg:pt-0"
          >
            <div className="rounded-[24px] bg-[#FAF8F3] border border-[#D9C5A0]/80 p-4 sm:p-5 shadow-[0_18px_45px_rgba(27,48,34,0.06)] mb-5">
              <div className="flex items-center justify-between mb-3 lg:hidden">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#2C4C32] font-semibold">
                  Quick Reservation
                </span>
                <span className="text-[11px] font-medium text-[#5A6258]">
                  Instant WhatsApp Enquiry
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-4">
                {/* Room Selector */}
                <label className="block min-w-0 rounded-2xl bg-[#F5F2EB] border border-[#E3DAC9] px-3.5 py-2.5 focus-within:border-[#2C4C32] transition-colors">
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#5A6258] font-semibold mb-1">
                    <BedDouble className="w-3.5 h-3.5 text-[#2C4C32] flex-shrink-0" />
                    Room Type
                  </span>
                  <select
                    value={selectedRoomId}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-[#1C241E] focus:outline-none cursor-pointer"
                  >
                    {ROOMS_DATA.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} ({room.price})
                      </option>
                    ))}
                  </select>
                </label>

                {/* Guests Selector */}
                <label className="block min-w-0 rounded-2xl bg-[#F5F2EB] border border-[#E3DAC9] px-3.5 py-2.5 focus-within:border-[#2C4C32] transition-colors">
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#5A6258] font-semibold mb-1">
                    <Users className="w-3.5 h-3.5 text-[#2C4C32] flex-shrink-0" />
                    Guests
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-[#1C241E] focus:outline-none cursor-pointer"
                  >
                    <option value="1 Adult">1 Adult</option>
                    <option value="2 Adults">2 Adults</option>
                    <option value="3 Adults">3 Adults</option>
                    <option value="4–5 Guests">4–5 Guests</option>
                  </select>
                </label>

                {/* Nights Stepper */}
                <div className="min-w-0 rounded-2xl bg-[#F5F2EB] border border-[#E3DAC9] px-3.5 py-2.5 flex flex-col justify-between">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#5A6258] font-semibold mb-1">
                    Nights
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setNights((n) => Math.max(1, n - 1))}
                      aria-label="Decrease nights"
                      className="w-6 h-6 rounded-full bg-[#FAF8F3] border border-[#D9C5A0] text-[#1C241E] text-sm font-semibold flex items-center justify-center hover:bg-[#EAE4D7] transition-colors"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold text-[#1C241E]">
                      {nights} {nights === 1 ? "Night" : "Nights"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setNights((n) => Math.min(14, n + 1))}
                      aria-label="Increase nights"
                      className="w-6 h-6 rounded-full bg-[#FAF8F3] border border-[#D9C5A0] text-[#1C241E] text-sm font-semibold flex items-center justify-center hover:bg-[#EAE4D7] transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Check-in Date */}
                <label className="block min-w-0 rounded-2xl bg-[#F5F2EB] border border-[#E3DAC9] px-3.5 py-2.5 focus-within:border-[#2C4C32] transition-colors">
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#5A6258] font-semibold mb-1">
                    <Calendar className="w-3.5 h-3.5 text-[#2C4C32] flex-shrink-0" />
                    Check-in
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-[#1C241E] focus:outline-none"
                  />
                </label>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={dynamicWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2.5 bg-[#2C4C32] hover:bg-[#1B3022] text-[#FAF8F3] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span>Book Your Stay · {totalEstimate}</span>
                </a>

                <a
                  href="#rooms"
                  onClick={scrollToRooms}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#EAE4D7]/85 hover:bg-[#E3DAC9] text-[#1C241E] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300"
                >
                  <span>Explore Our Rooms</span>
                  <ArrowDownRight className="w-4 h-4 text-[#2C4C32] flex-shrink-0" />
                </a>
              </div>
            </div>

            {/* Direct Helpline Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-[#5A6258]">
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#1C241E] hover:text-[#2C4C32] font-medium transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-[#EAE4D7] flex items-center justify-center text-[#2C4C32]">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span>Direct Desk: {HOTEL_INFO.phone}</span>
              </a>
              <span className="text-[#B89352]">•</span>
              <span>24/7 Reception</span>
              <span className="text-[#B89352]">•</span>
              <span>{selectedRoom.capacity}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
