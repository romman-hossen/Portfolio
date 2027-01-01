import { notFound as copy } from "@/content/microcopy";
import { t, localePath } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { HeroGlow } from "@/components/hero/hero-glow";

/** 404: a giant dimmed numeral sitting in a weak light, one dry sentence, one way out. */
export function NotFoundView({ lang = "en" }) {
  return (
    <main id="main" tabIndex={-1} className="relative isolate flex min-h-svh flex-col justify-end overflow-clip outline-none">
      <HeroGlow echo />
      <div className="mx-auto w-full max-w-page px-gutter pt-32 pb-16">
        <p aria-hidden="true" className="text-numeral font-extrabold text-fg/10 tabular md:text-[min(34vw,28rem)]">
          {copy.code}
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-12">
          <h1 className="text-title font-bold md:col-span-6">{t(copy.title, lang)}</h1>
          <div className="md:col-span-4 md:col-start-8">
            <p className="text-lead text-muted">{t(copy.body, lang)}</p>
            <Button href={`${localePath(lang, "/")}#work`} variant="ghost" className="mt-8">
              <span aria-hidden="true">←</span> {t(copy.back, lang)}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
