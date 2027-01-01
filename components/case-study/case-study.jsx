import Image from "next/image";
import Link from "next/link";
import { caseStudy } from "@/content/projects";
import { t, localePath, localDigits } from "@/lib/i18n";
import { getNextEntry } from "@/lib/content";
import { CaseMeta, CaseLinks } from "@/components/case-study/case-meta";
import { NextEntry } from "@/components/case-study/next-entry";
import { ReadingProgress } from "@/components/case-study/reading-progress";

/** A long-form write-up: header, wide figure, sticky facts + numbered reading column, next entry. */
export function CaseStudy({ entry, lang }) {
  const n = localDigits(entry.n, lang);
  const year = localDigits(entry.year, lang);

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <ReadingProgress label={t(caseStudy.progress, lang)} />
      <article data-article="" className="mx-auto max-w-page px-gutter pt-36 md:pt-44">
        <header className="grid gap-6 md:grid-cols-12 md:gap-x-6">
          <Link
            href={`${localePath(lang, "/")}#work`}
            className="mono-label self-start transition-colors hover:text-fg md:col-span-3 md:pt-[0.6em]"
          >
            <span aria-hidden="true">← </span>
            {t(caseStudy.back, lang)}
          </Link>
          <div className="md:col-span-9 md:col-start-4">
            <p className="font-mono text-mono text-quiet tabular">
              {n} / {year}
            </p>
            <h1 className="mt-4 text-display font-extrabold">{t(entry.title, lang)}</h1>
            <p className="mt-8 max-w-[40ch] text-lead text-muted">{t(entry.summary, lang)}</p>
          </div>
        </header>

        <figure className="mt-16 border border-line md:mt-24">
          <Image
            src={entry.image.src}
            width={entry.image.width}
            height={entry.image.height}
            alt={t(entry.alt, lang)}
            sizes="(min-width: 1440px) 1344px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="block aspect-16/9 h-auto w-full object-cover"
          />
        </figure>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-x-6">
          <aside className="md:col-span-3">
            <CaseMeta entry={entry} lang={lang} year={year} />
          </aside>

          <div className="flex flex-col gap-20 pb-section md:col-span-6 md:col-start-5">
            {caseStudy.parts.map((part, i) => (
              <section key={part.key} aria-labelledby={`part-${part.key}`}>
                <p className="font-mono text-mono text-quiet tabular">{localDigits(`0${i + 1}`, lang)}</p>
                <h2 id={`part-${part.key}`} className="mt-2 text-row font-bold">
                  {t(part.label, lang)}
                </h2>
                {t(entry[part.key], lang).map((para, j) => (
                  <p key={j} className="mt-6 text-lead">
                    {para}
                  </p>
                ))}
              </section>
            ))}
            <section aria-labelledby="part-links">
              <p className="font-mono text-mono text-quiet tabular">{localDigits("05", lang)}</p>
              <h2 id="part-links" className="mt-2 text-row font-bold">
                {t(caseStudy.linksPart, lang)}
              </h2>
              <CaseLinks entry={entry} lang={lang} className="mt-6 flex flex-col gap-2 text-lead" />
            </section>
          </div>
        </div>

        <NextEntry entry={getNextEntry(entry.slug)} lang={lang} />
      </article>
    </main>
  );
}
