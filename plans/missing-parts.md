# Missing parts: entries for the names nothing answers to

## Goal

Hardware entries name the pixel parts they drive (`outputs.protocols`,
`supported_ics`, decoders' `inputs.protocols`). `bun run validate` lists the
names that match no entry's `name`, `aliases` or `variants[].name`. Work that
list from most-referenced down: a real part with a maker document gets a full
entry, a sourced alias or variant gets recorded on the entry it belongs to,
and a name with no source stays as it is, with the searches logged here.
Follows [plans/cross-links.md](cross-links.md) (ROADMAP "Cross-links long
tail").

## Environment

- Worktree `C:\Users\camer\.t3\worktrees\list.awesomeled.xyz\t3-e569cb38-9ea8f4941a6f5f32`, branch `t3/missing-led-parts-entries`.
- Ship: `bun run validate`, `lint`, `format:check`, `typecheck`, `test:unit`; `git fetch origin && git rebase origin/master`; validate again; `git push origin HEAD:master` (fast-forward only). Then watch "Test, Build, and Deploy".
- Counts: `bun run scripts/cross-link-stats.ts --json` (`unresolved` = name → uses).

## Decisions already made (don't re-ask)

- Names link by themselves: the referring entries keep the maker's spelling and the resolver matches it against `name` / `aliases` / `variants[].name`. So "linking" a new entry means making it answer to the name, not rewriting the controllers' lists.
- A full entry needs the maker's own document (datasheet or product page; a Wayback capture or a third-party-hosted copy of the maker's file counts). A controller manual grouping a name under a pixel type proves compatibility, not identity: no entry and no alias from that alone.
- `data.type` takes only values already in use (the `data.protocol` redesign is another thread's). A part whose protocol matches none has the field left out and the protocol described in `technical_notes`.
- `datasheet` uses the current block shape (`url`, `sources`); no `mirror` (CI adds it), no `editions`.
- Family wildcards and bare numbers ("WS28xx", "TM180x", "1903") are not parts and stay unresolved (see Open questions).
- One commit per new entry (entry + image + sourced links); sourced alias / variant additions are one commit per edited entry. All are reviews: none goes in `IGNORED_COMMITS`.

## Plan / steps

1. [x] Read conventions; baseline (below).
2. [x] Research wave 1: twelve agents, one per part family (effort high). All twelve were cut off after ~21 minutes by the account's weekly rate limit (2026-12-10 ~9:55 PM PST), before any wrote a report. They left 14 draft entries, one alias edit and ~1,800 evidence files (the documents they fetched, as PDF + text).
3. [x] Wave 1 drafts reviewed against the saved evidence (quoted passages grepped in the documents' text, values read against the quotes), fixed, committed one per entry, pushed.
4. [ ] Research wave 2: fresh agents per family, in small waves, starting from the saved evidence; each writes its report as it goes. ← current
5. [ ] Review, commit per entry, ship after each wave.
6. [ ] After-count, ROADMAP data-backlog line, final CI check.

## Baseline (2026-12-10, `ac3840f0`)

609 entries valid. Unresolved names: **191 distinct, 475 uses** (`cross-link-stats --json`).

After wave 1 (2026-12-11): **175 distinct, 426 uses**; 623 entries valid.

## Per-name disposition

### Wave 1 (committed)

| Name                                  | Disposition                                                 | Source                                                                                           |
| ------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| TLC5973                               | new `pixel-ics/tlc5973`                                     | TI datasheet SBVS225B                                                                            |
| TLC59711                              | new `pixel-ics/tlc59711`                                    | TI datasheet SBVS181A                                                                            |
| MBI6033                               | new `pixel-ics/mbi6033`                                     | Macroblock preliminary datasheet V1.00 (datasheet4u copy) + mblock.com.tw product table          |
| SPXL, ENTTEC SPXL                     | aliases of new `pixels/smart-pxl`                           | ENTTEC SMART PXL datasheets ("Control protocol: ENTTEC SPXL-16") + archived enttec.com SPXL page |
| LC8812                                | new `pixels/lc8812`                                         | LED Color specification A/20 (2020-9-1) + rev 01 (2018-07-09)                                    |
| SM16825                               | alias of new `pixel-ics/sm16825e`                           | Sunmoon datasheet IBSSZIV1.1 ("With the SM16825 built-in temperature compensation function")     |
| SM16705                               | alias of new `pixel-ics/sm16705pd`                          | Sunmoon brief IBSSZZV1.0; catalog has the one SM16705 part                                       |
| SM16823                               | alias of new `pixel-ics/sm16823e`                           | Sunmoon brief IBZOZIV1.5; NeoPixelBus keywords "SM16823" for its SM16823E code                   |
| SM8606                                | alias of new `pixel-ics/sm8606s`                            | Sunmoon brief ZIZZWZAV1.0; catalog lists SM8606S / SM8606SC only                                 |
| 16703                                 | alias on `pixel-ics/sm16703`                                | K-16000S listing "8205,8206,16703" vs its manual "SM1670\*"                                      |
| UCS512C4                              | new `pixel-ics/ucs512c4`                                    | Lianxinke datasheet ver 1.5 (Art LED copy)                                                       |
| UCS512CN, UCS512D, UCS512G4, UCS512G6 | new `pixel-ics/ucs512cn`, `ucs512d`, `ucs512g4`, `ucs512g6` | no datasheet PDF; the maker's own made-in-china.com listings + szucs.cn product table            |

## Findings / gotchas

- **`datasheet.sources[].host` is `manufacturer | distributor | community`** (not "maker").
- **Agents die together.** Twelve parallel agents hit the weekly limit at the same moment and none had written its report: reports must be written incrementally, and waves kept small with a push between them.
- **Quote checking is cheap when the evidence is on disk.** `scratchpad/tools/quotecheck.py` normalizes whitespace and punctuation and greps every quoted passage of an entry's `sources` notes in the saved text of the documents; misses are then read by hand (most are table rows the PDF text extractor splits).
- Lianxinke (UCS) publishes no datasheet PDFs on szucs.cn; several UCS512 revisions are documented only by its own made-in-china.com storefront listings (seller 深圳联芯科微电子有限公司) and the product table at `szucs.cn/page151`. Those count as the maker's pages; each entry says so in `technical_notes`.
- Sunmoon publishes one-page briefs for most landscape-lighting chips ("full datasheet not public"); the frame layout is then unknown and `data.type` / `pixel_size_bits` stay out unless another source (LCSC's full datasheet for SM16825E, NeoPixelBus's driver code for SM16823E) shows it.
- No protocol family in use covers differential (A/B) DMX512 pixel chips (Advatek's "DMX512-D"), TI's EasySet (TLC5973), the TLC59711 or MBI6033 packets: `data.type` is left out on those entries for the `data.protocol` redesign to fill.

## Open questions

1. **SMART PXL sits in two categories**: `pixels/smart-pxl` (the dots, so "SPXL" in eight controllers' pixel lists resolves) and the older `commercial-systems/smartpxl` (the range as a system), linked by `related`. Controller pixel lists resolve only against `pixels/` and `pixel-ics/`. Recommendation: keep both; revisit when `data.protocol` lands, since "SPXL" is really a protocol name.
2. **Wildcard names** ("WS28xx", "TM180x", "UCS19xx", "LPD880x", "P981x", bare "WS" / "SK" / "APA") can never resolve to one entry. Recommendation: leave them as plain text; if they should link, that is a resolver feature (pattern → family), not data.

## Things not to do

- Don't alias a name onto a part because a controller lists them together.
- Don't coin `data.type` values.
- Don't work ISSUES.md items or change site code here.
