import { hero, person } from "@/content/site";
import { t } from "@/lib/i18n";
import { MapPin } from "lucide-react";
import { NameReveal } from "@/components/hero/name-reveal";
import { TypedLine } from "@/components/hero/typed-line";
import { Button } from "@/components/ui/button";
import { HeroGlow } from "@/components/hero/hero-glow";
import { HeroMotion } from "@/components/hero/hero-motion";
import { HeroPortrait } from "@/components/hero/hero-portrait";

/**
 * Hero: greeting, name, a typed role line, intro, CTAs and location read as one block on
 * the left, arriving one after another; the photo sits right under a drifting light.
 * Every reveal is CSS-only, so the name paints without JS.
 */
export function Hero({ lang }) {
  const lines = hero.name[lang];

  return (
    <HeroMotion aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-clip">
      <HeroGlow />

      <div className="mx-auto flex w-full max-w-page flex-1 flex-col px-gutter pt-32 pb-8 md:pt-36 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-6">
          <div className="lg:col-span-7">
            <p className="fade-in font-mono text-mono tracking-wide text-accent uppercase">{t(hero.greeting, lang)}</p>

            <h1 id="hero-title" className="mt-4 text-display font-extrabold md:mt-5 lg:text-statement">
              <NameReveal lines={lines} lang={lang} />
            </h1>

            <TypedLine
              text={t(hero.role, lang)}
              lang={lang}
              delay={1150}
              className="mt-5 font-mono text-small text-fg md:mt-6 md:text-body"
            />

            <p className="fade-in mt-6 max-w-[46ch] text-lead text-muted md:mt-8" style={{ "--d": "1500ms" }}>
              {t(hero.sub, lang)}
            </p>
            <div className="fade-in mt-8 flex flex-wrap gap-3" style={{ "--d": "1700ms" }}>
              <Button href="#work">
                {t(hero.primary, lang)} <span aria-hidden="true">↓</span>
              </Button>
              <Button href={person.cv} download variant="ghost">
                {t(hero.secondary, lang)}
              </Button>
            </div>

            <p className="fade-in mt-8 flex items-center gap-2 font-mono text-mono text-quiet" style={{ "--d": "1900ms" }}>
              <MapPin aria-hidden="true" className="size-3.5 text-accent" strokeWidth={1.75} />
              {t(hero.location, lang)}
            </p>
          </div>

          <div
            data-hero-portrait=""
            className="fade-in mx-auto w-4/5 max-w-md md:w-3/5 lg:col-span-5 lg:col-start-8 lg:w-full lg:max-w-none"
            style={{ "--i": 3 }}
          >
            <HeroPortrait photo={hero.portrait} alt={t(hero.portrait.alt, lang)} />
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-6 pt-16">
          <p className="mono-label flex items-center gap-3">
            <span>{t(hero.scroll, lang)}</span>
            <span aria-hidden="true" className="relative block h-px w-16 bg-line-strong md:w-28">
              <span data-scroll-line="" className="absolute inset-0 origin-left scale-x-0 bg-fg/60" />
            </span>
          </p>
          <p className="mono-label flex items-center gap-2 text-right">
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-pill bg-accent" />
            {t(hero.status, lang)}
          </p>
        </div>
      </div>
    </HeroMotion>
  );
}
