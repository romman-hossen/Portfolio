import { entries, work } from "@/content/projects";
import { t, localePath, localDigits } from "@/lib/i18n";
import { SectionLabel } from "@/components/shared/section-label";
import { WorkList } from "@/components/work/work-list";

/** Work: a table of contents, not cards. Full-bleed rows with hairlines. */
export function Work({ lang }) {
  const items = entries.map((e) => ({
    slug: e.slug,
    n: localDigits(e.n, lang),
    year: localDigits(e.year, lang),
    title: t(e.title, lang),
    summary: t(e.summary, lang),
    stack: e.stack,
    image: e.image,
    href: localePath(lang, `/projects/${e.slug}`),
  }));
  const columns = Object.fromEntries(Object.entries(work.columns).map(([k, v]) => [k, t(v, lang)]));

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-page scroll-mt-8 px-gutter py-section">
      {/* Different header from About/Skills: label stacked above, title set big and full-bleed, intro tucked right. */}
      <SectionLabel>{t(work.label, lang)}</SectionLabel>
      <div className="mt-8 grid items-end gap-y-6 md:grid-cols-12 md:gap-x-6">
        <h2 id="work-title" className="text-display font-extrabold md:col-span-8">
          {t(work.title, lang)}
          <sup className="ml-3 align-super font-mono text-mono font-normal text-quiet tabular">
            ({localDigits(String(entries.length).padStart(2, "0"), lang)})
          </sup>
        </h2>
        <p className="max-w-[40ch] text-muted md:col-span-4 md:col-start-9 md:pb-3">{t(work.intro, lang)}</p>
      </div>

      <div className="mt-16 md:mt-24">
        <WorkList items={items} columns={columns} />
      </div>
    </section>
  );
}
