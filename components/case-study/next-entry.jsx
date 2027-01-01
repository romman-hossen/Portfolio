import Link from "next/link";
import { caseStudy } from "@/content/projects";
import { t, localePath, localDigits } from "@/lib/i18n";

/** The next project as one giant row, so the journal keeps reading forward. */
export function NextEntry({ entry, lang }) {
  return (
    <nav aria-label={t(caseStudy.next, lang)} className="border-t border-line">
      <Link
        prefetch
        href={localePath(lang, `/projects/${entry.slug}`)}
        className="group grid gap-4 py-16 md:grid-cols-12 md:gap-x-6 md:py-24"
      >
        <span className="mono-label md:col-span-3">
          {t(caseStudy.next, lang)} · {localDigits(entry.n, lang)}
        </span>
        <span className="text-display font-extrabold transition-transform duration-(--dur-ui) ease-settle group-hover:translate-x-4 group-focus-visible:translate-x-4 md:col-span-9 md:col-start-4">
          {t(entry.title, lang)} <span aria-hidden="true" className="font-serif font-normal italic">→</span>
        </span>
      </Link>
    </nav>
  );
}
