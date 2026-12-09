import React from "react";

interface UcarLogoProps {
  size?: number;
  variant?: "light-bg" | "dark-bg";
  withWordmark?: boolean;
  subtitle?: string;
}

/**
 * Circular U·CAR emblem adapted to the warm cream + deep forest olive Craft aesthetic,
 * preserving the signature + REPAIR + / • SERVICE • / U·CAR / ESTD 2020 badge geometry.
 */
export function UcarLogo({
  size = 46,
  variant = "light-bg",
  withWordmark = true,
  subtitle = "ЖИТОМИР · AUTO REPAIR",
}: UcarLogoProps) {
  const isLightBg = variant === "light-bg";
  const circleFill = isLightBg ? "#2A3819" : "#EAE3CB";
  const ringStroke = isLightBg ? "#3B4D24" : "#E2B75B";
  const mainInk = isLightBg ? "#EAE3CB" : "#2A3819";
  const arcInk = isLightBg ? "#E2B75B" : "#3B4D24";
  const yearInk = isLightBg ? "#C4BE9F" : "#4C5540";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Логотип СТО U.CAR.ZT"
        className="shrink-0"
      >
        <defs>
          <path id={`topArc-${variant}`} d="M 24 60 A 36 36 0 0 1 96 60" />
          <path id={`botArc-${variant}`} d="M 22 64 A 38 38 0 0 0 98 64" />
        </defs>
        <circle cx="60" cy="60" r="56" fill={circleFill} stroke={ringStroke} strokeWidth="5" />
        <circle cx="60" cy="60" r="49" stroke={arcInk} strokeWidth="1" strokeOpacity="0.45" />

        <text
          fill={arcInk}
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="2.3"
          fontFamily="var(--font-oswald), sans-serif"
        >
          <textPath href={`#topArc-${variant}`} startOffset="50%" textAnchor="middle">
            + REPAIR +
          </textPath>
        </text>

        <text
          x="60"
          y="67"
          textAnchor="middle"
          fill={mainInk}
          fontSize="26"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="-0.5"
          fontFamily="var(--font-oswald), sans-serif"
        >
          U·CAR
        </text>

        <text
          x="60"
          y="80"
          textAnchor="middle"
          fill={yearInk}
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="var(--font-manrope), sans-serif"
        >
          ESTD 2020
        </text>

        <text
          fill={arcInk}
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="2.1"
          fontFamily="var(--font-oswald), sans-serif"
        >
          <textPath href={`#botArc-${variant}`} startOffset="50%" textAnchor="middle">
            • SERVICE •
          </textPath>
        </text>
      </svg>

      {withWordmark && (
        <div
          className={`flex flex-col border-l pl-3 leading-none ${
            isLightBg ? "border-[#2A3819]/25" : "border-[#EAE3CB]/30"
          }`}
        >
          <span
            className={`font-display text-xl sm:text-2xl font-bold tracking-wide uppercase ${
              isLightBg ? "text-[#2A3819]" : "text-[#EAE3CB]"
            }`}
          >
            СТО U.CAR.ZT
          </span>
          <span
            className={`mt-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
              isLightBg ? "text-[#4C5540]" : "text-[#D4CCB0]"
            }`}
          >
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );
}
