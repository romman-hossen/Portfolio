import { createCn } from "cn/config";

// Teach the class merger our token names. Without this it can't tell a font-size
// token (`text-small`) from a color token (`text-fg`) and drops one of them.
const sizes = ["numeral", "display", "statement", "title", "row", "lead", "body", "small", "mono", "micro"];
const colors = ["bg", "surface", "fg", "muted", "quiet", "line", "line-strong", "thumb", "accent", "accent-deep", "accent-ink", "scrim"];

export const cn = createCn({
  extend: {
    // Spacing tokens (px-gutter, bottom-gutter, py-section …) so positions and paddings merge too.
    theme: { spacing: ["gutter", "section", "nav"] },
    classGroups: {
      "font-size": [{ text: sizes }],
      "text-color": [{ text: colors }],
      shadow: [{ shadow: ["cta", "float"] }],
      rounded: [{ rounded: ["pill"] }],
      ease: [{ ease: ["settle", "glide"] }],
    },
  },
});
