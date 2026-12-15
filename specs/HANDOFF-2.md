# Handoff 2: alis.fyi portfolio and tool setup (2026-12-15)

Read this first. The older `specs/HANDOFF.md` still holds the standing rules (facts, wording, design bans, palette, push workflow). This file only records what changed since.

## Site state

- **Live at `236e209`** (pushed to `main`, alis.fyi serves it). Nothing uncommitted except this file.
- Shipped in that commit: hero CareerWall bento, shared `OrgLogo`, polish pass (no glows, textures or shadows), portrait removed, share image rebuilt as `public/og-2.png` (new filename because images cache for 4 hours), unused `highlights` export deleted.
- Line lengths and type scale were checked: all body copy already has a cap (30 to 68ch) and all text uses the `--t-xs` to `--t-xl` tokens. No change was needed.
- Not done:
  - WebKit checks at real iPhone 13 and SE sizes. Only Chromium emulation was used, at 1440 and 390 wide.
  - `github-pages/` and `github-profile/` (outside git) still show the old hero with the photo and stats. Update only if asked.
  - `role.stats` arrays in `src/content/experience.ts` are unused. Leave or delete.

## Owner's standing request

Use Graphify, RTK and Ponytail in every chat, always. Say so plainly when one cannot be used; never claim to use a tool that is not loaded. Use the relevant skill before each task (Superpowers, Impeccable, Unslop, Emil, typography), and verify before claiming done.

## Tool status

| Tool | Status | Next step |
|---|---|---|
| Graphify | Plugin enabled. Its MCP tools did not load in the last session. | Check the tools exist in the new chat. It is an authenticated remote MCP, so the owner may need to authorize it. |
| RTK 1.3.0 | Installed with winget. `rtk init -g --auto-patch` ran: hook added to `~/.claude/settings.json` (backup `settings.json.bak`), `@RTK.md` added to `~/.claude/CLAUDE.md`. | Restart took effect only in a new chat. Test with `git status`, then `rtk gain`. |
| Ponytail | Not installed. Official repo: https://github.com/DietrichGebert/ponytail | Owner types, as two separate messages: `/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail`. |
| Firecrawl, spec-first | Install cards shown. Not confirmed installed. | Run `ListPlugins` to see. |
| sdlc-kit, SDD Kit | Cards shown as stand-ins for SpecKit. Not confirmed. | Run `ListPlugins`. |

## Found on GitHub (not in the plugin catalog)

Nothing below is installed. Each one runs code or adds hooks, so ask the owner before installing, and read the README first. Descriptions are from search results and the repos' own READMEs.

- **SpecKit** (GitHub's spec-driven toolkit): https://github.com/github/spec-kit. CLI installed with uv. Works with Claude Code. Current commands look like `/speckit-specify`; check the README for exact names.
- **Scrolltide** (free skills, install as two separate messages each):
  - scroll sites: `/plugin marketplace add scrolltide/ai-studio-skill` then `/plugin install ai-studio@scrolltide` (https://github.com/scrolltide/ai-studio-skill)
  - dashboards: https://github.com/scrolltide/ui-skill
  - WebGL backgrounds: https://github.com/scrolltide/shaders-skill
  - Some templates and an MCP sit behind paid plans. Design bans in the old handoff (no scroll fade-ins, no looping motion, no glows) may conflict with these skills.
- **Elephant** (memory). Several projects share the name; ask which one:
  - https://github.com/tonone-ai/elephant (most prominent; `claude plugin marketplace add tonone-ai/elephant`)
  - https://github.com/amalashenok/elephant-memory
  - https://github.com/rafapg/elephant-mem
  - https://github.com/SIPAMOCHA1985/elephant-mode (gauge is macOS only)
- **Goldfish** (memory). Also several projects:
  - https://github.com/anortham/goldfish (`/plugin marketplace add anortham/goldfish`)
  - https://github.com/RageLtd/Goldfish (needs Bun)
  - https://github.com/confy/goldfish
- Memory tools overlap with Claude's built-in memory and with each other. Pick one per category rather than installing all.

## Next steps for the new chat

1. `ListPlugins` and confirm what the owner enabled.
2. Check Graphify tools load; check `rtk gain` shows data.
3. Ask which Elephant and Goldfish the owner means, and whether they want SpecKit from GitHub.
4. Only then continue site work (WebKit checks first).
