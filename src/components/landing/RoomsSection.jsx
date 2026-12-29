import { useState } from "react";
import { motion } from "framer-motion";
import { Bed, Users, Check, ArrowUpRight, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ROOMS_DATA } from "@/data/hotelData";

const ROOM_FILTERS = [
  { id: "all", label: "All Rooms" },
  { id: "ac", label: "AC & Suites" },
  { id: "family", label: "Family Stays" },
];

const RoomsSection = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [roomFilter, setRoomFilter] = useState("all");

  const filteredRooms = ROOMS_DATA.filter((room) => {
    if (roomFilter === "ac") return room.id !== "non-ac-room";
    if (roomFilter === "family") return room.id.includes("family-suite");
    return true;
  });

  const getRoomWhatsAppHref = (roomName) =>
    `https://wa.me/7782935050?text=${encodeURIComponent(
      `Hello Hotel Evergreen, I would like to book the ${roomName}. Please share availability.`
    )}`;

  return (
    <section
      id="rooms"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF8F3] border-y border-[#E3DAC9]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Dynamic Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#2C4C32] font-semibold mb-3">
              Rooms &amp; Suites
            </p>
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-medium text-[#1C241E]">
              Restful Spaces Designed{" "}
              <span className="italic text-[#2C4C32]">for Calm</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROOM_FILTERS.map((filter) => {
              const active = roomFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setRoomFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 ${
                    active
                      ? "bg-[#2C4C32] text-[#FAF8F3] shadow-sm"
                      : "bg-[#F5F2EB] text-[#5A6258] border border-[#E3DAC9] hover:border-[#2C4C32]/40 hover:text-[#1C241E]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredRooms.map((room, idx) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              className="group rounded-[28px] bg-[#F5F2EB] border border-[#E3DAC9] overflow-hidden flex flex-col transition-all duration-500 hover:shadow-[0_24px_60px_rgba(27,48,34,0.1)] hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1B3022]">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity pointer-events-none" />

                {/* Top Category Badge */}
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#FAF8F3]/90 backdrop-blur-md text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1C241E]">
                  {room.category}
                </span>

                {/* Bottom Price Tag */}
                <div className="absolute bottom-4 right-4 px-4 py-2 rounded-2xl bg-[#1B3022]/90 backdrop-blur-md text-[#FAF8F3] border border-white/15">
                  <span className="font-cormorant text-2xl font-semibold">
                    {room.price}
                  </span>
                  <span className="text-[11px] text-[#D9C5A0] ml-1.5">
                    / {room.priceNote}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A6258] mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#2C4C32]" />
                      {room.capacity}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[#B89352]" />
                    <span className="inline-flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-[#2C4C32]" />
                      {room.bedType}
                    </span>
                  </div>

                  <h3 className="font-cormorant text-2xl sm:text-3xl font-medium text-[#1C241E] mb-3 group-hover:text-[#2C4C32] transition-colors">
                    {room.name}
                  </h3>

                  <p className="text-sm text-[#5A6258] leading-relaxed font-light mb-6">
                    {room.description}
                  </p>

                  {/* Facilities Pills */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {room.facilities.slice(0, 4).map((facility) => (
                      <span
                        key={facility}
                        className="px-3 py-1 rounded-full bg-[#FAF8F3] border border-[#E3DAC9] text-[11px] text-[#3A433B] font-medium"
                      >
                        {facility}
                      </span>
                    ))}
                    {room.facilities.length > 4 && (
                      <span className="px-3 py-1 rounded-full bg-[#EAE4D7] text-[11px] text-[#2C4C32] font-medium">
                        +{room.facilities.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-[#E3DAC9]">
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#2C4C32]/30 text-[#1C241E] hover:bg-[#EAE4D7] text-xs uppercase tracking-[0.15em] font-medium transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#2C4C32]" />
                    <span>View Details</span>
                  </button>

                  <a
                    href={getRoomWhatsAppHref(room.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2C4C32] hover:bg-[#1B3022] text-[#FAF8F3] text-xs uppercase tracking-[0.15em] font-medium transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Room Details Modal */}
      <Dialog
        open={Boolean(selectedRoom)}
        onOpenChange={(open) => !open && setSelectedRoom(null)}
      >
        <DialogContent className="max-w-2xl bg-[#FAF8F3] border-[#D9C5A0] rounded-[28px] p-0 overflow-hidden">
          {selectedRoom && (
            <>
              <div className="relative aspect-[16/9] bg-[#1B3022]">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-6 px-4 py-1.5 rounded-full bg-[#1B3022]/90 text-[#FAF8F3] text-sm font-medium">
                  {selectedRoom.price}{" "}
                  <span className="text-xs text-[#D9C5A0]">
                    / {selectedRoom.priceNote}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <DialogHeader>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#2C4C32] font-semibold">
                    {selectedRoom.category}
                  </p>
                  <DialogTitle className="font-cormorant text-3xl font-medium text-[#1C241E]">
                    {selectedRoom.name}
                  </DialogTitle>
                  <DialogDescription className="text-[#5A6258] text-sm sm:text-base pt-2 leading-relaxed">
                    {selectedRoom.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-wrap gap-4 text-xs text-[#3A433B] my-5 py-3 border-y border-[#E3DAC9]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#2C4C32]" />
                    Capacity: {selectedRoom.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Bed className="w-4 h-4 text-[#2C4C32]" />
                    Bed: {selectedRoom.bedType}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-[0.18em] text-[#1C241E] font-semibold mb-3">
                    Room Facilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                    {selectedRoom.facilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-[#3A433B]"
                      >
                        <Check className="w-4 h-4 text-[#2C4C32] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getRoomWhatsAppHref(selectedRoom.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2C4C32] hover:bg-[#1B3022] text-[#FAF8F3] text-xs uppercase tracking-[0.16em] font-medium transition-colors"
                >
                  <span>Book {selectedRoom.name} via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default RoomsSection;
