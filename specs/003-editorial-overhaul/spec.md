# 003 Editorial overhaul (2026-12-15)

Branch `editorial-overhaul`. Not pushed. The owner asked for a full top-to-bottom rebuild after the hero wall looked like generic cards.

## Reference findings (Firecrawl scrape plus live DOM reads)

- **ls.graphics**: light ground, centred product still, small pill nav, one black primary button. Takes: tiny nav, one primary action, nothing else competing.
- **open-foundry.com**: exists (a free-font catalogue, not a missing site). Near-white ground (`oklch(0.96)`), 15px/450 UI text, 12px mono-like meta, 2px translucent control borders. Takes: quiet body scale, metadata under every title ("by Name").
- **libraries.dev**: dark, dotted structural drawings, one blue action. Takes: product names in a plain list with a one-line gloss, counts as metadata.
- **interfacelineage.com**: paper ground, a visible dot grid, pixel display face, mono uppercase labels for categories (surface, behaviour, geometry, origin). Takes: mono labels as data fields, patterns indexed by facet.
- **designer.xyz**: a domain-for-sale page (Dynadot). Nothing to take.

None of them is hairline editorial. The brief's hairline grid is our synthesis: their small metadata type, one primary action, quiet body scale, and Interface Lineage's facet labels.

## Rules carried over (specs/HANDOFF.md)

Palette aluminium / slate / tangelo; facts from `src/content` only; no eyebrows above headings, no numbered sections, no glows, no shadows, no looping motion, no scroll fade-ins, no gradient text, no arrows on buttons, tracking floor -0.04em, transform and opacity only, reduced motion honoured. No portrait.

## System

- Ground `#e8eaee`. Structure by 1px rules (`--rule`), never by cards, radius or shadow. Radius 0 everywhere except 2px on logo tiles.
- Display: Bricolage Grotesque 700, tracking -0.04em. Body: Inter 15 to 17px. Mono: system mono stack (no new dependency), 12 to 13px, used only for data labels (dates, field names, counts), never above a heading.
- Numerals tabular everywhere they are data.
- 12-column grid. Section = full-width top rule, title in columns 1 to 3 (sticky), content in 4 to 12. Under 1100px the title stacks above.
- Motion: opacity and transform only. Row marker = scaleY, underline = scaleX, link paths = opacity, panel swap = opacity.

## Sections

1. Header: name, four links, flat CV button, hairline under. Phones: flat four-tab bar at the bottom.
2. Hero: three-line display name at 9.5rem, title, a ruled fact ledger (based, open to, languages, reach), bio and two actions below a rule.
3. Career map (replaces CareerWall, Experience timeline, React Flow SkillMap): Roles, Outcomes, Skills as three aligned columns. Hover previews, click selects. Connected rows stay at full ink, the rest dim, and hairline elbow paths draw only between the active set. A sticky detail panel shows the selection. Phones: one accordion of roles, each opening to bullets, outcomes and skill lists.
4. Credentials: report entry and a ruled education table.
5. Projects: ruled index; a row opens to its screens (flat strip) and details. No revolving carousel, no dialog.
6. Contact and footer: one slate band, the email at display size.

## Not done / flagged

- Ponytail, SpecKit, Elephant, Goldfish are not installed (owner declined the last three). Graphify needs authorising.
- No scroll-smoothing library (Lenis would be new). CSS `scroll-behavior` only.
