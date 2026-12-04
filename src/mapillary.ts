import data from './data/mapillary.json';
import type { MapillaryStats } from '../scripts/mapillary';

// JSON imports widen string unions, hence the assertion.
export const mapillary = data as MapillaryStats;
