# Change log

What changed on the site and when. Newest first. Times are US Eastern.
Anything removed is still in Git history (`git log`, or browse the old commits on GitHub).

---

## 2026-12-04 20:25 EST: Unpublished drafts taken out of the repo

- Research: removed the commented-out drafts of current projects and papers from `Research.tsx`
  (unpublished work shouldn't be in a public repo). They're saved in `PRIVATE_NOTES.md`, which is in
  `.gitignore`, so it stays on this computer and is never pushed.
- The previous commit that contained them was replaced, so they're no longer in the repo's history.

## 2026-12-04 20:19 EST: Published the restructured site

- Built the site into `docs/` (replacing the old build) and pushed to GitHub, so the live site now shows the new
  Home · Research · Work · Projects · CV structure. GoatCounter starts counting from this version.

## 2026-12-04 15:57 EST: Papers moved up and made scrollable

- Research: the **Papers** section now comes first, above Current. It's still hidden until the `papers` list has an entry.
- Papers now scrolls like News: it shows the newest 3, then a "Scroll for more papers" hint.
  Change the count with `PAPERS_VISIBLE_ON_LAPTOP` / `PAPERS_VISIBLE_ON_PHONE` in `Research.tsx`.
- The scrolling box is now one shared component, `src/components/ScrollList.tsx`, used by both News and Papers.
  It replaces `NewsList.tsx`. The News count is now `NEWS_VISIBLE_ON_LAPTOP` / `NEWS_VISIBLE_ON_PHONE` in `Home.tsx`.

---

## 2026-12-04 15:24 EST: GoatCounter turned on

- `GOATCOUNTER_CODE` set to `kmjhyn` in `src/siteConfig.ts`. A pasted `<script>` tag had been put there instead of just the code,
  and it broke the build. Fixed.
- Stats will appear at https://kmjhyn.goatcounter.com once the new site is built and pushed.

---

## 2026-12-04 15:18 EST: Scrollable News list

- Home → News is now a scrolling box (`src/components/NewsList.tsx`) that shows the **newest 3 items**
  on both laptop and phone, with a faded peek of the next item and a "Scroll for older news" hint. Older items scroll inside the box, so
  the page doesn't grow as you add news.
- The box height adjusts to the items, so it still shows exactly 3 even when an item wraps onto two lines.
- On phones, the date now sits to the left of each item instead of above it (one item per row).
- To change how many show: `VISIBLE_ON_LAPTOP` / `VISIBLE_ON_PHONE` at the top of `NewsList.tsx`.

---

## 2026-12-04 15:14 EST: Separate Work and Projects pages; corrections

### Structure
- The nav is now **Home · Research · Work · Projects · CV**.
- **Work** (`src/components/pages/Work.tsx`) is a new page holding the Ipsos Korea industry experience: roles and the 3 case studies.
  This is no longer at the bottom of Projects.
- **Projects** (`src/components/pages/Projects.tsx`) now holds only the M.C.S. course projects, set up for adding more:
  - Each project has a `links` list. Add GitHub repos, reports, etc. there and they show as buttons.
  - Projects are a plain list now (no `project1`/`project2` ids), so adding one = copying an entry.
  - Images are optional per project.
- Home bio links to research, work, and projects. Old `#work-portfolio` links now go to Work.

### Corrections
- M.S. → **M.C.S. (Master of Computer Science)** in Education, News and the Research role line.
- Ph.D. start: **Fall 2026** (Education, the Research "Current" entry and the News item). The Human-AI Lab RA still runs to Summer 2026.
- `LAST_UPDATED` → "November 2026".

### Checked
- Images and CV: loaded every page in Chrome, against both `npm run dev` and the production build. Checked:
  - the profile photo and all 26 project images: all load
  - the CV link: returns the PDF
  - nothing broken found

---

## 2026-12-04 14:58 EST: Site restructure

### New structure
- The nav is now **Home · Research · Projects · CV**. CV opens the PDF in a new tab; there's no CV page.
  The name at the top left links to Home.
- **Home** (`src/components/pages/Home.tsx`) replaces the welcome page and the About page. It has:
  - the photo
  - a short bio, plus one line bridging Ewha and Ipsos to CS
  - a link row: Email · CV · LinkedIn · GitHub, with Google Scholar added automatically once set
  - News
  - a compact Education list
- **Research** (`src/components/pages/Research.tsx`) is new and has:
  - a line of research interests
  - Current: Ph.D., Summer 2026–
  - Previous: Human-AI Technology Lab, with Social Walking and Digital Footprints described by concept and role only
  - Papers: hidden until you add one
- **Projects** (`src/components/pages/Projects.tsx`) has:
  - the 4 MS course projects, with text unchanged
  - a new **Industry work** section: Ipsos roles + the 3 case studies from the old Work Portfolio page
- A new **footer** on every page shows "Last updated …" (from `src/siteConfig.ts`) and a "Back to top" link.
- Old links such as `#about`, `#work` and `#education` now redirect to the page that has that content.

### Removed
- Pages: the welcome splash (old `Home.tsx`), About, Work, Education, Ewha Activities, Blog, Research Portfolio and Work Portfolio.
  - Their content was moved into Home / Research / Projects wherever it was real content.
  - The Blog's one research post (Nov 2025 participatory design workshop) is now a News item.
  - The personal post drafts that were commented out in the Blog/About code were deleted. Nothing personal is left on the site.
- All "Coming soon" banners and placeholder text, including the Ewha Activities placeholders.
- Skill tags (technical + soft), the online course list (Udemy/NILE) and the coursework tags.
- Ewha activities list (study abroad at Barnard/Frankfurt UAS, Peace Buddy Manager, Harvard Summer School).
- All commented-out code and drafts.
- The blue sparkle home icon in the nav (didn't fit the new colors) and the unused `ImageWithFallback` component.

### Content / settings
- Contact email: switched to the UVA address. It now lives in `src/siteConfig.ts`.
- Browser tab title: "Personal Webpage Design" → "Ji Hyun Kim".
- Added `src/siteConfig.ts`. It holds `LAST_UPDATED` (currently "December 2026"), the email, the links, the CV path and the GoatCounter code.
- CV: moved to `public/JiHyun_Kim_CV.pdf` so its URL stays the same in every build
  (`…/webpage/JiHyun_Kim_CV.pdf`). The button is labelled "CV". The PDF itself is unchanged, so it's still the old version.
- RA timeline on Research: "M.S. Student Researcher (Jun 2024–Jun 2025) → Research Assistant (Jul 2025–Summer 2026)".
- News: added Aug 2026 (started Ph.D.), Nov 2025 (workshop), Jul 2025 (started RA) and May 2025 (completed M.S.).

### Colors
- New palette (Dust Grey / greens), defined once in `src/index.css` and used by name
  (`text-pine`, `bg-hunter`, `bg-dust-light`, `border-dust`, `text-muted`, …). No more hard-coded hex values in the components.
- White page background. All text colors pass the 4.5:1 contrast requirement.

### Analytics
- GoatCounter is wired up but **off** until you put your code in `GOATCOUNTER_CODE` in `src/siteConfig.ts`.
  It counts each page change (`#research`, `#projects`), not just the first load, and doesn't count visits from `npm run dev`.

### Bugs / cleanup
- `Projects.tsx`: fixed the `bg.white/90` typo on the "next image" button.
- Profile photo: 1.4 MB PNG → 86 KB JPG (`src/assets/profile.jpg`, 600 px wide).
- Ewha dates: checked against the CV (graduated Aug 2021), so **2016–2021** is correct. The 2015–2019 dates were on the deleted placeholder page.
- Tailwind: the old `src/index.css` was a frozen Tailwind snapshot exported from Figma. Any class not already in it
  silently did nothing, which is why `bg-white/90` never worked. Tailwind now runs properly
  (`tailwindcss` + `@tailwindcss/vite` added), so any Tailwind class works.

---

## 2026-12-04 14:32 EST: Snowfall removed
- Removed the snowfall effect and the `react-snowfall` package.
- Added `TODO.md` with the restructure plan.
