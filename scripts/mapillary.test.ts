import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Place } from './areas.ts';
import { aggregateMapillary, haversine, MAX_STEP_KM, type Image } from './mapillary.ts';

const nowhere = () => undefined;
const NOW = new Date('2026-12-04T12:00:00Z');

// 0.001° of latitude is about 111 m.
const image = (id: string, sequence: string, captured: string, lat: number, lon = 20): Image => ({
  id,
  sequence,
  captured_at: Date.parse(captured),
  geometry: { type: 'Point', coordinates: [lon, lat] },
});

test('haversine measures a degree of latitude as about 111 km', () => {
  assert.ok(Math.abs(haversine([20, 50], [20, 51]) - 111.2) < 0.1);
});

test('sums steps per sequence in capture order and splits them by year', () => {
  const stats = aggregateMapillary(
    [
      // Out of order on purpose: 50.000 -> 50.005 -> 50.010 is about 1.1 km, not 50.010 -> 50.000 -> 50.005.
      image('3', 'a', '2025-12-31T23:59:00Z', 50.005),
      image('1', 'a', '2025-12-31T23:58:00Z', 50.0),
      image('4', 'a', '2026-01-01T00:00:00Z', 50.01),
      image('5', 'b', '2026-05-01T10:00:00Z', 51.0),
      image('6', 'b', '2026-05-01T10:01:00Z', 51.001),
    ],
    NOW,
    nowhere,
  );
  assert.equal(stats.source, 'api');
  assert.equal(stats.asOf, '2026-12-04');
  assert.deepEqual(
    { ...stats.totals, km: undefined },
    { images: 5, km: undefined, sequences: 2, captureDays: 3, firstYear: 2025 },
  );
  assert.equal(stats.totals.km, 1.2);
  assert.deepEqual(stats.years, [
    { year: 2025, images: 2, km: 1.1, sequences: 1 },
    { year: 2026, images: 3, km: 0.1, sequences: 2 },
  ]);
});

test('ignores jumps longer than MAX_STEP_KM', () => {
  const jump = (MAX_STEP_KM + 1) / 111;
  const stats = aggregateMapillary(
    [image('1', 'a', '2026-01-01T10:00:00Z', 50), image('2', 'a', '2026-01-01T10:01:00Z', 50 + jump)],
    NOW,
    nowhere,
  );
  assert.equal(stats.totals.km, 0);
});

test('assigns steps to areas and publishes no coordinates or IDs', () => {
  const masovia: Place = { country: 'PL', voivodeship: { code: 'PL-14', en: 'Masovian', pl: 'mazowieckie' } };
  const locate = ({ min_lat = 0 }) => (min_lat < 52 ? masovia : min_lat < 60 ? { country: 'LT' } : undefined);
  const stats = aggregateMapillary(
    [
      image('101', 'seq-a', '2026-01-01T10:00:00Z', 51.99),
      image('102', 'seq-a', '2026-01-01T10:01:00Z', 51.995),
      image('103', 'seq-a', '2026-01-01T10:02:00Z', 52.0),
      image('104', 'seq-b', '2026-01-02T10:00:00Z', 70),
    ],
    NOW,
    locate,
  );
  assert.deepEqual(stats.areas?.countries, {
    listed: [{ code: 'PL', images: 2, km: 1.1 }],
    other: { images: 1, km: 0 },
  });
  assert.deepEqual(stats.areas?.voivodeships.listed, [
    { code: 'PL-14', name: { en: 'Masovian', pl: 'mazowieckie' }, images: 2, km: 1.1 },
  ]);
  assert.deepEqual(stats.areas?.unassigned, { images: 1, km: 0 });
  const text = JSON.stringify(stats);
  for (const secret of ['51.99', '52', '101', 'seq-a']) assert.ok(!text.includes(secret), secret);
});

test('refuses an empty image list', () => {
  assert.throws(() => aggregateMapillary([], NOW, nowhere), /No images/);
});
