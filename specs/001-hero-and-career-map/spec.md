# Spec 001: Hero without the portrait, and a new career map

Status: in build (2026-12-15). Local preview first; nothing is pushed until the owner approves the screenshots.

## Why

- The owner wants the profile photo gone.
- The React Flow career map in the hero reads as crowded: curved lines cross, labels compete, and an auto-tour moves things without being asked.
- The rebuild has to make the role → skill → outcome links easy to scan on desktop and on phones.

## Scope

1. **Portrait removed everywhere it renders.**
   - The only place it renders is the hero, through `profile.portrait`.
   - Also drop the two portrait `<link rel="preload">` tags in `index.html`. Otherwise phones download an image that no longer shows.
   - The JSON-LD `image` and `og.png` are share metadata, not page content. I'll flag them to the owner and leave them unchanged.
2. **Hero rebalanced on type alone.**
   - Order: name, title, bio, two actions, then the three figures with their company names.
   - There's no empty frame and no broken image fallback.
   - The name gets the room the photo used to take.
3. **Career map rebuilt as a ledger, not a node graph.**
   - One row per role, latest first. Each row reads left to right: **Role** (logo, title, organisation, years), then **Skills used** (chips), then **Outcomes** (figure + label).
   - All links come from `mapLinks`, so nothing is invented. No line ever crosses another row.
   - **Filter by skill:** a chip row with All plus the five skill groups, each showing how many roles use it.
     - Choosing a skill keeps the matching rows at full strength and dims the rest.
     - Inside a matching row, the outcomes reached through that skill stay strong and the others dim.
   - **Focus by role:** clicking (or pressing Enter on) a row selects it. A fixed-height detail bar under the ledger then shows each outcome's source line from the CV. The height is reserved, so nothing below moves.
   - Selecting a skill or role is reversible: click it again, or choose All.
   - Everything is buttons with `aria-pressed`. Focus rings stay visible.
   - **Phones:** the same rows stack. The role line comes first, then the skill chips, then the outcomes. The filter chips scroll sideways in one line.
4. **Motion.** Only opacity and transform change, over 180–220 ms. Nothing loops, and there's no auto-tour. Under reduced motion the dimming applies instantly.
5. **Surface.** A light raised board (`--raised`) with a hairline border. Ink text, with tangelo only for the selected state and the figures.
   - The skill dots get light-surface colours.
   - Dots are never the only signal: every dot sits next to its written label.

## Out of scope

- The Skills section's own network (`SkillMap`), which keeps React Flow.
- Experience, Projects, Credentials and Contact.
- New libraries. This is plain React state and CSS; no new React features need approval.

## Acceptance

- No portrait request in the network panel, at either size.
- The map is in the first viewport on desktop at 1440×900.
- No row, label or chip overlaps at 1440, 1280, 1024, 390 (iPhone 13) or 320 (SE).
- There's no sideways page scroll at any of those widths.
- Filtering and focus work by mouse and by keyboard.
- Text contrast is at least 4.5:1, and non-text marks are at least 3:1 or labelled.
- `tsc -b`, `eslint` and `npm run build` are all clean. No console errors.
- Scroll checkpoints at top, map, Experience and Contact are captured on desktop and on iPhone 13.

## Tasks

- [ ] T1 Remove the portrait from Hero.tsx and the preloads from index.html. Restyle the intro on type only.
- [ ] T2 Give `careerMap.ts` light-surface skill colours, and add a helper deriving each role's skills and outcomes.
- [ ] T3 Build `CareerLedger.tsx` and `CareerLedger.module.css`: header, filter chips, rows and detail bar.
- [ ] T4 Switch Hero to the ledger on every width. Stop loading `CareerMap` from the hero.
- [ ] T5 Unslop pass on the new copy: labels, helper text, the detail bar's empty state.
- [ ] T6 Checks: types, lint and build, then overlap, contrast and scroll checkpoints at five widths.
- [ ] T7 Screenshots to the owner. Push only on their go-ahead.

## Revision 2 (2026-12-15, owner feedback)

The owner rejected two rounds:
- the ledger: "no skills, nothing to click, skills have their own section"
- the timeline table: "a bad-looking table, unaligned with the text on the left"

What is built now is the **career wall**, `src/components/CareerWall/`:
- **Grid:** a static 6×3 bento, one tile per role.
- **Each tile:** logo, years, one big line from the CV, its words, and the role and company.
- **Nadher Media** gets the large slate tile, with two extra figures.
- **General Assembly**, the current role, gets a tangelo tint and a "Now" tag.
- **No repeats:** no tile repeats a hero figure. The hero shows 100+ fintech companies, 40+ projects and 1,000+ records. The wall uses 2027 report, 100+ reports, 12-month budget, 200+ prospects and 100+ POS terminals.
- **Alignment on desktop:** the wall stretches to the intro's height. Its top meets the name's box and its bottom meets the figures' baseline. Measured equal at 1024, 1280, 1440 and 1905.
- **Phones:** two columns. The current-role and Nadher tiles run full width.
- **Removed:** CareerLedger, CareerOverview and the old React Flow CareerMap. React Flow stays for the Skills section only.
