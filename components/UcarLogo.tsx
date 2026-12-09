import React from "react";

interface UcarLogoProps {
  size?: number;
  withWordmark?: boolean;
  subtitle?: string;
}

/**
 * Vector emblem faithful to the @u.car.zt Instagram avatar & workshop fascia:
 * solid black circle, thick neon-lime outer ring, arched + REPAIR + / • SERVICE •,
 * slanted bold italic U·CAR and ESTD 2020.
 */
export function UcarLogo({
  size = 48,
  withWordmark = true,
  subtitle = "ЖИТОМИР · BMW & MULTI-BRAND",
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
        className="shrink-0 drop-shadow-[0_0_10px_rgba(116,209,38,0.18)]"
      >
        <defs>
          <path id="ucarTopArc" d="M 24 60 A 36 36 0 0 1 96 60" />
          <path id="ucarBottomArc" d="M 22 64 A 38 38 0 0 0 98 64" />
        </defs>
        <circle cx="60" cy="60" r="57" fill="#000000" stroke="#74D126" strokeWidth="5" />
        <circle cx="60" cy="60" r="50" stroke="#4D9614" strokeWidth="1" strokeOpacity="0.6" />

        <text
          fill="#74D126"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="2.4"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          <textPath href="#ucarTopArc" startOffset="50%" textAnchor="middle">
            + REPAIR +
          </textPath>
        </text>

        <text
          x="60"
          y="67"
          textAnchor="middle"
          fill="#85E038"
          fontSize="26"
          fontWeight="900"
          fontStyle="italic"
          letterSpacing="-0.5"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          U·CAR
        </text>

        <text
          x="60"
          y="80"
          textAnchor="middle"
          fill="#5BA81D"
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          ESTD 2020
        </text>

        <text
          fill="#74D126"
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="2.2"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          <textPath href="#ucarBottomArc" startOffset="50%" textAnchor="middle">
            • SERVICE •
          </textPath>
        </text>
      </svg>

      {withWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
            СТО <span className="text-[#85E038]">U.CAR.ZT</span>
          </span>
          <span className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );
}
