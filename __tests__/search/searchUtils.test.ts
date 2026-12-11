import { availableRegions, filterCountries } from '../../src/features/search/searchUtils';
import type { RegionFilter } from '../../src/features/search/searchTypes';
import { countries, japan } from '../fixtures/countries';

const cases: [string, RegionFilter, string[]][] = [
  ['Japan', 'All', ['JPN']],
  ['Tokyo', 'All', ['JPN']],
  ['SRI LANKA', 'All', ['LKA']],
  ['Jap', 'All', ['JPN']],
  ['', 'Europe', ['FRA']],
  ['Japan', 'Europe', []],
];

test.each(cases)('search for %j in %s returns %j', (query, region, expected) => {
  expect(filterCountries(countries, query, region).map(({ cca3 }) => cca3)).toEqual(expected);
});

test('matches secondary capitals, official names, extra whitespace and accents', () => {
  expect(filterCountries(countries, '  socialist   republic  ', 'Asia').map(({ cca3 }) => cca3)).toEqual(['LKA']);
  expect(filterCountries(countries, 'Colombo', 'Asia').map(({ cca3 }) => cca3)).toEqual(['LKA']);
  expect(filterCountries(countries, 'brasilia', 'Americas').map(({ cca3 }) => cca3)).toEqual(['BRA']);
});

test('keeps original order and allows records without optional search fields', () => {
  const data = Object.freeze([...countries, { ...japan, cca3: 'XYZ', name: { common: 'Unclassified' }, capital: [], region: undefined }]);
  expect(filterCountries(data, '', 'All')).toEqual(data);
  expect(filterCountries(data, 'unclassified', 'All').map(({ cca3 }) => cca3)).toEqual(['XYZ']);
  expect(filterCountries(data, '', 'Asia').map(({ cca3 }) => cca3)).toEqual(['JPN', 'LKA']);
  expect(availableRegions(data)).toEqual(['All', 'Americas', 'Asia', 'Europe', 'Oceania']);
  expect(data.map(({ cca3 }) => cca3)).toEqual(['AUS', 'BRA', 'FRA', 'JPN', 'LKA', 'XYZ']);
});
