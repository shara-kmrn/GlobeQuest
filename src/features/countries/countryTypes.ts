export interface CountryFlags {
  png?: string;
  svg?: string;
  alt?: string;
}

export interface CountrySummary {
  cca3: string;
  name: { common: string; official?: string };
  flags?: CountryFlags;
  capital: string[];
  region?: string;
  population?: number;
}

export interface CountryDetails extends CountrySummary {
  subregion?: string;
  area?: number;
  currencies: Record<string, { name?: string; symbol?: string }>;
  languages: Record<string, string>;
  timezones: string[];
  borders: string[];
  continents: string[];
  maps?: { googleMaps?: string; openStreetMaps?: string };
  landlocked?: boolean;
}
