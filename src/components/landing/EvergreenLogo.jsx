const EvergreenLogo = ({ variant = "dark", className = "" }) => {
  const isLight = variant === "light";
  const ringStroke = isLight ? "#D9C5A0" : "#2C4C32";
  const treeFill = isLight ? "#FAF8F3" : "#2C4C32";
  const accentStroke = "#B89352";
  const titleColor = isLight ? "text-[#FAF8F3]" : "text-[#1C241E]";
  const subColor = isLight ? "text-[#D9C5A0]" : "text-[#5A6258]";

  return (
    <div
      className={`inline-flex items-center gap-2 sm:gap-3 select-none min-w-0 ${className}`}
    >
      {/* Botanical Architectural Emblem */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0"
      >
        <circle
          cx="22"
          cy="22"
          r="20.5"
          stroke={ringStroke}
          strokeWidth="1.25"
        />
        <circle
          cx="22"
          cy="22"
          r="17.2"
          stroke={accentStroke}
          strokeWidth="0.75"
          strokeOpacity="0.65"
        />
        <path
          d="M22 9.5L15.2 18.5H19.1L13.5 26H18.4L12.5 32.5H31.5L25.6 26H30.5L24.9 18.5H28.8L22 9.5Z"
          fill={treeFill}
        />
        <line
          x1="22"
          y1="26"
          x2="22"
          y2="34.5"
          stroke={accentStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Wordmark */}
      <div className="leading-none min-w-0">
        <span
          className={`font-cormorant text-[15px] sm:text-xl font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] whitespace-nowrap block ${titleColor}`}
        >
          Hotel Evergreen
        </span>
        <span
          className={`text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] whitespace-nowrap hidden sm:block mt-1 ${subColor}`}
        >
          Valmiki Nagar, Bihar
        </span>
      </div>
    </div>
  );
};

export default EvergreenLogo;
