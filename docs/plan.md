# Approved Plan (Phase A, approved with defaults)

## Decisions
1. **i18n:** route-based. `app/[lang]` root layout (`en`, `bn`), English served at `/` via rewrites, Bangla at `/bn`. Static, correct `<html lang>`, hreflang, no load-time layout shift.
2. **Fonts:** Schibsted Grotesk · Newsreader Italic · IBM Plex Mono · Anek Bangla + Tiro Bangla Italic.
3. **Rebuild:** infrastructure kept (Next/Tailwind/shadcn/GSAP/Lenis, contact route, SEO files), all visual components rebuilt, Naogaon-themed files removed.
4. **AGENTS.md** rewritten for this brief. UI never highlights the hometown; JSON-LD uses country `BD` only.
5. **No new dependencies.** Only the shadcn Tooltip primitive is added via CLI.

## Section map
| Section | Layout idea | Scroll behavior |
|---|---|---|
| Nav | Floating pill anchored left, logo mark, links, `EN / বাং`, filled "Download CV" | Compacts on scroll down, expands on scroll up; active-section dot |
| Hero | Left-aligned 3-line headline, CTAs offset to cols 7–11, glow at x 62% | Line reveal on load; scrubbed drift + glow dims on exit |
| About | Sticky giant chapter numeral left, chapters right, offset photo slot, 8-tick semester timeline | Lines brighten as read; timeline fills tick by tick |
| Work | Full-bleed rows: index · title · mono stack · year | Hairlines draw in; hover = cursor-following preview, others dim |
| Case study | Sticky meta column + long reading column, 5 numbered parts, next project as a giant row | 1px reading-progress line |
| Skills | Book-style index, uneven 6/3/3 grid, dotted leaders, project page refs | Deliberately quiet: only leaders draw in |
| Contact | Bleeding statement line, then split: link rows / underline form | Words light up on scroll; hero glow returns faintly |
| Footer | Small mono line with personality, `?` shortcut hint | none |

## Motion
- Eases: `settle` = expo.out / `cubic-bezier(.16,1,.3,1)`, `glide` = power3.inOut. No spring, no bounce.
- Durations: 180ms hover, 450ms UI, 900ms reveal; 0.07s stagger.
- Lenis driven by `gsap.ticker` only. All GSAP inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`; reduced motion = no Lenis, final states.

## Anti-AI checklist (Phase C)
1. Any section centered-and-symmetrical by default?
2. Any card grid or repeated identical card style?
3. Do two sections share a layout idea?
4. Any banned generic phrase?
5. Icon-per-heading, emoji, stock-looking element?
6. Accent > ~10% of screen outside the glow?
7. Bangla renders well (line-height, conjuncts, no clipping)?
8. Would a designer say "template"? Name it and redesign.
