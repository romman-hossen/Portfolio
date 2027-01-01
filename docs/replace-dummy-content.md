# Replacing the dummy content

All copy, links and images live in `/content` and `/public`. You never need to touch `/components` or `/app` to update the site.

Every placeholder is marked `// DUMMY: replace with real content`. Delete the marker once you've replaced the item. To list what's left:

```bash
grep -rn "DUMMY" content public
```

Every text field is a `{ en, bn }` pair. If you don't have a Bangla version yet, copy the English text into `bn` for now rather than leaving it empty.

Headlines that use the italic word (hero, about title, contact statement) are arrays of lines. Each line is an array of segments: `{ t: "plain text" }` or `{ em: "italic word" }`. Keep one `em` per headline.

---

## 1. Projects (done: HungryMania and StudyNook)

**Files:** `content/entries/hungrymania.js`, `content/entries/studynook.js`, `content/projects.js`, screenshots in `public/shots/`.

Both entries use real facts from the READMEs, live sites and repos. Two parts per project are **drafts** marked `// DUMMY`: `hard` (what was hard) and `learned` (what I learned). They were written from the code, not from you, so rewrite them in your own words.

To add another project: copy one entry file to `content/entries/<slug>.js`, rename the exported constant, fill the fields below, and add it to `entries` in `content/projects.js` (array order = page order). Update `work.intro` if the count changes.

| Field | What it is |
|---|---|
| `slug` | URL part, e.g. `"expense-tracker"` → `/projects/expense-tracker`. Lowercase, hyphens. |
| `n` | Index shown on the row, `"01"`, `"02"` … |
| `year` | `"2026"` |
| `title` | Project name `{ en, bn }` |
| `role` | What you did on it |
| `stack` | Array of names. Skill names should match `content/skills.js` exactly (`"React.js"`, not `"React"`); a near-miss logs a warning in `npm run dev`. Extra tools like `"Better Auth"` are fine. |
| `summary` | One sentence. Used on the row, the case study header and meta description. |
| `problem`, `built`, `hard`, `learned` | `{ en: [paragraph, …], bn: [paragraph, …] }`, the four numbered parts of the write-up. |
| `links.live`, `links.source`, `links.server` | Live site, client repo, and (optional) server repo. `"#"` shows "link coming soon". |
| `image` | `{ src, width, height }`. Put the screenshot in `/public/shots/` (**not** `/public/projects/`: that path belongs to the case study pages). 16:9 looks best. |
| `alt` | Describe the screenshot `{ en, bn }`. |

The sitemap, case study pages and "Next entry" links update on their own.

## 1b. Motion & animation reel

**Files:** `content/motion.js`, videos in `public/motion/`.

Each film needs three files with the same name (the `slug`):

| File | What | How it was made |
|---|---|---|
| `<slug>.mp4` | Full film with sound, played in the popup | `ffmpeg -i in.mp4 -vf scale=540:-2,fps=30 -c:v libx264 -preset slow -crf 30 -maxrate 750k -bufsize 1500k -pix_fmt yuv420p -c:a aac -b:a 64k -movflags +faststart <slug>.mp4` (use `scale=960:-2` for 16:9) |
| `<slug>-loop.mp4` | 6 s silent loop shown on the reel | `ffmpeg -ss <sec> -i in.mp4 -t 6 -an -vf scale=360:-2,fps=24 -c:v libx264 -crf 32 -pix_fmt yuv420p -movflags +faststart <slug>-loop.mp4` |
| `<slug>.jpg` | Poster | `ffmpeg -ss <sec> -i in.mp4 -frames:v 1 -vf scale=540:-2 -q:v 5 <slug>.jpg` |

Then add an entry to `motionItems` (`group` is `"motion"` or `"story"`, `format` is `"9:16"` or `"16:9"`, `length` like `"1:39"`). Keep each full film under ~8 MB so the site stays fast.

## 2. CV

**File:** `public/cv.pdf` is your real CV. It is served publicly and contains your phone number (your choice); replace the file to change that. The path is set in `content/site.js` → `person.cv`.

## 3. Photos (done)

`public/Roman2.jpeg` is the hero photo (`content/site.js` → `hero.portrait`), `public/Roman.jpeg` is the About photo (`content/about.js` → `photo`). Both files have a camera watermark strip at the bottom; the frames crop it with `object-position`. If you swap in photos without the strip, keep a 4:5 crop.

## 4. About chapters

**File:** `content/about.js` → `chapters[]`
Three chapters (`n`, `title`, `body`). `body.en` and `body.bn` are arrays of sentences; each one is highlighted on its own as you scroll, so keep them short, one idea each. The current text is a draft in your voice, so rewrite anything that isn't true.

Education (`education`) is confirmed data. Leave it alone unless your CGPA or semester changes: `education.cgpa` and `education.current`.

## 5. Hero line under the headline

**File:** `content/site.js` → `hero.sub`

## 6. Contact

**File:** `content/microcopy.js` → `contact.statement`, `contact.note`

To make the form actually send email, see the next section.

## 7. Footer

**File:** `content/site.js` → `footer.updated`. Change it whenever you redeploy. `footer.year` is the © year.

## 8. Skills (optional)

**File:** `content/skills.js` → `learning.text`
Empty means hidden. Fill it to show a single quiet line like "Currently learning: TypeScript". Only add skills to `groups` that you'd be comfortable being asked about in an interview.

---

## Turning on the contact form (Gmail)

The form posts to `/api/contact`, which sends the note from your Gmail to your Gmail (with the visitor's address as "reply to"). Until it's configured, it answers "not configured" and shows your email instead, so nothing breaks.

1. The Google account in `GMAIL_USER` needs 2-Step Verification on. Then make an App password: Google Account → Security → 2-Step Verification → App passwords. It's 16 letters.
2. Put it in `.env.local` (already created for you):
   - `GMAIL_USER` = the Gmail address that made the app password
   - `GMAIL_APP_PASSWORD` = the 16 letters (spaces are fine)
   - `CONTACT_TO_EMAIL` = where notes should arrive
3. Restart `npm run dev`, send yourself a note from the form, and check your inbox.
4. On Vercel: Project → Settings → Environment Variables, add the same three, then redeploy.
5. Also set `NEXT_PUBLIC_SITE_URL` to your real domain on Vercel (sitemap, robots, canonical URLs, OG image).

`.env.example` must stay empty of real values: it's a template. Never commit or share `.env.local`. If an app password ever leaks, delete it on the same Google page and make a new one.

Resend still works as a fallback: leave the Gmail values empty and set `RESEND_API_KEY` instead.
