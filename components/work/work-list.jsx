"use client";

import { useEffect, useRef, useState } from "react";
import { WorkRow } from "@/components/work/work-row";
import { CursorPreview } from "@/components/work/cursor-preview";
import { getGsap, withMotion, prefersReducedMotion, FINE_POINTER } from "@/lib/motion";

/**
 * The project list. Hover (fine pointer): one preview follows the cursor with a
 * soft lag and a slight tilt from cursor speed; other rows dim (CSS, see effects.css).
 * Keyboard focus pins the preview beside the focused row instead.
 */
export function WorkList({ items, columns }) {
  const list = useRef(null);
  const preview = useRef(null);
  const mover = useRef(null);
  const [active, setActive] = useState(items[0]?.slug);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return;
    const gsap = getGsap();
    const d = prefersReducedMotion() ? 0 : 0.7;
    const x = gsap.quickTo(preview.current, "x", { duration: d, ease: "power3.out" });
    const y = gsap.quickTo(preview.current, "y", { duration: d, ease: "power3.out" });
    const r = gsap.quickTo(preview.current, "rotation", { duration: d * 1.4, ease: "power3.out" });
    let lastX = 0;
    const move = (px, py) => {
      x(px + 28);
      y(py - preview.current.offsetHeight / 2);
      r(Math.max(-2, Math.min(2, (px - lastX) * 0.15)));
      lastX = px;
    };
    mover.current = move;
    const onMove = (e) => move(e.clientX, e.clientY);
    const el = list.current;
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  // Rule lines draw in from the left as rows arrive.
  useEffect(
    () =>
      withMotion(list, (gsap) => {
        gsap.utils.toArray("[data-row]", list.current).forEach((row) => {
          gsap.from(row.querySelector("[data-rule]"), {
            scaleX: 0,
            duration: 1.2,
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          });
        });
      }),
    []
  );

  const show = (slug) => () => {
    setActive(slug);
    setVisible(true);
  };
  const focusRow = (slug) => (e) => {
    if (!e.currentTarget.matches(":focus-visible") || !mover.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    mover.current(box.left + box.width * 0.55, box.top + box.height / 2);
    show(slug)();
  };

  return (
    <div ref={list}>
      <div aria-hidden="true" className="mono-label hidden grid-cols-12 gap-x-6 border-b border-line pb-3 md:grid">
        <span className="col-span-1">{columns.index}</span>
        <span className="col-span-6 col-start-2">{columns.title}</span>
        <span className="col-span-4 col-start-8">{columns.stack}</span>
        <span className="col-span-1 col-start-12 text-right">{columns.year}</span>
      </div>
      <ul className="work-list">
        {items.map((item) => (
          <WorkRow
            key={item.slug}
            item={item}
            onEnter={show(item.slug)}
            onLeave={() => setVisible(false)}
            onFocus={focusRow(item.slug)}
          />
        ))}
      </ul>
      <CursorPreview ref={preview} items={items} active={active} visible={visible} />
    </div>
  );
}
