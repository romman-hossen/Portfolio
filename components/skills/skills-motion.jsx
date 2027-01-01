"use client";

import { useEffect, useRef } from "react";
import { withMotion, FINE_POINTER, MOTION_OK } from "@/lib/motion";

const REACH = 220; // px: how far the cursor light reaches to colour a logo

/**
 * The spine draws with scroll, each branch grows and its chips rise in; a light sweeps once across the index
 * as it arrives. After that, on desktop, the light follows the cursor and nearby logos
 * warm up toward their brand colour.
 */
export function SkillsMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(
    () =>
      withMotion(root, (gsap) => {
        const spot = root.current.querySelector("[data-spot]");
        gsap.fromTo(
          "[data-spine]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-spot]", start: "top 70%", end: "bottom 80%", scrub: 0.5 } }
        );
        gsap.utils.toArray("[data-group]", root.current).forEach((group) => {
          const trigger = { trigger: group, start: "top 85%", once: true };
          gsap.from(group.querySelector("[data-branch]"), { scaleX: 0, duration: 0.7, scrollTrigger: trigger });
          gsap.from(group.querySelectorAll("[data-skill]"), {
            opacity: 0,
            y: 14,
            duration: 0.7,
            stagger: 0.05,
            delay: 0.2,
            clearProps: "transform", // hand transform back to CSS so the :hover lift works
            scrollTrigger: trigger,
          });
        });

        // One sweep of light left to right when the index comes into view.
        gsap.fromTo(
          spot,
          { "--sx": "-10%", "--sy": "40%", "--so": 1 },
          {
            "--sx": "110%",
            "--so": 0,
            duration: 2.2,
            ease: "power2.inOut",
            scrollTrigger: { trigger: spot, start: "top 75%", once: true },
          }
        );
      }),
    []
  );

  useEffect(() => {
    const spot = root.current?.querySelector("[data-spot]");
    if (!spot || !window.matchMedia(`${MOTION_OK} and ${FINE_POINTER}`).matches) return;
    const logos = [...spot.querySelectorAll("[data-skill]")];
    let frame = 0;

    const move = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--sx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--sy", `${e.clientY - r.top}px`);
        spot.style.setProperty("--so", "1");
        for (const logo of logos) {
          const b = logo.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
          // The chip under the cursor is always fully lit; the rest by distance.
          const lit = logo.matches(":hover") ? 1 : Math.max(0, 1 - d / REACH);
          logo.style.setProperty("--lit", lit.toFixed(2));
        }
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      spot.style.setProperty("--so", "0");
      logos.forEach((l) => l.style.removeProperty("--lit"));
    };

    spot.addEventListener("pointermove", move, { passive: true });
    spot.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      spot.removeEventListener("pointermove", move);
      spot.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  );
}
