"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Plays each frame's silent loop only while it is mostly on screen, and pauses
 * them all while the player is open. No autoplay with reduced motion or Save-Data.
 */
export function useLoopPlayback(root, paused) {
  useEffect(() => {
    const videos = [...root.current.querySelectorAll("video[data-loop]")];
    if (paused) {
      videos.forEach((v) => v.pause());
      return;
    }
    if (prefersReducedMotion() || navigator.connection?.saveData) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.play().catch(() => {});
          else e.target.pause();
        }
      },
      { threshold: 0.6 }
    );
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [root, paused]);
}
