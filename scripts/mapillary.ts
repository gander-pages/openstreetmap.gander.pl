// Turns the public Mapillary images of one user into aggregates that are safe to publish.
// Privacy: the result must never contain coordinates, image or sequence IDs, or anything finer than a year.

import type { Box, Place } from './areas.ts';

export interface Image {
  id: string;
  /** Milliseconds since the epoch. */
  captured_at: number;
  sequence: string;
  geometry: { type: 'Point'; coordinates: [lon: number, lat: number] };
}

export interface Distance {
  images: number;
  km: number;
}

/** Areas with less distance than this are not named. */
export const MIN_AREA_KM = 1;

/** A longer step between two images of one sequence is a GPS jump or a pause, not travelled distance. */
export const MAX_STEP_KM = 1;

export interface Areas {
  listed: ({ code: string; name?: { en: string; pl: string } } & Distance)[];
  other: Distance;
}

export interface MapillaryStats {
  /** "api": computed by scripts/fetch-mapillary.ts; "profile": copied by hand from the public profile. */
  source: 'api' | 'profile';
  /** Day the data was taken, YYYY-MM-DD (UTC). */
  asOf: string;
  totals: Distance & { sequences?: number; captureDays?: number; firstYear?: number };
  years: ({ year: number; sequences: number } & Distance)[];
  areas?: {
    minKm: number;
    countries: Areas;
    voivodeships: Areas;
    /** Outside every boundary. */
    unassigned: Distance;
  };
}

const EARTH_KM = 6371.0088;

/** Great-circle distance in kilometres. */
export function haversine([lon1, lat1]: [number, number], [lon2, lat2]: [number, number]): number {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.sqrt(a));
}

function add(map: Map<string, Distance>, key: string, images: number, km: number): void {
  const value = map.get(key) ?? { images: 0, km: 0 };
  value.images += images;
  value.km += km;
  map.set(key, value);
}

const round = (km: number) => Math.round(km * 10) / 10;

function threshold(map: Map<string, Distance>, names = new Map<string, { en: string; pl: string }>()): Areas {
  const other = { images: 0, km: 0 };
  const listed: Areas['listed'] = [];
  for (const [code, value] of map) {
    if (value.km >= MIN_AREA_KM) {
      const name = names.get(code);
      listed.push({ code, ...(name && { name }), images: value.images, km: round(value.km) });
    } else {
      other.images += value.images;
      other.km += value.km;
    }
  }
  listed.sort((a, b) => b.km - a.km || a.code.localeCompare(b.code));
  return { listed, other: { images: other.images, km: round(other.km) } };
}

/**
 * Distance is the sum of steps between consecutive images of a sequence, in capture order.
 * A step counts towards the year and the area of the image it starts from.
 */
export function aggregateMapillary(images: Image[], now: Date, locate: (box: Box) => Place | undefined): MapillaryStats {
  if (!images.length) throw new Error('No images');

  const sequences = new Map<string, Image[]>();
  for (const image of images) {
    const list = sequences.get(image.sequence) ?? [];
    list.push(image);
    sequences.set(image.sequence, list);
  }

  // Neighbouring images share an area, so look each ~100 m cell up only once.
  const cells = new Map<string, Place | undefined>();
  const place = ([lon, lat]: [number, number]) => {
    const key = `${lon.toFixed(3)},${lat.toFixed(3)}`;
    if (!cells.has(key)) cells.set(key, locate({ min_lon: lon, max_lon: lon, min_lat: lat, max_lat: lat }));
    return cells.get(key);
  };

  const years = new Map<number, Distance & { sequences: Set<string> }>();
  const days = new Set<string>();
  const countries = new Map<string, Distance>();
  const voivodeships = new Map<string, Distance>();
  const voivodeshipNames = new Map<string, { en: string; pl: string }>();
  const unassigned = { images: 0, km: 0 };
  let km = 0;

  for (const [id, list] of sequences) {
    list.sort((a, b) => a.captured_at - b.captured_at || a.id.localeCompare(b.id));
    list.forEach((image, i) => {
      const next = list[i + 1];
      const step = next ? haversine(image.geometry.coordinates, next.geometry.coordinates) : 0;
      const counted = step <= MAX_STEP_KM ? step : 0;
      km += counted;

      const date = new Date(image.captured_at).toISOString();
      days.add(date.slice(0, 10));
      const year = Number(date.slice(0, 4));
      const total = years.get(year) ?? { images: 0, km: 0, sequences: new Set<string>() };
      total.images += 1;
      total.km += counted;
      total.sequences.add(id);
      years.set(year, total);

      const where = place(image.geometry.coordinates);
      if (!where) {
        unassigned.images += 1;
        unassigned.km += counted;
        return;
      }
      add(countries, where.country, 1, counted);
      if (where.voivodeship) {
        const { code, en, pl } = where.voivodeship;
        voivodeshipNames.set(code, { en, pl });
        add(voivodeships, code, 1, counted);
      }
    });
  }

  const byYear = [...years].sort(([a], [b]) => a - b);
  return {
    source: 'api',
    asOf: now.toISOString().slice(0, 10),
    totals: {
      images: images.length,
      km: round(km),
      sequences: sequences.size,
      captureDays: days.size,
      firstYear: byYear[0]![0],
    },
    years: byYear.map(([year, total]) => ({
      year,
      images: total.images,
      km: round(total.km),
      sequences: total.sequences.size,
    })),
    areas: {
      minKm: MIN_AREA_KM,
      countries: threshold(countries),
      voivodeships: threshold(voivodeships, voivodeshipNames),
      unassigned: { images: unassigned.images, km: round(unassigned.km) },
    },
  };
}
