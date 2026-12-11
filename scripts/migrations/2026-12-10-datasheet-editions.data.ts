/**
 * The audit behind 2026-12-10-datasheet-editions.ts: which `datasheet.sources`
 * links turned out to be other documents, per entry. Each was opened and
 * compared with the entry's `datasheet.url` (hash, then title page).
 */

const LEDYI = 'https://media.ledyi.com';
const LEDYI_OLD = 'https://www.ledyilighting.com/wp-content/uploads/2025/02';
const SUPERLIGHTING = 'https://www.superlightingled.com/PDF';

/** `<category>/<id>` → the links that move from `sources` to `editions`. */
export const MOVES: Record<string, string[]> = {
  // Titan Micro published these six in Chinese only; the English copies are
  // strip makers' translations, some of an earlier revision
  'pixel-ics/tm1803': [
    `${LEDYI}/tm1803-datasheet_1b245d169446ce40cd2040738412bfc19511917f20c4d9c8a77c679cfab57aad.pdf`,
    `${LEDYI_OLD}/TM1803-datasheet.pdf`,
  ],
  'pixel-ics/tm1809': [
    `${LEDYI}/tm1809-datasheet_f3014d562e6c15bbfb9fbe63d2e00fab9ebc2d95b20ad5aab5e3d946628b1d2d.pdf`,
    `${LEDYI_OLD}/TM1809-datasheet.pdf`,
  ],
  'pixel-ics/tm1812': [
    `${LEDYI}/tm1812-datasheet_6ef0c9a77a3a4c46a743ccc71fea5742267b75eb1a8bb3ddd20854bc6f5df778.pdf`,
    // Chinese V1.4; the primary is V1.6
    'https://web.archive.org/web/20150805133644id_/http://www.titanmec.com:80/index.php/en/product/download/id/231.html',
    `${LEDYI_OLD}/TM1812-datasheet.pdf`,
  ],
  'pixel-ics/tm1814': [
    `${SUPERLIGHTING}/TM1814-TitanMicro.pdf`,
    `${LEDYI}/tm1814-datasheet_a8ad5099affe04e7811eee2d501bcf080e4ec31da314d2e45d6239c601585b72.pdf`,
    `${LEDYI_OLD}/TM1814-datasheet.pdf`,
  ],
  'pixel-ics/tm1914': [
    `${SUPERLIGHTING}/SPEC/TM1914-Datasheet.pdf`,
    `${LEDYI}/tm1914-datasheet_f53245ad945ae995c5711ffc5932c07ab88babf15d0e6f1a5859cfa9bc8c20e2.pdf`,
    // Chinese V1.0; the primary is V1.2
    'https://www.lumikit.com.br/firmware/hslc-tm/datasheets/TM1914-TitanMicro.pdf',
  ],
  'pixel-ics/tm1934': [
    `${LEDYI}/tm1934-datasheet_d2e29278d772af174e8a9b25dba5c712669a8c86abf6f7c94af1c2e27edf8ff5.pdf`,
    `${LEDYI_OLD}/TM1934-datasheet.pdf`,
  ],
  // The original WorldSemi sheet (400 Hz PWM, 12 V outputs); the primary is
  // the current V1.52
  'pixel-ics/ws2811': ['https://cdn-shop.adafruit.com/datasheets/WS2811.pdf'],

  // The rest of the audit, in file order
  // The June 2022 catalogue; Hirose has revised it since
  'connectors/df62w': ['https://cdn.components.ru/media/PDF/8050245.pdf'],
  // Rev 10; the primary is Rev 13
  'connectors/eventcon': [
    'https://www.techni-lux.com/files/documents/Ehrgeiz_eventCON_DB_E_Rev10-1.pdf',
  ],
  // Rev E1 (2008) of the product specification
  'connectors/mini-fit-jr': ['https://www.farnell.com/datasheets/328793.pdf'],
  // The 2015 V1.0 manual and the English manual
  'controllers/led-player-m': [
    'https://media.elv.com/file/121060_led_player_um.pdf',
    'https://www.led-genial.de/mediafiles//Sonstiges/ENG_LED_Player_M.pdf',
  ],
  // The datasheet for firmware version 1
  'controllers/nled-pixel-controller-electron': [
    'https://www.nledshop.com/downloads/datasheets/nled-pixel-controller-electron-v1c.pdf',
  ],
  // An older revision with different universe counts
  'controllers/spi-matrix': [
    'https://www.ledstripstudio.com/download/tech-specs/SPI_MATRIX_tech.specs.pdf',
  ],
  // The legacy Rev C System Reference Manual
  'microboards/beaglebone-black': [
    'https://raw.githubusercontent.com/beagleboard/beaglebone-black/master/docs/OLD_BBB_SRM.pdf',
  ],
  // Version B (2018); the primary is Version L (2023)
  'microboards/nrf-52840-feather': [
    'https://cdn-learn.adafruit.com/assets/assets/000/068/544/original/Raytac_MDBT50Q.pdf',
  ],
  // Revision 7593L (2012); the PJRC copy is 7593K (2009)
  'microboards/teensy-plus-plus-2-0': [
    'https://ww1.microchip.com/downloads/en/DeviceDoc/doc7593.pdf',
  ],
  // Version 1.1 on its title page; the primary is Version 1.3
  'microboards/wt32-eth01': [
    'https://web.archive.org/web/20211019172238id_/http://www.wireless-tag.com/wp-content/uploads/2020/08/WT32-ETH01%E8%A7%84%E6%A0%BC%E4%B9%A6V1.2EN%EF%BC%88%E8%8B%B1%E6%96%87%EF%BC%89.pdf',
    'http://www.wireless-tag.com/wp-content/uploads/2020/08/WT32-ETH01%E8%A7%84%E6%A0%BC%E4%B9%A6V1.2EN%EF%BC%88%E8%8B%B1%E6%96%87%EF%BC%89.pdf',
  ],
  // Version A.003; the primary is A.004
  'pixel-ics/dm412': [
    'https://web.archive.org/web/20250602135647id_/http://www.siti.com.tw/product/spec/LED/SP-DM412-A.003.pdf',
    'https://datasheet4u.com/pdf/664190/DM412.pdf',
  ],
  // Prints V0.1 (2017-07-14); the primary prints no version
  'pixel-ics/gs8208': ['https://www.artleds.com/images/Specs/gs8208-datasheet.pdf'],
  // Preliminary V1.00 (2011); the primary is VB.01 (2016)
  'pixel-ics/mbi6023': [
    'https://www.neumueller.com/datenblatt/macroblock/MBI6023%20Datenblatt%20-%20Datasheet.pdf',
  ],
  // Preliminary V2.00 (2011); the primary is VB.00 (2016)
  'pixel-ics/mbi6024': [
    'https://www.neumueller.com/datenblatt/macroblock/MBI6024%20Datenblatt%20-%20Datasheet.pdf',
  ],
  // Version 1.0; the primary is 3.0
  'pixel-ics/my9221': ['https://files.seeedstudio.com/wiki/Grove-LED_Bar/res/MY9221_DS_1.0.pdf'],
  // Rev 01 (2016); the primary is Rev 03 (2018)
  'pixel-ics/sk6805': ['https://cdn-shop.adafruit.com/product-files/3484/3484_Datasheet.pdf'],
  // Rev 01
  'pixel-ics/sk6812-5050': [
    'https://cdn-shop.adafruit.com/product-files/1138/SK6812+LED+datasheet+.pdf',
  ],
  // Chinese edition
  'pixel-ics/sm16703': ['https://www.chinaasic.com/websiteManage/product/20201228150516065.pdf'],
  // The full datasheet, the Chinese brief and an older sheet
  'pixel-ics/sm16704': [
    'https://www.ledyilighting.com/wp-content/uploads/2025/02/SM16704PB-datasheet.pdf',
    'https://www.chinaasic.com/websiteManage/product/20201228161625065.pdf',
    'https://www.superlightingled.com/PDF/sm16704-datasheet-en.pdf',
  ],
  // Chinese edition
  'pixel-ics/sm16705pd': ['https://www.chinaasic.com/websiteManage/product/202504020942262564.pdf'],
  // Chinese edition
  'pixel-ics/sm16712': ['https://www.chinaasic.com/websiteManage/product/20201228162914065.pdf'],
  // Chinese brief, and the brief for the SOT23-8 variant
  'pixel-ics/sm16714': [
    'https://www.chinaasic.com/websiteManage/product/202504021552382564.pdf',
    'https://www.chinaasic.com/websiteManage/product/202504021623312564.pdf',
  ],
  // Chinese briefs
  'pixel-ics/sm16803': [
    'https://www.chinaasic.com/websiteManage/product/20201228162956065.pdf',
    'https://www.chinaasic.com/websiteManage/product/202503271124042564.pdf',
  ],
  // The full datasheet, the Chinese brief and the ESOP8 variant
  'pixel-ics/sm16804': [
    'http://www.jad-leds.com/web/userfiles/download/SM16804PB-Datasheet.pdf',
    'https://www.chinaasic.com/websiteManage/product/20201228163028065.pdf',
    'https://www.chinaasic.com/websiteManage/product/20230523114051341.pdf',
  ],
  // Chinese edition, an earlier version
  'pixel-ics/sm16823e': ['https://www.chinaasic.com/websiteManage/product/20201228163129065.pdf'],
  // Chinese edition
  'pixel-ics/sm16824e': ['https://www.chinaasic.com/websiteManage/product/20201228163204065.pdf'],
  // The full datasheet and the Chinese brief
  'pixel-ics/sm16825e': [
    'https://www.lcsc.com/datasheet/C54300420.pdf',
    'https://www.chinaasic.com/websiteManage/product/202504011628332564.pdf',
  ],
  // Chinese brief, and the brief for the SM8606SC
  'pixel-ics/sm8606s': [
    'https://www.chinaasic.com/websiteManage/product/202504251340512564.pdf',
    'https://www.chinaasic.com/websiteManage/product/20260527142127345.pdf',
  ],
  // Chinese V2.0; the primary is the English V2.2
  'pixel-ics/tls3001': [
    'https://raw.githubusercontent.com/TimGremalm/TLS3001_LED_ESP32/de664475644a003fdabe154c10d4f84a5c1fe32a/datasheets/TLS3001_datasheet_V2.0_chinese.pdf',
  ],
  // An older English translation
  'pixel-ics/tm1804': [
    'https://media.ledyi.com/tm1804-datasheet_58c656eae88e684e5fc0bb39b47ea8668c1825a43072c464a3a19284676787f4.pdf',
  ],
  // Chinese V1.2 by our note; the primary is V1.1
  'pixel-ics/tm1824': ['https://www.lcsc.com/datasheet/C19192204.pdf'],
  // Chinese V1.3 (by our note) and V1.0; the primary is the English V1.2
  'pixel-ics/tm1903': [
    'https://www.lcsc.com/datasheet/C5352786.pdf',
    'https://www.lumikit.com.br/firmware/hslc-tm/datasheets/TM1903_V1.0.pdf',
  ],
  // An older specification, and another translation
  'pixel-ics/ucs2904': [
    'https://www.ledyilighting.com/wp-content/uploads/2022/02/UCS2904-Specification_English.pdf',
    'https://www.gree-leds.com/web/userfiles/download/UCS2904BGreeledEnglish.pdf',
  ],
  // Preliminary V0.3 (2008)
  'pixel-ics/ws2801': ['https://cdn-shop.adafruit.com/datasheets/WS2801.pdf'],
  // V0.3; the primary is V1.3
  'pixel-ics/ws2805': ['https://www.superlightingled.com/PDF/WS2805-IC-Specification.pdf'],
  // Chinese editions; the primary is the English V1.1
  'pixel-ics/ws2808': [
    'https://www.world-semi.com/downloads/datasheets/zh-CN/ws2808-1.2.pdf',
    'https://www.lcsc.com/datasheet/C22371539.pdf',
    'https://atta.szlcsc.com/upload/public/pdf/source/20251204/DA4CE1D18ACFD372B14BFCC64B6F5187.pdf',
  ],
  // The earlier upload, whose figures differ
  'pixel-ics/ws2821': [
    'https://web.archive.org/web/20140801084401id_/http://www.world-semi.com:80/uploads/soft/140305/1-140305102109.pdf',
    'https://www.acdcshop.gr/content/WS2821.pdf',
  ],
  // iPixel's APA102C sheet
  'pixels/apa102': ['https://cdn-shop.adafruit.com/datasheets/APA102.pdf'],
  // iPixel's APA102C sheet
  'pixels/apa102c': ['https://cdn-shop.adafruit.com/datasheets/APA102.pdf'],
  // Newstar's NS107S specification
  'pixels/hd107s': [
    'https://web.archive.org/web/20220216171258id_/http://www.newstar-ledstrip.com/product/20190710114547839.pdf',
  ],
  // Newstar's NS108 specification
  'pixels/hd108': [
    'https://web.archive.org/web/20230131080044id_/http://newstar-ledstrip.com/product/20220705164520116.pdf',
    'https://voron.ua/files/pdf/led/NS108_5050.pdf',
  ],
  // Rev 01 (2018), and the Chinese edition
  'pixels/lc8812': [
    'https://www.szledcolor.com/download/LC8812%20LED.pdf',
    'https://www.szledcolor.com/Public/editor/attached/file/20240226/LC8812.pdf',
  ],
  // Rev 01 (2016); the primary is Rev 03 (2018)
  'pixels/sk6805': ['https://cdn-shop.adafruit.com/product-files/3484/3484_Datasheet.pdf'],
  // Rev 02
  'pixels/sk6812': ['https://www.pololu.com/file/0J1233/sk6812_datasheet.pdf'],
  // Rev 01 (2015)
  'pixels/sk6812-rgbw': [
    'https://cdn-shop.adafruit.com/product-files/2757/p2757_SK6812RGBW_REV01.pdf',
  ],
  // Rev 01 (2015), and a Chinese sheet by our note
  'pixels/sk6812-wwa': [
    'https://cdn-shop.adafruit.com/product-files/6509/P6509+SK6812WWA+LED+datasheet.pdf',
    'https://www.lcsc.com/datasheet/C7423112.pdf',
  ],
  // Newstar's own specification
  'pixels/sk6822': [
    'https://web.archive.org/web/20210226221632id_/http://newstar-ledstrip.com/product/20180411113844377.pdf',
  ],
  // Rev 01 (2016)
  'pixels/sk9822': ['https://www.pololu.com/file/0J1234/sk9822_datasheet.pdf'],
  // The sheets for the other sizes
  'pixels/smart-pxl': [
    'https://cdn.enttec.com/pdf/assets/73050/73050_SMART_PXL_60_DOT_24V_DATASHEET.pdf',
    'https://cdn.enttec.com/pdf/assets/73050/73050_SMART_PXL_60_DOT_48V_DATASHEET.pdf',
    'https://cdn.enttec.com/pdf/assets/73030/73030_SMART_PXL_100x25_DATASHEET.pdf',
    'https://cdn.enttec.com/pdf/assets/73010/73010_SMART_PXL_40_DOT_DATASHEET.pdf',
  ],
  // The sheet for the 3535 package
  'pixels/tx1818': [
    'https://datasheet.lcsc.com/datasheet/pdf/ccf6c4ce438971261bcd22da2dbd0270.pdf',
  ],
  // The original 6-pin WS2812 sheet
  'pixels/ws2812': ['https://cdn-shop.adafruit.com/datasheets/WS2812.pdf'],
  // The original 2016 sheet
  'pixels/ws2813': [
    'https://www.normandled.com/upload/201605/WS2813%20LED%20Datasheet.pdf',
    'https://web.archive.org/web/20220216172054id_/http://newstar-ledstrip.com/product/20171208112004735.pdf',
  ],
  // The original 2018 sheet
  'pixels/ws2815': [
    'https://www.normandled.com/upload/201808/WS2815%20LED%20Datasheet.pdf',
    'https://web.archive.org/web/20210226215913id_/http://www.newstar-ledstrip.com/product/20180125101420006.pdf',
  ],
  // Chinese V0.1; the primary is the English V1.0
  'pixels/ws2815-rgbw': [
    'https://datasheet.lcsc.com/datasheet/pdf/49a37bdac5d2d8ee03c993e3239b63f2.pdf',
  ],
  // The sheet for the 2020 package
  'pixels/ws2816': [
    'https://www.world-semi.com/web/userfiles/productfile/WS2816B_2020_EN_V1.0.pdf',
    'https://datasheet.lcsc.com/datasheet/pdf/d13b7b1c4e768be6f2e6240e4c475b91.pdf',
  ],

  // Entries added while the audit ran
  // English V1.0 translations; the primary is the Chinese V1.1
  'pixel-ics/fw1935': [
    'https://www.superlightingled.com/PDF/SPEC/FW1935-Datasheet.pdf',
    'https://suntechlite.com/wp-content/uploads/2023/11/FW1935-specification-sheet-download.pdf',
  ],
  // A text-only edition under another company's name
  'pixel-ics/lpd1882': ['https://datasheet4u.com/pdf/905215/LPD1882.pdf'],
};

/**
 * `<category>/<id>` → the links in `sources` that are not datasheets at all
 * (a manual or protocol note beside the spec sheet). They move to
 * `other_links`.
 */
export const MANUALS: Record<string, string[]> = {
  // The hardware manual
  'controllers/led-ethernet-controller-3': [
    'https://www.ledstripstudio.com/download/LEC3HardwareManual.pdf',
  ],
  // The user manual
  // The control protocol write-up posted beside the datasheet
  'pixel-ics/sj1221': [
    'https://github.com/FastLED/FastLED/files/1865669/SJ1221.control.protocol.pdf',
  ],
  'controllers/pixelator': [
    'https://cdn.enttec.com/pdf/assets/70060/70060_PIXELATOR_REV_C_USER_MANUAL.pdf',
  ],
};

/**
 * Entries whose `sources` were opened and are what the field says: the same
 * file on another host (same bytes, or the same pages re-saved). A few links
 * could not be opened (viewer pages, hosts that refuse scripts) and stay on
 * the word of their note.
 */
const SAME_FILE = [
  'pixel-ics/lpd1101',
  'pixel-ics/tm1815a',
  'pixel-ics/tm1815b',
  'pixel-ics/tm1909',
  'pixel-ics/tm1912',
  'pixel-ics/tm1925',
  'pixel-ics/tm1926',
  'pixels/gs8208b',
  'connectors/bulgin-disco-8-pole',
  'connectors/en3',
  'connectors/molex-kk-aka-kf2510',
  'connectors/mtsb-combicon',
  'connectors/ph',
  'connectors/picoblade',
  'connectors/sh',
  'connectors/sm',
  'connectors/vh-r',
  'connectors/xh',
  'controllers/deskontrol-lite-16',
  'controllers/digidot-c4-live-12',
  'controllers/din-pixie',
  'controllers/ledmx2-max',
  'controllers/ledmx4-max',
  'controllers/ledmx4-pro',
  'controllers/octo-mk2',
  'controllers/pixeldin',
  'controllers/pixlite-a4-s-mk3',
  'controllers/reactivo-2',
  'controllers/spi-led-controller',
  'controllers/spinode',
  'level-converters/max3485',
  'microboards/orange-pi-lts',
  'microboards/orange-pi-pc-plus',
  'microboards/orange-pi-zero',
  'pixel-ics/fw1906',
  'pixel-ics/gs8206',
  'pixel-ics/lb1908',
  'pixel-ics/my9291',
  'pixel-ics/ns107s',
  'pixel-ics/ns108',
  'pixel-ics/p9813',
  'pixel-ics/sm16711',
  'pixel-ics/sm16716',
  'pixel-ics/tm1829',
  'pixel-ics/ucs2903',
  'pixel-ics/ucs512b',
  'pixel-ics/ucs5603',
  'pixel-ics/ucs7604',
  'pixel-ics/ucs8903',
  'pixel-ics/ucs8904',
  'pixel-ics/ucs9812',
  'pixel-ics/ws2814',
  'pixel-ics/ws2818',
  'pixels/apa104',
  'pixels/ns108e',
  'pixels/sk9826',
];

/**
 * Entries whose `sources` were all checked. One with `sources` that isn't
 * here was added since: the migration lists it.
 */
export const AUDITED = new Set<string>([
  ...Object.keys(MOVES),
  ...Object.keys(MANUALS),
  ...SAME_FILE,
]);
