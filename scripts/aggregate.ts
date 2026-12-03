// Turns raw OSM changesets into the aggregates that are safe to publish.
// Privacy: the result must never contain coordinates, bounding boxes, changeset IDs,
// comments, or anything finer than a month.

import type { Box, Place } from './areas.ts';
import { category, type Category } from './categories.ts';

export interface Changeset extends Box {
  id: number;
  created_at: string;
  changes_count: number;
  created_count: number;
  modified_count: number;
  deleted_count: number;
  tags?: Record<string, string>;
}

export interface Count {
  changesets: number;
  changes: number;
}

/** Areas with fewer changesets than this are not named. */
export const MIN_AREA_CHANGESETS = 10;

export interface Areas {
  /** Areas with at least MIN_AREA_CHANGESETS changesets. */
  listed: ({ code: string; name?: { en: string; pl: string } } & Count)[];
  /** All the other areas together. */
  other: Count;
}

export interface Stats {
  /** Last month included, YYYY-MM (UTC). */
  through: string;
  totals: Count & { created: number; modified: number; deleted: number; activeDays: number; longestStreak: number };
  /** Month in which the n-th changeset was opened. */
  milestones: { n: number; month: string }[];
  months: ({ month: string } & Count)[];
  editors: ({ name: string } & Count)[];
  /** Only StreetComplete and SCEE record what a changeset is about. */
  categories: { listed: ({ id: Category } & Count)[]; without: Count };
  areas: {
    minChangesets: number;
    countries: Areas;
    voivodeships: Areas;
    /** No bounding box, a very large one, or a center outside every boundary. */
    unassigned: Count;
  };
}

/** "StreetComplete 58.1" -> "StreetComplete", "noteSolver_plugin/0.5.0;JOSM/1.5" -> "JOSM". */
export function editorName(createdBy = ''): string {
  // JOSM plugins prepend themselves to JOSM's own identifier.
  if (/(^|;)JOSM\//.test(createdBy)) return 'JOSM';
  const name = createdBy
    .replace(/^https?:\/\//, '')
    .replace(/ git#\w+$/, '')
    .replace(/[ /]+v?\d.*$/, '')
    .replace(/ (android|ios)$/i, '')
    .trim();
  if (name === 'StreetComplete_ee') return 'SCEE';
  return name || 'unknown';
}

const DAY = 86_400_000;

function longestStreak(days: string[]): number {
  let best = 0;
  let run = 0;
  let previous = -Infinity;
  for (const day of days) {
    const time = Date.parse(day);
    run = time - previous === DAY ? run + 1 : 1;
    previous = time;
    best = Math.max(best, run);
  }
  return best;
}

function add(map: Map<string, Count>, key: string, changes: number): void {
  const count = map.get(key) ?? { changesets: 0, changes: 0 };
  count.changesets += 1;
  count.changes += changes;
  map.set(key, count);
}

function threshold(map: Map<string, Count>, names = new Map<string, { en: string; pl: string }>()): Areas {
  const other = { changesets: 0, changes: 0 };
  const listed: Areas['listed'] = [];
  for (const [code, count] of map) {
    if (count.changesets >= MIN_AREA_CHANGESETS) {
      const name = names.get(code);
      listed.push({ code, ...(name && { name }), ...count });
    } else {
      other.changesets += count.changesets;
      other.changes += count.changes;
    }
  }
  listed.sort((a, b) => b.changesets - a.changesets || a.code.localeCompare(b.code));
  return { listed, other };
}

const nextMonth = (month: string): string => {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + 1);
  return date.toISOString().slice(0, 7);
};

/** The month of `now` is left out, so recent whereabouts are never published. */
export function aggregate(changesets: Changeset[], now: Date, locate: (box: Box) => Place | undefined): Stats {
  const current = now.toISOString().slice(0, 7);
  const list = changesets
    .filter((c) => c.created_at.slice(0, 7) < current)
    .sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id - b.id);
  const first = list[0];
  if (!first) throw new Error('No changesets before the current month');

  const months = new Map<string, Count>();
  const editors = new Map<string, Count>();
  const days = new Set<string>();
  const countries = new Map<string, Count>();
  const voivodeships = new Map<string, Count>();
  const voivodeshipNames = new Map<string, { en: string; pl: string }>();
  const unassigned = { changesets: 0, changes: 0 };
  const categories = new Map<string, Count>();
  const without = { changesets: 0, changes: 0 };
  const totals = { changesets: list.length, changes: 0, created: 0, modified: 0, deleted: 0 };

  const last = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)).toISOString().slice(0, 7);
  for (let month = first.created_at.slice(0, 7); month <= last; month = nextMonth(month)) {
    months.set(month, { changesets: 0, changes: 0 });
  }

  for (const c of list) {
    totals.changes += c.changes_count;
    totals.created += c.created_count;
    totals.modified += c.modified_count;
    totals.deleted += c.deleted_count;
    days.add(c.created_at.slice(0, 10));
    add(months, c.created_at.slice(0, 7), c.changes_count);
    add(editors, editorName(c.tags?.['created_by']), c.changes_count);

    const quest = c.tags?.['StreetComplete:quest_type'];
    if (quest) {
      add(categories, category(quest), c.changes_count);
    } else {
      without.changesets += 1;
      without.changes += c.changes_count;
    }

    const place = locate(c);
    if (!place) {
      unassigned.changesets += 1;
      unassigned.changes += c.changes_count;
      continue;
    }
    add(countries, place.country, c.changes_count);
    if (place.voivodeship) {
      const { code, en, pl } = place.voivodeship;
      voivodeshipNames.set(code, { en, pl });
      add(voivodeships, code, c.changes_count);
    }
  }

  const milestones = [1];
  for (let n = 1000; n <= list.length; n += 1000) milestones.push(n);

  return {
    through: last,
    totals: { ...totals, activeDays: days.size, longestStreak: longestStreak([...days]) },
    milestones: milestones.map((n) => ({ n, month: list[n - 1]!.created_at.slice(0, 7) })),
    months: [...months].map(([month, count]) => ({ month, ...count })),
    editors: [...editors]
      .map(([name, count]) => ({ name, ...count }))
      .sort((a, b) => b.changesets - a.changesets || a.name.localeCompare(b.name)),
    categories: {
      listed: [...categories]
        .map(([id, count]) => ({ id: id as Category, ...count }))
        .sort((a, b) => b.changesets - a.changesets || a.id.localeCompare(b.id)),
      without,
    },
    areas: {
      minChangesets: MIN_AREA_CHANGESETS,
      countries: threshold(countries),
      voivodeships: threshold(voivodeships, voivodeshipNames),
      unassigned,
    },
  };
}
