"use client";

import { useState } from "react";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { LangSwitch } from "@/components/layout/lang-switch";
import { localDigits } from "@/lib/i18n";
import { SectionLink } from "@/components/layout/section-link";

/** Bottom sheet menu for small screens: big type, numbered, thumb-reachable. */
export function MobileNav({ lang, items, labels, onHome, home }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="inline-flex h-9 items-center rounded-pill px-3.5 text-small text-fg transition-colors duration-(--dur-hover) hover:bg-fg/[0.05] md:hidden">
        {labels.menu}
      </SheetTrigger>
      <SheetContent>
        <div className="flex items-center justify-between">
          <SheetTitle>{labels.primary}</SheetTitle>
          <SheetClose className="rounded-pill border border-line-strong px-3 py-1.5 font-mono text-micro uppercase text-muted hover:text-fg">
            {labels.close}
          </SheetClose>
        </div>

        <ul className="mt-8 border-t border-line">
          {items.map((item, i) => (
            <li key={item.id} className="border-b border-line">
              <SectionLink
                id={item.id}
                onHome={onHome}
                home={home}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-5 py-4 text-title font-bold"
              >
                <span className="font-mono text-mono text-quiet tabular">{localDigits(`0${i + 1}`, lang)}</span>
                {item.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between">
          <span className="mono-label">{labels.lang.group}</span>
          <LangSwitch lang={lang} labels={labels.lang} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
