import data from './data/stats.json';
import type { Stats } from '../scripts/aggregate';

// JSON imports widen string unions, hence the assertion.
export const stats = data as Stats;

/** Number and date formatting for the language of the current page. */
export function formats(lang: string) {
  const number = new Intl.NumberFormat(lang);
  const month = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const day = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' });
  return {
    number: (value: number) => number.format(value),
    month: (value: string) => month.format(new Date(`${value}-01T00:00:00Z`)),
    day: (value: string) => day.format(new Date(`${value}T00:00:00Z`)),
  };
}
