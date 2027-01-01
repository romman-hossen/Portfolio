import { entries } from "@/content/projects";
import { skills } from "@/content/skills";

export function getEntry(slug) {
  return entries.find((e) => e.slug === slug) ?? null;
}

/** The entry after `slug`, wrapping to the first. */
export function getNextEntry(slug) {
  const i = entries.findIndex((e) => e.slug === slug);
  return entries[(i + 1) % entries.length];
}

const allSkills = new Set(skills.groups.flatMap((g) => g.items));

let checked = false;

/**
 * Dev-only guard: warns once when a project's `stack` names a skill that isn't in
 * content/skills.js (e.g. "React" instead of "React.js"), so typos don't slip through.
 */
const norm = (s) => s.toLowerCase().replace(/\.?js$|[\s.]/g, "");

export function checkStackNames() {
  if (checked || process.env.NODE_ENV === "production") return;
  checked = true;
  for (const entry of entries) {
    for (const tech of entry.stack) {
      // Extra tools (Better Auth, …) are fine; warn only on near-misses like "React" for "React.js".
      const near = !allSkills.has(tech) && [...allSkills].some((s) => norm(s) === norm(tech));
      if (near) {
        console.warn(`[content] "${tech}" in ${entry.slug} looks like a listed skill spelled differently (content/skills.js).`);
      }
    }
  }
}
