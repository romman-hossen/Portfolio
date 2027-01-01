"use client";

import { useEffect, useState } from "react";

/** Which section is in the reading zone (middle band of the viewport). */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const key = ids.join(",");

  useEffect(() => {
    const els = key.split(",").map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (records) => {
        for (const r of records) if (r.isIntersecting) setActive(r.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);

  return active;
}

/** True while the user is scrolling down past the hero; false when scrolling up or near the top. */
export function useCompactOnScroll(threshold = 160) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - last;
        if (Math.abs(delta) > 6) {
          setCompact(y > threshold && delta > 0);
          last = y;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);

  return compact;
}

/** Id of the section nearest the top of the viewport, for keeping place across languages. */
export function currentSectionId() {
  const sections = [...document.querySelectorAll("main section[id]")];
  let best = null;
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) best = s.id;
  }
  return best;
}
