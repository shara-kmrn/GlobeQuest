import type { CountrySummary } from '../countries/countryTypes';
import { countryRegions, type RegionFilter } from './searchTypes';

export function normalizeSearch(value?: string): string {
  return value?.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ') ?? '';
}

export function availableRegions(countries: readonly CountrySummary[]): RegionFilter[] {
  const regions = new Set(countries.map((country) => normalizeSearch(country.region)));
  return ['All', ...countryRegions.filter((region) => regions.has(normalizeSearch(region)))];
}

export function filterCountries(
  countries: readonly CountrySummary[],
  query: string,
  region: RegionFilter,
): readonly CountrySummary[] {
  const term = normalizeSearch(query);
  const regionName = region === 'All' ? '' : normalizeSearch(region);
  if (!term && !regionName) return countries;

  return countries.filter((country) => {
    if (regionName && normalizeSearch(country.region) !== regionName) return false;
    if (!term) return true;

    return normalizeSearch(country.name.common).includes(term)
      || normalizeSearch(country.name.official).includes(term)
      || (country.capital ?? []).some((capital) => normalizeSearch(capital).includes(term));
  });
}
