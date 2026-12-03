// Downloads the changeset list into a git-ignored cache and writes aggregates to src/data/stats.json.
// OSM API usage policy: identifying User-Agent, at most 2 download threads. This uses one, with a pause.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { aggregate, type Changeset } from './aggregate.ts';
import { locator, type Boundaries } from './areas.ts';
import { category } from './categories.ts';

const USER = 'GanderPL';
const API = 'https://api.openstreetmap.org/api/0.6';
const HEADERS = { 'User-Agent': 'openstreetmap.gander.pl-stats/0.1 (+https://github.com/gander-pages/openstreetmap.gander.pl)' };
const CACHE = new URL('../.cache/changesets.json', import.meta.url);
// Natural Earth, public domain: https://www.naturalearthdata.com/about/terms-of-use/
const BOUNDARIES_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_1_states_provinces.geojson';
const BOUNDARIES = new URL('../.cache/admin1.geojson', import.meta.url);
const OUTPUT = new URL('../src/data/stats.json', import.meta.url);
// A changeset can stay open for 24 hours, so recent ones are fetched again.
const OVERLAP = 7 * 86_400_000;

async function page(to?: string): Promise<Changeset[]> {
  const query = new URLSearchParams({ display_name: USER, limit: '100' });
  if (to) {
    query.set('from', '2005-01-01T00:00:00Z');
    query.set('to', to);
  }
  const response = await fetch(`${API}/changesets.json?${query}`, { headers: HEADERS });
  if (!response.ok) throw new Error(`OSM API answered ${response.status} ${response.statusText}`);
  return ((await response.json()) as { changesets: Changeset[] }).changesets;
}

/** Downloaded once; delete .cache/ to fetch it again. */
async function boundaries(): Promise<Boundaries> {
  const text = await readFile(BOUNDARIES, 'utf8').catch(async (error) => {
    if (error.code !== 'ENOENT') throw error;
    const response = await fetch(BOUNDARIES_URL, { headers: HEADERS });
    if (!response.ok) throw new Error(`Boundaries download failed: ${response.status}`);
    const body = await response.text();
    await mkdir(new URL('.', BOUNDARIES), { recursive: true });
    await writeFile(BOUNDARIES, body);
    return body;
  });
  return JSON.parse(text) as Boundaries;
}

const cached: Changeset[] = await readFile(CACHE, 'utf8').then(JSON.parse, (error) => {
  if (error.code === 'ENOENT') return [];
  throw error;
});
const byId = new Map(cached.map((c) => [c.id, c]));
const stopAt = cached.length ? Math.max(...cached.map((c) => Date.parse(c.created_at))) - OVERLAP : 0;

let to: string | undefined;
for (;;) {
  const batch = await page(to);
  const added = batch.filter((c) => !byId.has(c.id)).length;
  for (const c of batch) byId.set(c.id, c);
  const oldest = Math.min(...batch.map((c) => Date.parse(c.created_at)));
  process.stdout.write(`\r${byId.size} changesets`);
  if (batch.length < 100 || oldest < stopAt || (to && added === 0)) break;
  // One second of overlap, so changesets opened in the same second are not skipped.
  to = new Date(oldest + 1000).toISOString();
  await new Promise((resolve) => setTimeout(resolve, 1000));
}
process.stdout.write('\n');

const all = [...byId.values()];
for (const c of all) {
  if ([c.changes_count, c.created_count, c.modified_count, c.deleted_count].some((n) => typeof n !== 'number')) {
    throw new Error('A changeset has no element counts; totals would be wrong');
  }
}

await mkdir(new URL('.', CACHE), { recursive: true });
await writeFile(CACHE, JSON.stringify(all));
await mkdir(new URL('.', OUTPUT), { recursive: true });
const unknown = new Set(all.flatMap((c) => c.tags?.['StreetComplete:quest_type'] ?? []).filter((q) => category(q) === 'other'));
if (unknown.size) console.warn(`Quest types missing from scripts/categories.ts: ${[...unknown].join(', ')}`);
const stats = aggregate(all, new Date(), locator(await boundaries()));
await writeFile(OUTPUT, `${JSON.stringify(stats, null, 2)}\n`);
console.log(`Wrote ${stats.totals.changesets} changesets through ${stats.through} to src/data/stats.json`);
