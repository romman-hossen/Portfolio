"use client";

import { useEffect, useRef } from "react";
import { withMotion } from "@/lib/motion";

/**
 * Scroll-out behavior for the hero: headline lines drift up at slightly
 * different rates, the photo rises a little slower, the light dims to 30%, the scroll hairline fills.
 */
export function HeroMotion({ children, className, ...props }) {
  const root = useRef(null);

  useEffect(
    () =>
      withMotion(root, (gsap) => {
        const trigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
        const lines = gsap.utils.toArray("[data-hero-line]", root.current);
        lines.forEach((line, i) => {
          gsap.to(line, { yPercent: -18 - i * 14, ease: "none", scrollTrigger: trigger });
        });
        gsap.to("[data-hero-portrait]", { yPercent: -10, ease: "none", scrollTrigger: trigger });
        gsap.to("[data-glow]", { opacity: 0.3, ease: "none", scrollTrigger: trigger });
        gsap.fromTo(
          "[data-scroll-line]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { ...trigger, end: "60% top" } }
        );
      }),
    []
  );

  return (
    <section ref={root} className={className} {...props}>
      {children}
    </section>
  );
}
