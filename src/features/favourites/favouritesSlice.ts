import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../auth/authApi';
import type { CountrySummary } from '../countries/countryTypes';
import type { FavouritesSession, FavouritesState, SavedFavourite } from './favouritesTypes';

const initialState: FavouritesState = {
  byCode: {}, session: null, hydration: 'idle', persistence: 'idle', revision: 0,
};

function startSession(userId: number, requestId: string): FavouritesState {
  return { ...initialState, session: { userId, requestId }, hydration: 'loading' };
}

function snapshot(country: CountrySummary) {
  const saved: SavedFavourite = {
    cca3: country.cca3,
    name: { common: country.name.common },
    capital: [...country.capital],
    region: country.region,
    population: country.population,
    flags: country.flags?.png ? { png: country.flags.png } : undefined,
    savedAt: Date.now(),
  };
  return { payload: saved };
}

function markChanged(state: FavouritesState) {
  state.revision += 1;
  state.persistence = 'saving';
  state.persistenceError = undefined;
}

interface SaveResult extends FavouritesSession {
  revision: number;
  error?: string;
}

export const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite: {
      prepare: snapshot,
      reducer(state, { payload }: PayloadAction<SavedFavourite>) {
        if (state.hydration !== 'ready' || state.byCode[payload.cca3]) return;
        state.byCode[payload.cca3] = payload;
        markChanged(state);
      },
    },
    removeFavourite(state, { payload }: PayloadAction<string>) {
      if (state.hydration !== 'ready' || !state.byCode[payload]) return;
      delete state.byCode[payload];
      markChanged(state);
    },
    toggleFavourite: {
      prepare: snapshot,
      reducer(state, { payload }: PayloadAction<SavedFavourite>) {
        if (state.hydration !== 'ready') return;
        if (state.byCode[payload.cca3]) delete state.byCode[payload.cca3];
        else state.byCode[payload.cca3] = payload;
        markChanged(state);
      },
    },
    retryHydration(state) {
      if (state.hydration !== 'error') return;
      state.hydration = 'loading';
      state.hydrationError = undefined;
    },
    restoreFavourites(state, { payload }: PayloadAction<FavouritesSession & { favourites: SavedFavourite[] }>) {
      if (state.session?.requestId !== payload.requestId || state.session.userId !== payload.userId
        || state.hydration !== 'loading') return;
      state.byCode = Object.fromEntries(payload.favourites.map((item) => [item.cca3, item]));
      state.hydration = 'ready';
    },
    hydrationFailed(state, { payload }: PayloadAction<FavouritesSession & { error: string }>) {
      if (state.session?.requestId !== payload.requestId || state.session.userId !== payload.userId
        || state.hydration !== 'loading') return;
      state.hydration = 'error';
      state.hydrationError = payload.error;
    },
    retrySave(state) {
      if (state.hydration === 'ready' && state.persistence === 'error') markChanged(state);
    },
    saveFinished(state, { payload }: PayloadAction<SaveResult>) {
      if (state.session?.requestId !== payload.requestId || state.session.userId !== payload.userId
        || state.revision !== payload.revision) return;
      state.persistence = payload.error ? 'error' : 'idle';
      state.persistenceError = payload.error;
    },
  },
  extraReducers(builder) {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (_state, { payload, meta }) =>
        startSession(payload.id, meta.requestId),
      )
      .addMatcher(authApi.endpoints.restoreSession.matchFulfilled, (_state, { payload, meta }) =>
        payload.user ? startSession(payload.user.id, meta.requestId) : initialState,
      )
      .addMatcher(authApi.endpoints.logout.matchFulfilled, () => initialState);
  },
});

export const favouritesActions = favouritesSlice.actions;
