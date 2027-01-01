"use client";

export const OPEN_SHORTCUTS = "shortcuts:open";

/** Footer hint that also opens the shortcut sheet for mouse and touch users. */
export function ShortcutsButton({ label }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SHORTCUTS))}
      className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg"
    >
      <kbd>?</kbd>
      <span>{label}</span>
    </button>
  );
}
