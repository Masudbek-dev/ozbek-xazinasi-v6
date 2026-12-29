import { geoGraticule10, geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, GeoJsonProperties, Geometry } from 'geojson';
import countries50m from 'world-atlas/countries-50m.json';

const topology = countries50m as unknown as Topology<{
  countries: GeometryCollection<GeoJsonProperties>;
}>;

export const WORLD_COUNTRIES: FeatureCollection<Geometry, GeoJsonProperties> = feature(
  topology,
  topology.objects.countries
);

export const UZBEKISTAN_FEATURE: Feature<Geometry, GeoJsonProperties> | undefined =
  WORLD_COUNTRIES.features.find((f) => String(f.id) === '860');

export const ATLAS_VIEW_W = 1000;
export const ATLAS_VIEW_H = 560;

// Real Mercator projection calibrated to Anatolia -> Central Asia -> Northern India
export function createAtlasProjection(width = ATLAS_VIEW_W, height = ATLAS_VIEW_H, center: [number, number] = [56.5, 36.2], scale?: number) {
  return geoMercator()
    .center(center)
    .scale(scale ?? (width * 0.92))
    .translate([width / 2, height / 2]);
}

export function buildGeoPathGenerator(width = ATLAS_VIEW_W, height = ATLAS_VIEW_H, center: [number, number] = [56.5, 36.2], scale?: number) {
  const projection = createAtlasProjection(width, height, center, scale);
  const pathGen = geoPath(projection);
  const graticule = pathGen(geoGraticule10()) || '';
  return { projection, pathGen, graticule };
}

export function projectLatLonPolygon(
  points: [number, number][],
  projection: ReturnType<typeof createAtlasProjection>,
  close = true
): string {
  const coords = points
    .map(([lat, lon]) => projection([lon, lat]))
    .filter((pt): pt is [number, number] => Boolean(pt));
  if (coords.length === 0) return '';
  const d = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return close ? `${d} Z` : d;
}

// Well-established geographic courses of key rivers (WGS84 lat, lon)
export const HISTORICAL_RIVERS: { name: string; points: [number, number][] }[] = [
  {
    name: 'Amudaryo',
    points: [
      [37.24, 71.50], [37.05, 68.30], [37.22, 67.28], [38.05, 65.40],
      [39.08, 63.58], [40.28, 62.05], [41.28, 61.10], [42.45, 59.61], [43.65, 59.05],
    ],
  },
  {
    name: 'Sirdaryo',
    points: [
      [40.90, 72.10], [40.55, 70.60], [40.78, 69.20], [41.90, 68.25],
      [43.30, 67.40], [44.85, 65.50], [45.65, 62.20], [46.05, 61.05],
    ],
  },
  {
    name: 'Hind',
    points: [
      [35.25, 74.60], [34.50, 73.10], [33.75, 72.25], [31.50, 70.95],
      [29.00, 70.35], [26.85, 68.45], [24.25, 67.60],
    ],
  },
  {
    name: 'Dajla / Frot',
    points: [
      [38.30, 39.20], [36.35, 43.13], [34.35, 43.80], [33.31, 44.36],
      [31.05, 47.40], [29.95, 48.55],
    ],
  },
];
