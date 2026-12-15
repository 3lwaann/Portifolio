# Spec 002: Distinct hero roles, concrete proof, one logo system, site polish

Status: in build (2026-12-15). Local preview first; push only on the owner's go-ahead.

## Tool check (done before planning)

- **Installed and used:** Superpowers (plan, verify), Unslop (copy pass), Impeccable (design floor, detector hook), Emil skills (motion).
- **In the plugin directory, not installed:**
  - Firecrawl
  - spec-first, the closest match to SpecKit
  - The owner was shown install cards for both. Claude can't install plugins itself.
- **Not in the directory or on this machine:** Scrolltide AI Studio, Ponytail, Elephant, Goldfish, SpecKit. Scroll and breakpoint checks run with the project's own Playwright scripts instead.

## Problems found in the audit

1. **The hero says everything twice.**
   - The left column's bio lists "reports, proposals and budgets", and its three stats (100+, 40+, 1,000+) repeat proof.
   - The career wall on the right carries the same kind of proof.
2. **Vague counts lead the display figures:**
   - the hero stats
   - the wall tiles (100+ reports, 100+ POS terminals, 200+ prospects)
   - the Credentials report card (100+ companies)
3. **Logos are styled three ways:**
   - Experience: a 42px white tile, image at 82%.
   - Credentials: a bare span.
   - The wall: a 34px tile, image at 24px.
   - Wide wordmarks (INJAZ, Bahrain FinTech Bay) render tiny. Square marks (GA, Polytechnic) render large. There is no fallback when an image fails.
4. **Leftover decoration:**
   - grid textures and radial glows: base.css dark band, Credentials, SkillMap, Contact
   - a gradient pill in Contact
   - eight shadows in Projects and ten in SkillMap

## Changes

1. **The hero splits its roles.**
   - **Left column (framing):** name, title, a two-sentence summary, and the two buttons.
     - The summary says who Ali is and what he's looking for, with no deliverables and no figures.
     - The hero stats are removed.
   - **Right wall (proof):** one specific deliverable per role.
2. **Display figures become named deliverables.**

   | Tile | Big word | Line |
   | :-- | :-- | :-- |
   | General Assembly | Python | YouTube Trending Videos Analysis and a Streamlit medication tracker |
   | Nadher Media | Budgets | the 12-month Saudi market budget, client proposals and decks; also the Wafeq to Zoho Books migration and Bahrain and KSA outreach plans |
   | Bahrain FinTech Bay | Report | Bahrain Fintech Ecosystem Report 2027: case studies, interviews, drafting |
   | INJAZ Bahrain | Pitches | proposals, costing sheets and execution plans for partner-funded events |
   | Bahrain Polytechnic | Events | campus orientation planning and alumni engagement |
   | Arab Financial Services | Onboarding | merchant onboarding from start to finish, and POS terminal setup |

   - On the Credentials report card, the "100+" fact becomes "Case studies" (written on digital identity, payments and GCC companies). "15 verticals" stays, as a defined, countable scope.
   - The Experience bullets keep their CV numbers, because those are the CV's own sentences. Only the display figures change.
3. **One `OrgLogo` component**, used by the wall, Experience and Credentials.
   - A square tile with a 1px hairline.
   - Optical sizing: wide wordmarks fill 80% of the width, square marks 64%, so every logo reads at the same visual weight.
   - Restrained treatment: greyscale at rest on light tiles. White-on-dark marks (INJAZ) sit on a slate tile.
   - Falls back to the monogram if the image fails to load.
4. **Site polish:**
   - Shadows on cards become 1px hairlines.
   - Background textures and glows are removed.
   - Body copy is capped at 68ch.
   - Motion stays transform and opacity only, with reduced motion respected.

## Acceptance

- No sentence or figure appears in both the hero's left column and the wall.
- No "100+"-style figure is used as a display headline in the hero, wall or report card.
- Every logo renders through `OrgLogo`, at equal optical weight. A broken `src` shows the monogram.
- No `box-shadow` on cards and no decorative gradient or texture backgrounds.
- `tsc -b`, `eslint` and the build are clean. No console errors at 1905, 1440, 1280, 1024, iPhone 13 or SE. No sideways scroll.
