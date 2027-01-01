"use client";

import Image from "next/image";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * One floating frame for the whole list. Every preview image is stacked inside
 * and the active one fades in, so switching rows never waits on a network request.
 */
export const CursorPreview = forwardRef(function CursorPreview({ items, active, visible }, ref) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[clamp(16rem,22vw,24rem)] pointer-fine:block"
      style={{ transform: "translate3d(-100vw, 0, 0)" }}
    >
      <div
        className={cn(
          "transition-[opacity,scale] duration-(--dur-ui) ease-settle",
          visible ? "scale-100 opacity-100" : "scale-90 opacity-0"
        )}
      >
        <div className="relative aspect-4/3 overflow-clip border border-line-strong bg-surface shadow-float">
          {items.map((item) => (
            <Image
              key={item.slug}
              src={item.image.src}
              width={item.image.width}
              height={item.image.height}
              alt=""
              sizes="24rem"
              loading="lazy"
              className={cn(
                "absolute inset-0 size-full object-cover transition-opacity duration-(--dur-hover)",
                active === item.slug ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
        </div>
        <p className="mt-2 font-mono text-micro text-quiet uppercase">{items.find((i) => i.slug === active)?.n}</p>
      </div>
    </div>
  );
});
