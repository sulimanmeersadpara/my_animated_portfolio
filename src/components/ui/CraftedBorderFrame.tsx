"use client";

import { forwardRef } from "react";

interface CraftedBorderFrameProps {
  className?: string;
  strokeColor?: string;
  rx?: number;
}

/**
 * Responsive SVG border overlay drawn and erased in sync with GSAP ScrollTrigger.
 */
export const CraftedBorderFrame = forwardRef<
  SVGRectElement,
  CraftedBorderFrameProps
>(function CraftedBorderFrame(
  { className = "", strokeColor = "rgba(214, 195, 165, 0.45)", rx = 16 },
  ref
) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
    >
      <rect
        ref={ref}
        x="0.5"
        y="0.5"
        width="calc(100% - 1px)"
        height="calc(100% - 1px)"
        rx={rx}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.25"
        pathLength={100}
        style={{ strokeDasharray: 100, strokeDashoffset: 100 }}
      />
    </svg>
  );
});
