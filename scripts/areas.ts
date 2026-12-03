// Assigns a changeset to a country and Polish voivodeship, using Natural Earth boundaries (public domain).

export interface Place {
  /** ISO 3166-1 alpha-2. */
  country: string;
  /** Only for Poland. */
  voivodeship?: { code: string; en: string; pl: string };
}

type Ring = [lon: number, lat: number][];

export interface Boundaries {
  features: {
    properties: { iso_a2: string; iso_3166_2: string; name_en: string; name_pl: string };
    geometry: { type: 'Polygon'; coordinates: Ring[] } | { type: 'MultiPolygon'; coordinates: Ring[][] };
  }[];
}

export interface Box {
  min_lat?: number;
  min_lon?: number;
  max_lat?: number;
  max_lon?: number;
}

// The center of a larger bounding box says little about where the edits were.
const MAX_BOX_KM = 50;

/** Even-odd rule over all rings, so holes are handled too. */
function inside(lon: number, lat: number, rings: Ring[]): boolean {
  let odd = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [x1, y1] = ring[i]!;
      const [x2, y2] = ring[j]!;
      if (y1 > lat !== y2 > lat && lon < ((x2 - x1) * (lat - y1)) / (y2 - y1) + x1) odd = !odd;
    }
  }
  return odd;
}

/** Returns a function that finds the place of a changeset by the center of its bounding box. */
export function locator(boundaries: Boundaries): (box: Box) => Place | undefined {
  const shapes = boundaries.features.flatMap(({ properties: p, geometry }) => {
    // Disputed and unrecognized territories have no ISO code ("-1"): leave them unassigned.
    if (!/^[A-Z]{2}$/.test(p.iso_a2)) return [];
    const place: Place = { country: p.iso_a2 };
    if (p.iso_a2 === 'PL') {
      place.voivodeship = {
        code: p.iso_3166_2,
        en: p.name_en.replace(/ Voivodeship$/, ''),
        pl: p.name_pl.replace(/^województwo /, ''),
      };
    }
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    return polygons.map((rings) => {
      const lons = rings[0]!.map(([lon]) => lon);
      const lats = rings[0]!.map(([, lat]) => lat);
      const bounds = [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)] as const;
      return { place, rings, bounds };
    });
  });

  return ({ min_lat, min_lon, max_lat, max_lon }) => {
    // Changesets without changes have no bounding box.
    if (min_lat === undefined || min_lon === undefined || max_lat === undefined || max_lon === undefined) return;
    const lat = (min_lat + max_lat) / 2;
    const lon = (min_lon + max_lon) / 2;
    const height = (max_lat - min_lat) * 111;
    const width = (max_lon - min_lon) * 111 * Math.cos((lat * Math.PI) / 180);
    if (Math.max(height, width) > MAX_BOX_KM) return;
    return shapes.find(
      ({ rings, bounds: [west, south, east, north] }) =>
        lon >= west && lon <= east && lat >= south && lat <= north && inside(lon, lat, rings),
    )?.place;
  };
}
