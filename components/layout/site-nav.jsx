"use client";

import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/shared/logo-mark";
import { Button } from "@/components/ui/button";
import { LangSwitch } from "@/components/layout/lang-switch";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SectionLink } from "@/components/layout/section-link";
import { useActiveSection, useCompactOnScroll } from "@/components/layout/use-nav-state";
import { localePath, stripLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Floating pill, anchored left. Compacts to logo + CV while scrolling down. */
export function SiteNav({ lang, items, labels }) {
  const pathname = usePathname() || "/";
  const home = localePath(lang, "/");
  const onHome = stripLocale(pathname) === "/";
  const active = useActiveSection(onHome ? items.map((i) => i.id) : []);
  const compact = useCompactOnScroll();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-gutter pt-3 md:pt-4 mx-auto flex items-center md:justify-center">
      <nav
        aria-label={labels.primary}
        className="pointer-events-auto flex w-fit items-center gap-1 rounded-pill border border-line bg-scrim p-1.5 backdrop-blur-md"
      >
        <SectionLink
          id="top"
          onHome={onHome}
          home={home}
          className="flex h-9 items-center rounded-pill px-3 text-fg transition-colors duration-(--dur-hover) hover:bg-fg/[0.05]"
        >
          <LogoMark />
          <span className="sr-only">{labels.home}</span>
        </SectionLink>

        <div
          className={cn(
            "hidden transition-[grid-template-columns,opacity] duration-(--dur-ui) ease-settle md:grid",
            compact ? "grid-cols-[0fr] opacity-0" : "grid-cols-[1fr] opacity-100"
          )}
          inert={compact}
        >
          <div className="flex min-w-0 items-center overflow-hidden">
            <ul className="flex items-center">
              {items.map((item) => {
                const current = active === item.id;
                return (
                  <li key={item.id}>
                    <SectionLink
                      id={item.id}
                      onHome={onHome}
                      home={home}
                      aria-current={current ? "true" : undefined}
                      className="relative inline-flex h-9 items-center rounded-pill px-3.5 text-small whitespace-nowrap text-muted transition-colors duration-(--dur-hover) hover:text-fg aria-[current=true]:text-fg"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-pill bg-accent transition-opacity duration-(--dur-ui)",
                          current ? "opacity-100" : "opacity-0"
                        )}
                      />
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
            <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-line-strong" />
            <LangSwitch lang={lang} labels={labels.lang} className="shrink-0" />
          </div>
        </div>

        <ThemeToggle label={labels.theme} />

        <Button href={labels.cvHref} download size="sm" className="ml-1">
          {labels.cta}
        </Button>

        <MobileNav lang={lang} items={items} labels={labels} onHome={onHome} home={home} />
      </nav>
    </header>
  );
}
