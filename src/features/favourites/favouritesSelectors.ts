import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store/store';

const selectSavedByCode = (state: RootState) => state.favourites.byCode;

export const selectAllFavourites = createSelector([selectSavedByCode], (byCode) =>
  Object.values(byCode).reverse().sort((a, b) => b.savedAt - a.savedAt),
);

export const selectFavouritesCount = createSelector([selectAllFavourites], (favourites) => favourites.length);
export const selectIsFavourite = (state: RootState, countryCode: string) => Object.hasOwn(selectSavedByCode(state), countryCode);
export const selectFavouritesHydration = (state: RootState) => state.favourites.hydration;
export const selectFavouritesHydrationError = (state: RootState) => state.favourites.hydrationError;
export const selectFavouritesPersistence = (state: RootState) => state.favourites.persistence;
export const selectFavouritesPersistenceError = (state: RootState) => state.favourites.persistenceError;
