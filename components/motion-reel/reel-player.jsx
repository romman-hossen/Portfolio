"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** Full film with sound in a centred dialog. Keeps the last film mounted while the dialog fades out. */
export function ReelPlayer({ items, active, onClose, closeLabel }) {
  const [last, setLast] = useState(null);
  if (active && active !== last) setLast(active);
  const item = items.find((i) => i.slug === (active ?? last));

  return (
    <Dialog open={active !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        closeLabel={closeLabel}
        className={cn(
          "inset-x-0 top-1/2 bottom-auto left-0 mx-auto -translate-y-1/2 p-4 md:p-5 data-starting-style:translate-y-[-48%] data-ending-style:translate-y-[-49%]",
          item?.wide ? "w-[min(calc(100vw-2*var(--spacing-gutter)),60rem)]" : "w-[min(calc(100vw-2*var(--spacing-gutter)),calc(72svh*9/16+2.5rem))]"
        )}
      >
        {item && (
          <>
            <DialogTitle className="pr-20 text-body">{item.title}</DialogTitle>
            <DialogDescription className="line-clamp-2">{item.note}</DialogDescription>
            <video
              key={item.slug}
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className={cn("mt-4 block w-full bg-bg", item.wide ? "aspect-video" : "aspect-9/16 max-h-[72svh]")}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
