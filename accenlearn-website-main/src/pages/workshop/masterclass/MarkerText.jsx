import React from "react";

/**
 * Hand-drawn coral highlight marker mirroring Think School's Elementor animated headline marker.
 * variant: "underline" | "circle"
 */
export const MarkerText = ({
  children,
  variant = "underline",
  color = "#FF3838",
  className = "",
}) => {
  if (variant === "circle") {
    return (
      <span className={`relative inline-block whitespace-nowrap px-2 ${className}`}>
        <span className="relative z-10">{children}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 210 74"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)]"
        >
          <path
            d="M174 14C144 5 54 3 22 19C-4 32 4 56 38 64C76 73 158 70 190 54C214 42 204 19 156 11C124 6 88 8 60 12"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mc-marker-path"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1.5 left-0 h-[12px] w-full"
      >
        <path
          d="M3 13C48 4 146 3 217 11"
          stroke={color}
          strokeWidth="4.2"
          strokeLinecap="round"
          className="mc-marker-path"
        />
      </svg>
    </span>
  );
};

export const SectionPill = ({
  children,
  tone = "blush",
  className = "",
}) => {
  const tones = {
    blush: "bg-[#FFF3F0] text-[#242424] border border-[#FFE1D9]",
    ice: "bg-[#EEF5FF] text-[#11395B] border border-[#D6DCEE]",
    dark: "bg-white/10 text-white border border-white/15 backdrop-blur-sm",
    coral: "bg-[#FF3838]/10 text-[#C92121] border border-[#FF3838]/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-bold tracking-wide ${tones[tone] || tones.blush} ${className}`}
    >
      {children}
    </span>
  );
};

export default MarkerText;
