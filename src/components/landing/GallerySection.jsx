import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_DATA } from "@/data/hotelData";

const CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "exterior", label: "Hotel Exterior" },
  { id: "rooms", label: "Rooms" },
  { id: "interiors", label: "Interiors" },
  { id: "nature", label: "Nature & Views" },
];

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages =
    activeCategory === "all"
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF8F3] border-b border-[#E3DAC9]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#2C4C32] font-semibold mb-3">
              Visual Storytelling
            </p>
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-medium text-[#1C241E]">
              Inside Hotel Evergreen{" "}
              <span className="italic text-[#2C4C32]">&amp; Valmiki Nagar</span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Gallery categories"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-[#2C4C32] text-[#FAF8F3] shadow-sm"
                      : "bg-[#F5F2EB] text-[#5A6258] border border-[#E3DAC9] hover:border-[#2C4C32]/40 hover:text-[#1C241E]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[220px] sm:auto-rows-[240px] gap-4 sm:gap-5">
          {filteredImages.map((img, idx) => (
            <motion.button
              key={`${activeCategory}-${img.id}`}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              onClick={() => setLightboxIndex(idx)}
              className={`group relative w-full h-full rounded-[22px] overflow-hidden bg-[#1B3022] text-left focus:outline-none focus:ring-2 focus:ring-[#2C4C32] ${
                activeCategory === "all" ? img.span : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <div className="self-end w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white">
                  <Expand className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-cormorant text-xl font-medium text-white leading-tight">
                    {img.title}
                  </p>
                  <p className="text-xs text-white/80 line-clamp-1 mt-1">
                    {img.description}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#111E15]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div
              className="max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[75vh] w-auto rounded-[20px] object-contain shadow-2xl"
              />
              <div className="mt-5 text-center text-[#FAF8F3] max-w-xl">
                <h3 className="font-cormorant text-2xl sm:text-3xl font-medium">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-[#FAF8F3]/75 mt-1 font-light">
                  {activePhoto.description}
                </p>
                <div className="flex sm:hidden justify-center gap-4 mt-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="px-4 py-2 rounded-full bg-white/10 text-xs uppercase tracking-wider"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="px-4 py-2 rounded-full bg-white/10 text-xs uppercase tracking-wider"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="hidden sm:flex absolute right-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
