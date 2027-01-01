"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { getGsap, ScrollTrigger, MOTION_OK } from "@/lib/motion";

/**
 * Lenis smooth scroll on the single GSAP ticker (no second rAF loop).
 * Not created at all under prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const gsap = getGsap();
    const mq = window.matchMedia(MOTION_OK);
    let lenis = null;
    let tick = null;

    const start = () => {
      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.11,
        anchors: { offset: -24 },
        allowNestedScroll: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      window.__lenis = lenis;
    };

    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      tick = null;
      delete window.__lenis;
    };

    const sync = () => (mq.matches ? start() : stop());
    sync();
    mq.addEventListener("change", sync);

    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return null;
}

/** Scroll to an element id, through Lenis when it's running. */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -24 });
  else el.scrollIntoView({ block: "start" });
  el.focus?.({ preventScroll: true });
}
