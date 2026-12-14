"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
  });
  registered = true;
}

/**
 * Adds a deterministic, 100%-reversible character-by-character typing
 * animation onto a GSAP timeline. Scrolling forward types; scrolling backward
 * erases character by character.
 */
export function addScrubTypewriter(
  tl: gsap.core.Timeline,
  targetEl: HTMLElement | null,
  fullText: string,
  position: gsap.Position,
  duration: number,
  cursorEl?: HTMLElement | null
): void {
  if (!targetEl) return;

  const proxy = { count: 0 };
  targetEl.textContent = "";

  tl.to(
    proxy,
    {
      count: fullText.length,
      duration,
      ease: "none",
      onUpdate: () => {
        const len = Math.round(proxy.count);
        targetEl.textContent = fullText.slice(0, len);
        if (cursorEl) {
          const isTyping = len > 0 && len < fullText.length;
          cursorEl.style.opacity = isTyping ? "1" : "0";
        }
      },
    },
    position
  );
}

/**
 * Animates a responsive SVG path/rect with `pathLength="100"` drawing
 * smoothly forward and retracting smoothly in reverse.
 */
export function addStrokeDraw(
  tl: gsap.core.Timeline,
  strokeEl: SVGGeometryElement | null,
  position: gsap.Position,
  duration = 0.25
): void {
  if (!strokeEl) return;
  gsap.set(strokeEl, { strokeDasharray: 100, strokeDashoffset: 100 });
  tl.to(
    strokeEl,
    {
      strokeDashoffset: 0,
      duration,
      ease: "power2.inOut",
    },
    position
  );
}

export { gsap, ScrollTrigger };
