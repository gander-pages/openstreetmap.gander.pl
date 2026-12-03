import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aggregate, editorName, type Changeset } from './aggregate.ts';
import { locator, type Boundaries } from './areas.ts';
import { category } from './categories.ts';

const nowhere = () => undefined;

const changeset = (id: number, created_at: string): Changeset & Record<string, unknown> => ({
  id,
  created_at,
  changes_count: 3,
  created_count: 1,
  modified_count: 2,
  deleted_count: 0,
  min_lat: 12.3456,
  min_lon: 65.4321,
  tags: { created_by: 'StreetComplete 1.0', comment: 'secret street' },
});

const input = [
  changeset(900001, '2021-01-30T10:00:00Z'),
  changeset(900002, '2021-01-31T10:00:00Z'),
  changeset(900003, '2021-02-01T23:00:00Z'),
  changeset(900004, '2021-04-10T08:00:00Z'),
  changeset(900005, '2021-05-02T08:00:00Z'), // current month
];

test('aggregates whole months before the current one', () => {
  const stats = aggregate(input, new Date('2021-05-15T00:00:00Z'), nowhere);
  assert.equal(stats.through, '2021-04');
  assert.deepEqual(stats.totals, {
    changesets: 4,
    changes: 12,
    created: 4,
    modified: 8,
    deleted: 0,
    activeDays: 4,
    longestStreak: 3,
  });
  assert.deepEqual(stats.months.map((m) => m.changesets), [2, 1, 0, 1]);
});

test('publishes nothing that locates or identifies a changeset', () => {
  const json = JSON.stringify(aggregate(input, new Date('2021-05-15T00:00:00Z'), nowhere));
  assert.doesNotMatch(json, /12\.34|65\.43|secret|90000|\d{4}-\d{2}-\d{2}|min_|max_|"id"|comment/);
});

test('normalizes editor names', () => {
  assert.equal(editorName('StreetComplete 58.1'), 'StreetComplete');
  assert.equal(editorName('StreetComplete_ee 58.1'), 'SCEE');
  assert.equal(editorName('JOSM/1.5 (19128 en)'), 'JOSM');
  assert.equal(editorName('Every Door Android 5.0'), 'Every Door');
  assert.equal(editorName('iD 2.30.4'), 'iD');
  assert.equal(editorName('noteSolver_plugin/0.5.0;JOSM/1.5 (19096 pl)'), 'JOSM');
  assert.equal(editorName('osm-relatify git#91d26e5'), 'osm-relatify');
  assert.equal(editorName('https://openaedmap.org'), 'openaedmap.org');
  assert.equal(editorName(undefined), 'unknown');
});

const square = (iso_a2: string, west: number): Boundaries['features'][number] => ({
  properties: { iso_a2, iso_3166_2: `${iso_a2}-XX`, name_en: 'Test Voivodeship', name_pl: 'województwo testowe' },
  geometry: { type: 'Polygon', coordinates: [[[west, 0], [west + 1, 0], [west + 1, 1], [west, 1], [west, 0]]] },
});
const locate = locator({ features: [square('PL', 0), square('DE', 1)] });
const box = (lon: number, size = 0.001) => ({ min_lat: 0.5, max_lat: 0.5 + size, min_lon: lon, max_lon: lon + size });

test('locates the center of a small bounding box', () => {
  assert.deepEqual(locate(box(0.5)), { country: 'PL', voivodeship: { code: 'PL-XX', en: 'Test', pl: 'testowe' } });
  assert.deepEqual(locate(box(1.5)), { country: 'DE' });
  assert.equal(locate(box(5)), undefined);
  assert.equal(locate(box(0.1, 0.8)), undefined);
  assert.equal(locate({}), undefined);
});

test('names only areas above the threshold', () => {
  const many = Array.from({ length: 10 }, (_, i) => ({ ...changeset(i, '2021-01-01T00:00:00Z'), ...box(0.5) }));
  const few = { ...changeset(99, '2021-01-02T00:00:00Z'), ...box(1.5) };
  const lost = { ...changeset(100, '2021-01-02T00:00:00Z'), ...box(5) };
  const { areas } = aggregate([...many, few, lost], new Date('2021-02-01T00:00:00Z'), locate);
  assert.deepEqual(areas.countries, {
    listed: [{ code: 'PL', changesets: 10, changes: 30 }],
    other: { changesets: 1, changes: 3 },
  });
  assert.equal(areas.voivodeships.listed[0]?.code, 'PL-XX');
  assert.deepEqual(areas.unassigned, { changesets: 1, changes: 3 });
  assert.doesNotMatch(JSON.stringify(areas), /DE|0\.5|min_|max_/);
});

test('groups changesets by quest type', () => {
  assert.equal(category('AddHousenumber'), 'buildingsAddresses');
  assert.equal(category('AddSomethingNew'), 'other');
  const quest = { ...changeset(1, '2021-01-01T00:00:00Z'), tags: { 'StreetComplete:quest_type': 'AddLanes' } };
  const { categories } = aggregate([quest, changeset(2, '2021-01-02T00:00:00Z')], new Date('2021-02-01T00:00:00Z'), nowhere);
  assert.deepEqual(categories, {
    listed: [{ id: 'roads', changesets: 1, changes: 3 }],
    without: { changesets: 1, changes: 3 },
  });
});
