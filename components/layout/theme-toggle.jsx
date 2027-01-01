"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { THEME_KEY as KEY } from "@/lib/theme-script";

const listeners = new Set();
const isLight = () => document.documentElement.dataset.theme === "light";
const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** Keep the browser UI colour (mobile address bar) in step with the page background. */
function syncThemeColor() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
}

function setTheme(light) {
  const root = document.documentElement;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm) root.dataset.themeSwitching = "";
  if (light) root.dataset.theme = "light";
  else delete root.dataset.theme;
  try {
    localStorage.setItem(KEY, light ? "light" : "dark");
  } catch {}
  syncThemeColor();
  listeners.forEach((fn) => fn());
  if (!calm) setTimeout(() => delete root.dataset.themeSwitching, 500);
}

/**
 * Dark is the default. The choice is stored in localStorage and applied before
 * first paint by the inline script in the root layout (THEME_SCRIPT), so no flash.
 */
export function ThemeToggle({ label, className }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={light}
      onClick={() => setTheme(!light)}
      ref={(el) => {
        if (el) syncThemeColor();
      }}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-pill text-muted transition-colors duration-(--dur-hover) hover:bg-fg/[0.05] hover:text-fg",
        className
      )}
    >
      <Sun aria-hidden="true" className="size-4 light:hidden" strokeWidth={1.75} />
      <Moon aria-hidden="true" className="hidden size-4 light:block" strokeWidth={1.75} />
    </button>
  );
}

