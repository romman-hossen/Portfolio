import { cn } from "@/lib/utils";

/** "rh." monogram: two strokes sharing a shoulder, the full stop is the one accent. */
export function LogoMark({ className }) {
  return (
    <svg
      viewBox="0 0 34 32"
      aria-hidden="true"
      focusable="false"
      className={cn("h-6 w-auto", className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square">
        <path d="M6 27V13.5" />
        <path d="M6 18.5c0-3.4 2.1-5 5.6-5" />
        <path d="M16 27V5.5" />
        <path d="M16 18c0-3 2.1-4.5 4.9-4.5 3 0 4.7 1.7 4.7 4.8V27" />
      </g>
      <circle cx="31" cy="25.6" r="1.9" className="fill-accent" />
    </svg>
  );
}
