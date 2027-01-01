"use client";

import { useEffect, useRef } from "react";
import { withMotion } from "@/lib/motion";

/** The statement's words light up one by one as it scrolls into place. */
export function ContactMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(
    () =>
      withMotion(root, (gsap) => {
        const words = gsap.utils.toArray("[data-word]", root.current);
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: { trigger: words[0]?.closest("h2"), start: "top 82%", end: "bottom 45%", scrub: true },
          }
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
