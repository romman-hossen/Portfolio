import { footer, hero, person } from "@/content/site";
import { t, localDigits, localePath } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ShortcutsButton } from "@/components/shared/shortcuts-button";
import { HeroGlow } from "@/components/hero/hero-glow";
import { siWhatsapp } from "simple-icons";

/**
 * Small, quiet, a little dry. The hero's light returns faintly from the bottom
 * of the page, so the page ends where it began.
 */
export function Footer({ lang }) {
  return (
    <div className="relative isolate overflow-clip">
      <HeroGlow echo />
      <footer className="relative mx-auto max-w-page px-gutter pt-24 pb-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-prose text-lead text-muted">
            <span className="font-serif italic">{t(footer.signoff, lang)}</span>{" "}
            <a
              href={`mailto:${person.email}`}
              className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              {person.email}
            </a>
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button href={person.whatsapp} external variant="ghost" aria-label={t(footer.whatsappLabel, lang)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current text-accent">
                <path d={siWhatsapp.path} />
              </svg>
              {t(footer.whatsapp, lang)}
            </Button>
            <Button href={`${localePath(lang, "/")}#contact`}>
              {t(footer.contact, lang)} <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-bold">{t(person.name, lang)}</p>
            <p className="text-small text-muted">{t(hero.role, lang)}</p>
          </div>

          <div className="text-small text-muted md:col-span-4 md:col-start-7">
            <p>{t(footer.colophon, lang)}</p>
            <p className="mt-2 font-mono text-mono text-quiet">{t(footer.timezone, lang)}</p>
          </div>

          <div className="flex flex-col items-start gap-3 text-small md:col-span-2 md:col-start-11 md:items-end">
            <ShortcutsButton label={t(footer.shortcuts, lang)} />
            <a
              href="#top"
              className="text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg"
            >
              {t(footer.top, lang)} <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>

        <p className="mono-label mt-12 flex flex-wrap gap-x-6 gap-y-1">
          <span className="tabular">© {localDigits(footer.year, lang)}</span>
          <span>{t(footer.updated, lang)}</span>
        </p>
      </footer>
    </div>
  );
}
