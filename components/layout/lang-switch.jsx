"use client";

import { usePathname } from "next/navigation";
import { localePath, otherLocale, stripLocale } from "@/lib/i18n";
import { currentSectionId } from "@/components/layout/use-nav-state";
import { cn } from "@/lib/utils";

/** Build the same page's URL in the other language, keeping the section in view. */
export function useOtherLangHref(lang) {
  const pathname = usePathname() || "/";
  const other = otherLocale(lang);
  const href = localePath(other, stripLocale(pathname));
  const go = () => {
    const id = currentSectionId();
    window.location.assign(id ? `${href}#${id}` : href);
  };
  return { other, href, go };
}

/**
 * "EN / বাং" — the whole control is one link to the other language.
 * Full navigation on purpose: the <html lang> and fonts change with it.
 */
export function LangSwitch({ lang, labels, className }) {
  const { other, href, go } = useOtherLangHref(lang);

  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={labels[other].label}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        go();
      }}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-pill px-3 font-mono text-mono uppercase transition-colors duration-(--dur-hover) hover:bg-fg/[0.05]",
        className
      )}
    >
      {["en", "bn"].map((code, i) => (
        <span key={code} className="inline-flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true" className="text-quiet">/</span>}
          <span
            aria-hidden="true"
            className={cn(code === lang ? "text-fg" : "text-quiet", code === "bn" && "font-sans normal-case")}
          >
            {labels[code].short}
          </span>
        </span>
      ))}
    </a>
  );
}
