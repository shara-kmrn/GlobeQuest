import AsyncStorage from '@react-native-async-storage/async-storage';
import { z } from 'zod';
import { countryCodeSchema } from '../countries/countryUtils';
import type { SavedFavourite } from './favouritesTypes';

const version = 1;
const nonEmptyText = z.string().trim().min(1);
const favouriteSchema = z.object({
  cca3: countryCodeSchema,
  name: z.object({ common: nonEmptyText }),
  capital: z.array(nonEmptyText),
  region: nonEmptyText.optional(),
  population: z.number().nonnegative().optional(),
  flags: z.object({ png: z.url({ protocol: /^https$/ }) }).optional(),
  savedAt: z.number().int().nonnegative(),
}) satisfies z.ZodType<SavedFavourite>;

const storageSchema = z.object({
  version: z.literal(version),
  favourites: z.array(favouriteSchema),
});

export class InvalidFavouritesDataError extends Error {}

export function favouritesKey(userId: number) {
  return `@globequest/favourites/v${version}/${userId}`;
}

export function parseFavourites(value: string | null): SavedFavourite[] {
  if (value === null) return [];

  let decoded: unknown;
  try {
    decoded = JSON.parse(value);
  } catch {
    throw new InvalidFavouritesDataError();
  }

  const parsed = storageSchema.safeParse(decoded);
  if (!parsed.success) throw new InvalidFavouritesDataError();

  const byCode = new Map<string, SavedFavourite>();
  for (const favourite of parsed.data.favourites) {
    const previous = byCode.get(favourite.cca3);
    if (!previous || favourite.savedAt >= previous.savedAt) byCode.set(favourite.cca3, favourite);
  }
  return Array.from(byCode.values());
}

export const favouritesStorage = {
  async load(userId: number): Promise<SavedFavourite[]> {
    return parseFavourites(await AsyncStorage.getItem(favouritesKey(userId)));
  },
  async save(userId: number, favourites: SavedFavourite[]) {
    await AsyncStorage.setItem(favouritesKey(userId), JSON.stringify({ version, favourites }));
  },
};
