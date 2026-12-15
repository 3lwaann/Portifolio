# Handoff: alis.fyi portfolio (2026-12-15)

Read this first, then `specs/002-proof-logos-polish/spec.md`. Keep token use low:
- Read only the files named here.
- Check with the Playwright scripts, not repeated screenshots.

## Project

- **Site:** Ali Nadeer Ezbayel's portfolio, https://alis.fyi.
- **Stack:** Vite, React 19 and TypeScript. The site is prerendered and hosted on Vercel behind Cloudflare.
- **Repo:** `3lwaann/Portifolio`. A push to `main` goes live. Working directory: `C:\Users\alina\Downloads\Claude\portfolio-site`.
- **Live is at `26827d1`.** Everything below is **uncommitted local work**. Nothing has been pushed since that commit.
- **Push workflow:**
  1. `npx tsc -b`, `npx eslint .`, `npm run build`
  2. Write the commit message to a scratch `commit-msg.txt`, ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
  3. `git commit -F <that file>`, then `git fetch -q origin`, then `GIT_TERMINAL_PROMPT=0 git push origin main`
  4. Poll alis.fyi until the change is live.
- **Big redesigns need the owner's OK on screenshots before pushing.** The owner has not approved this pass yet.

## Standing rules (owner's)

- **Facts:** no invented numbers or claims. Every fact must come from the CV, `src/content/*` or the project READMEs.
- **Wording:**
  - Use "nearly 3 years" and "projects coordinated".
  - No em-dashes, no sales tone, no AI tells.
  - Never "Manama". No "business development" in section intros.
  - The INJAZ Company Program appears only on the APG education card.
- **Contact:** email, phone and LinkedIn only. The CV is never a download; the CTA is a mailto with the subject "CV request".
- **Design bans:**
  - no arrows on buttons
  - no eyebrows or kickers
  - no italic accent word
  - no sparkles
  - no numbered sections
  - no pulsing or looping motion
  - no scroll fade-ins
  - no gradient text
  - no glows
- **Type and contrast:** letter-spacing floor −0.04em; text contrast at least 4.5:1.
- **Motion:** transform and opacity only, and honour reduced motion.
- **Palette:**
  - aluminium `#e8eaee`, raised `#f6f7f9`
  - slate `#2f3e52`, ink `#1e2a38`
  - tangelo `#ff6b1a`; text on tangelo is `#1e2a38`
  - accent text `#b8400b`
- **React features:** ask before adding any new library or React feature. React Flow is approved and still used by `SkillMap`.
- **Images** are cached for 4 hours, so a changed image needs a new filename.
- **Git safety:**
  - never commit `.claude/settings.local.json`
  - never force-push
  - don't create accounts or type passwords
- **Phones:** check at real Safari sizes, iPhone 13 and SE (WebKit).

## Done this session (all local, uncommitted)

1. **Portrait removed** from the hero, and its preloads removed from `index.html`.
   - The JSON-LD `image` and `og.png` still point to or may show the photo. Not touched; ask the owner.
2. **The old React Flow `CareerMap` was deleted.** It went through three replacements the owner rejected:
   - a filterable ledger ("no skills, nothing to click")
   - a timeline table ("bad-looking table, unaligned")
   - the current **CareerWall**, which they liked enough to continue with
3. **`src/components/CareerWall/`** is a static 6×3 bento in the hero's right half, built from `src/content/careerMap.ts` (`careerTiles`).
   - Tiles: GA (tangelo tint, "Now"), Nadher Media (large slate tile with three more deliverables in a list), BFB, INJAZ, Polytechnic, AFS.
   - Each tile leads with a **named deliverable**, not a count: Python, Budgets, Report, Pitches, Events, Onboarding.
   - On desktop the wall stretches to the intro's height: its top is level with the name, its bottom with the buttons.
   - Phones: two columns, with GA and NM full width.
4. **The hero's left column is framing only:** name, title, bio and two buttons.
   - The hero stats (100+, 40+, 1,000+) were removed from the JSX and CSS. `highlights` is still exported from `profile.ts`, unused.
   - The new `profile.bio`: "Banking and Finance graduate, now a data science fellow at General Assembly, with nearly 3 years across research, reporting and finance roles in Bahrain and Saudi Arabia."
   - `.bio` has `margin-top: auto`, pinning the bio and buttons to the bottom. Below 1000px, `padding-top: var(--s-5)`.
5. **`src/components/OrgLogo/`** is the one logo component, used by CareerWall, Experience (`RoleMark` in `RoleDetail.tsx`) and Credentials.
   - square hairline tile
   - optical sizing: wordmarks wider than 1.4:1 get 80%×56%, square marks 64%
   - greyscale at rest; dark marks sit on a slate tile
   - falls back to the monogram on a load error
6. **Credentials report facts:** "100+ companies" became `15 / Fintech verticals mapped` and `Case studies / Digital identity, payments, GCC companies`.
7. **Polish pass:**
   - Removed the dark-band glows and grid texture (`base.css`), the report card texture and shadow (`Credentials.module.css`) and the Contact band glow.
   - Removed the Projects card and screen shadows, which became hairlines.
   - In SkillMap: removed the glows, neon drop-shadows and the "breathing" glow, and the 40-second looping orbit is now static. The active node now uses a 1px ring.
   - The header progress bar is a solid accent.
   - The Contact metal card keeps its gradient (it's the object itself), with a lighter shadow.
8. **Specs:** `specs/001-hero-and-career-map/spec.md` (with revision 2) and `specs/002-proof-logos-polish/spec.md`.
9. **Also built (outside git, excluded through `.git/info/exclude`):**
   - `github-pages/` and `github-pages-site.zip`: a one-page static copy of the site for the owner's other GitHub account
   - `github-profile/` and `github-profile.zip`: a profile `README.md` with its images
   - Both still show the old hero content (photo and stats). Update them only if asked.

## In progress when handed off

- **The last build passed** (types, lint and prerender, after the SkillMap edits). Re-run it once before the visual checks.
- **Not yet verified visually:**
  - the hero (no stats; bio and buttons pinned to the bottom)
  - OrgLogo in Experience and Credentials
  - the Credentials card without its texture
  - SkillMap without glows
  - Projects without shadows
- **Still open from spec 002:**
  - Line lengths: body copy should be capped at 60–75ch. Current caps: `base.css:229` is 62ch, `Hero .bio` is 34em (about 70ch, fine), Projects is 68ch.
  - Section-by-section type scale tightening: not started.
  - Possibly remove the unused `highlights` export, after a grep confirms nothing uses it.
  - The Experience `role.stats` arrays (with 100+ values) are no longer rendered anywhere. Leave them or delete them.

## Verification scripts

Scripts are in the scratchpad `...\scratchpad\wk\`, and screenshots go to `ms/`. The preview is `portfolio-preview` (vite preview on port 4173) from `.claude/launch.json`. Run `npm run build` before each check.

- **`wall.mjs`:** checks the wall's top and bottom against the h1 and the buttons at 1440, 1905, 1280 and 1024, plus iPhone 13 and SE. It also checks for sideways scroll, clipped tiles and console errors.
  - It still measures `[aria-label=Highlights]`, which is now gone. Change it to measure `.actions` (the hero's buttons) instead.
- **`gp*.mjs` / `rd.mjs`:** checks for the GitHub Pages and README copies.

## Next steps

1. Build, then fix any errors.
2. Run the visual checks for each section: desktop 1440, then iPhone 13.
3. Finish line lengths and type scale.
4. Send the owner the screenshots and ask whether to push.
5. If they approve, commit everything (including `specs/`, `CareerWall/`, `OrgLogo/` and the deleted `CareerMap/`), push, and confirm it's live.

## Tools

- **Installed and in use:** Superpowers, Unslop, Impeccable (the design hook runs on every UI edit), Emil, typography.
- **Install cards shown, not installed:** Firecrawl and spec-first. The owner installs these.
- **Not available anywhere:** SpecKit, Scrolltide, Ponytail, Elephant, Goldfish.
- **Reference research is done.** Uiverse blocked automated reading, Open Foundry doesn't exist and designer.xyz is for sale. The bento wall is our own design.
