# Website restructure — to-do

Working list for updating the site. Open this repo in Claude Code and work through it.
(This file is public like the rest of the repo — delete it when you're done.)

**Goal / tone:** research-focused but not too academic — aimed at research internships
in industry as well as academia. Short and complete beats big and half-filled:
no "Coming soon" banners, no placeholder text.

## Done
- [x] Removed the snowfall effect and the `react-snowfall` package (Dec 2026)

## Decided — do these

### Structure
- [ ] New nav: **Home · Research · Projects** (+ "CV" in the nav as a link that opens the PDF directly — no CV page)
- [ ] **Home** (replaces the welcome splash + About page):
  - photo + short bio (PhD student, lab, interests); one line bridging the pre-CS background
    (Ewha German Lang. & Lit. / International Studies → Ipsos Korea CX research → CS)
  - link row: Email (UVA address) · CV · LinkedIn · GitHub
  - compact Education: PhD (2026–), MS (2023–2025), BA (2016–2021) — one line each
  - **News**: short dated items, right under the bio (e.g. "Aug 2026 — Started PhD in …")
  - footer with "Last updated" (see below)
- [ ] **Research** (one page, no separate Publications page):
  - Current — PhD lab + advisor; July–Aug 2026 work with the two professors
  - Previous — Human-AI Technology Lab (Dr. Afsaneh Doryab): Social Walking, Digital Footprints.
    **Concept, project name and my role only — no analysis or findings (unpublished)**
  - Papers — a list below the projects; add once there's something to list
- [ ] **Projects**: MS course projects (health app redesign, NLP, ML, multi-agent)

### Remove
- [ ] Welcome splash page (`Home.tsx` as it is now)
- [ ] Education and Work pages (content moves to Home / Research / CV)
- [ ] Ewha Activities page (all placeholder text)
- [ ] Blog page — its one real post becomes a News item
- [ ] Research Portfolio page (folded into Research)
- [ ] Skill tags (technical + soft) everywhere
- [ ] Online courses list (Udemy/NILE) and coursework tags
- [ ] All commented-out code and drafts (Git keeps the history)
- [ ] All "Coming soon" banners and placeholder text

### Content / settings
- [ ] Contact email → UVA address (Navigation + Home)
- [ ] Browser tab title: `index.html` says "Personal Webpage Design" → "Ji Hyun Kim"
- [ ] "Last updated" date: a constant I edit by hand (e.g. `src/siteConfig.ts` →
      `export const LAST_UPDATED = 'December 2026'`), shown in the footer.
      Update it only for real content updates — not for small fixes.
- [ ] Update the CV PDF: MS completed, PhD (Aug 2026–), RA end date, summer 2026 work.
      Give it a stable filename (e.g. `JiHyun_Kim_CV.pdf`) and label the button "CV", not "Download".
- [ ] New color scheme (see below)
- [ ] GoatCounter analytics (see below)

### Bugs / cleanup
- [ ] `Projects.tsx`: typo `bg.white/90` → `bg-white/90` (style of the "next image" button)
- [ ] Compress the profile photo (1.4 MB PNG → JPG/WebP under ~200 KB)
- [ ] Ewha dates don't match: 2016–2021 (Education) vs 2015–2019 (Activities page) — check against the CV (Aug 2021)

## Still to decide
- [ ] Ipsos case studies (`WorkPortfolio.tsx`): keep as an "Industry work" section on Projects,
      or drop and let the bio line + CV cover Ipsos? (leaning drop — but for industry research
      internships, a short version could help)
- [ ] RA timeline: CV says Human-AI Lab Jun 2024–present; RA position started Jul 2025.
      Show as one entry "2024–2026 · MS researcher → Research Assistant"? End date?
- [ ] New lab name, link, advisor name
- [ ] The two summer 2026 professors + a shareable one-liner for each
- [ ] Which current projects (mSITE, CAL, school-reentry app, …) go on the site, and how much to say
- [ ] Personal posts: off the site entirely? (Password protection on GitHub Pages isn't real —
      the text ships in the public JS bundle)

## Optional
- [ ] GitHub link in the link row (github.com/kmjhyn)
- [ ] Google Scholar link once there's a paper
- [ ] Auto-deploy with GitHub Actions instead of the manual `build → docs` step
      (skip for now if you want to learn the manual flow)

---

## Color scheme
The Dust Grey palette works and looks professional. One catch: if Dust Grey `#dad7cd` is the
*whole page background*, the mid greens are too low-contrast to use for text and links
(Fern on Dust Grey ≈ 2.9:1; you need 4.5:1 for readable text). So:

| Role | Color |
|---|---|
| Page background | white `#ffffff` |
| Cards, nav bar, dividers, subtle sections | Dust Grey `#dad7cd` (or a lighter tint) |
| Headings, body text | Pine Teal `#344e41` |
| Links, buttons | Hunter Green `#3a5a40` (hover: Fern `#588157`) |
| Small decorative accents (tag chips, borders, dots) | Dry Sage `#a3b18a` — never for text |

The current colors are hard-coded hex values all over the components (`#FAF8F3`, `#5A4F3D`,
`#A8956B`, …). Better: define them once as theme colors in `src/index.css` and use names.

## GoatCounter (visitor stats)
- Free, privacy-friendly, no cookies → no cookie banner needed.
- **Only you see the stats** at `https://YOURCODE.goatcounter.com` (visitors see nothing,
  unless you choose to make the dashboard public).
- Shows page views per page, where visitors came from (referrers), country, browser, screen size.
- Setup:
  1. Sign up at goatcounter.com and pick a code (e.g. `jihyunkim`)
  2. Add to `index.html`, just before `</body>`:
     `<script data-goatcounter="https://YOURCODE.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>`
  3. The site uses hash URLs (`#about`, `#research`), which GoatCounter ignores by default —
     ask Claude Code to make it count page changes too (call `goatcounter.count()` on `hashchange`)
  4. Build, push, and check the dashboard

## Edit → publish workflow (also in README)
```
npm run dev          # preview at http://localhost:3000/webpage/ (opens automatically) while editing
npm run build        # build the site into build/
rm -rf docs && mv build docs
git add . && git commit -m "message" && git push
```
GitHub Pages publishes from `main` → `/docs`; the live site updates about a minute after pushing.
