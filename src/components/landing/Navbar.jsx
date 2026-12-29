import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HOTEL_INFO, NAV_LINKS } from "@/data/hotelData";
import EvergreenLogo from "@/components/landing/EvergreenLogo";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#F5F2EB]/95 backdrop-blur-xl border-b border-[#D9C5A0]/50 shadow-[0_8px_30px_rgba(27,48,34,0.06)]"
          : "bg-[#F5F2EB]/95 backdrop-blur-md border-b border-[#E3DAC9]/60"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between h-14 sm:h-[72px] gap-2 sm:gap-4 flex-nowrap"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex-shrink-0 min-w-0 group transition-opacity hover:opacity-90"
          >
            <EvergreenLogo variant="dark" />
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#3A433B] hover:text-[#2C4C32] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#2C4C32] hover:after:w-full after:transition-all after:duration-300 whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + Mobile Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            <a
              href={HOTEL_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#2C4C32] hover:bg-[#1B3022] text-[#FAF8F3] text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.15em] font-medium px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Your Stay</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-full text-[#1C241E] hover:bg-[#EAE4D7] transition-colors flex-shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-[#E3DAC9]"
            >
              <ul className="flex flex-col py-3 space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="block px-4 py-3 rounded-xl text-xs uppercase tracking-[0.16em] font-medium text-[#1C241E] hover:bg-[#EAE4D7]/70 hover:text-[#2C4C32] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
