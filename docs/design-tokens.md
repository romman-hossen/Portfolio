# Design tokens

Source of truth: `styles/tokens.css`. Tailwind's default palette, fonts, sizes, radii and shadows are cleared (`--color-*: initial` etc.), so only these exist. If a class like `bg-blue-500` or `rounded-lg` does nothing, that's on purpose.

When adding a token used in `cn()` class merging (a new text size or color), also add its name to the lists in `lib/utils.js`, otherwise `cn` may drop it when merged with another class.

## Color

| Token | Value | Use |
|---|---|---|
| `bg` | `#050505` | Page background |
| `surface` | `#0c0d0c` | Dialogs, sheets, image frames |
| `fg` | `#ecedea` | Primary text |
| `muted` | `#9a9b97` | Secondary text (AA on `bg`) |
| `quiet` | `#7c7d79` | Mono labels, indices (AA for small text on `bg`) |
| `line` | white 8% | Hairlines |
| `line-strong` | white 12% | Hover/active hairlines, underlines |
| `thumb` | white 16% | Scrollbar thumb |
| `accent` | `#10b981` | The one accent: CTA, focus ring, active dot, progress line, selection |
| `accent-deep` | `#064e3b` | Glow body only |
| `accent-ink` | `#03140e` | Text on `accent` buttons |
| `scrim` | `#050505` at 72% | Behind dialogs and sheets |

Accent budget: roughly 10% of any screen, not counting the glow.

### Light theme

Dark is the default. The toggle in the nav (`components/layout/theme-toggle.jsx`) sets `data-theme="light"` on `<html>` and stores the choice in localStorage; an inline script in the root layout (`lib/theme-script.js`) applies it before first paint. The overrides live in `styles/tokens.css`. Use the `light:` variant in markup only when a token can't do the job.

| Token | Light value | Note |
|---|---|---|
| `bg` | `#f2f1ec` | Warm paper, not pure white |
| `surface` | `#e8e7e1` | |
| `fg` | `#141513` | Ink |
| `muted` | `#52534f` | |
| `quiet` | `#63645f` | AA for small text on `bg` and `surface` |
| `line` / `line-strong` / `thumb` | ink 10% / 17% / 24% | |
| `accent` | `#036b4c` | Deeper emerald so text and buttons pass AA on paper |
| `accent-deep` | `#b9e6d2` | Pale mint: the glow becomes a soft wash |
| `accent-ink` | `#f6f5f0` | Text on `accent` buttons |
| `scrim` | `#f2f1ec` at 80% | |

## Type

| Family | Token | Faces |
|---|---|---|
| Sans | `font-sans` | Schibsted Grotesk → Anek Bangla |
| Serif | `font-serif` | Newsreader Italic → Tiro Bangla Italic (one emphasized word per headline via `em[data-emph]`) |
| Mono | `font-mono` | IBM Plex Mono → Anek Bangla |

Latin face first, Bangla second, so each script picks its own font in mixed text.

| Size | Range | Use |
|---|---|---|
| `text-numeral` | 4.5–11rem | Giant chapter numerals, 404 |
| `text-display` | 2.75–8.5rem | Hero, case study title, Work title, Next entry |
| `text-statement` | 2.25–6.5rem | Contact statement |
| `text-title` | 2.25–5rem | Section titles |
| `text-row` | 1.75–4rem | Project rows, case study part headings |
| `text-lead` | 1.19–1.5rem | Intro paragraphs, case study body |
| `text-body` | 1.0625rem | Default |
| `text-small` | 0.9375rem | Meta, footer |
| `text-mono` | 0.75rem, tracked | Labels, indices |
| `text-micro` | 0.6875rem | Rare |

Line-heights and tracking come from `--lh-*` and `--track-*` in `:root`. `html:lang(bn)` raises line-heights (matras and conjuncts need room) and removes negative tracking.

## Space and layout

| Token | Value |
|---|---|
| `px-gutter` | `clamp(1rem, 4vw, 3rem)` |
| `py-section` / `mt-section` | `clamp(6rem, 4rem + 8vw, 12rem)` |
| `max-w-page` | 90rem |
| `max-w-prose` | 38rem |

Everything else uses Tailwind's 4px spacing scale. Layout is a 12-column grid from `md` up. Sections start content at column 4 (label in 1–3) by default, but each one breaks that differently. See `docs/plan.md`.

## Shape and depth

- `rounded-pill` is the only radius: nav, buttons. Everything else is square.
- `shadow-cta` (emerald bloom under primary buttons), `shadow-float` (cursor preview, dialogs).

## Motion

| Token | Value | Use |
|---|---|---|
| `ease-settle` | `cubic-bezier(.16, 1, .3, 1)` | Almost everything |
| `ease-glide` | `cubic-bezier(.65, 0, .35, 1)` | Symmetric moves (sheet) |
| `--dur-hover` | 180ms | Color changes |
| `--dur-ui` | 450ms | Nav collapse, row shift, dialogs |
| `--dur-reveal` | 900ms | Hero line rise |
| `--stagger` | 70ms | Between hero lines |

GSAP reads the same values from `lib/motion.js` (`EASE`, `DUR`). All motion runs inside `withMotion()`, which only fires under `prefers-reduced-motion: no-preference`. `styles/base.css` also kills CSS animation under `reduce`.

## Effects (`styles/effects.css`)

- `.glow` / `.glow-field`: the hero light. Layered radial gradients from `accent` and `accent-deep`, a 9s breathing loop, pointer offset via `--gx` / `--gy`. `data-echo` makes the faint footer version.
- `.grain`: SVG noise at 6% over the glow.
- `.rise`, `.fade-in`: CSS-only hero reveal (no JS needed for first paint), staggered by `--i`.
- `.work-row`: dims sibling rows on hover with `:has()`.
