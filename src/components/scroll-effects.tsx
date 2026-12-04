"use client";

import { useEffect } from "react";

const SELECTOR = "[data-scroll-parallax]";

/** Lightweight scroll-linked motion inspired by the reference site's hero effect. */
export function ScrollEffects() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (!sections.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const desktop = window.matchMedia("(min-width: 768px)").matches;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        const contentTravel = Math.max(-64, Math.min(0, (progress - 0.38) * (desktop ? -105 : -56)));
        const opacity = Math.max(0.15, Math.min(1, 1 - Math.max(0, progress - 0.44) * 1.7));

        section.style.setProperty("--parallax-content-y", `${contentTravel}px`);
        section.style.setProperty("--parallax-content-opacity", String(opacity));
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    motion.addEventListener?.("change", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      motion.removeEventListener?.("change", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
