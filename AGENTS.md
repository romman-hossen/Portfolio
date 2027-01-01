# Project Rules & Agent Guidelines

Permanent rules and guidelines for building the personal portfolio of **Md. Romman Hossen**.
The approved plan lives in `docs/plan.md`. Design tokens are documented in `docs/design-tokens.md`.

---

## 1. Project Overview

- **Owner / Profile:** Md. Romman Hossen, Computer Science & Web Developer.
- **Identity:** Diploma in Engineering (Computer Science and Technology) student, 8th semester. Fresher, no formal work experience. Seeking an entry-level web developer role or internship.
- **Core Goal:** The site must NOT look AI-generated or templated. A designer should think a human with taste made it.

---

## 2. Tech Stack (Strict — Do Not Substitute)

- **Framework:** Next.js 16 (App Router), **JavaScript ONLY** (`.js` / `.jsx`). No TypeScript, no `.ts` / `.tsx`, no type annotations. `jsconfig.json` provides the `@/*` alias.
- **Routing / i18n:** Root layout at `app/[lang]/layout.js` (`en`, `bn`). English is served at `/` via rewrites in `next.config.mjs`; Bangla at `/bn`. `cacheComponents` is on: no `dynamicParams` export, validate params with `notFound()`.
- **Styling:** Tailwind CSS v4 + CSS variables for design tokens (`app/globals.css`).
- **UI primitives:** `shadcn/ui` (`"tsx": false`) used ONLY for Sheet, Dialog, Tooltip, Input, Textarea, Label. Every one fully restyled. Buttons are custom (`components/ui/button.jsx`).
- **Animation & Scrolling:** GSAP + ScrollTrigger, Lenis on the single GSAP ticker. Icons: `lucide-react`, sparingly.
- **Content Storage:** Static JS files in `/content` with `{ en, bn }` fields.
- **Deployment Target:** Vercel.
- **Dependencies:** Latest stable versions. Any `package.json` change must be shown to the user. **Never add a library without asking first.**

---

## 3. shadcn/ui Without Looking Generic

- shadcn provides structure and accessibility only. Default look must be fully overridden with project tokens.
- Never ship a default-looking shadcn component. No default palette, no default radius.

---

## 4. Concept & Aesthetic Direction

- **Dark, minimal, premium, editorial.** Dark is the default; an optional warm-paper light theme (toggle in the nav) uses the same tokens. Near-black background, off-white text, hairline borders (white 8–12%), huge whitespace, strong typographic hierarchy.
- **One accent only:** emerald (`#10B981` core, `#064E3B` deep), used with discipline (~10% of a screen outside the glow).
- **Signature visual:** soft radial glow rising from the bottom of the hero (layered CSS gradients), breathing, reacting slightly to the pointer on desktop.
- **Typography:** Schibsted Grotesk (display/body), Newsreader Italic (one emphasized word), IBM Plex Mono (labels), Anek Bangla + Tiro Bangla Italic (Bangla).
- **Bilingual:** Bangla / English toggle is content only. **No cultural, hometown or village theming.** Do not highlight Naogaon anywhere in the UI.

---

## 5. Content Rules

- **Content Isolation:** ALL content lives in `/content`. Never hardcode copy in components.
- **Dummy Marker:** every dummy item is marked `// DUMMY: replace with real content`.
- **Dummy projects:** "Sample Project One" … "Sample Project Four", links `"#"`, local SVGs in `/public/placeholders/`. No external image URLs.
- **Confirmed Real Data (use as-is):**
  - Name: Md. Romman Hossen
  - Role: Computer Science Student & Web Developer (as on the CV)
  - Education: Diploma in Engineering (Computer Science and Technology), Naogaon Polytechnic Institute, 8th semester, expected 2027, CGPA 3.40 after 7 semesters
  - Email: `mdromman417@gmail.com`
  - LinkedIn: `linkedin.com/in/romman-hossen` · GitHub: `github.com/romman-hossen`
  - Skills (ONLY these): HTML, CSS, Tailwind CSS, JavaScript, React.js, Next.js, Node.js, Express.js, MongoDB, Mongoose, Git, GitHub, REST APIs
- **Privacy & Integrity:** Never display a phone number (UI, metadata, schema, comments). Only exception, the owner's decision (Jan 2027): the footer's WhatsApp link (`person.whatsapp` in `content/site.js`). Keep it out of JSON-LD and metadata. Never invent facts, awards, employers, metrics, testimonials, ratings, client logos or "trusted by" claims.

---

## 6. Hard Development Rules

1. **Anti-template:** no centered-and-symmetric sections, no card grids, no repeated glass cards, no icon per heading, no emoji icons, no skill bars or logo walls, no purple/blue or rainbow gradients, no fake social proof.
2. **Banned copy:** "passionate", "innovative", "cutting-edge", "crafting digital experiences", "I love building things", "welcome to my portfolio". Voice: short, specific, calm, slightly dry, honest about limits.
3. **Every section has its own layout idea and its own scroll behavior.**
4. **Responsive & Accessible:** mobile-first, keyboard accessible, WCAG AA, skip link, landmarks. Strictly respect `prefers-reduced-motion` in all GSAP/Lenis code.
5. **Performance:** Lighthouse 90+ on all categories. No layout shift from fonts or the language toggle.
6. **Token Discipline:** all colors, fonts, spacing from tokens in `globals.css`. No scattered hex or pixel values.
7. **Modularity:** small components, files under ~200 lines.
8. **Verification:** after every task run `npm run lint` and `npm run build` and report results (no type checking).

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
