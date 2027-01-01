"use client";

import { Fragment, useRef, useState } from "react";
import { ReelFrame } from "@/components/motion-reel/reel-frame";
import { ReelPlayer } from "@/components/motion-reel/reel-player";
import { useReelMotion } from "@/components/motion-reel/use-reel-motion";
import { useLoopPlayback } from "@/components/motion-reel/use-loop-playback";

/** The reel: group markers and frames on one strip, a counter and a progress hairline. */
export function ReelTrack({ items, groups, labels }) {
  const root = useRef(null);
  const [active, setActive] = useState(null);
  useReelMotion(root);
  useLoopPlayback(root, active !== null);

  return (
    <div ref={root} className="group/reel relative mt-14 md:mt-20 data-pinned:mt-0 data-pinned:flex data-pinned:h-svh data-pinned:flex-col data-pinned:justify-center">
      <ol
        aria-label={labels.reel}
        data-track
        className="flex snap-x snap-mandatory items-end gap-5 overflow-x-auto px-gutter pb-6 [scrollbar-width:none] md:gap-8 group-data-pinned/reel:w-max group-data-pinned/reel:snap-none group-data-pinned/reel:gap-12 group-data-pinned/reel:overflow-visible group-data-pinned/reel:pb-0 group-data-pinned/reel:pr-[20vw] [&::-webkit-scrollbar]:hidden"
      >
        {groups.map((g) => (
          <Fragment key={g.key}>
            <li data-marker className="flex w-32 shrink-0 snap-start flex-col justify-end self-stretch border-l border-line-strong pl-4 md:w-52 md:pl-5">
              <span className="font-mono text-mono text-accent">{g.letter}</span>
              <span className="mt-3 text-lead font-bold text-balance break-words md:text-row">{g.label}</span>
              <span className="mt-3 font-mono text-mono text-quiet tabular">({g.count})</span>
            </li>
            {items
              .filter((item) => item.group === g.key)
              .map((item) => (
                <ReelFrame key={item.slug} item={item} watch={labels.watch} onOpen={() => setActive(item.slug)} />
              ))}
          </Fragment>
        ))}
      </ol>

      <div aria-hidden="true" className="mx-auto mt-6 hidden w-full max-w-page items-center gap-6 px-gutter group-data-pinned/reel:flex">
        <span className="font-mono text-mono text-quiet tabular">
          <span data-count>{items[0]?.n}</span> / {labels.total}
        </span>
        <span className="relative h-px flex-1 bg-line">
          <span data-progress className="absolute inset-0 origin-left scale-x-0 bg-accent" />
        </span>
        <span className="font-mono text-mono text-quiet uppercase">{labels.hint} ↓</span>
      </div>

      <ReelPlayer items={items} active={active} onClose={() => setActive(null)} closeLabel={labels.close} />
    </div>
  );
}
