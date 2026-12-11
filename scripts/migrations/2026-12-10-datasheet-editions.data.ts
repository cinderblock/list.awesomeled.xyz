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
};

/**
 * Entries whose `sources` were all checked. One with `sources` that isn't
 * here was added since, or not reached yet: the migration lists it.
 */
export const AUDITED = new Set<string>(Object.keys(MOVES));
