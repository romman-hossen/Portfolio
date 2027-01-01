"use client";

import { useEffect } from "react";
import { withMotion } from "@/lib/motion";

const PIN = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

/**
 * Desktop, motion allowed: pin the reel and slide it sideways with the scroll.
 * Each film wipes up into view, its picture drifts against the frame (parallax),
 * and fast scrolling leans the frames a little. A counter and hairline track progress.
 */
export function useReelMotion(root) {
  useEffect(
    () =>
      withMotion(
        root,
        (gsap) => {
          const el = root.current;
          const track = el.querySelector("[data-track]");
          el.dataset.pinned = "";
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
          const count = el.querySelector("[data-count]");
          const frames = gsap.utils.toArray("[data-frame]", el);
          const numbers = frames.map((f) => f.querySelector("[data-caption] span span")?.textContent ?? "");

          const media = gsap.utils.toArray("[data-media]", el);
          const lean = gsap.quickTo(media, "skewX", { duration: 0.6, ease: "power3.out" });

          const slide = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: el,
              pin: true,
              scrub: 0.8,
              end: () => `+=${distance()}`,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                gsap.set("[data-progress]", { scaleX: self.progress });
                const i = Math.min(frames.length - 1, Math.round(self.progress * (frames.length - 1)));
                if (count && numbers[i]) count.textContent = numbers[i];
                lean(gsap.utils.clamp(-5, 5, self.getVelocity() / -350));
              },
            },
          });

          frames.forEach((frame) => {
            const box = frame.querySelector("[data-media]");
            const inner = frame.querySelector("[data-inner]");
            const caption = frame.querySelector("[data-caption]");
            const at = { trigger: frame, containerAnimation: slide };
            gsap.set(inner, { scale: 1.16 });
            gsap.fromTo(inner, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { ...at, start: "left right", end: "right left", scrub: true } });
            gsap.fromTo(
              box,
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { ...at, start: "left 98%", end: "left 62%", scrub: true } }
            );
            gsap.from(caption, { y: 24, opacity: 0, ease: "none", scrollTrigger: { ...at, start: "left 90%", end: "left 60%", scrub: true } });
          });

          return () => delete el.dataset.pinned;
        },
        PIN
      ),
    [root]
  );
}
