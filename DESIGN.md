# Design

Direction "Modern analyst" (approved 2026-12-10, Phase 4): Apple precision with research-publisher clarity, made livelier at the owner's request (colour-coded Experience diagram, a Skill map drawn as a dark circuit board with a glowing hexagon hub). Tokens live in `src/styles/tokens.css`. Updated 2026-12-10 after critique 3 to match the shipped site.

## Colour (P2, light only)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#ffffff` | Page |
| `--surface` | `#f4f6f9` | Report band |
| `--ink` | `#0f1a2a` | Text (17.5:1); also the stat band background |
| `--muted` | `#5a6576` | Secondary text (5.9:1 on white, 5.45:1 on surface) |
| `--line` / `--line-ui` | `#e2e6ec` / `#a7b0bd` | Dividers / control borders |
| `--accent` | `#1f5fd0` | Links, the one primary button, section rules, figures (5.8:1) |

**Identity colours (owner's choice).** Each skill area has its own colour (`color` in `src/content/skills.ts`; Experience no longer uses role colours), all Tailwind-700 strength so text in them passes 4.5:1. They tint cards, keyword chips and diagram links. They identify things; they never carry meaning on their own (every card also has a logo or a label). Diagram canvases are always light, whatever the visitor's system theme (`color-scheme: light` in `flow.module.css`).

## Type (T1)

Inter Variable, self-hosted. Display 40–56px, weight 650, tracking −0.04em. Body 17px / 1.55. Figures and dates use `tabular-nums`. No monospace. Experience cards never go below 12px and their diagram renders at 100% scale. The Skill map network still scales to fit (about 0.93 at 1440px) with 11px chips; the Grid view and the hidden list carry the same skills at full size.

## Layout (L2)

Edge to edge: 1360px max with a 20–56px gutter, so the page uses the full width (direction taken from alasmawi.dev, in this site's own white/blue theme). Spacing 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Sections 44px apart on phones (≤560px, where section heads sit 24px above their content and the lede 12px under the title), 64–128px on desktop. On phones every long section folds into one tap-driven view so the page stays near 9 screens tall. Section heads: a very large title (48–112px, weight 700, -0.04em, no icon) on the left, the sub-header directly under the title sitting on its baseline, optional actions (the Skill map view switch) under the lede; everything stacks under 820px.

## Data

Every stat shows a figure, a label, and where/when. No count-ups; values are in the HTML. Each figure appears once on the page: the stat band carries Nadher Media and AFS results, the Report section carries the fintech-companies and verticals figures.

## Motion

- One entrance per block (opacity + 12px, 450ms, `cubic-bezier(0.16, 1, 0.3, 1)`), only after hydration and with a 2.5s safety timeout; content is visible without JS.
- The **Skill map** spotlight is the only thing in it that moves on its own: it moves from area to area, and each time the hexagon hub takes that area's colour and sends one pulse out. Nothing loops in place. It has a visible **Pause motion** button (WCAG 2.2.2).
- Diagram links are still at rest. Only an active link (the hovered role or area, or the Skill map spotlight) flows and carries a travelling dot.
- Hover-only touches on fine pointers: card lift and tilt. Nothing else loops (the hero tags and contact card do not float).
- Reduced motion: no entrances, no loops, no pause button needed.

## Components

- **Header**: sticky, translucent; nav shows the current section (`aria-current`). The mobile sheet and scrim live outside `<header>` because its `backdrop-filter` would trap fixed children.
- **Hero**: desktop is white: the name runs huge (56–144px) on the left; the original photo (with its own pale backdrop) sits in a 28px-rounded card on the right whose top lines up with the name, cropped to the height of the text block, with no tags on it. Title, short bio, "Email me for my CV" (primary, mailto with subject) + LinkedIn, focus chips; dark stat band below. Phones and tablets (≤860px) follow alasmawi.dev's phone layout in this site's blue: the name fills the width on white; under it a full-bleed accent band holds the title and stacked buttons (ink primary, white-outline LinkedIn) on the left, and the cut-out portrait (`portrait-cutout-2.webp`; rename it again whenever the crop changes, since images are cached for 4 hours, served with `<picture>`) stands flush on the band's bottom edge at the right, its right side running off the screen; the bio follows on white. No location is shown anywhere.
- **Experience**: a pinned year timeline (owner's choice 2026-12-14, after therishithakor.com/my-story; replaces the dotted React Flow board). One order everywhere (`experienceRoles`, newest first). Desktop: the left five columns hold, pinned mid-screen, the start year of the role crossing the middle of the viewport (Bricolage 80-144px; a new year slides up out of a mask), its dates and an "04 / 07" count with a 2px bar. Right columns 7-12: the roles on a 2px rail that fills in ink down to the active role; the active marker is solid accent, past markers ink-ringed, later ones grey-ringed. Each role: dates, logo tile, title, "Organisation, place", up to three CV bullets verbatim, and GA's two projects as ruled rows. The active role is in ink, the rest in --muted (5.9:1, never opacity). The active role is picked by an IntersectionObserver band at 45-50% of the viewport. ≤860px: the year, dates and count sit in an opaque white bar stuck under the 64px header. No JS: every role in ink. Reduced motion: no slide or fills. The section scrolls by design; it is not a diagram, so the one-screen rule does not apply. On phones it is longer than the old tap-to-open list; the owner accepted that.
- **Skill map** (titled "Skills"): its own head, not the shared title-left/lede-right one: the title with a sub-header directly under it on the left ("From research and analysis to the finance systems and tools I work with."), the Network/Grid switch on the right on the same bottom line, right edge flush with the board. The network refits to its board on every resize. Network (desktop default, ≥1024px) or Grid. Network (from the owner's reference image): a dark circuit board inside the white page (navy #0a1424 like the stat band, faint 44px grid, a blue glow behind the hub). Each area has a bright tone (`skills.ts`: blue, cyan, violet, green, gold, orange, pink). The hub is a glowing hexagon with twelve circuit pins, no text; it glows in the lit area's colour and sends one hexagon pulse per move (click moves the spotlight; mouse-only). Areas are dark glass cards with a glowing edge in their colour, light chips with a coloured outline; links are right-angled solid traces (8px corners) in a dark channel with a glow, a dot at the hub end and a ring (via) at the card; light packets run out from the hub along every trace (faster and doubled on the lit one). Cards are draggable (grab cursor; links re-route to the nearest side; kept inside the board) with a "Drag the cards to move them" hint that becomes a Reset layout button once anything moved. Ambient motion: a slow dashed ring turns round the hub, its centre beats, and the lit card's glow breathes; all of it stops on Pause and under reduced motion. Board controls are dark glass. Fixed layout; pause button; visually hidden list for screen readers. Grid: the same cards (tablets 761–1023px). Phones (≤760px): the seven areas as wrapping pill buttons with their marker (a real `tablist`; the chosen one solid in its colour), one area's chips underneath in a white box; all panels share one grid cell, so switching never moves the page.
- **Report**: Bahrain Fintech Ecosystem Report 2027 (published by Bahrain FinTech Bay): contribution, two figures, draft topics as titles only, link to Bahrain FinTech Bay.
- **Projects** (after Education, before Contact): one explorer panel after alasmawi.dev/v1's repository panel, in white and blue (not React Flow). Desktop: project tabs down a grey left column (grouped "Apps", then "General Assembly bootcamp"; blue dot and blue name on the chosen one, real `tablist` with arrow keys, Home and End); the right side shows the chosen project: its 2–3 screens on a revolving 3D stage (front screen with blue corner marks and a caption, neighbours turned 42° away behind a white veil), arrows, dots and Pause under it, then the name, blue kind line, "Open the app" pill and GitHub link, summary and tool chips. All panels share one grid cell (inactive ones `inert`, crossfade), so switching never moves the page. The stage turns every 4.5s only while on screen and not hovered, focused or paused, and never with reduced motion; screens load the first time their project opens. Phones (≤760px), after alasmawi.dev's phone layout: ruled rows grouped "Apps" and "General Assembly bootcamp", each with the name, blue kind line, a small first screen and a chevron. A tap slides the project up in a sheet (native modal `<dialog>`, 24px top corners, grabber, X): the revolving stage edge to edge (it takes swipes), then the same details. Close with the X, a tap on the dimmed page, Escape/back, or dragging the top down past 110px; the page behind is locked and focus returns to the row. Without JS, phones get the explorer with a chip row. Screens live in `public/images/projects/` at 1200×750; give a changed screen a new filename (4-hour image cache). Wording comes only from each app's own description, README or live page.
- **Contact**: plain list (44px targets, copy with visible failure state) beside the static business card (decorative, `aria-hidden`).

## Accepted

- The page is prerendered at build time (`scripts/prerender.mjs`), so all content and contact details are in the HTML.
- Detector findings accepted as intended: "nested-cards" on the diagram frames (nodes on a canvas), and "side-tab" on the Experience card's inset top cap (a colour cap, not a side bar).

- **Phone navigation**: no hamburger. The top bar keeps the name and an "Ask for my CV" pill; a fixed bottom tab bar (Experience, Skills, Report, Education, Projects, Contact, icon + label, 60px, safe-area aware) marks the current section in blue with a short top rule.

## No AI-slop indicators (2026-12-12)

The owner asked for every common "AI design" tell to be gone, and to stay gone:
- No scroll fade-ins or word-by-word heading reveals; content is simply there.
- No dots between words (" · "): use commas, "and", or a line break.
- No arrows or external-link glyphs on buttons and links; no sparkle icons; no hidden section icons.
- No pills or hint chips above headings; no eyebrows (group labels are plain headings in ink).
- No tinted/cream card backgrounds and no coloured top or left stripes; role cards are white with a hairline border.
- No icon tiles in rows, no boxes around single figures (Report figures are plain type on a rule; topics a ruled list).
- No pulsing or breathing dots/glows, no blurry glow behind content.
- No made-up stats (every figure is CV-backed), no "quiet" or "real" in copy, no two-word slogan headings ("Contact", not "Let's talk").

Phone landing (≤860px): white, like the rest of the site (the dark cover was tried and rejected on a real iPhone: empty hole above the bio, pasted-on cut-out, empty dark header). The name big, the title in blue, then a rounded 4:5 portrait (the regular photo) beside the bio, both top-aligned, then a full-width blue "Email me for my CV" button with an icon-only LinkedIn button. The header is the normal white bar with the name and "Ask for my CV". The ink stat band follows.

Phone tab bar (≤760px, `components/TabBar`), Liquid Glass style after the owner called the flat frosted version "cheap": a clear glass capsule (white at 40% over a 14px blur with 210% saturation), a 1px rim lit from one side whose light angle turns as the page scrolls (scroll-driven `--spec`), and soft inner light (brighter top, faint shade at the bottom). A glass bead marks the current tab: it stretches towards a new tab (leading edge first, springy), is thinner while it flies and wobbles as it lands (`jelly`). Pressing lifts the bead (scale 1.12/1.18, clearer, deeper shadow); sliding a finger along the bar drags the bead, swells the icon under it, and letting go scrolls to that section. Over sections marked `data-surface="dark"` (the stat band) the glass turns dark with light labels. Reduced motion: no stretch, wobble or rim motion.

Skills network sized to fit one 900px screen with its heading: board 480px, area cards 300px wide, layout radii 500 x 165 (no overlaps, about 94% scale). Intro lines: Experience "Nearly 3 years of research, reporting and finance work, starting with the latest."; Skills "From research and analysis to the finance systems and tools I work with." The owner does not want "business development" mentioned in these intros.

## 2026-12 layout pass (inspired by SevenGrid, YumLog, Tabella)

- One 12-column grid (`--grid-gap`). Section heads: title in columns 1-6 at 56px (Bricolage Grotesque, `--font-display`), the intro from column 7 sitting on the title's baseline, actions (the Skills switch) closing the row.
- Hero: name, title, bio, buttons and the three figures (plain numbers on an ink top rule) in columns 1-7; the portrait fills columns 8-12. The dark stat band is gone.
- Soft panels (`.section-panel`): Report, Projects and Contact sit on #f4f6f9 rounded panels inset `--panel-inset` from the page edge; the container inside is narrowed so content stays on the same left edge as plain sections.
- Projects: a "look inside" row of each project's first real screen with its name and kind above the explorer; choosing one selects it.
- Contact: one wide panel, statement and button left, the card and contact list stacked right.
- Education: the Languages line sits under the Education intro.


## 2026-12-14 Hero: open page with the cut-out portrait

Built with the MotionSites skill (`.claude/skills/motionsites-web-builder`, gitignored; reference 3D Jack Portfolio) and Impeccable distill, after therishithakor.com. The owner disliked the hero inside a rounded panel, so it is an open white page: the name runs huge on one line across the top (Bricolage, up to 104px; each word rises out of its own mask, 110ms stagger); title, bio and the two buttons sit directly under it in columns 1-6; the cut-out portrait (`portrait-cutout-2.webp`, 543x520, transparent) stands at the right on a 1px ink floor, its height clamp(340px, 16rem + 12vw, 460px), right-aligned to the content width (it ran off the screen edge at first, which left it detached and oversized on 1900px screens); its flat-cropped top and right edges fade out (9% and 14% masks). Under the floor a slim strip holds the three figures (value beside label and source). Load: name, then text (260ms), figures (420ms), portrait rises 30px (350ms). No panel, no drift. Phones (≤860px) keep the white profile: name, blue title, rounded `portrait-760.jpg` beside the bio, buttons, ruled figure rows (`<picture>` switches the image at 861px).

Experience lists six roles: the INJAZ Company Program (Nov 2021 - May 2022) is a school program, so it now appears as a note on the APG School card in Education (owner's call, 2026-12-14).

## 2026-12-14 Whole-page revamp: one open system

After therishithakor.com (and the earlier sevengrid / yumlog / tabella references): the owner wanted the whole page compact, simple and minimal, not only the hero. Every section is now open white on the shared 12-column grid; the rounded grey `section-panel` boxes are gone (Hero, Report, Projects, Contact; the class, its CSS and the `--panel-*` tokens were removed). The Skills network stays as the page's one dark showpiece. Projects: the row of five first screens is the only selector (a real tablist with arrow keys); the chosen project opens below with no box, the carousel full width (its side screens clipped at the content edges), then a hairline and the details on the grid (name, kind and links in columns 1-5; summary and tools from 7). The old side list of project tabs is gone. Contact opens with a closing statement across the page in display type, the question in ink ("Hiring for research or data analysis?") and the answer in grey #7b8595 ("Email me and I'll send my CV."), then the target line and button left, the card and contact list right. Footer: an ink rule, name and title (columns 1-6), Sections and Contact link columns, then a hairline bottom line with the copyright and Back to top. Phones show two bullets per Experience role (page about 11.6 screens).

Phone length cut (2026-12-14, owner: "too much scrolling on phone"): 11.6 → 8.65 screens. Phones only (≤760px): Experience roles are compact tap-to-open rows (dates, 32px logo, 17px title, organisation; a chevron; the whole row is the button; the latest starts open; bullets and projects show when open). Report drops the topic list and publisher note. Contact drops the business card (it repeats the list). The footer keeps only the name, title and the bottom line. Project row names 17px. Keep phones under about 9 screens.

## 2026-12-14 Complete revamp: premium fintech, alternating bands

Owner's brief (12 answers): premium fintech product feel; mix of light and dark; new palette (indigo + violet); keep Bricolage Grotesque + Inter; moderate motion; sections as alternating full-width bands; mostly MotionSites with some therishithakor.com; no doors, little scrolling; a live React Flow career map as the hero centrepiece; cut-out portrait in the hero; Report and Education merged.
This replaces the light-only, white + blue rule.

- Tokens: light bands #fff / ink #0f0d2e / muted #55536f / accent #5b3df5. `.band-dark` (tokens.css) re-points the same variables: bg #0f0d2e, ink #f1f0ff, muted #b3b0d9, accent #a996ff, `--hi` cyan #22d3ee for figures. Filled buttons use `--violet` #7c5cff with white text. Dark bands get a faint 56px grid and a violet glow (base.css).
- Band order: Hero (dark) · Experience (light) · Skills (dark) · Credentials (light, with a dark report card) · Projects (dark) · Contact (violet gradient, dark) + footer (dark). Header is dark glass on every band; the page background under everything is indigo.
- Hero: name, cyan title, bio, buttons top left; cut-out portrait standing on the floor under them (edges feathered); the career map (src/components/CareerMap, lazy React Flow) in a glass board on columns 6-12. Map: Roles → Skills → Results, every result a CV line (src/content/careerMap.ts). The lit path moves role to role every 3.2s; hover or click takes over; a strip shows the details; pause and reset buttons. Board never pans or zooms. Below 1000px: rounded photo beside the bio and three figure tiles instead of the board.
- Experience: two bullets per role on desktop, tighter spacing. Phones keep tap-to-open rows.
- Credentials replaces Report + Education (nav: Experience, Skills, Credentials, Projects, Contact).
- Contact: the answer line is solid lavender #c6b9ff; the business card is violet.
- Lengths: desktop 1440 about 6,600px; iPhone 13 about 7.9 screens.

## 2026-12-14 Palette and hero rework (owner: purple out, photo must not fade)

- Palette (owner's reference): Starlight Aluminium #ecebe7 60% (light bands, header, page), Slate Indigo #2b2f4c 30% (dark bands, the career map board, the report card), Tangelo Flash #ff6b1a 10% (filled buttons with slate text, lit map paths, figures on slate). Text accent on aluminium is burnt tangelo #b8400b (5.0:1); on slate #ff8a47 (5.4:1). No purple or cyan anywhere.
- Hero is now an aluminium band: a framed photo (portrait-760, 4:5, rounded, white ring) beside the name and title; bio, buttons and the three figures under it (columns 1-5); the career map on a slate board (columns 6-12). The cut-out with feathered edges is gone.
- Phone career map (CareerMapPhone): role chips (scrolling row, tangelo when chosen), then a small React Flow tree for that role: role on top, its skills down the left joined by elbow links, results on the right. Cycles every 3.6s until a chip is tapped; pause button; the board takes no touches so the page always scrolls.
- Contact card is brushed aluminium with slate type and a tangelo chip.

Bluer pass (owner: "a bit more bluish"; landing alignment "a bit off"): Slate Indigo is now #233259 (surface #2e3d66), aluminium cooler #e8eaee, ink #1c2742. Glows on dark bands are soft blue rgba(120,156,235), never tangelo. Hero: the intro column stretches to the board's height, so the photo's ring is level with the board's top edge and the figures end on its bottom edge (checked at 1280, 1440 and 1905).

Steel blue-grey pass (owner picked it over slate indigo, navy and ink): dark bands, the map board and the report card are #2f3e52 (surface #3a4b61), ink #1e2a38, dark-band glows rgba(150,175,205). Text on tangelo fills is #1e2a38 (5.2:1). Hero: the intro sets the row height and the board fills it (min 520px); buttons keep 48px above the figures, so there is no dead gap; photo column 150-210px; map spacing 78/96/58.

Phone career map v2: a row of six company logos picks the role (fills the width, no clipped chips); the board is measured and laid out to its real width (role card full width, skills on a trunk line at left, figures as number-over-label cards at right). Desktop: --max 1680px, gutter up to 4.5rem, so wide screens use more of the width.

Career map v3 (owner's brief): dot-grid canvas (React Flow Background, moves with the map), a timeline spine down the roles with a stop per role (lit stops tangelo), "Roles latest first" and a year chip on each role. Active state is crisp: 1px tangelo border, slightly raised surface, no glow; unrelated cards 32%, links 25%. Links are solid hairlines (FlowEdge crisp) attaching to visible 7px ports. Clicking a skill or result traces back to its roles; any click locks the map and the pause button shows Play. The bottom HUD shows a kind badge (Role/Skill/Result), one meta line and linked skill/result/role tags, crossfading on change.
