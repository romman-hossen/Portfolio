import { caseStudy } from "@/content/projects";
import { t } from "@/lib/i18n";

/** Narrow sticky column of facts beside the reading column. */
export function CaseMeta({ entry, lang, year }) {
  const m = caseStudy.meta;
  const row = "border-t border-line py-4";

  return (
    <dl className="md:sticky md:top-28">
      <div className={row}>
        <dt className="mono-label">{t(m.role, lang)}</dt>
        <dd className="mt-1 text-small">{t(entry.role, lang)}</dd>
      </div>
      <div className={row}>
        <dt className="mono-label">{t(m.stack, lang)}</dt>
        <dd className="mt-2">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-mono text-muted">
            {entry.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </dd>
      </div>
      <div className={row}>
        <dt className="mono-label">{t(m.year, lang)}</dt>
        <dd className="mt-1 font-mono text-mono tabular">{year}</dd>
      </div>
      <div className={row}>
        <dt className="mono-label">{t(m.links, lang)}</dt>
        <dd className="mt-1">
          <CaseLinks entry={entry} lang={lang} />
        </dd>
      </div>
    </dl>
  );
}

/** Live, client and (optional) server links. A "#" placeholder renders as quiet text, never a dead link. */
export function CaseLinks({ entry, lang, className = "flex flex-col gap-1 text-small" }) {
  const items = [
    { href: entry.links.live, label: t(caseStudy.live, lang) },
    { href: entry.links.source, label: t(caseStudy.source, lang) },
    entry.links.server && { href: entry.links.server, label: t(caseStudy.server, lang) },
  ].filter(Boolean);

  return (
    <ul className={className}>
      {items.map((l) =>
        l.href && l.href !== "#" ? (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:decoration-accent">
              {l.label} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ) : (
          <li key={l.label} className="text-muted">
            {l.label} <span className="font-mono text-mono text-quiet">— {t(caseStudy.placeholderLink, lang)}</span>
          </li>
        )
      )}
    </ul>
  );
}
