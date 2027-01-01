import { t, localDigits } from "@/lib/i18n";

/** One chapter. Each sentence is its own line so the reading highlight can follow it. */
export function Chapter({ chapter, lang }) {
  const lines = t(chapter.body, lang);

  return (
    <article data-chapter={chapter.n} className="scroll-mt-32">
      <p aria-hidden="true" className="mb-4 text-numeral font-extrabold text-fg/10 tabular md:hidden">
        {localDigits(chapter.n, lang)}
      </p>
      <h3 className="mono-label text-muted">{t(chapter.title, lang)}</h3>
      <p className="mt-5 text-lead text-fg">
        {lines.map((line, i) => (
          <span key={i} data-read="" className="block [&+&]:mt-2">
            {line}
          </span>
        ))}
      </p>
    </article>
  );
}
