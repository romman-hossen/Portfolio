"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { OPEN_SHORTCUTS } from "@/components/shared/shortcuts-button";
import { useOtherLangHref } from "@/components/layout/lang-switch";
import { scrollToId } from "@/components/motion/smooth-scroll";
import { localePath } from "@/lib/i18n";

const SECTIONS = ["about", "work", "skills", "contact"];

function isTyping(target) {
  return target?.closest?.("input, textarea, select, [contenteditable='true']");
}

/** Press "?" anywhere. "g" + letter jumps to a section, "e" copies the email, "l" switches language. */
export function ShortcutSheet({ lang, copy, items, email }) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const pending = useRef(null);
  const { go: switchLang } = useOtherLangHref(lang);
  const router = useRouter();

  useEffect(() => {
    const openSheet = () => setOpen(true);
    window.addEventListener(OPEN_SHORTCUTS, openSheet);

    const jump = (id) => {
      if (document.getElementById(id)) scrollToId(id);
      else router.push(`${localePath(lang, "/")}#${id}`);
    };

    const run = (action) => {
      if (SECTIONS.includes(action)) jump(action);
      else if (action === "lang") switchLang();
      else if (action === "help") setOpen(true);
      else if (action === "copy-email") {
        navigator.clipboard?.writeText(email).then(() => {
          setToast(copy.emailCopied);
          setTimeout(() => setToast(""), 2200);
        });
      }
    };

    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      const key = e.key.toLowerCase();
      if (pending.current) {
        const match = items.find((i) => i.keys.length === 2 && i.keys[1] === key);
        clearTimeout(pending.current);
        pending.current = null;
        if (match) {
          e.preventDefault();
          setOpen(false);
          run(match.action);
        }
        return;
      }
      if (key === "g") {
        pending.current = setTimeout(() => (pending.current = null), 900);
        return;
      }
      const single = items.find((i) => i.keys.length === 1 && i.keys[0] === e.key);
      if (single) {
        e.preventDefault();
        run(single.action);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_SHORTCUTS, openSheet);
      window.removeEventListener("keydown", onKey);
      clearTimeout(pending.current);
    };
  }, [items, email, lang, copy.emailCopied, switchLang, router]);

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent closeLabel={copy.close}>
          <DialogTitle>{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
          <dl className="mt-6 border-t border-line">
            {items.map((item) => (
              <div key={item.action} className="flex items-center justify-between gap-6 border-b border-line py-2.5">
                <dt className="text-small text-muted">{item.label}</dt>
                <dd className="flex shrink-0 gap-1">
                  {item.keys.map((k) => (
                    <kbd key={k}>{k}</kbd>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mono-label mt-4">{copy.note}</p>
        </DialogContent>
      </Dialog>

      <p
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed right-gutter bottom-gutter z-50 font-mono text-mono uppercase text-fg transition-opacity duration-(--dur-ui) data-[on=false]:opacity-0"
        data-on={toast ? "true" : "false"}
      >
        {toast}
      </p>
    </>
  );
}
