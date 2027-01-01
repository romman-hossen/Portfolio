import { SkillLogo } from "@/components/skills/skill-logo";
import { getSkillIcon } from "@/lib/skill-icons";

/** One skill as a small square chip: logo + name, lit in its brand colour on hover. */
export function SkillEntry({ name }) {
  const icon = getSkillIcon(name);

  return (
    <li
      data-skill=""
      className="skill-chip font-mono text-mono text-fg uppercase"
      style={{ "--brand": icon?.color ?? "var(--color-accent)" }}
    >
      <SkillLogo icon={icon} />
      <span>{name}</span>
    </li>
  );
}
