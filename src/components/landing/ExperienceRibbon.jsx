import { Sparkles } from "lucide-react";

const HIGHLIGHTS = [
  "Valmiki Nagar, Bihar",
  "Gateway to Valmiki Tiger Reserve",
  "24/7 Reception & Room Service",
  "Deluxe AC & Family Suites",
  "Restaurant 7 AM – 11 PM",
  "On-Site Guest Parking",
  "Safari Assistance on Demand",
];

const ExperienceRibbon = () => {
  return (
    <div className="bg-[#1B3022] text-[#FAF8F3] py-3.5 border-y border-[#2C4C32]/60 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-2">
        {HIGHLIGHTS.map((item, idx) => (
          <div
            key={item}
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#FAF8F3]/85 font-medium"
          >
            <Sparkles className="w-3 h-3 text-[#D9C5A0] flex-shrink-0" />
            <span>{item}</span>
            {idx < HIGHLIGHTS.length - 1 && (
              <span className="hidden xl:inline-block w-1 h-1 rounded-full bg-[#D9C5A0]/40 ml-3" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceRibbon;
