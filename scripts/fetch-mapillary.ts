// Downloads the public images of the Mapillary user and writes aggregates to src/data/mapillary.json.
// Needs a client token from https://www.mapillary.com/dashboard/developers in MAPILLARY_TOKEN and the
// Mapillary username in MAPILLARY_USERNAME (in the environment or in a git-ignored .env file).
// The username is deliberately not in the repository, and neither is the token; neither is written anywhere.
import { mkdir, writeFile } from 'node:fs/promises';
import { locator } from './areas.ts';
import { boundaries } from './boundaries.ts';
import { aggregateMapillary, type Image } from './mapillary.ts';

const API = 'https://graph.mapillary.com/images';
const OUTPUT = new URL('../src/data/mapillary.json', import.meta.url);
const USER_AGENT = 'openstreetmap.gander.pl-stats/0.1 (+https://github.com/gander-pages/openstreetmap.gander.pl)';

const token = process.env['MAPILLARY_TOKEN'];
const user = process.env['MAPILLARY_USERNAME'];
if (!token || !user) throw new Error('Set MAPILLARY_TOKEN and MAPILLARY_USERNAME (see README)');

interface Page {
  data: Image[];
  paging?: { next?: string };
}

const images = new Map<string, Image>();
const query = new URLSearchParams({ creator_username: user, fields: 'id,captured_at,sequence,geometry', limit: '2000' });
let url: string | undefined = `${API}?${query}`;
while (url) {
  const response = await fetch(url, { headers: { Authorization: `OAuth ${token}`, 'User-Agent': USER_AGENT } });
  if (!response.ok) throw new Error(`Mapillary API answered ${response.status} ${response.statusText}: ${await response.text()}`);
  const page = (await response.json()) as Page;
  for (const image of page.data) {
    if (!image.geometry || !image.sequence || typeof image.captured_at !== 'number') {
      throw new Error(`Image ${image.id} has no geometry, sequence or capture time; distances would be wrong`);
    }
    images.set(image.id, image);
  }
  process.stdout.write(`\r${images.size} images`);
  // Keep the token out of the URL: the API may echo it in the next link.
  const next: URL | undefined = page.paging?.next ? new URL(page.paging.next) : undefined;
  next?.searchParams.delete('access_token');
  url = page.data.length ? next?.toString() : undefined;
  if (url) await new Promise((resolve) => setTimeout(resolve, 1000));
}
process.stdout.write('\n');

const stats = aggregateMapillary([...images.values()], new Date(), locator(await boundaries({ 'User-Agent': USER_AGENT })));
await mkdir(new URL('.', OUTPUT), { recursive: true });
await writeFile(OUTPUT, `${JSON.stringify(stats, null, 2)}\n`);
console.log(`Wrote ${stats.totals.images} images, ${stats.totals.km} km in ${stats.totals.sequences} sequences to src/data/mapillary.json`);
