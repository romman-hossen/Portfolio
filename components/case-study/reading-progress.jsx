"use client";

import { useEffect, useRef } from "react";
import { withMotion } from "@/lib/motion";

/** 1px emerald line along the top edge, scrubbed to how far through the write-up you are. */
export function ReadingProgress({ label }) {
  const bar = useRef(null);

  useEffect(
    () =>
      withMotion(bar, (gsap) => {
        // Look the article up when motion starts; skip quietly if it isn't on the page.
        const article = document.querySelector("[data-article]");
        if (!article) return;
        gsap.fromTo(
          bar.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: article, start: "top top", end: "bottom bottom", scrub: 0.3 },
          }
        );
      }),
    []
  );

  return (
    <div aria-hidden="true" title={label} className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-accent motion-reduce:hidden" />
    </div>
  );
}
