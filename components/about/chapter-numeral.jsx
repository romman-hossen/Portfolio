"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Sticky giant numeral that follows the chapter being read (desktop).
 * Uses IntersectionObserver, so it still switches under reduced motion — just without the fade.
 */
export function ChapterNumeral({ numerals }) {
  const [active, setActive] = useState(numerals[0]?.n);

  useEffect(() => {
    const els = document.querySelectorAll("[data-chapter]");
    const io = new IntersectionObserver(
      (records) => {
        for (const r of records) if (r.isIntersecting) setActive(r.target.dataset.chapter);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="sticky top-32 hidden md:block">
      <div className="relative">
        {numerals.map(({ n, label }, i) => (
          <span
            key={n}
            className={cn(
              "block text-numeral font-extrabold tabular transition-[opacity,transform] duration-(--dur-ui) ease-settle",
              i > 0 && "absolute inset-0",
              active === n ? "translate-y-0 text-fg opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
