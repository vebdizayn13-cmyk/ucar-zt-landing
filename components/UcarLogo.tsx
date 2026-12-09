import React from "react";

interface UcarLogoProps {
  size?: number;
  withWordmark?: boolean;
  subtitle?: string;
}

export function UcarLogo({
  size = 38,
  withWordmark = true,
  subtitle = "AUTO SERVICE · ZHYTOMYR",
}: UcarLogoProps) {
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
          <path id="obsTopArc" d="M 24 60 A 36 36 0 0 1 96 60" />
          <path id="obsBotArc" d="M 22 64 A 38 38 0 0 0 98 64" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="#0A0B0E" stroke="#E5E7EB" strokeWidth="3.5" />
        <circle cx="60" cy="60" r="49" stroke="#DC2626" strokeWidth="1.25" strokeOpacity="0.7" />

        <text
          fill="#D1D5DB"
          fontSize="9"
          fontWeight="600"
          letterSpacing="2.4"
          fontFamily="var(--font-montserrat), sans-serif"
        >
          <textPath href="#obsTopArc" startOffset="50%" textAnchor="middle">
            + REPAIR +
          </textPath>
        </text>

        <text
          x="60"
          y="67"
          textAnchor="middle"
          fill="#F9FAFB"
          fontSize="25"
          fontWeight="500"
          fontStyle="italic"
          letterSpacing="0.5"
          fontFamily="var(--font-montserrat), sans-serif"
        >
          U·CAR
        </text>

        <text
          x="60"
          y="80"
          textAnchor="middle"
          fill="#9CA3AF"
          fontSize="7.2"
          fontWeight="600"
          letterSpacing="2"
          fontFamily="var(--font-manrope), sans-serif"
        >
          ESTD 2020
        </text>

        <text
          fill="#D1D5DB"
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="2.2"
          fontFamily="var(--font-montserrat), sans-serif"
        >
          <textPath href="#obsBotArc" startOffset="50%" textAnchor="middle">
            • SERVICE •
          </textPath>
        </text>
      </svg>

      {withWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-base font-medium tracking-[0.2em] uppercase text-[#F5F6F8]">
            U.CAR.ZT
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#9CA3AF]">
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );
}
