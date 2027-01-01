"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FINE_POINTER, MOTION_OK } from "@/lib/motion";

/**
 * The hero photo: dark monochrome base, a colour copy revealed only under a drifting
 * light, an emerald tint and grain. On a fine pointer the light follows the cursor
 * while it's over the photo; otherwise it drifts on its own (CSS, see effects.css).
 */
export function HeroPortrait({ photo, alt }) {
  const frame = useRef(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || !window.matchMedia(`${MOTION_OK} and ${FINE_POINTER}`).matches) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--lx", `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty("--ly", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    let settle = 0;
    // Freeze the drift where it is, then let the light glide to the cursor.
    const enter = () => {
      clearTimeout(settle);
      const cs = getComputedStyle(el);
      el.style.setProperty("--lx", cs.getPropertyValue("--lx"));
      el.style.setProperty("--ly", cs.getPropertyValue("--ly"));
      el.setAttribute("data-follow", "");
    };
    // Glide back to the drift's first keyframe, then hand control back to the animation.
    const leave = () => {
      el.style.setProperty("--lx", "40%");
      el.style.setProperty("--ly", "30%");
      settle = setTimeout(() => {
        el.removeAttribute("data-follow");
        el.style.removeProperty("--lx");
        el.style.removeProperty("--ly");
      }, 900);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      clearTimeout(settle);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const img = {
    src: photo.src,
    width: photo.width,
    height: photo.height,
    sizes: "(min-width: 1024px) 34vw, 80vw",
    loading: "eager", // above the fold and often the LCP on phones; both layers share one download
    className: "absolute inset-0 size-full object-cover object-[50%_35%]",
  };

  return (
    <div ref={frame} className="portrait aspect-4/5 w-full">
      <Image {...img} alt={alt} fetchPriority="high" className={`portrait-base ${img.className}`} />
      <Image {...img} alt="" aria-hidden="true" className={`portrait-color ${img.className}`} />
      <div aria-hidden="true" className="portrait-tint absolute inset-0" />
      <div aria-hidden="true" className="grain" />
    </div>
  );
}
