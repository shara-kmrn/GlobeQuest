import type { CountrySummary } from '../../src/features/countries/countryTypes';

export const japan: CountrySummary = { cca3: 'JPN', name: { common: 'Japan' }, capital: ['Tokyo'], region: 'Asia' };
export const sriLanka: CountrySummary = {
  cca3: 'LKA', name: { common: 'Sri Lanka', official: 'Democratic Socialist Republic of Sri Lanka' },
  capital: ['Sri Jayawardenepura Kotte', 'Colombo'], region: 'Asia',
};
export const countries: readonly CountrySummary[] = Object.freeze([
  { cca3: 'AUS', name: { common: 'Australia' }, capital: ['Canberra'], region: 'Oceania' },
  { cca3: 'BRA', name: { common: 'Brazil' }, capital: ['Brasília'], region: 'Americas' },
  { cca3: 'FRA', name: { common: 'France' }, capital: ['Paris'], region: 'Europe' },
  japan, sriLanka,
]);
