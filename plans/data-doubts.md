# Data doubts: resolve the suspected data errors logged in ISSUES.md

## Goal

Work through every ISSUES.md section that logs suspected data errors and
settle each item at the maker's own documents (datasheet, product page,
Wayback capture of the maker's file). A changed value gets a `sources` entry;
an item no maker document settles stays as it is, with what was searched
written back into ISSUES.md.

## Decisions already made (don't re-ask)

- Evidence is the maker's own document. Third-party tables (Advatek, ENTTEC,
  Falcon), forums and reviews are context, never the source.
- One commit per entry (or per tightly related group for one fact). These are
  reviews: they stay out of `IGNORED_COMMITS`.
- Out of scope, owned by the pixel-protocols thread: `data.type`, anything
  listed in [pixel-protocols/corrections.md](pixel-protocols/corrections.md),
  and the shape of the `datasheet` block (a `url` may be corrected).
- `electrical.output_voltage` on a pixel IC is the maker's rated (recommended
  maximum) port voltage, with the absolute maximum in `_notes`: the convention
  already used by tm1812, tm1903, tm1934, fw1906, lb1908, ucs2904.
- A field describes the maker's current sheet (the one `datasheet.url` links);
  what an older revision said goes in `_notes`.
- Sections of ISSUES.md already marked Processed / Fixed by stream 2 are not
  re-opened; their records are in
  [database-review-fixes/](database-review-fixes/).

## Steps

1. [x] Read ISSUES.md, CONTRIBUTING "Values", the schema README, the
       pass 2 / pass 3 asset research and corrections.md (for the exclusions).
2. [ ] **(current)** Pixel ICs and pixels from the makers' sheets: tm1804,
       tm1809, tm1803, ws2811, ws2812, apa102, apa102c, sk9822, ws2808,
       hd108, sk6818.
3. [ ] Research children (running): controller `outputs.driver.buffered`
       (40), controller `inputs.protocols` (24), microboard
       `power.gpio_voltage` (9), pattern drivers (grandma, hls, pharos,
       lightfactory), makers (ge1603, lpd6803/8803/8806, apa106, lb1908),
       ns8808's datasheet, ld1510's status. Findings land in the session
       scratchpad; each is re-checked before it is applied.
4. [ ] Apply the children's findings, one commit per entry.
5. [ ] ISSUES.md: every item removed, marked fixed, or left with what was
       searched.
6. [ ] Checks, rebase, push to master in batches; confirm CI.

## Findings / gotchas

- `pdftotext` on this machine drops Chinese text (no poppler-data). PyMuPDF
  (`fitz`) keeps it; scanned sheets (WorldSemi's English WS2811 V1.52, the
  APA-106 sheet) have no text layer and are read as rendered pages.
- **Titan sheets print two "withstand" figures.** TM1804 V1.9: features
  "输出端口耐压30V", absolute maximum "驱动端口耐压 VOUT -0.5～+30.0 V", but
  recommended operating conditions "驱动端口耐压 Vout 最大值 24.0 V". TM1809
  V1.6 is the same (30 V features, "输出端耐压范围 OUT 24.0 V" recommended).
  TM1803 V1.5 says 24 V in both places. So the "24 V vs 30 V" reports are
  both right; the field keeps the recommended 24 V and the note carries 30 V,
  as tm1812 already does.
- WorldSemi's current English WS2811 (file `ws2811-2.5.pdf`, pages labelled
  V1.52): "The OUTR, G, B, and DOUT ports withstand a voltage of 20V, while
  the DIN port withstands 9.5 V"; absolute maximum VOUT 20 V; IOL 15.5 /
  16.5 / 17.5 mA at DIN FFh; quiescent 0.6 mA; "We offer SOP8、MSOP8
  package"; pin 7 is NC (the original sheet's SET pin). The original sheet
  (Adafruit copy): "Output port compression 12V", VOUT 12 V, SOP8 and DIP8.
  Neither has a current-setting pin, so the entry's "set by external
  resistor" is wrong.

## Progress

See the checklist at the end of ISSUES.md's sections; counts are filled in
here at the end.

## Open questions

(none yet)

## Things not to do

- Don't touch `data.type`, `color.order` or anything in corrections.md.
- Don't restructure `datasheet` blocks.
- Don't add third-party values as if they were the maker's.
