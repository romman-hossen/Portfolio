import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Work } from "@/components/work/work";
import { MotionReel } from "@/components/motion-reel/motion-reel";
import { SkillsIndex } from "@/components/skills/skills-index";
import { Contact } from "@/components/contact/contact";

export default async function HomePage({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero lang={lang} />
      <About lang={lang} />
      <Work lang={lang} />
      <MotionReel lang={lang} />
      <SkillsIndex lang={lang} />
      <Contact lang={lang} />
    </main>
  );
}
