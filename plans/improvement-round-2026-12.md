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

- [ ] Data doubts: `plans/data-doubts.md`
- [ ] Missing parts: `plans/missing-parts.md`
- [ ] Designer upgrades: [designer.md](designer.md)
- [ ] Datasheet editions: [assets.md](assets.md) (open question 3)
- [ ] Site audit: `plans/site-audit.md`, then Cameron picks what to fix
- [ ] Pixel protocols: walkthrough sent 2026-12-10; migration waits on his answers

## Open questions for the user

1. The five pixel-protocol decisions (recommendations in the plan).
2. Still open from earlier threads: link-rot buckets A–D ([link-rot-walkthrough.md](link-rot-walkthrough.md)); freezing the Google Sheet and contributor names for About ([spreadsheet-parity.md](spreadsheet-parity.md)); borderline image calls ([assets.md](assets.md), question 2).

## Findings / gotchas

- `.claude/skills/deploy/check-deploy.ts` has no `.env.local` on noook, so Cloudflare Pages build status can't be read here; deploys are confirmed by the GitHub Actions run and by probing https://awesomeled.xyz.

## Things not to do

- Don't work the streams' files from this thread's tree while they run.
