export const countryRegions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic'] as const;

export type RegionFilter = 'All' | (typeof countryRegions)[number];
