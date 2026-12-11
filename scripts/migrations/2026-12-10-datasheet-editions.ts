#!/usr/bin/env bun
/**
 * Datasheets: another edition is not another host.
 *
 * `datasheet.sources` is the same file on another host (what the R2 mirror
 * falls back to). It had also collected other documents: older revisions,
 * translations, the full sheet where the maker's site carries a brief. The
 * schema now has `datasheet.editions` for those, so each one moves there with
 * its `host` and `notes`; nothing else about the entry changes. Two links were
 * not datasheets at all (a manual beside the spec sheet): those go to
 * `other_links`, their note kept as a comment.
 *
 * Whether a link is the same document can't be told from the YAML, so every
 * `datasheet.sources` list was audited by opening the files (2026-12-10) and
 * the links that move are named in MOVES, per entry. A link named here that
 * is in neither list stops the migration: the entry changed shape and needs
 * another look.
 *
 * Entries added since the audit can't be judged by a script. They are listed
 * at the end: check that each of their `sources` really is the same file.
 */

import { isMap, isScalar, isSeq, type Document, type YAMLSeq } from 'yaml';
import { CATEGORIES, getJS, migrateCategory, orderKeys, setJS } from './lib';
import { MOVES, MANUALS, AUDITED } from './2026-12-10-datasheet-editions.data';

/** Key order of a `datasheet` block: the primary document, then the rest. */
export const DATASHEET_ORDER = [
  'url',
  'version',
  'language',
  'date',
  'mirror',
  'sources',
  'editions',
];

/**
 * Move the `datasheet.sources` items with these URLs to `datasheet.editions`,
 * comments and all. Already-moved links are left alone; a link in neither
 * list throws. Returns true when something moved.
 */
export function moveToEditions(doc: Document, urls: string[], where: string): boolean {
  let moved = false;
  for (const url of urls) {
    const editions = getJS(doc, ['datasheet', 'editions']);
    if (Array.isArray(editions) && editions.some((e) => e?.url === url)) continue;
    const sources = doc.getIn(['datasheet', 'sources'], true);
    const index = isSeq(sources)
      ? sources.items.findIndex((item) => isMap(item) && item.get('url') === url)
      : -1;
    if (index < 0) {
      throw new Error(`${where}: ${url} is in neither datasheet.sources nor datasheet.editions`);
    }
    const [item] = (sources as YAMLSeq).items.splice(index, 1);
    let target = doc.getIn(['datasheet', 'editions'], true);
    if (!isSeq(target)) {
      target = doc.createNode([]);
      doc.setIn(['datasheet', 'editions'], target);
    }
    (target as YAMLSeq).items.push(item);
    if ((sources as YAMLSeq).items.length === 0) doc.deleteIn(['datasheet', 'sources']);
    moved = true;
  }
  if (moved) orderKeys(doc, ['datasheet'], DATASHEET_ORDER);
  return moved;
}

/**
 * Move the `datasheet.sources` items with these URLs to `other_links` (plain
 * URLs), each keeping its note as a comment. Already-moved links are left
 * alone; a link in neither list throws. Returns true when something moved.
 */
export function moveToOtherLinks(doc: Document, urls: string[], where: string): boolean {
  let moved = false;
  for (const url of urls) {
    const links = getJS(doc, ['other_links']);
    if (Array.isArray(links) && links.includes(url)) continue;
    const sources = doc.getIn(['datasheet', 'sources'], true);
    const index = isSeq(sources)
      ? sources.items.findIndex((item) => isMap(item) && item.get('url') === url)
      : -1;
    if (index < 0) {
      throw new Error(`${where}: ${url} is in neither datasheet.sources nor other_links`);
    }
    const [item] = (sources as YAMLSeq).items.splice(index, 1);
    const notes = isMap(item) ? item.get('notes') : undefined;
    if (!Array.isArray(links)) setJS(doc, ['other_links'], []);
    const target = doc.getIn(['other_links'], true) as YAMLSeq;
    const link = doc.createNode(url);
    if (isScalar(link) && typeof notes === 'string') link.comment = ` ${notes}`;
    target.items.push(link);
    if ((sources as YAMLSeq).items.length === 0) doc.deleteIn(['datasheet', 'sources']);
    moved = true;
  }
  return moved;
}

if (import.meta.main) {
  const known = new Set<string>();
  const unaudited: string[] = [];
  for (const category of CATEGORIES) {
    const done = migrateCategory(category, (doc, { id }) => {
      const key = `${category}/${id}`;
      known.add(key);
      if (!AUDITED.has(key) && Array.isArray(getJS(doc, ['datasheet', 'sources']))) {
        unaudited.push(key);
      }
      const editions = MOVES[key] ? moveToEditions(doc, MOVES[key], key) : false;
      const manuals = MANUALS[key] ? moveToOtherLinks(doc, MANUALS[key], key) : false;
      return editions || manuals;
    });
    if (done.length) console.log(`${category}: ${done.length} entries migrated`);
  }
  // An entry named in MOVES that no longer exists was renamed or merged
  const missing = [...Object.keys(MOVES), ...Object.keys(MANUALS)].filter((key) => !known.has(key));
  if (missing.length) throw new Error(`no such entries: ${missing.join(', ')}`);
  if (unaudited.length) {
    console.log(
      `\nAdded since the audit, with datasheet.sources (each must be the same file as datasheet.url):\n  ${unaudited.join('\n  ')}`
    );
  }
}
