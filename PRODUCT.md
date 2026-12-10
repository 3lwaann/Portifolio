# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript (user decision, 2026-12-10), replacing the earlier plain HTML/CSS/JS site, prerendered at build time. Hosted on Vercel behind Cloudflare at https://alis.fyi (build `npm run build`, output `dist`, see `vercel.json`). The user asked not to publish or change domains yet. aliezbayel.space currently fails TLS and is left alone.

## Users

Recruiters and hiring managers at banks and fintechs (their action: email to ask for the CV and full details) in Bahrain and the wider GCC, hiring for research, data and business analyst roles. They skim a candidate's site in about 30 seconds, often on a phone, to confirm the target role, a few concrete achievements, and how to reach him for the CV.

## Product Purpose

A personal portfolio for Ali Nadeer Ezbayel, a recent Banking & Finance graduate (Bahrain Polytechnic University, 2026) and General Assembly Data Science fellow. It exists to get him interviews. Success is a recruiter who can state his target role, recall three specific achievements, and email him for the CV without hunting.

## Positioning

A finance graduate who combines real GCC business development work (Nadher Media, Bahrain and Saudi Arabia) with fintech sector research (Bahrain Fintech Bay, contributor to the Bahrain Fintech Ecosystem Report 2027) and growing Python data skills. Target title: "Research, Data & Business Analysis" (confirmed 2026-12-10). Target line: "Looking for research, data or business analyst roles in Bahrain and the GCC." Avoid sales impressions: say "projects coordinated", not "closures" or "deals".

## Operating Context

Visitors arrive from LinkedIn, a CV link or a job application. They compare the site against the CV, so dates, titles and numbers must match the CV exactly. The CV is not downloadable from the site: it is sent by email on request (owner decision, 2026-12-10), so the site reads as an overview that makes an impression, not a copy of the CV.

## Capabilities and Constraints

- One-page site: hero, highlights, experience, skill map, report, education, contact.
- One-page CV, sent by email on request: source `cv/cv.html`, PDF built to `cv/Ali_Nadeer_Ezbayel_CV.pdf` by `npm run cv` (not published, gitignored). Main call to action: "Email me for my CV" (mailto with subject "CV request").
- Contact facts: phone +973 3596 6325, email ali.ezbayel@gmail.com, LinkedIn linkedin.com/in/ali-ezbayel. Do not invent alternates.
- Experience framing: "nearly 3 years", counting all dated roles including the INJAZ Company Program (Nov 2021 – May 2022). Use the same wording everywhere.
- Bahrain FinTech Bay role is "Research Intern", Feb 2026 – May 2026 (the organisation's own spelling, used on the site and CV).
- No custom domain email set up.

## Brand Commitments

- Light site; the owner dislikes dark websites. Graphite + blue accent #1f5fd0, plus one identity colour per role and skill area (owner asked for more colour, 2026-12-10).
- The owner chose React Flow diagrams for Experience and the Skill map, and an animated, clickable Skill map core that keeps moving (with a pause button). Keep them; fix flaws rather than replacing them.
- The contact card is a static business card (no wallet, no scroll animation).
- Rejected, do not reintroduce: trading-terminal chrome (fake tickers, ▲ arrows, sparklines, "LIVE"/"HOLDINGS" language), dark full-site theme, full-screen numbered mobile nav, interactive education list.
- Copy: use the owner's exact wording and the CV's American spelling; "100+ locations" is confirmed correct (2026-12-10); no em-dash constructions or other AI writing tells.
- The Bahrain Fintech Ecosystem Report: say he contributed; name draft topics as titles only; never reproduce content; point to Bahrain FinTech Bay's website.
- Owner likes Apple and On; wants simple and neat. No Arabic version.

## Evidence on Hand

- CV: `cv/cv.html` and the merged PDF (2026-12-10).
- Portrait `images/profile-photo.jpeg`; employer and school logos in `images/logos/` (afs, apg, bfb, injaz, nm, poly); job photos in `images/jobs/`.
- No testimonials, references or press exist; do not fabricate them. The Bahrain Fintech Ecosystem Report 2027 is published by Bahrain FinTech Bay (owner confirmed 2026-12-10).

## Product Principles

1. The recruiter's 30 seconds come first: role, proof, CV, contact, all visible without interaction.
2. Every claim matches the CV and can be defended in an interview.
3. Specific beats generic: his actual projects and numbers, never category filler.
4. Interaction must clarify (timeline, card), never gate content.

## Accessibility & Inclusion

WCAG 2.2 AA: 4.5:1 text contrast, full keyboard access (roving tabindex on tab groups), 44px touch targets, and complete `prefers-reduced-motion` support.
