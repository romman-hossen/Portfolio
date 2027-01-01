import { cn } from "@/lib/utils";

/** Small mono section marker, e.g. "/ work". The hairline after it grows into the column. */
export function SectionLabel({ children, className, id }) {
  return (
    <p id={id} className={cn("mono-label flex items-center gap-4 self-start md:pt-[0.6em]", className)}>
      <span>{children}</span>
      <span aria-hidden="true" className="hairline w-12" />
    </p>
  );
}
