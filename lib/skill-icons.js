import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMongoose,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siTailwindcss,
} from "simple-icons";

// Skill name (as written in content/skills.js) → simple-icons glyph. REST APIs has no logo; it gets a typographic mark.
const ICONS = {
  HTML: siHtml5,
  CSS: siCss,
  "Tailwind CSS": siTailwindcss,
  JavaScript: siJavascript,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  MongoDB: siMongodb,
  Mongoose: siMongoose,
  Git: siGit,
  GitHub: siGithub,
};

/** Relative luminance of a 6-digit hex, 0..1. */
function luminance(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * { path, color } for a skill, or null. Brand colours too dark to read on the
 * near-black page (Next.js, Express, GitHub, Mongoose) light up in off-white instead.
 */
export function getSkillIcon(name) {
  const icon = ICONS[name];
  if (!icon) return null;
  const color = luminance(icon.hex) < 0.12 ? "var(--color-fg)" : `#${icon.hex}`;
  return { path: icon.path, color };
}
