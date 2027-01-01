import Image from "next/image";
import { about } from "@/content/about";
import { t, localDigits } from "@/lib/i18n";
import { Lines } from "@/components/shared/lines";
import { SectionLabel } from "@/components/shared/section-label";
import { Chapter } from "@/components/about/chapter";
import { ChapterNumeral } from "@/components/about/chapter-numeral";
import { EduTimeline } from "@/components/about/edu-timeline";
import { AboutMotion } from "@/components/about/about-motion";

/**
 * About: sticky chapter numeral on the left, chapters in a reading column,
 * the photo pulled up and offset to the right edge, education as a hairline.
 */
export function About({ lang }) {
  const numerals = about.chapters.map((c) => ({ n: c.n, label: localDigits(c.n, lang) }));

  return (
    <AboutMotion id="about" aria-labelledby="about-title" className="mx-auto max-w-page scroll-mt-8 px-gutter py-section">
      <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-6">
        <SectionLabel className="md:col-span-3">{t(about.label, lang)}</SectionLabel>
        <h2 id="about-title" className="text-title font-bold md:col-span-6 md:col-start-4">
          <Lines lines={about.title[lang]} />
        </h2>

        <figure className="mx-auto w-3/5 md:col-span-3 md:col-start-10 md:row-span-2 md:row-start-1 md:mt-28 md:ml-0 md:w-auto">
          <div className="overflow-clip border border-line">
            <Image
              data-photo=""
              src={about.photo.src}
              width={about.photo.width}
              height={about.photo.height}
              alt={t(about.photo.alt, lang)}
              sizes="(min-width: 768px) 25vw, 100vw"
              loading="lazy"
              className="block aspect-4/5 h-auto w-full scale-110 object-cover object-[50%_30%] grayscale-[35%] transition-[filter] duration-(--dur-ui) hover:grayscale-0"
            />
          </div>
        </figure>

        <div className="md:col-span-3 md:row-start-2 md:mt-16">
          <ChapterNumeral numerals={numerals} />
        </div>

        <div className="flex flex-col gap-20 md:col-span-6 md:col-start-4 lg:col-span-5 md:row-start-2 md:mt-16 md:gap-[32vh] md:pb-[12vh]">
          {about.chapters.map((chapter) => (
            <Chapter key={chapter.n} chapter={chapter} lang={lang} />
          ))}
        </div>
      </div>

      <div className="mt-section grid gap-y-8 md:grid-cols-12 md:gap-x-6">
        <SectionLabel className="md:col-span-3">{t(about.education.label, lang)}</SectionLabel>
        <div className="md:col-span-9 md:col-start-4">
          <EduTimeline edu={about.education} lang={lang} />
          <p className="mt-6 font-mono text-mono text-quiet">{t(about.education.cleared, lang)}</p>
        </div>

        <SectionLabel className="md:col-span-3 md:mt-16">{t(about.languages.label, lang)}</SectionLabel>
        <dl className="flex flex-wrap gap-x-16 gap-y-4 md:col-span-9 md:col-start-4 md:mt-16">
          {about.languages.items.map((l) => (
            <div key={l.name.en}>
              <dt className="text-lead font-medium">{t(l.name, lang)}</dt>
              <dd className="mt-1 text-small text-muted">{t(l.level, lang)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </AboutMotion>
  );
}
