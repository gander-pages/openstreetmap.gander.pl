// Natural Earth admin-1 boundaries (public domain), shared by the OSM and Mapillary data scripts.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import type { Boundaries } from './areas.ts';

// Terms of use: https://www.naturalearthdata.com/about/terms-of-use/
const BOUNDARIES_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_1_states_provinces.geojson';
const BOUNDARIES = new URL('../.cache/admin1.geojson', import.meta.url);

/** Downloaded once; delete .cache/ to fetch it again. */
export async function boundaries(headers: Record<string, string>): Promise<Boundaries> {
  const text = await readFile(BOUNDARIES, 'utf8').catch(async (error) => {
    if (error.code !== 'ENOENT') throw error;
    const response = await fetch(BOUNDARIES_URL, { headers });
    if (!response.ok) throw new Error(`Boundaries download failed: ${response.status}`);
    const body = await response.text();
    await mkdir(new URL('.', BOUNDARIES), { recursive: true });
    await writeFile(BOUNDARIES, body);
    return body;
  });
  return JSON.parse(text) as Boundaries;
}
