"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { cn } from "@/lib/utils";

// shadcn Sheet (Base UI), restyled as a bottom sheet: thumb-reachable, hairline top edge.

function Sheet(props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetContent({ className, children, ...props }) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Backdrop
        data-slot="sheet-overlay"
        className="fixed inset-0 z-50 bg-scrim transition-opacity duration-(--dur-ui) ease-settle data-starting-style:opacity-0 data-ending-style:opacity-0"
      />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-lenis-prevent
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 max-h-[88svh] overflow-y-auto border-t border-line-strong bg-surface px-gutter pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-fg outline-none",
          "transition-transform duration-(--dur-ui) ease-settle data-starting-style:translate-y-full data-ending-style:translate-y-full",
          className
        )}
        {...props}
      >
        {children}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  );
}

function SheetTitle({ className, ...props }) {
  return <SheetPrimitive.Title data-slot="sheet-title" className={cn("mono-label", className)} {...props} />;
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetTitle };
