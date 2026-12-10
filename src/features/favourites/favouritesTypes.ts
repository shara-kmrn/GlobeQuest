import type { CountrySummary } from '../countries/countryTypes';

export interface SavedFavourite extends CountrySummary {
  savedAt: number;
}

export interface FavouritesSession {
  userId: number;
  requestId: string;
}

export interface FavouritesState {
  byCode: Record<string, SavedFavourite>;
  session: FavouritesSession | null;
  hydration: 'idle' | 'loading' | 'ready' | 'error';
  hydrationError?: string;
  persistence: 'idle' | 'saving' | 'error';
  persistenceError?: string;
  revision: number;
}
