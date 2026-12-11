# Missing-parts pass: search log for the names left

Companion to [missing-parts.md](missing-parts.md). For every name that pass left
unresolved, this is what was searched on 2026-12-10 and 2026-12-11 and what came back,
taken from the research agents' reports. Paths such as `evidence/...` point into the
pass's scratch directory, which was not kept; the URLs are the record.
'The orchestrator' is the thread that ran the pass; what it decided is in the plan's
disposition tables and open questions (DMS9813, for one, was aliased after this was written).

## LED Color, Brightek, OptoSupply

### Brightek VF1212VGBCHN1 (c, nothing changed)

- Only source: Advatek's page https://www.advateklighting.com/pixel-protocols/brightek-vf1212vgbchn1 (resolves, HTTP 200): "This pixel LED from Brightek uses the 3BA031601M1 pixel IC. Together with integrated LEDs in a small SMD1212 package, this ICLED is referred to as the Brightek VF1212VGBCHN1", "The same pixel IC chip is also used in two other Brightek pixel fixtures, including C32020VGBCH01 and C31212VGBCH04"; spec table: Data-Only, 16 Bits, current control per color 5 bits, SMD1212, RGB, 5V, PWM 4000Hz, 1000-1300kbps. "Advatek Lighting is in no way affiliated with Brightek". A controller maker's page is not a maker document, so no entry.
- Searched / tried (2026-12-10 first pass + 2026-12-11):
  - WebSearch `"VF1212VGBCHN1" Brightek` -> only Advatek (and its netlify mirror).
  - WebSearch `Brightek "C32020VGBCH01" OR "C31212VGBCH04" OR "3BA031601M1" OR "VF1212VGBCHN1" datasheet` -> none of the four strings anywhere.
  - WebSearch `Brightek ICLED 1212 "VF1212" RGB 16-bit transparent ...` -> Advatek only.
  - Brightek site search https://www.brightek.com/search.html?keyword=VF1212VGBCHN1 -> no product hit; Brightek ICLED list https://www.brightek.com/products/... (saved `brightek_icled*.html`) has VC2020VGBCFN1, VC3535VGBMFN1, VC4516VGBMFN1, CC5050VGBMFN1, ISA2020VGBC1CKA1, ISC3535VGBC1M..., no VF1212 / C32020VGBCH01 / C31212VGBCH04.
  - https://spec.brightek.com/Optical_file/VF1212VGBCHN1/VF1212VGBCHN1%20Operation%20Manual.pdf (the pattern Brightek uses for other ICLEDs) -> error page.
  - Brightek Europe search https://www.brightekeurope.com/ProductCart/pc/showsearchresults.asp?keyword=VF1212VGBCHN1 -> nothing. Its catalog sheets (saved: N0M67S06IC "0505 (1212) IC" 8-bit 5 mA; N0M70S10IC "0404 (1111) IC-Integrated 9818", 16-bit with 5-bit current gain per colour) use Brightek Europe's own N0M numbers and never print VF1212VGBCHN1, so none can be tied to this name.
  - Wayback CDX for `brightek.com*` and `brightek.com.tw*` filtered on vf1212 -> `[]`; CDX for `spec.brightek.com*` -> Internet Archive "Temporarily Offline" on 2026-12-11 (worth one retry later).
- If the orchestrator wants the name to stop showing as unresolved without a maker document, that is a policy call (the brief says a controller maker's page alone is not enough).

## Opsco SK

See the "SK6815 (left, no source)" and "6818 (left)" sections below; "SK" is a bare brand prefix in the RocketLife comparison table and was not researched.

### 6818 (left)

- Referrers `controllers/e682`, `controllers/e6804`. SanDevices V5 firmware documentation (evidence `referrers/sandevices-v5-fw.txt`): "System command 22 … forces all output types to be type 6818 RGBW pixels"; "The following pixel/output types are asupported: 1804/28//2812 and compatibles, 6803, 2801, 16716, 880x, 981x, APA102, 6818 (RGBW), GE Color Effects"; "there are 2 choices for type 6818 RGBW pixels". The E682 V4 manual has no 6818.
- It names an RGBW pixel type numbered 6818 and `pixels/sk6818` is the only such part, but the document never writes "SK6818". Searched `SanDevices E682 "6818" RGBW pixels "SK6818"`: nothing from SanDevices spelling it out. Left per the bare-number rule; the alias would go on `pixels/sk6818` (`aliases: ['6818']`) if the orchestrator accepts "(RGBW)" as clear enough.

### SK6815 (left, no source)

- Referrers: `controllers/digidot-c4-extended-8`, `digidot-c4-live-12`. DiGidot Performance Guide v3.0.1-2 lists "SK6815 | 5 (V) | 8 (bits) | Data" between SK6813 and SK6818 (evidence `sk6815/digidot-performance-guide.txt` lines 561, 748, 896). That is a controller maker's table, not enough for an entry, and it does not say SK6815 is another name for an existing part.
- Tried: opscoled.com catalogue (all nine series pages saved under `_site/opsco-sid*.html`: no 6815) and its download list; normandled.com product list (ids 769-935) and all 15 download pages (`_site/dl-all.txt`: no 6815); Advatek https://www.advateklighting.com/pixel-protocols/sk6815 (404); LCSC search page / API (client-rendered, API 404); szlcsc PDF 6C58234653FA882CB697C9F37F949698 that search engines return for "SK6815" (it is the SK6813HV-09-6P-001 sheet; kept as `_site/not-sk6815-is-sk6813hv-szlcsc-6C58.pdf`); Wayback CDX `url=<domain>*&filter=urlkey:.*6815.*` for normandled.com, newstar-ledstrip.com, szledcolor.com and opscoled.com (all empty; led-color.com answered 503); WebSearch `"SK6815" LED opsco OR normand OR "SK6815MINI" OR "SK6815-EC" datasheet`, `"SK6815" 灯珠 OR 规格书 OR "LED strip" OR "pixel"`, `"SK6815" addressable LED 15mA OR "current version" OR "68 series" SK6813 SK6818 opsco`: no SK6815 document in any result.

## Lianxinke UCS

### UCS2905 (×3: deskontroller LITE V3 32 / 96 / 192)

Nothing changed. Tried:

- icdemi: `https://www.icdemi.com/CMIS/Center_Manuals/ecms2/UCS2905.pdf` 404; manual search
  `https://www.icdemi.com/Mcatalogs.aspx?skey=UCS2905` and product search `catalogs.aspx?Mode=1&skey=UCS2905` return nothing;
  not in the 9-page `skey=UCS` index.
- Maker: no "2905" in the live product tables (szucs.cn page134/136/140/148/151 and the other saved pages under
  `evidence/ucs-other/maker/`), none in the ~150 Wayback captures the first pass saved, Wayback CDX
  `url=szucs.cn*&filter=urlkey:.*2905.*` returns `[]`. Maker's made-in-china storefront
  (`https://cn.made-in-china.com/showroom/szucs1-product-list-1.html`) lists UCS2912F, UCS512\*, UCS5603 only.
- datasheet4u `share_search.php?sWord=UCS2905`: "Total 0 results". alldatasheet: Cloudflare challenge (first pass). LCSC
  search is a JS app and its API answered "Access Denied".
- Guessed vendor PDFs, all 404: superlightingled.com `/PDF/UCS2905-Datasheet.pdf`, `/PDF/UCS2905%20datasheet.pdf`,
  `/PDF/SPEC/UCS2905-Datasheet.pdf`, `/PDF/UCS2905.pdf`; ledyilighting.com `/wp-content/uploads/2025/02/UCS2905-datasheet.pdf`;
  artleds.com `/images/Specs/ucs2905.pdf`. Not on LEDYi's datasheet hub (`evidence/ucs-other/hubs/ledyi-hub.html`).
- WebSearch: `"UCS2905" LED driver IC 5 channel RGBCW datasheet`; `"UCS2905" 联芯科 5通道 RGBCW 驱动IC`; `"UCS2905" pixel LED`.
  Only hit: Superlighting's product "24V Cuttable UCS2905 5-in-1 RGBCCT LED Digital Matrix Light Sheet Flex"
  (model FLS24V-UCS2905-RGBCCTX288), which says: "Due to the unavailability of the UCS2905 RGBCCT IC chip, we have
  replaced it with the WS2805 RGBCCT IC chip, which offers identical functionality."
  (`evidence/ucs-other/ucs2905/superlighting-p7127.txt` line 385). That is a seller's claim of functional equivalence
  between two makers' chips: not a maker document, and not an alias.
- Side finding for whoever owns the deskontroller entries: the text of the LITE V3 user manual
  (`https://deskontroller.com/download/deskontroller-lite-V3-user-manual.pdf`, Appendix A) and of the LITE V3 datasheet
  contains no "UCS2905", "HD108", "CS8812B" or "WS2805" (`evidence/ucs-other/ucs2905/deskontroller-lite-V3-user-manual.txt`),
  though the three entries list them under `outputs.protocols` with that manual as the source. They sit together at
  the end of the list, so they may come from another page or from an image in the PDF; worth a re-check.

### UCS8812 (×2: Falcon F16V4, F16V5)

Nothing changed. Tried:

- icdemi: `.../ecms2/UCS8812.pdf` 404; `Mcatalogs.aspx?skey=UCS8812` and `catalogs.aspx?Mode=1&skey=UCS8812` return nothing.
- Maker: no "8812" in the live tables or saved Wayback captures; Wayback CDX `url=szucs.cn*&filter=urlkey:.*8812.*`
  returns `[]`; not on the made-in-china storefront lists.
- datasheet4u `share_search.php?sWord=UCS8812`: "Total 0 results". alldatasheet: Cloudflare challenge (first pass).
- WebSearch: `"UCS8812" LED driver IC datasheet`; `"UCS8812" 联芯科 OR szucs OR "LPD8806" LED 驱动 IC`; `"UCS8812" 芯片 OR 规格书 OR IC`.
  Only near-misses (CS8812, UCS9812).
- Context: Falcon's pixel-type table (`https://pixelcontroller.com/store/PixelTypes.html`, saved
  `evidence/ucs-other/ucs8812/falcon-PixelTypes.html` line 161) has, for its LPD8806 type (3 channels, 7 bits, 4 wires),
  `a: ['LPD8803', 'LPD8806', 'LPD8809', 'UCS8812']`. The LPD88xx family runs 8803 / 8806 / 8809 / 8812, so "UCS8812" is
  most likely Falcon's slip for LPD8812. No source says so, and there is no `lpd8812` entry; if the orchestrator wants
  the link, the honest route is an LPD8812 entry from a maker document, not an alias from a guess.

- `UCS19xx`, `UCS290x`: family wildcards, not parts. Left.

## Newstar, Teralane, APA, CYT, Silicon Touch

### TLS3002 -> (c) left unchanged

Referrers: `controllers/alphapix-classic-16-v3`, `alphapix-flex-with-expansion`, `e682`, `falcon-f16v4`, `falcon-f16v5`, `falcon-f48`, `falcon-f4v3`, `t1000s`.
What the referrers say: SanDevices E682 manual 'Full Pixel Type List' gives one row "TLS3001" with the alternatives "TLS3002, CYT3005" (`evidence/ns-tls-apa/controllers/e682-manual.txt` l.156-158); Falcon's pixel-type table lists TLS3002 among the TLS3001 alternatives. That proves a controller drives it with its TLS3001 output, nothing more.
Searched / tried (evidence in `evidence/ns-tls-apa/tls3002/`):

1. (previous agent) datasheet4u "TLS30" search (`d4u-search.txt`): Teralane rows are TLS3001 and TLS3008 only.
2. https://datasheet4u.com/search.php?sWord=TLS3002 -> 200, no part of that name (`d4u-tls3002.html`).
3. https://www.alldatasheet.com/view.jsp?Searchword=TLS3002 -> 403; https://datasheetspdf.com/search.php?sWord=TLS3002 -> no response.
4. https://www.lcsc.com/search?q=TLS3002 -> no hit in the served HTML.
5. WebSearch `"TLS3002" Teralane 天利半导体 LED 恒流驱动芯片 datasheet`, `"TLS3002" LED driver IC Teralane OR TLS3001 pixel datasheet pdf`, `"TLS3002" 天利 OR 天利半导体 OR Teralane 驱动芯片 规格书 OR 灯串 OR 像素`, `"TLS3002" pixel LED "TLS3001" controller chip T-1000S OR "T1000S" OR Falcon OR SanDevices`: only TLS3001 pages (datasheetspdf, Advatek, ENTTEC).
6. Wayback CDX for teralane.com / teralane.com.cn / teralane.cn: teralane.com is a parked hosting page (13 captures, 2021-2025), the other two have none. No maker site was found at all.
7. The Teralane TLS3001 datasheets (V2.0 Chinese, V2.2 English, `tls3001-v20-cn.txt`, `tls3001-v22-en.txt`) and the TLS3008 V1.0 datasheet do not mention a TLS3002.
   What would settle it: any Teralane document or product list naming TLS3002. If it turns out to be a package/revision of the TLS3001 it is an alias of `pixel-ics/tls3001`; without that, a `related: compatible` cannot even be declared because there is no entry to carry it.

### "APA 8192" -> (c) left unchanged

Referrers: `controllers/lightbox`, `controllers/lightboard-mini` (RocketLife).
What the referrer says (`evidence/ns-tls-apa/apa8192/rocketlife-technology-2019.txt`, Wayback 2019 capture of rocketlife.com/technology, 'Hardware Comparison'): "LED Protocol Support: APA, APA 8192, SK, WS" for both boards, and "Indicator LED: APA 8192 HDR" for the LightBox. The four items are brand prefixes / classes, not part numbers.
Searched / tried:

1. WebSearch `APA Electronic "8192" LED APA-102 2020 "8192" gray HDR neon-world.com` -> found APA Electronic's own 1515 sheet, saved `apa8192/memcpy-apa102-1515.pdf` (+ .txt; https://memcpy.io/files/2018-06-04/apa102-1515.pdf, footer "APA ELECTRONIC CO., LTD."): "APA-102 - 1515 - 8192 -6 / IC ITEM: APA-102 / LED SIZE:15X15mm / IC ITEM GRAY EFFECTS:8192 / LED PAD QTY: 6". So "8192" is the gray-effects field of an APA-102 order code (256 PWM levels x 32 global levels = 8192), alongside the "-256-" codes of the 2020 parts (APA-102-2020-256-8A).
2. WebSearch `"APA-102-2020-8192" OR "APA102-2020-8192" OR "APA-102-5050-8192" OR "APA-102C-8192" LED` -> no part of those names; only the 1515 sheet again.
3. WebSearch `RocketLife LightBox LightBoard Mini "APA 8192" OR "APA102 8192" OR "8192 HDR" LED indicator` -> nothing from RocketLife (its site is gone: `controllers/lightbox` already records rocketlife.com as dead).
   Why left: it is a grade of the APA-102 family, not one part, and no RocketLife document says which LED it means. An alias "APA 8192" on `pixels/apa102` would be a guess.
   What would settle it / option for the orchestrator: if a row is wanted anyway, the sourced fact is "APA Electronic sells APA-102 LEDs with order codes APA-102-<size>-8192-<pads> (8192 gray levels)", which could become a `variants[]` row on `pixels/apa102` named e.g. `APA-102-1515-8192`; that still would not answer RocketLife's "APA 8192" without a second row resting on inference.

### MY994X -> (c) left unchanged

Referrer: `controllers/e682` only.
What the referrer says (`evidence/ns-tls-apa/controllers/e682-manual.txt`): SanDevices E682 manual, pixel type "Native DMX": "HX512A, MY994X and standard wired DMX fixtures".
Searched / tried:

1. WebSearch `My-Semi MY9941 OR MY9942 OR MY9943 DMX512 LED driver IC datasheet` -> My-Semi (明陽半導體) has DMX512 constant-current driver ICs named MY9941, MY9942 and MY9943 (a MY9941 preliminary sheet "Ver. 0.6" is hosted by the distributor Maritex; alldatasheet has copies). No document uses the literal string "MY994X"; it is SanDevices' wildcard for that series.
2. No downloads were made for this name, so nothing was added to the evidence folder.
   Why left: a wildcard over three parts, none of which has an entry. Aliasing it to one of them, or to `pixel-ics/dmx512`, would be a guess (the brief's "wildcard-like: likely leave").
   What would settle it / option for the orchestrator: new `pixel-ics/my9941`, `my9942`, `my9943` entries from My-Semi's datasheets (not in this family's scope, not researched beyond the one search), after which the E682 list could name them. A family name cannot be an alias under the current link rules without picking one member.

### "APA" -> (c) left unchanged

Referrers: `controllers/lightbox`, `controllers/lightboard-mini` (RocketLife: "LED Protocol Support: APA, APA 8192, SK, WS"). A bare brand prefix (APA Electronic), logged only, as instructed. No search made.

## DMX512 pixel chips

### DMX512-D (x6)

- Referrers: Advatek PixLite Mk3 controllers, ENTTEC DIN Pixie / OCTO MK2. It is Advatek's name for the protocol type "differential, dual wire, DMX512 pixel chip" (https://www.advateklighting.com/pixel-protocols/dmx512-d, evidence `_advatek/dmx512-d.txt`): "This pixel protocol is adopted by many pixel manufacturers, and uses the standard differential DMX512 protocol to drive pixel chips." Its chip table: SM16512, SM17500P, TM512, TM512AC, TM512AC4, TM512ACE, TM512AD, TM512ADH, TM512AL1, UCS512A, UCS512C1, UCS512C1L, UCS512C2, UCS512C2L, UCS512C3, UCS512C4, UCS512H.
- No source equates it with one chip, and no protocol entry for it exists (the single-wire one does: `pixel-ics/dmx512`).
- Decision for the orchestrator: a protocol entry `pixel-ics/dmx512-d` modelled on `pixel-ics/dmx512` (name DMX512-D, clocked false, source = the Advatek page) would resolve all six. I did not create it: the brief wants a maker document for a new entry and a protocol has none.
- https://www.enttec.com/pixel-protocols/DMX512-D also exists (200), generic text, not used.

### UCS512 (x6)

- Referrers: Falcon F16V4/V5 and Deskontrol LITE (plus a note in `pixels/ws2822s`).
- Falcon (https://pixelcontroller.com/store/PixelTypes.html, fetched 2026-12-11, evidence `_falcon/PixelTypes.html`): type `DMX512P` (3 channels) has alternatives `['DMX512', 'UCS512', 'WS2822']`; a separate type `DMX512P-4` has `['UCS512C4']`.
- Deskontrol (https://deskontroller.com/download/deskontroller-lite-V3-user-manual.pdf, Appendix A): 'UCS512 Highspeed', 'UCS512 Lowspeed', beside 'WS2821 Highspeed', 'WS2822 Highspeed', 'WS2822 Lowspeed'.
- The maker has no part called UCS512 (site tables http://szucs.cn/page148, /page151, /page159; storefront list in evidence `_maker/mic/list1.html`): every part has a suffix. Both referrers use the bare name for the single-wire 3-channel kind, i.e. the UCS512B3 (and the mislabelled `pixel-ics/ucs512b`), but neither says so. Left as a series name.
- Option for the orchestrator: alias `UCS512` on `pixel-ics/ucs512b3` on the strength of Falcon grouping it under 3-channel single-wire DMX512P. I did not, since the task calls it a series name.

### HX512A (x1)

- Referrer: SanDevices E682. Manual (http://sandevices.com/wp-content/uploads/2017/11/E682_Operating_Manual.pdf, evidence `hx512a/e682-manual.txt` line 118): "Native DMX HX512A, MY994X and standard wired DMX fixtures".
- WebSearch: `"HX512A" DMX512 LED pixel IC`; `HX512A 芯片 DMX512 并联 LED驱动 规格书`; `"HX512A" pixel DMX chip node string`; `"HX512A" OR "HX512" DMX pixel IC doityourselfchristmas OR sandevices OR "DMX512 IC"`. Only hits: the E682 manual (and its manualzz copy). The searches surface Hichips Hi512A4 / Hi512D sheets on szlcsc (evidence `hx512a/szlcsc-*.pdf`), a different name; nothing ties them to HX512A.
- No maker, no document. Left.

## P98xx and obscure names

### PD9823 (×4, Deskontrol lists)

- Deskontrol list (Wayback 2021-09-24 of the LITE 16 page): '… P9823(F8)(F5) , P9883 , PB3xxxxxx , PC4xxxxxx , PC5xxxxxx , PD9823 , PL9823': three separate items, nothing equating them.
- https://cpldcpu.com/2014/06/16/timing-of-ws2812-clones-pd9823/ (title 'Timing of WS2812 clones – PD9823/PL9823'): 'I managed to get my hands on a few samples of LEDs with PD9823 controller'; 'The manufacturer of the IC seems to be "BaiCheng"'; author's comment reply: 'edit: The controller is named PD9823, the LED PL9823.' Third-party blog, so by the task's rule (maker datasheet title / maker product page) not used. If the orchestrator accepts it, `PD9823` goes in `pixels/pl9823` `aliases` with that quote (the entry already cites this article under `datasheet.third_party_testing` and `related`).
- WebSearch '"PD9823" LED controller IC datasheet "PL9823" "PD9823"', '"PD9823" 灯珠 OR IC OR 芯片 F5 F8 全彩 内置IC 百成 OR BaiCheng', '"P9823" OR "PD9823" "PL9823" datasheet LED 5mm 8mm same chip BaiCheng', 'P9823 规格书 外控 LED 灯珠 F5 F8 内置IC 厂家': no document titled PD9823; only the Boxtec P9823 sheet, datasheetcafe's PL9823 page, and eBay / AliExpress listings ('PL9823 F5 5mm RGB LED round P9823 chipset inside').
- alldatasheet search for PD9823 (previous agent's `alldatasheet/PD9823.html`): only unrelated Microsemi PD9002GHO hits.
- Advatek https://www.advateklighting.com/pixel-protocols/pd9823, /p9823, /pl9823 and ENTTEC https://www.enttec.com/pixel-protocols/PL9823, /P9823: all 404.

### 9813 (×1, `controllers/scenex-pp4`)

- GLP product page (Wayback 2025-08-05): 'Supported pixels include: LPD6803, LPD880x, WS2801, TM180x, TLS3001, CYT3005, DMS9813, WS2811, 1903, 9813, WS2801'. 'DMS9813' and '9813' are separate items of the same list.
- GLP PP4 manual https://www.germanlightproducts.com/wp-content/uploads/2016/01/PP4-Controller-Operating-Manual_08_2015.pdf (saved `evidence/p98-obscure/scenex-pp4/pp4-manual.pdf`): 'Supported pixels include : LPD6803 , LPD880X, WS2801, WS2811, TLS3001, 1903, 9813'; Output Type list: '6803, 2801, GE Color Effects, 1804/2811, 16716, 880x, 981x and 3001'. No 'P9813' anywhere in it.
- SanDevices E682 manual (the PP4 manual reuses its text; saved `evidence/p98-obscure/scenex-pp4/e682-manual.pdf`): '981X', 'P981x', a wildcard.
- So the precedent test (the maker's own second document spelling the same list item in full) is not met. Left. Note for the orchestrator: 'DMS9813' (not one of my names, also unresolved, same GLP list) is 'DMS' + '9813', and the P9813 datasheet header is 'DMS MICROELECTRONICS LTD., P9813'; if that is accepted as a respelling of P9813, the bare '9813' beside it is the obvious candidate for the same alias.

### 9883 (×1, `controllers/k16000s`)

- AUTUNEER Amazon listing https://www.amazon.com/dp/B09PKDLHQG (saved by another agent, `evidence/gs-gw-misc/k16000s/amazon-B09PKDLHQG.html`): 'A.Single wire IC: UCS1912, TM1803, … 8205,8206,16703, WS2811 etc. B.New IC: TM1914, 9883'.
- K-16000S manual https://image.chukouplus.com/themes/simplebootx/Upload/W_1027/download/20210327/605f262e8bc7e.pdf (`evidence/gs-gw-misc/k16000s/k16000s-manual.txt`): 'Supported chip models: UCS19**, UCS29**, TM18\*_, WS281_, SM1670\*, GS8205, GS8206, 6812, 9823, 9883 , TM1914, LPD1886, DMX512, UCS512, WS2822 and other chips'. The manual prefixes GS8205 / GS8206 but still writes '9883' (and '9823', '6812') bare.
- Precedent test not met: neither AUTUNEER document writes 'P9883'. Left.

### P981x (wildcard, `controllers/e682`, `e6804`)

- Logged only, per the task. SanDevices E682 manual line 121 'P981x', line 101 '981X'.

### BS0901 (×3: DiGidot C4 ×2, T-1000S) and BS0902 (×1: T-1000S)

- Context: T-1000S manual https://www.nikom.biz/pdf/A404013.pdf chip table: 'BS0901,BS0902 … T-1000-0901 … 2048 pixels'; next row 'BS0815 … T-1000-0815'. DiGidot Performance Guide v3.0.1-2 (https://www.digidot.eu/web/content/111291): 'BS0901 16 Data' in the 16-bit table and 'BS0901 24 12 Data' in the alphabetical overview (i.e. 24 V, 12-bit).
- Likely the same house as BS0815 (宁波市东利电子), but nothing found to show it: Alldatasheet search `view.jsp?Searchword=BS0901` and `…=BS0902` return only 'Start with BS0' lists (no exact match; BS0815 by contrast has its own hit). The maker's 2012 home page lists MY9221, MY9943, TLS3001, PT4204, PT4205, PT4211 only; its products page could not be fetched (Wayback 429).
- WebSearch: '"BS0901" LED 驱动 IC 规格书 OR datasheet 幻彩 OR 点光源 BS0902 BS0815', '"BS0901" OR "BS0902" LED 恒流驱动芯片 单线 16bits OR 12bits 东利 OR 宁波 像素 点光源 IC': no relevant result.

### DS189 (×1, T-1000S)

- Context: T-1000S manual: 'DS189 … T-1000-DS189 … 2048 pixels', in the block between WS2811 and TLS3001.
- WebSearch '"DS189" LED pixel driver IC T-1000S OR "T-1000" datasheet DS189 chip': nothing. Alldatasheet `view.jsp?Searchword=DS189`: exact hit is Lumileds' document number DS189 ('Double the flux in the same form factor'), unrelated.

### CX808 (×2, DiGidot C4)

- Context: DiGidot Performance Guide: 'CX808 5 8 Data' (5 V, 8-bit), and p.10 'Currently, there a 2 LED IC's that have these penalties: The CX808 and the MBI6120' (ICs that need extra information sent every frame).
- WebSearch '"CX808" LED pixel driver IC DiGidot OR datasheet OR 规格书 5V 8bit single wire': nothing (Sony CXA2108 noise). Alldatasheet search (previous agent's `alldatasheet/CX808.html`): no exact match, only 'Start with CX80' (Kyocera crystals, Skyworks).

### WES9412, WES943 (×2 each, DiGidot C4)

- Context: DiGidot Performance Guide rows 'WES9412 8 Data', 'WES9412 5 8 Data', 'WES943 8 Data/Backup', 'WES943\* 5 8 Data/Backup', footnote 'WES943 = This variant uses 2 data wires per line', and p.7 'some LED IC's (this applies to the SK6822 and the WES943) use 2 ports to output the protocol correctly'. The guide never writes P9412 or P943, and the DiGidot C4 manual (`digidot/c4.txt`) names neither spelling.
- The existing entries `pixels/p9412` and `pixels/p943` are LEDs sold by 深圳市威尔晟光电 (WEERSOM, www.will-led.com); its pages (previous agent's `wes/will-*.html`: home, ?82, ?83) write only 'P9412', 'P943', 'P923', 'P9411', 'P948', 'P9413', never 'WES…'. 'WES' is plausibly DiGidot's tag for WEERSOM, and the facts fit (P943: 6 pins, backup data, 5 V, 8-bit), but that is inference.
- WebSearch '"WES9412" OR "WES943" LED IC pixel WEERSOM OR DiGidot OR "will-led"': no page contains either string.
- Precedent test (a second document of the same controller maker spelling the item in full): not met. Left. If the orchestrator accepts fit-by-specs, the aliases would go on `pixels/p9412` and `pixels/p943`.

### VS17822 (×1, `controllers/madrix-nebula`)

- Context: https://www.madrix.com/products/nebula 'Supported LEDs … UCS8904, UCS9812S, VS17822, WS2801 …' ('As of January 2026').
- WebSearch '"VS17822" LED driver OR pixel OR chip MADRIX NEBULA' and '"VS17822"' alone: the MADRIX page is the only hit. Alldatasheet search: Cloudflare-blocked (403) on every try.

## Sunmoon

### SM15055

- Sunmoon catalog dump `evidence/sunmoon/site/selectChipList_all.json` (365 rows, from the
  first pass): no part name containing 15055. SM15xxx parts present: SM1501, SM15012PR,
  SM15016D/R/S, SM15103EH, SM15105N, SM15106T/TW, SM15115E, SM15125N/NW, SM15133EH/EK,
  SM15155E, SM15201E/EH/S, SM153xxT, SM15633EH/EK.
- Sunmoon site search (`POST https://www.chinaasic.com/index/searchChipAndNewsList`,
  str=15055 and str=1505, both languages): chipList [] and newsList [] (saved as
  `evidence/sunmoon/site/search_15055_*.json`).
- Sunmoon 2023 Q1 selection guide (`site/selection-guide-2023Q1.txt`): no 15055; 5-channel
  SID rows are SM15115E and SM15155E. A 2026-Q4 guide exists but is behind an e-mail form
  (not fetched).
- Wayback CDX `chinaasic.com*` filtered on sm15055 / sm1505: `[]`.
- WebSearch: `"SM15055" 明微电子 OR Sunmoon 5通道 恒流 驱动芯片 规格书`;
  `"SM15055E" OR "SM15055EM" OR "SM15055" RGBCW 五通道 归零码 65536 明微`; `"SM15055"`;
  `Advatek PixLite Mk3 firmware release notes ... "SM15055" OR "SM15155" OR "SM16825"`.
  The only hit is Advatek's own page (and its netlify preview).
- datasheet4u (`share_search.php?sWord=SM15055`, `SM1505`): nothing. LCSC search page is a JS
  shell (inconclusive). alldatasheet returned a block page.
- Advatek page (`evidence/sunmoon/sm15055/advatek-sm15055.txt`): "This pixel protocol was
  developed by Shenzhen Sunmoon Microelectronics in China. SM15055 is a five-channel constant
  current pixel LED driver IC ... The control circuit is available in ESOP8 and EMSOP8
  packages"; Data-Only, 16-Bits, RGBCCT, input 5V, output 5-40V, 4000Hz, 800kbps. No datasheet
  link and no other part number on the page.

What the evidence does show (inference, not a source):

- Sunmoon SM15155E brief IBSSZZV1.6
  (https://www.chinaasic.com/websiteManage/product/20230605140112082.pdf): "single-line,
  5-channel low-voltage liner driver with RZ code protocol", 5~40V, 10~300mA by 5-bit gain,
  800Kbps, 65536 level, 4KHz, ESOP8. Sunmoon's product table (pifId 62,
  https://www.chinaasic.com/en/productItemSort/product_item_sort_62.html; the row is in the
  catalog dump) lists it as "ESOP8/EMSOP8", the only row in the catalog with that pair.
- But the SM16825E (existing entry) has the same feature list and pinout, and its full
  datasheet also orders it in ESOP8 and EMSOP8, so Advatek's figures fit both parts. The case
  for SM15155E over SM16825E rests on the number alone (15055 vs 15155). Advatek also says
  "Digital current control is not supported", which fits neither (both have a 5-bit gain).
- Recommendation: leave SM15055 unresolved. If the orchestrator wants it resolved anyway, the
  ready entry is `drafts/sunmoon/sm15155e.yaml` (section 3); it carries NO alias.

### SM16715

- Sunmoon catalog dump: the 1671x parts are SM16712P, SM16712PD, SM16714PHT, SM16714TH,
  SM16719N. Site search str=16715: empty (str=1671 returns those five).
- Sunmoon's own May 2012 product list, "LED景观装饰照明驱动系列-串联驱动"
  (https://web.archive.org/web/20120510051618/http://www.chinaasic.com:80/product_landscape.htm,
  saved as `evidence/sunmoon/sm16715/wayback-20120510-chinaasic-product_landscape.txt`):
  SM16712/SM16713, SM16711, SM16716, SM16717, SM16726. No SM16715.
- Wayback CDX `chinaasic.com*` filtered on sm16715: `[]`; the domain's archived PDFs
  (`site/cdx-chinaasic-pdf.json`) include no 1671x datasheet; the 2011-2017 page listing
  (`search/cdx-chinaasic-2011-2017.json`) has SM16716.htm but no SM16715.htm.
- WebSearch: `"SM16715" Sunmoon 明微 LED driver datasheet`;
  `"SM16715" LED 驱动 IC 明微 三通道 规格书 pdf`;
  `"SM16715" pixel chip TM1804 equivalent datasheet`; `"SM16715"`; one extended search
  (Sunmoon single-wire three-channel constant current). No page about the part.
- datasheet4u (`sWord=SM16715`, `SM1671`): only SM16711 and SM16716. LEDYi datasheet hub
  (`site/ledyi-hub.html`): SM16703P/SP, SM16704/PB, SM16716 only. Advatek and ENTTEC have no
  SM16715 page (both saved pages are 404s). LCSC search page: JS shell.
- Who uses the name: the SanDevices E682 manual's "Full Pixel Type List" row "TM1804(fast
  mode) | WS2811, WS2812, TM1803, TM1809, TM1812, SM16715", under the caveat "believed to be
  accurate but not all listed pixel types have been tested" (compatibility, not identity);
  the Falcon F48 entry quotes "String types: WS2811/WS2812, TM1803/TM1804/TM1809/TM1812,
  SM16715, INK1003, LX1203"; the T-1000S manual lists a LedEdit type
  "T-1000-SM16715" beside "T-1000-SM16716". None names a maker. The "SM167" prefix suggests
  Sunmoon, but nothing says so.

## GE, DycoLED, MagiarLED

### MagiarLED III flex (c: left)

Maker is DMX4ALL itself ("MagiarLED Solutions" was a category of its shop). What exists:

- DMX4ALL "MagiarLED III flex DMX-Controllerbox" manual
  (https://www.dmx4all.de/download/manuals_english/dmx_magiarled_3_flex_controllerbox_english.pdf,
  saved in `evidence/western/magiarled/`): a controller manual. It says only "direct connection
  to our MagiarLED II flex or MagiarLED III flex products (stripes or screens)", "Power supply:
  5V / 50mA via MagiarLED flex Stripe", "Controlling signal for MagiarLED II flex Stripe or
  MagiarLED III flex Stripe (adjustable via jumper)". No chip, no frame, no LED data.
- TwinPixx 16 manual groups it with the clocked types: "APA-102, SK9822, MagiarLED III flex";
  "two control signals DATA, CLK ... e.g. WS2801 / APA-102 / MagiarLED flex". Compatibility
  grouping in a controller manual, not a spec of the strip.
  Tried and failed:
- dmx4all.store search "magiarled": "0 products found".
- dmx4all.de search "magiarled": 7 hits, all controllers (Pixel Controller Series, MiniPixx,
  NanoPixx, DMX-MultiPixx, ArtNet Multi PixxControl, ArtNet TwinPixx 16, NanoSD Player).
- Wayback `shop.dmx4all.de/en/dmx4all-products/magiarled-solutions/magiarled-flex-stripe/`
  (captures 2019-08-19, 2021-01-25; none earlier): only "Extension cable Typ 4" left in the
  category, no strip.
- Wayback availability for guessed strip pages (`/en/magiarled-iii-flex-stripe.html`,
  `…-3m.html`, `/en/dmx-magiarled-iii-flex-controllerbox.html`): none. Only
  `/en/magiarled-ii-stripe-25cm.html` (2021) exists, a different product (MagiarLED II).
- Guessed manual names on dmx4all.de (`magiarled_3_flex_stripe_english.pdf` and 6 variants): 404.
- WebSearch: `"MagiarLED III flex" OR "MagiarLED III" DMX4ALL stripe RGB pixel`;
  `shop.dmx4all.de "MagiarLED III flex Stripe" 5V LEDs/m pixel`: controller manuals only.
- Wayback CDX was offline (HTTP 503 "Temporarily Offline") for the whole session, so the old
  shop could not be listed; a CDX listing of `shop.dmx4all.de*magiarled*` is the next thing to try.

### DycoLED PB5 (c: left)

- KIRRON's own page lists exactly three versions: PB3, PC4, PC5. No PB5.
- "DycoLED PB5" appears only in DMX4ALL's ArtNet TwinPixx 16 manual ("DycoLED PB3, DycoLED
  PB5," in the LED-type list; `evidence/western/dycoled/artnet_twinpixx_16_english.txt` line 69).
- DMX4ALL's own current product page for the same controller
  (https://www.dmx4all.de/produkte/artnet-twinpixx-16/, saved as
  `evidence/western/dycoled/dmx4all-de-twinpixx16.html`) lists "DycoLED PB3 max. 1380 Pixel"
  and "DycoLED PC5 max. 1380 Pixel", and its other manuals (DMX-MultiPixx Control, NanoPixx,
  ArtNet Multi PixxControl) print "DycoLED PB3, DycoLED PC5," at the same place.
- So "PB5" is almost certainly a typo for PC5 in that one manual, but no source says so, hence
  no alias. FOR THE ORCHESTRATOR: `database/controllers/twinpixx16.yaml` could list
  "DycoLED PC5" (sourced to the product page) instead of "DycoLED PB5"; it would then link to
  `pixels/dycoled-pc5`. Not my file; not touched.

### PB3-4-5xxx, PB3xxxxxx, PC4xxxxxx, PC5xxxxxx (c: left, wildcards)

- The deskontroller LITE V3 manual prints "PB3-4-5xxx" bare in its Appendix A IC list; the
  archived deskontrol LITE 16 page prints "PB3xxxxxx / PC4xxxxxx / PC5xxxxxx". Neither says
  "DycoLED", but the patterns fit KIRRON's part numbers (PB3XS301V050A, PB3XS721V120A,
  PC4xx301V0500-L, PC5XS301V0500). KIRRON itself never uses these strings as product names.
- Searches: `"PB3xxxxxx" OR "PC4xxxxxx" OR "PC5xxxxxx" LED pixel` (nothing); `"PC5XS301V0500"
OR "PC5XS301" DycoLED` (nothing); `"RD-TEDS-0040" OR "RD-TEDS-0038" OR "PB3XS301V050A" …`
  (nothing).

## Genesis Systech, GW, Fuwei and others

### LX1203 (c, left)

Context: Falcon's PixelTypes table (https://pixelcontroller.com/store/PixelTypes.html, evidence `_context/falcon-PixelTypes.html`) lists 'LX1203' among the alternatives of its WS2811 type (with INK1002, INK1003, LB1908, ...); `falcon-f48` quotes "String types: WS2811/WS2812, TM1803/TM1804/TM1809/TM1812, SM16715, INK1003, LX1203". That is compatibility, not identity, so no alias.
Searched (nothing naming a maker or a document):

- WebSearch `"LX1203" LED driver IC datasheet pixel 3-channel OR "LX1203" 规格书 LED 驱动` (only Microsemi LX-series parts, unrelated)
- WebSearch `"LX1203" pixel IC WS2811 INK1003 12V pixels chip manufacturer`
- WebSearch `"LX1203" 三通道 LED 恒流驱动 单线 归零码 芯片 灵芯 OR 联芯 OR 龙芯 规格书`
- WebSearch `"LX1203" LED pixel string "LX1203" chip SOP8 falcon OR sandevices OR "pixel controller"`
- https://auschristmaslighting.com/wiki/LX1203 (404), https://auschristmaslighting.com/wiki/RGB-Pixel-IC-Types-and-compatibility (no mention)
- https://www.advateklighting.com/pixel-protocols/lx1203 (404), https://www.enttec.com/pixel-protocols/LX1203 (404)
- https://www.lcsc.com/search?q=LX1203 (JS page, no hit in HTML), alldatasheet (Cloudflare challenge), datasheet4u search (no result), LEDYi / Superlighting guessed PDF paths (404)

### HC1816 (c, left)

Only source: Advatek https://www.advateklighting.com/pixel-protocols/hc1816 (evidence `hc1816/advatek-hc1816.txt`): "This pixel protocol provides RGB control with 4kHz PWM rate. The control circuit and LEDs are integrated in a 2018 SMD package"; table: data-only, 8 bits, "SMD5050 with integrated LEDs" (contradicts the 2018 in the text), input 5V, output pixel voltage 5-9V, 4000Hz, 800kbps, no redundant line. No maker named. All four references are PixLite Mk3 controllers (Advatek's own list). So it would be a `pixels/` entry (packaged LED), but there is no maker document.
Searched:

- WebSearch `"HC1816" LED 2018 SMD RGB integrated IC pixel datasheet 4kHz`
- WebSearch `"HC1816" 灯珠 OR 幻彩 OR 内置IC 2018 OR 2020 规格书 LED` (closest: TCWIN TX1816ZLN-F01, a different part number; not used)
- WebSearch `"HC1816" addressable LED strip OR COB "HC1816" IC pixel`
- WebSearch `HC1816 内置IC 灯珠 2018 RGB 幻彩 5V-9V 4KHz 规格书 "HC1816"`
- https://www.enttec.com/pixel-protocols/HC1816 (404); LEDYi guessed PDF path (404); LEDYi datasheet hub lists HC2912C but no HC1816
- Lead not followed up: ENTTEC has a "TX1818" page and TCWIN (天成照明) makes TX18xx LEDs with 4 kHz PWM in 2020 packages; whether "HC1816" relates to that family is unknown.

### GS8207 (c, left)

Only reference: MADRIX NEBULA's list ("... GS8206, GS8207, GS8208 ...", https://www.madrix.com/products/nebula, re-read 2026-12-11). By position it is presumably a Genesis Systech part between the GS8206 and GS8208, but nothing I found says what it is, so no alias and no entry.
Searched:

- Maker site, current product table (`/data/catalog-serial-8f62b9d29619ada0.json`): GS8206, GS8319, GS8303D, GS8304/S/D, GS8306D, GS8312/D. No GS8207.
- Maker site, Wayback 2019 (`https://web.archive.org/web/20190723102944/http://genesis-systech.com/page132?product_id=11` and product_id 4, 5, 6): GS8205, GS8206, GS8208, GS8210. No GS8207.
- Maker site, Wayback 2022 (`https://web.archive.org/web/20220129043646/http://genesis-systech.com/page259`: GS8205, GS8202; `.../web/20220129040326/http://genesis-systech.com/page258`: GS8012, GS8208C, GS8308). No GS8207. Evidence `gs8207/`.
- WebSearch `"GS8207" LED driver IC OR pixel OR 灯饰驱动 OR 君略 OR datasheet`
- WebSearch `"GS8207" 君略 OR genesis-systech OR "归零码" OR "断点续传" LED 驱动芯片` (only GS8206 / GS8208 documents)
- https://www.advateklighting.com/pixel-protocols/gs8207 (404), https://www.enttec.com/pixel-protocols/GS8207 (404)
- Guessed PDF paths: LEDYi `/wp-content/uploads/2025/02/GS8207-datasheet.pdf` (404), Superlighting `/PDF/SPEC/GS8207%20Datasheet.pdf` (404)
- Wayback CDX listing of genesis-systech.com would be the next step; the CDX endpoint returned 503 / timed out every time in this pass.

### GS1903 (c, left)

Only reference: FastLED (`supported_ics`). FastLED has a `GS1903Controller` (src/chipsets.h) on `TIMING_GS1903`; src/fl/chipsets/led_timing.h says "GS1903 RGB controller @ 800 kHz (12 V) ... TH0=300ns, TH1=900ns, TL0=900ns, TL1=300ns, TRST>40us ... Same bit timing as the SM16703, but the GS1903 datasheet specifies a +-50ns tolerance" and points at issue 739.
What exists: https://github.com/FastLED/FastLED/issues/739 (2019) has a screenshot of one page of a Chinese datasheet (evidence `gs1903/issue739-gs1903_datasheet.png`: "时序波形图 ... T0H 0.3us +-50ns, T1H 0.9us, T0L 0.9us, T1L 0.3us, Treset 40us"). The crop shows no maker name, no part number and no URL, and the full document is not linked. That is not enough for an entry (no maker, no channel count, no electrical values) and it does not say the part is another existing entry, so nothing was written. "Same timing as the SM16703" is FastLED's remark about timing, not an identity statement.
Searched:

- FastLED `src/chipsets.h`, `src/fl/chipsets/led_timing.h` (evidence `gs1903/fastled-led_timing.h`), issue 739 + all comments (evidence `gs1903/fastled-issue-739*.json`)
- Maker Forums 2017 thread (evidence `gs1903/makerforums-gs1903.txt`): "GS1903 Works much like any other 1903 ... BGR is the order". No maker.
- WebSearch `"GS1903" LED pixel chip FastLED OR "GS1903" datasheet OR 规格书`
- WebSearch `"GS1903" 三通道 LED 驱动 IC 规格书 OR 数据手册 OR "GS1903B" 恒流`
- WebSearch `"GS1903" 12V LED strip IC "0.3us" OR "T0H" OR "三通道" OR "恒流" datasheet maker` (only retailer listings: "IC Type: GS1903 (same with ws2811)")
- https://www.advateklighting.com/pixel-protocols/gs1903 (404), https://www.enttec.com/pixel-protocols/GS1903 (404)
- Guessed PDF paths: LEDYi `/wp-content/uploads/2025/02/GS1903-datasheet.pdf` (404), Superlighting `/PDF/SPEC/GS1903%20Datasheet.pdf` (404)
- Not a Genesis Systech part as far as their three site generations show (no GS19xx anywhere).

## LPD

Common to all five part names (first pass, files under `evidence/lpd6803-family/_search/`): Advatek `https://www.advateklighting.com/pixel-protocols/<name>` (all 404, re-checked 2026-12-11), datasheet4u search (`ds4u-*.html`: no hit for SC6803, LPD6813, LPD8809; D707/D708 return only unrelated AD707/BD707/MD708 parts), LCSC search API (`lcsc-*.json`, 404 / empty), szlcsc search (`szlcsc-*.html`, anti-bot page). Second pass: alldatasheet `view.jsp?Searchword=<name>` (Cloudflare challenge, unusable).

- **SC6803**: WebSearch `"SC6803" LED pixel driver IC datasheet`; `"SC6803" 全彩 LED 驱动 芯片 OR IC 灯光` (only SK6803 / SM6803 / LPD6803 hits); `"SC6803" pixel LED strip OR chipset OR "LPD6803" compatible` (nothing). Read the referrers: SpiNode Manual Appendix A 'Supported SPI Chipsets' lists 'SC6803' as a clocked protocol (frequency 'Default') and has no LPD6803 row, so it may be Visual Productions' name for the LPD6803 protocol, but nothing says so; the deskontroller LITE V3 manual lists SC6803 and LPD6803 as separate names in one alphabetical table with no grouping.
- **D707 / D708**: WebSearch `"D707" OR "D708" DMS Microelectronics LED driver IC D705 全彩 驱动`; `"D705" "D707" "D708" LED pixel chip`; `DMS微电子 "D707" OR "D708" 恒流 LED 驱动 级联 芯片 P9813 D705` (nothing relevant). Wayback CDX `leds.ru/pdf/D7*` (the host of the D705 datasheet): only D705.pdf and D705_en.pdf. No DMS maker site is known to the database (p9813 / d705 cite third-party hosts). Only referrer: deskontrol lists (alphabetical, no grouping). The DMS-sibling idea is unconfirmed.
- **LPD6813**: WebSearch `"LPD6813" LED driver IC`; `"LPD6813" OR "LPD-6813" 芯片 数据手册 OR datasheet OR pixel` (nothing). led2000.com download centre (Wayback 2013-10-01) lists LPD1886, LPD1882, LPD1889, LPD6812, LPD6803, LPD880X manuals, no LPD6813. Downloaded the maker's LPD6812 manual (`evidence/lpd6803-family/lpd6812/led2000-LPD6812.pdf`, from https://web.archive.org/web/20131001121641id_/http://led2000.com/UploadFiles/2012225133132165.rar): 'LPD6812 是十二通道LED 驱动控制专用电路', single-wire 1.25MHz, 1024 levels, DIP16/SOP16; it never mentions LPD6813. Only referrer: deskontrol lists.
- **LPD8809**: WebSearch `"LPD8809" LED driver IC datasheet`; `"LPD8809" 芯片 OR 灯条 OR 幻彩 OR 驱动`; `"LPD8809" pixel strip OR module OR controller "LPD8806"` (only Adafruit's LPD8806 library README: 'LPD8803/LPD8809 will probably work too'). Downloaded the maker's 'LPD880X数据应用手册' (`evidence/lpd6803-family/lpd880x/led2000-LPD880X-manual.pdf`): header '高性能灯光驱动芯片 LPD-8803/8806', footer 'Application Note of LPD-880X Products'; it covers LPD8803 (3 outputs) and LPD8806 (6 outputs) and never mentions LPD8809. Controller makers: SanDevices E682 manual row 'LPD8806 | LPD8809'; Falcon LPD8806 type `a: ['LPD8803', 'LPD8806', 'LPD8809', 'UCS8812']`; T-1000S manual 'LPD8806,LPD8809 -> T-1000-8806'. That is compatibility, not identity, so no alias.
- **Bare numbers 1101 / 6909 / 6912** (only referrer `database/controllers/t1000s.yaml`, source https://www.nikom.biz/pdf/A404013.pdf, saved in `evidence/lpd6803-family/bare-numbers/`): the chip table row reads 'LPD6803,D705,1101,6909, 6912 | T-1000-6803 | 2048 pixels'; a later row reads 'UCS6909，UCS6912，UCS7009，UCS5903 | T-1000-UCS-32 | 2048 pixels'. WebSearch `T-1000S controller manual "LPD1101" "D705" "UCS6909" "UCS6912" "T-1000-6803" OR "LPD6803"`: every copy of the manual (nikom, manualshive, scribd) writes the bare numbers; none spells LPD1101. Left all three. Orchestrator option: '6909' and '6912' can only be the UCS6909 / UCS6912 that the same document names two rows later (both are 5-bit, 32-gray chips, which fits both the '6803' and the 'UCS-32' mode), and ucs6909.yaml's technical_notes already reads the manual that way; aliasing '6909' -> pixel-ics/ucs6909 and '6912' -> pixel-ics/ucs6912 would follow the '16703' precedent (commit ac3a9ed3). I did not do it because the two rows are different software modes and the document never equates them. '1101' has no in-document expansion at all (only other makers' lists, SanDevices and Falcon, pair LPD1101 with LPD6803 / D705 / UCS6909 / UCS6912). Note t1000s.yaml already lists UCS6909 and UCS6912 separately, so '6909' / '6912' are near-duplicates there.
- **LPD880x** (referrers e6804, scenex-pp4): wildcard, left. For the record it is the maker's own family label: the ColorWay manual for LPD8803/LPD8806 is titled 'LPD880X数据应用手册' on led2000.com and footed 'Application Note of LPD-880X Products'.

## Titan Micro

### TM1825, TM1826 (c) — named only by the four Deskontroller LITE entries (deskontrol.net 'LED types supported')

- Titan's current site search `https://www.titanmec.com/search?keywords=TM1825&uri=product` and `...=TM1826...`: no product
  (same search returns TM1815A/TM1815B for TM1815 and TM1925D for TM1925). Saved: evidence/titan/tm1825/titan*search*\*.html.
- Titan's current series lists (single-line p/1-2, double-line, meteor lights, 512 series): no TM1825 / TM1826 (TM182x = TM1824 only).
- Titan's archived product tables (Wayback 2015-2022 `product/lists/typeid/*`, `product/viewlist/typeid/*`, saved in
  evidence/titan/wb/): the TM182x numbers present are TM1827, TM1828 and TM1829; no TM1825 / TM1826 (TM1824 appears only on
  the current site).
- Wayback CDX `titanmec.com*` filtered on `tm1825` / `tm1826`: `[]`.
- Lumikit's Titan datasheet directory (https://www.lumikit.com.br/firmware/hslc-tm/datasheets/): no TM1825 / TM1826.
- WebSearch: `"TM1825" OR "TM1826" LED driver IC 天微 Titan Micro datasheet`; `"TM1826" "TM1825" "TM1925" "TM1926" LED types supported`;
  `TM1825 天微 LED 恒流驱动 规格书`; `"TM1826" LED pixel controller "TM1825" Deskontroller OR "Art-Net" OR "SPI"`: no hit for either number.
- https://www.lcsc.com/search?q=TM1825 / TM1826: JS shell only, no data; https://so.szlcsc.com/global.html?k=... HTTP 203 empty;
  https://datasheet4u.com/share_search.php?sWord=TM1825 / TM1826: no result rows; alldatasheet search: HTTP 403.
- Advatek / Enttec pixel-protocol pages tm1825, tm1826: 404.
- Guess, NOT acted on: Deskontrol's list reads '... TM1812, TM1814, TM1825, TM1826, TM1829 ...' next to TM1925 / TM1926, so these may be
  typos or a list padded by pattern. No source says so.

### TM1814A (c) — named by Kulp k16a-b / k64d-b / k128d-b (inherited from FPP)

- FPP 10.4 `www/co-pixelStrings.php` and `src/channeloutput/PixelString.cpp` (saved in evidence/titan/tm1814a/fpp/):
  `protocolNeedsTM1814Preamble: return protocol == "tm1814" || protocol == "tm1814a";` — FPP drives both identically.
  xLights `src-core/models/Pixels.cpp` line 156 groups `{ "tm1814", "tm1814a" }`. That is protocol grouping by software,
  not a maker statement of identity, so no alias was added.
- Titan's current site search `https://www.titanmec.com/search?keywords=TM1814A&uri=product`: nothing. Titan's lists (current and
  Wayback 2015-2022) have TM1814 and TM1814B only. Wayback CDX `titanmec.com*` filter `tm1814a`: `[]`.
- Lumikit directory: TM1814_V1.1.pdf, TM1814B_V1.2.pdf only.
- WebSearch `"TM1814A" Titan Micro 天微 4通道 LED 恒流驱动 datasheet` and `"TM1814A" pixel OR chip OR IC OR 芯片 -TM1814B`: no
  TM1814A document or listing (LCSC/JLCPCB carry TM1814 C62614, TM1814 (TA2105B) C20622183, TM1814B C21882349).
- If the orchestrator wants the link anyway: the only supportable statement is 'xLights and FPP treat TM1814A as TM1814'
  (a `compatible`-style fact), which the brief says is not an alias.
- Side note: Titan's TM1814B V1.2 datasheet says '采用归一码' (idle-high) and 800KHz, while Titan's 2019 table row says 归0
  for TM1814B; the current list says 归1. Not investigated further (TM1814B is not a requested name).

### TM1834 (c, needs a decision) — named only by `controllers/spinode` (Visual Productions SpiNode manual)

- Maker documents exist: Titan product page (meteor lights series, table row 'TM1834 | 内控 | 6')
  https://www.titanmec.com/product/led-decorative-driver-chip/meteor-lights-christmas-lights/20220825215.html ; datasheet
  TM1834 V1.3 at LCSC C5174546 (https://datasheet.lcsc.com/datasheet/pdf/994b2563bd8df4952012fe06489c2261.pdf, saved
  evidence/titan/tm1834/); Wayback has Titan's own TM1834_V1.3 download (2023-06-06 capture listed in cdx_download.json).
- What it is: 'TM1834 是固定花样 6 通道LED流星雨显示效果驱动IC。本产品内部自带振荡器，PWM输出进行灰度渐变。上电复位后，输出PWM波形，
  进行 6 通道的LED依次循环控制，实现流星、水滴效果'. Pins: GND, VDD, OUT0-OUT5 only. There is no data input or output.
- So a `pixel-ics/tm1834` entry would be a non-addressable effect chip (no `data.*` at all), and SpiNode's 'TM1834' link
  would point at a part an SPI pixel controller cannot drive. I did not create it. SpiNode's list reads
  '... TM1804, TM1809, TM1812, TM1824, TM1834, TM1903 ...': most likely a slip for TM1934 or TM1814, but no source says so.
- Options for the orchestrator: (1) leave unresolved (what I did); (2) fix nothing here and query the SpiNode manual;
  (3) add the meteor chip anyway (documents above are sufficient for creator, 6 channels, SOP-8, VDD 2.8-5.5 V,
  output PWM 170-190 Hz), accepting the misleading link.

## WorldSemi

### WS2852 -> (c) left unchanged

Referrers: `controllers/digidot-c4-extended-8`, `digidot-c4-live-12` (DiGidot Performance Guide IC overview), `drive-libraries/fastled` (`class WS2852 : public WS2812Controller800Khz`, FastLED.h at 1802185, saved `_referrers/FastLED-180218-FastLED.h` l.443-446: FastLED drives it as a plain WS2812), `drive-libraries/esphome` (via FastLED).
Searched / tried (evidence in `evidence/worldsemi/ws2852/`):

1. world-semi.com live catalog JS (`_site/products.js`, `groupProducts.js`, `datasheet-availability.js`): no WS2852, no WS285x at all.
2. Wayback CDX of world-semi.com (all 1569 captures, `_site/cdx-all.txt`): only hit is a site search someone ran, `http://www.world-semi.com:80/products/search/WS2852` (20171228133132), which returned the product menu and no result (`wayback-search-WS2852.html`). Product pages exist for WS2850 / WS2850B / WS2851 only.
3. WebSearch `"WS2852" Worldsemi LED datasheet ...`, `"WS2852" LED 5050 world-semi OR worldsemi OR 华彩威`, `"WS2852" FastLED chipset`: nothing but FastLED's class docs.
4. WebSearch `WS2852 规格书 OR 灯珠 OR datasheet "WS2852" RGB 内置IC` and `"WS2812B-Mini(WS2852)" ...`: surfaced TME: `https://www.tme.eu/Document/57396dfe2455a662ea6a0228387db776/WS2852-dte.pdf` ("WS2852 Intelligent external control LED Integrated light source"; the search summary says the PDF describes "WS2812B-Mini(WS2852)", control circuit + RGB chip in a 3535 package) and `https://www.tme.com/us/en-us/details/ws2852/smd-colour-leds/worldsemi/`.
5. That PDF: curl (plain and with browser headers, tme.eu and tme.com) -> 403 "Security Verification | TME"; WebFetch -> 403; Wayback availability API -> no snapshot of the PDF on either domain.
6. Wayback snapshot of the TME product page DOES exist and was read: https://web.archive.org/web/20210124102847/https://www.tme.eu/en/details/ws2852/smd-colour-leds/worldsemi/ ->
   "WS2852 WORLDSEMI - LED | SMD; 3535,PLCC4; RGB; 3.5x3.5mm; 3.5÷5.3V; Lens: transparent"; "Manufacturer part number: WS2852"; "Manufacturer: WORLDSEMI"; "LEDs' features: programmable"; "No. of colours 16.7M"; "Operating temperature -25...80°C"; "Operating voltage 3.5...5.3V"; "Product withdrawn from sale. Check alternative products: WS2812B-MINI".
7. Other hosts: xonelec.com/mpn/worldsemi/ws2852 (Cloudflare 403), alldatasheet (403), mikrocontroller.net WS2812B-MINI.pdf (403), Normand's WS2812B-Mini V1.0 copy and the Hackaday-hosted LCSC C114583 sheet (both read; no "2852" in either), Advatek /pixel-protocols/ws2852 (404; /ws2851 exists).
   Why left: a distributor spec table alone is not enough for a new entry, and nothing I could actually read says WS2852 IS the WS2812B-Mini ("alternative product" is not identity).
   What would settle it: open the TME PDF in a normal browser. If its header really reads "WS2812B-Mini(WS2852)", then add to `pixels/ws2812` a variant `{name: WS2852, differences: "WorldSemi's 3535 WS2812B-Mini under its other part number"}` (or an alias) with that quote, plus the Wayback TME page above as the second source. It is NOT a sibling of the 12V 8-pin `pixels/ws2851` as the number suggests (TME: 3535 PLCC4, 3.5-5.3V).

### WS (×2), WS28xx / ws28xx, NeoPixels

- Generic / wildcard names, not parts; nothing searched, nothing changed (see table).
