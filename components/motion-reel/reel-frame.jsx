"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * One film on the reel. The poster sits under a muted 6 s loop that plays while
 * the frame is in view (use-loop-playback) or hovered. The whole frame opens the player.
 */
export function ReelFrame({ item, watch, onOpen }) {
  return (
    <li data-frame className="shrink-0 snap-center">
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={(e) => e.currentTarget.querySelector("video")?.play().catch(() => {})}
        aria-label={`${watch}: ${item.title} (${item.length})`}
        className="group/frame block text-left outline-none"
      >
        <span
          data-media
          className={cn(
            "relative block overflow-clip border border-line bg-surface transition-[border-color] duration-(--dur-hover) group-hover/frame:border-line-strong group-focus-visible/frame:border-accent",
            item.wide
              ? "aspect-video w-[min(86vw,calc(min(56svh,32rem)*16/9))]"
              : "aspect-9/16 w-[min(64vw,calc(min(56svh,32rem)*9/16))]"
          )}
        >
          <span data-inner className="absolute inset-0 block">
            <Image
              src={item.poster}
              alt=""
              fill
              sizes={item.wide ? "(min-width: 768px) 57rem, 86vw" : "(min-width: 768px) 18rem, 64vw"}
              className="object-cover"
            />
            <video
              data-loop
              src={item.loop}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={(e) => (e.currentTarget.dataset.playing = "")}
              onPause={(e) => delete e.currentTarget.dataset.playing}
              className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-(--dur-ui) data-playing:opacity-100"
            />
          </span>
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-pill bg-scrim px-3 py-1.5 font-mono text-micro uppercase text-fg backdrop-blur-md transition-transform duration-(--dur-ui) ease-settle group-hover/frame:-translate-y-1">
            <Play aria-hidden="true" className="size-3 fill-current" strokeWidth={0} />
            {watch}
          </span>
        </span>

        <span data-caption className="mt-4 block max-w-[min(64vw,19rem)]">
          <span className="flex gap-3 font-mono text-mono text-quiet tabular">
            <span>{item.n}</span>
            <span>{item.format}</span>
            <span>{item.length}</span>
          </span>
          <span className="mt-2 block text-lead font-bold text-fg">{item.title}</span>
          <span className="mt-1 block text-small text-muted">{item.note}</span>
        </span>
      </button>
    </li>
  );
}
