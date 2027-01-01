import { t, localDigits } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Education as one quiet hairline with a tick per semester.
 * Ticks up to the current semester are "done"; the last one is "now".
 */
export function EduTimeline({ edu, lang }) {
  const ticks = Array.from({ length: edu.semesters }, (_, i) => i + 1);

  return (
    <div>
      <p className="text-lead font-bold">{t(edu.degree, lang)}</p>
      <p className="mt-1 text-small text-muted">{t(edu.institution, lang)}</p>

      <div className="relative mt-12 pb-16" data-timeline="">
        <div className="hairline" />
        <div data-timeline-fill="" className="absolute top-0 left-0 h-px w-full origin-left bg-fg/70" />
        <ol className="absolute inset-x-0 top-0 flex justify-between">
          {ticks.map((n) => {
            const now = n === edu.current;
            const graded = n === edu.cgpa.after;
            return (
              <li key={n} data-tick="" className="relative flex w-0 flex-col items-center">
                <span
                  className={cn(
                    "block -translate-y-1/2",
                    now ? "size-2.5 rounded-pill bg-accent" : "h-3 w-px bg-fg/70"
                  )}
                />
                <span className="sr-only">
                  {t(edu.semLabel, lang)} {n}
                  {now ? `, ${t(edu.now, lang)}` : ""}
                </span>
                <span aria-hidden="true" className="mt-3 font-mono text-mono text-quiet tabular">
                  {localDigits(n, lang)}
                </span>
                {graded && (
                  <span className="absolute top-12 right-0 font-mono text-mono whitespace-nowrap text-muted max-md:hidden">
                    {t(edu.cgpa.label, lang)}
                  </span>
                )}
                {now && (
                  <span className="mono-label absolute top-12 left-1/2 -translate-x-1/2 text-accent">
                    {t(edu.now, lang)}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-4">
        <p className="font-mono text-mono text-muted md:hidden">{t(edu.cgpa.label, lang)}</p>
        <p className="mono-label">
          {t(edu.semLabel, lang)} {localDigits(edu.current, lang)}/{localDigits(edu.semesters, lang)}
        </p>
        <p className="font-mono text-mono text-fg">{t(edu.expected, lang)}</p>
      </div>
    </div>
  );
}
