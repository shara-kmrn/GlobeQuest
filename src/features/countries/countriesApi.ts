import type { SerializedError } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type { CountryDetails, CountrySummary } from './countryTypes';
import { countryCodeSchema, detailsSchema, summarySchema } from './countryUtils';

// Countrydrop serves the public v3.1 contract after the original host retired it.
const baseUrl = 'https://pw-d20261017a29.plainwork-apps.workers.dev/v3.1';
const fields = 'name,cca3,flags,capital,region,population';
const unexpectedResponse = { status: 'CUSTOM_ERROR', error: 'The country service returned unexpected data.' } as const;

function httpStatus(error: FetchBaseQueryError) {
  return error.status === 'PARSING_ERROR' ? error.originalStatus : error.status;
}

export function countryErrorMessage(error: FetchBaseQueryError | SerializedError | undefined) {
  if (!error || !('status' in error)) return 'Try again to load country information.';
  const status = httpStatus(error);
  if (status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR') {
    return 'Check your internet connection and try again.';
  }
  if (status === 429) return 'The country service is receiving too many requests. Try again shortly.';
  if (typeof status === 'number' && status >= 500) return 'The country service is temporarily unavailable.';
  if (error.status === 'CUSTOM_ERROR') return error.error;
  return 'Try again to load country information.';
}

export const countriesApi = createApi({
  reducerPath: 'countriesApi',
  baseQuery: fetchBaseQuery({ baseUrl, timeout: 12000, credentials: 'omit' }),
  keepUnusedDataFor: 300,
  refetchOnMountOrArgChange: 300,
  endpoints: (build) => ({
    getCountries: build.query<CountrySummary[], void>({
      async queryFn(_arg, _api, _options, request) {
        const result = await request({ url: '/all', params: { fields } });
        if (result.error) return { error: result.error };
        if (!Array.isArray(result.data)) return { error: unexpectedResponse };

        const countries = new Map<string, CountrySummary>();
        for (const row of result.data) {
          const parsed = summarySchema.safeParse(row);
          if (parsed.success) countries.set(parsed.data.cca3, parsed.data);
        }
        if (result.data.length && !countries.size) return { error: unexpectedResponse };
        return { data: Array.from(countries.values()) };
      },
    }),
    getCountryByCode: build.query<CountryDetails | null, string>({
      async queryFn(countryCode, _api, _options, request) {
        const code = countryCodeSchema.safeParse(countryCode);
        if (!code.success) return { data: null };
        const result = await request(`/alpha/${code.data}`);
        if (result.error) {
          return httpStatus(result.error) === 404 ? { data: null } : { error: result.error };
        }
        const rows = Array.isArray(result.data) ? result.data : [result.data];
        if (!rows.length) return { data: null };
        for (const row of rows) {
          const parsed = detailsSchema.safeParse(row);
          if (parsed.success && parsed.data.cca3 === code.data) return { data: parsed.data };
        }
        return { error: unexpectedResponse };
      },
    }),
  }),
});

export const { useGetCountriesQuery, useGetCountryByCodeQuery } = countriesApi;
