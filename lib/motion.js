"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Register plugins once and return gsap. Safe to call from any client component. */
export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: EASE.settle, duration: DUR.reveal });
    registered = true;
  }
  return gsap;
}

export { ScrollTrigger };

/** Mirrors the CSS tokens --ease-settle / --ease-glide. No springs, no bounce. */
export const EASE = {
  settle: "expo.out",
  glide: "power3.inOut",
  none: "none",
};

/** Seconds. Mirrors --dur-hover / --dur-ui / --dur-reveal and --stagger. */
export const DUR = {
  hover: 0.18,
  ui: 0.45,
  reveal: 0.9,
  stagger: 0.07,
};

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * Run `setup` only when motion is allowed. Everything created inside is
 * reverted automatically on unmount or when the user switches to reduced motion.
 * Returns a cleanup function for useEffect.
 */
export function withMotion(scope, setup, query = MOTION_OK) {
  const g = getGsap();
  const mm = g.matchMedia(scope);
  mm.add(query, () => setup(g));
  return () => mm.revert();
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
