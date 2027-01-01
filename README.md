# Md. Romman Hossen — Portfolio

Personal portfolio of Md. Romman Hossen, Computer Science Student & Web Developer.
English at `/`, Bangla at `/bn`. Dark by default, with a light theme.

## Stack

- Next.js 16 (App Router), JavaScript only
- Tailwind CSS v4 with design tokens in `styles/tokens.css`
- GSAP + ScrollTrigger and Lenis for motion (respects reduced motion)
- A few restyled shadcn/ui primitives, lucide-react icons, simple-icons for skill logos
- Contact form sends mail through Gmail with nodemailer

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

Open http://localhost:3000.

## Content

All copy lives in `content/` as `{ en, bn }` pairs. Projects are in `content/entries/`.
`docs/replace-dummy-content.md` explains every field, and `docs/design-tokens.md` documents colours, type and motion.

## Environment variables

See `.env.example`. On Vercel set `NEXT_PUBLIC_SITE_URL`, `GMAIL_USER`, `GMAIL_APP_PASSWORD` and `CONTACT_TO_EMAIL`.
