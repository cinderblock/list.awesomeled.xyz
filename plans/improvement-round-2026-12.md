# Improvement round, December 2026 (coordination)

## Goal

Cameron (2026-12-10): "can we keep improving the site? I've got tokens to
burn!" This thread coordinates the streams he picked; each keeps its own plan.

## Decisions already made (don't re-ask)

- Push `master` without asking (2026-12-10; in CLAUDE.md). Force-pushes still need a yes.
- Streams approved 2026-12-10: fix logged data doubts, add missing parts, designer upgrades (host-board picker; power supplies, fuses and wire as categories), a fresh site audit (findings only; Cameron picks), datasheet editions.
- Pixel protocols: Cameron wants the five questions walked through before deciding (see [pixel-protocols.md](pixel-protocols.md)).

## Streams

Each runs in its own worktree, rebases onto `origin/master` and pushes
fast-forward.

- [x] Data doubts: [data-doubts.md](data-doubts.md) (44 sourced fixes, `b1fa6307..49b46e2f`); nine owner questions there, relayed 2026-12-11
- [x] Missing parts: [missing-parts.md](missing-parts.md) (64 new entries, aliases on 22; unresolved names 191 → 81); five owner questions there, relayed 2026-12-11
- [ ] Designer upgrades: [designer.md](designer.md)
- [ ] Datasheet editions: [assets.md](assets.md) (open question 3)
- [x] Site audit: [site-audit.md](site-audit.md) (`47bbf278`; 45 defects, plus ideas). Cameron picks what to fix; #1 (wrong "Reviewed" dates in production) and #6 (`/undefined` links) fixed and verified on production (`cbf5d9b7`, `0e891577`)
- [ ] Pixel protocols: walkthrough sent 2026-12-10; migration waits on his answers

## Open questions for the user

1. The five pixel-protocol decisions (recommendations in the plan).
2. Still open from earlier threads: link-rot buckets A–D ([link-rot-walkthrough.md](link-rot-walkthrough.md)); freezing the Google Sheet and contributor names for About ([spreadsheet-parity.md](spreadsheet-parity.md)); borderline image calls ([assets.md](assets.md), question 2).

## Findings / gotchas

- 2026-12-10 evening: all five streams stopped on the account's weekly usage limit (reset 2:00 AM PST); restarted 2:41 AM PST (10:41Z) in their own threads. Their subagents died without reports, so each was told to review half-done work first and push in small batches.

- `.claude/skills/deploy/check-deploy.ts` has no `.env.local` on noook, so Cloudflare Pages build status can't be read here; deploys are confirmed by the GitHub Actions run and by probing https://awesomeled.xyz.

## Things not to do

- Don't work the streams' files from this thread's tree while they run.
