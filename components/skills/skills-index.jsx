import { skills } from "@/content/skills";
import { t } from "@/lib/i18n";
import { checkStackNames } from "@/lib/content";
import { SectionLabel } from "@/components/shared/section-label";
import { SkillEntry } from "@/components/skills/skill-entry";
import { SkillsMotion } from "@/components/skills/skills-motion";

/**
 * Skills as a tree: one root node, a spine, a branch into each group, chips with logos.
 * Groups alternate left/right with the right column dropped, so it never reads as a grid.
 */
export function SkillsIndex({ lang }) {
  checkStackNames();
  const learning = t(skills.learning.text, lang);

  return (
    <SkillsMotion id="skills" aria-labelledby="skills-title" className="mx-auto max-w-page scroll-mt-8 overflow-x-clip px-gutter pt-12 pb-section md:pt-16">
      <SectionLabel>{t(skills.label, lang)}</SectionLabel>

      <div data-spot="" className="skills-spot mt-14 md:mt-20">
        <div className="skill-root px-8 py-4 md:mx-auto md:px-14 md:py-5">
          <h2 id="skills-title" className="text-row font-bold">
            {t(skills.title, lang)}
          </h2>
        </div>

        <div className="skills-tree">
          <span aria-hidden="true" data-spine="" className="skills-spine" />
          {skills.groups.map((group) => (
            <div key={group.id} data-group="" className="skill-group">
              <span aria-hidden="true" data-branch="" className="skill-branch" />
              <h3 className="mono-label mb-4">{t(group.name, lang)}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((name) => (
                  <SkillEntry key={name} name={name} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {learning && (
        <p className="mt-16 grid gap-2 border-t border-line pt-6 md:grid-cols-12 md:gap-x-6">
          <span className="mono-label md:col-span-3">{t(skills.learning.label, lang)}</span>
          <span className="text-lead md:col-span-6 md:col-start-4">{learning}</span>
        </p>
      )}
    </SkillsMotion>
  );
}
