import { motionGroups, motionItems, motionSection as s } from "@/content/motion";
import { t, localDigits } from "@/lib/i18n";
import { SectionLabel } from "@/components/shared/section-label";
import { ReelTrack } from "@/components/motion-reel/reel-track";

/**
 * Motion & animation: a film reel instead of a grid. Desktop pins the section and
 * slides the reel sideways as you scroll; phones get a native swipe strip.
 */
export function MotionReel({ lang }) {
  const two = (n) => localDigits(String(n).padStart(2, "0"), lang);
  const items = motionItems.map((m, i) => ({
    slug: m.slug,
    group: m.group,
    n: two(i + 1),
    title: t(m.title, lang),
    note: t(m.note, lang),
    format: m.format,
    wide: m.format === "16:9",
    length: localDigits(m.length, lang),
    poster: `/motion/${m.slug}.jpg`,
    loop: `/motion/${m.slug}-loop.mp4`,
    src: `/motion/${m.slug}.mp4`,
  }));
  const groups = motionGroups.map((g, i) => ({
    key: g.key,
    letter: String.fromCharCode(65 + i),
    label: t(g.label, lang),
    count: two(motionItems.filter((m) => m.group === g.key).length),
  }));
  const labels = {
    reel: t(s.reelLabel, lang),
    watch: t(s.watch, lang),
    close: t(s.close, lang),
    hint: t(s.hint, lang),
    total: two(items.length),
  };

  return (
    <section id="motion" aria-labelledby="motion-title" className="scroll-mt-8 overflow-x-clip pt-section">
      {/* Own header shape: title pushed right, intro hangs under it on the left. */}
      <div className="mx-auto max-w-page px-gutter">
        <SectionLabel>{t(s.label, lang)}</SectionLabel>
        <div className="mt-8 grid gap-y-6 md:grid-cols-12 md:gap-x-6">
          <h2 id="motion-title" className="text-display font-extrabold md:col-span-10 md:col-start-3">
            {t(s.title, lang)}
          </h2>
          <p className="max-w-[42ch] text-muted md:col-span-4 md:col-start-3">{t(s.intro, lang)}</p>
        </div>
      </div>

      <ReelTrack items={items} groups={groups} labels={labels} />
    </section>
  );
}
