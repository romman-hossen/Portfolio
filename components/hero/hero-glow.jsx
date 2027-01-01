"use client";

import { useEffect, useRef } from "react";
import { withMotion, FINE_POINTER, MOTION_OK } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Layered CSS light source (see styles/effects.css). On a fine pointer with motion
 * allowed, it leans gently toward the cursor: max ±28px x, ±14px y, heavily eased.
 */
export function HeroGlow({ echo = false, className }) {
  const field = useRef(null);

  useEffect(() => {
    if (echo) return;
    return withMotion(
      field,
      (gsap) => {
        const toX = gsap.quickTo(field.current, "x", { duration: 1.6, ease: "power3.out" });
        const toY = gsap.quickTo(field.current, "y", { duration: 1.6, ease: "power3.out" });
        const onMove = (e) => {
          toX((e.clientX / window.innerWidth - 0.5) * 56);
          toY((e.clientY / window.innerHeight - 0.5) * 28);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      },
      `${MOTION_OK} and ${FINE_POINTER}`
    );
  }, [echo]);

  return (
    <div aria-hidden="true" className={cn("glow -z-10", className)} data-glow="" data-echo={echo ? "" : undefined}>
      <div ref={field} className="glow-field" />
      <div className="grain" />
    </div>
  );
}
