import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { HOTEL_INFO, NAV_LINKS } from "@/data/hotelData";
import EvergreenLogo from "@/components/landing/EvergreenLogo";

const LandingFooter = () => {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111E15] text-[#FAF8F3] pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="mb-5">
              <EvergreenLogo variant="light" />
            </div>
            <p className="text-sm text-[#FAF8F3]/70 leading-relaxed font-light max-w-sm mb-6">
              A warm, comfortable stay in Valmiki Nagar, West Champaran, Bihar—
              thoughtfully positioned as your gateway to Valmiki Tiger Reserve.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 text-xs tracking-wider transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D9C5A0]" />
                <span>{HOTEL_INFO.phone}</span>
              </a>
              <a
                href={HOTEL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2C4C32] hover:bg-[#3A6342] text-xs tracking-wider transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D9C5A0] font-semibold mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    className="text-sm text-[#FAF8F3]/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D9C5A0] font-semibold mb-4">
              Location &amp; Hours
            </h4>
            <div className="space-y-3.5 text-sm text-[#FAF8F3]/75">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D9C5A0] mt-0.5 flex-shrink-0" />
                <span>{HOTEL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D9C5A0] flex-shrink-0" />
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {HOTEL_INFO.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D9C5A0] mt-0.5 flex-shrink-0" />
                <div>
                  <p>{HOTEL_INFO.hours.reception}</p>
                  <p>{HOTEL_INFO.hours.restaurant}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/55">
          <p>
            © {new Date().getFullYear()} {HOTEL_INFO.name}. All rights reserved.
          </p>
          <p>{HOTEL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
