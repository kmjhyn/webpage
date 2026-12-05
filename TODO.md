# Website restructure — to-do

Working list for updating the site. What's already done is in [CHANGELOG.md](CHANGELOG.md).
(This file is public like the rest of the repo — delete it when you're done.)

**Goal / tone:** research-focused but not too academic — aimed at research internships
in industry as well as academia. Short and complete beats big and half-filled:
no "Coming soon" banners, no placeholder text.

Every place to edit is marked with an `EDIT HERE` comment in the code. Search for it.

## Content to add

### Home: `src/components/pages/Home.tsx`
- [ ] Bio, first sentence: add the new lab and advisor. Also add the lab to the line under your name
      ("Ph.D. student · University of Virginia").
- [ ] Check the Ph.D. field: it currently says **Computer Science** in the bio and in Education. Fix if different.
- [ ] News (`news` list at the top of the file): check the 4 items I added and add new ones. Professional news only.

### Research: `src/components/pages/Research.tsx`
- [ ] `current`: fill in `lab`, `labUrl` (leave `''` since there's no lab website), `advisor` and `description`.
      Empty fields are simply hidden, so nothing half-filled shows.
- [ ] `current` → `projects`: add current projects once they can be public (drafts are in `PRIVATE_NOTES.md`, local only).
      There's an example entry in the comment. Same shape as Social Walking:
      `name`, `summary` (concept), `role` (bullet list).
- [ ] `previous` (Human-AI Lab): check the Social Walking / Digital Footprints wording. Concept + role only, no findings.
      The end date is written as **"Summer 2026"**; change it if you want an exact month.
- [ ] `papers`: add when there's something to list. The Papers section appears automatically.
- [ ] `interests`: the one-line research interests, copied from the CV. Edit if they've changed.

### Work (Ipsos): `src/components/pages/Work.tsx`
- [ ] Case studies (`industry` → `caseStudies`): add the Channel project and the KIA Key Issue project
      (this was a note in the old Work Portfolio code).

### Projects (M.C.S. course projects): `src/components/pages/Projects.tsx`
- [ ] Add GitHub repo links: each project has a `links` list. Add the repo there and a "Code" button appears:
      `links: [{ label: 'Code', url: 'https://github.com/kmjhyn/REPO' }]`. You can add more, e.g. a report or slides.
- [ ] Add other courses' projects, e.g. the gesture-based musical glove (Engineering Interactive Technologies)
      and the Star Wars script text analysis (Exploratory Text Analytics), which are on the CV.
      Copy an existing entry and edit it. Images are optional (`images: []`); if you have some, put them in
      `src/assets/projects/` and import them at the top of the file.
- [ ] Edit the existing project write-ups as needed. Projects show in the order they're listed.

### CV: `public/JiHyun_Kim_CV.pdf`
- [ ] Update the CV: M.C.S. completed, PhD (Fall 2026–), RA end date, summer 2026 work, and **email → UVA address**
      (it still says the Gmail address).
      Replace the file but keep the exact name `JiHyun_Kim_CV.pdf`; nothing else needs to change.

### Settings: `src/siteConfig.ts`
- [ ] Check `EMAIL` is the UVA address you want public (currently your computing-ID address).
- [ ] `LAST_UPDATED`: change it when you publish a real content update, not for small fixes.
- [ ] `SCHOLAR_URL`: add once you have a Google Scholar profile. The link shows up on Home automatically.

### GoatCounter (visitor stats)
- [x] Code set: `kmjhyn` (dashboard: https://kmjhyn.goatcounter.com)
- [x] Build, push (done 2026-12-04). Still to do: open the live site and check the dashboard. Counting only starts on the published site,
      not on `npm run dev`.

## Optional
- [ ] Auto-deploy with GitHub Actions instead of the manual `build → docs` step
      (skip for now if you want to learn the manual flow)
- [ ] Clean-up: `src/components/ui/` (and most of the `@radix-ui/*` packages in `package.json`) are leftover
      Figma components that no page uses. Harmless, but they could be deleted.

---

## GoatCounter: what it is
- Yes, you need your own code: sign up (free) at goatcounter.com. The code you pick becomes your
  dashboard address, `https://YOURCODE.goatcounter.com`, and it's the only thing to paste into `src/siteConfig.ts`.
- It shows you how many people visit the site. It's free and privacy-friendly, with no cookies, so no cookie banner is needed.
- **Only you see the stats**, at `https://YOURCODE.goatcounter.com`. Visitors see nothing unless you make the dashboard public.
- It shows page views per page (Home / Research / Work / Projects), where visitors came from (referrers), country, browser and screen size.
- Your own visits while running `npm run dev` aren't counted.

## Colors
Defined once in `src/index.css` (`@theme`). Use the names in class names, e.g. `text-pine`, `bg-hunter`.

| Name | Color | Use for |
|---|---|---|
| `pine` | `#344e41` | headings, body text |
| `hunter` | `#3a5a40` | links, buttons |
| `fern` | `#588157` | hover state of links/buttons |
| `muted` | `#55675d` | dates, captions, secondary text |
| `dust` | `#dad7cd` | borders, dividers, chips |
| `dust-light` | `#f3f2ee` | cards, nav bar, footer |
| `sage` | `#a3b18a` | small decorative accents (dots, side bars) — never for text |

## Edit → publish workflow (also in README)
```
npm install          # once, after pulling (Tailwind was added)
npm run dev          # preview at http://localhost:3000/webpage/ (opens automatically) while editing
npm run build        # build the site into build/
rm -rf docs && mv build docs
git add . && git commit -m "message" && git push
```
GitHub Pages publishes from `main` → `/docs`; the live site updates about a minute after pushing.
Note: `docs/` is only updated when you build; run the steps above after every change you want live.
