import { z } from 'zod';
import type { CountryDetails, CountrySummary } from './countryTypes';

const text = z.string().trim().min(1);
const optionalText = text.optional().catch(undefined);
const optionalNumber = z.number().nonnegative().optional().catch(undefined);
const httpsUrl = z.url({ protocol: /^https$/ }).optional().catch(undefined);
const list = z.array(z.unknown()).catch([]).transform((values) =>
  values.flatMap((value) => typeof value === 'string' && value.trim() ? [value.trim()] : []),
);

export const countryCodeSchema = text.toUpperCase().pipe(z.string().regex(/^[A-Z]{3}$/));

export const summarySchema = z.object({
  cca3: countryCodeSchema,
  name: z.object({ common: text, official: optionalText }),
  flags: z.object({ png: httpsUrl, svg: httpsUrl, alt: optionalText }).optional().catch(undefined),
  capital: list,
  region: optionalText,
  population: optionalNumber,
}) satisfies z.ZodType<CountrySummary>;

export const detailsSchema = summarySchema.extend({
  subregion: optionalText,
  area: optionalNumber,
  currencies: z.record(z.string(), z.object({ name: optionalText, symbol: optionalText }).catch({})).catch({}),
  languages: z.record(z.string(), optionalText).catch({}).transform((values) =>
    Object.fromEntries(Object.entries(values).filter((entry): entry is [string, string] => entry[1] !== undefined)),
  ),
  timezones: list,
  borders: list,
  continents: list,
  maps: z.object({ googleMaps: httpsUrl, openStreetMaps: httpsUrl }).optional().catch(undefined),
  landlocked: z.boolean().optional().catch(undefined),
}) satisfies z.ZodType<CountryDetails>;

const numberFormatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });

export function formatCountryNumber(value: number | undefined) {
  return value === undefined ? undefined : numberFormatter.format(value);
}
