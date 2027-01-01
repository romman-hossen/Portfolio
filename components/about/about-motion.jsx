"use client";

import { useEffect, useRef } from "react";
import { withMotion } from "@/lib/motion";

/**
 * About scroll behavior:
 * - each sentence brightens from 22% to full as it crosses the reading band (scrubbed)
 * - the semester hairline fills left to right, ticks light up as it passes them
 * - the photo drifts a little slower than the text
 */
export function AboutMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(
    () =>
      withMotion(root, (gsap) => {
        gsap.utils.toArray("[data-read]", root.current).forEach((line) => {
          gsap.fromTo(
            line,
            { opacity: 0.22 },
            { opacity: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 88%", end: "top 58%", scrub: true } }
          );
        });

        const timeline = root.current.querySelector("[data-timeline]");
        const ticks = gsap.utils.toArray("[data-tick]", timeline);
        gsap
          .timeline({ scrollTrigger: { trigger: timeline, start: "top 85%", end: "top 45%", scrub: 0.5 } })
          .fromTo("[data-timeline-fill]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0)
          .from(ticks, { opacity: 0.15, stagger: 1 / ticks.length, duration: 0.1, ease: "none" }, 0);

        gsap.fromTo(
          "[data-photo]",
          { yPercent: 6 },
          { yPercent: -6, ease: "none", scrollTrigger: { trigger: "[data-photo]", start: "top bottom", end: "bottom top", scrub: true } }
        );
      }),
    []
  );

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  );
}
