import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../../src/features/auth/authApi';
import { authSlice } from '../../src/features/auth/authSlice';
import { countriesApi } from '../../src/features/countries/countriesApi';
import { selectAllFavourites, selectFavouritesCount, selectIsFavourite } from '../../src/features/favourites/favouritesSelectors';
import { favouritesActions as actions, favouritesSlice } from '../../src/features/favourites/favouritesSlice';
import { loginFulfilled, logoutFulfilled } from '../fixtures/auth';
import { japan, sriLanka } from '../fixtures/countries';

function readyStore() {
  const store = configureStore({
    reducer: {
      auth: authSlice.reducer,
      favourites: favouritesSlice.reducer,
      [authApi.reducerPath]: authApi.reducer,
      [countriesApi.reducerPath]: countriesApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(authApi.middleware, countriesApi.middleware),
    enhancers: (getDefault) => getDefault({ autoBatch: false }),
  });
  const login = loginFulfilled(1);
  store.dispatch(login);
  store.dispatch(actions.restoreFavourites({ userId: 1, requestId: login.meta.requestId, favourites: [] }));
  return store;
}

test('adding a country creates one saved summary and repeated adds are idempotent', () => {
  const store = readyStore();
  store.dispatch(actions.addFavourite(japan));
  const revision = store.getState().favourites.revision;
  store.dispatch(actions.addFavourite(japan));
  expect(selectFavouritesCount(store.getState())).toBe(1);
  expect(selectIsFavourite(store.getState(), 'JPN')).toBe(true);
  expect(store.getState().favourites.revision).toBe(revision);
});

test('removing a country preserves the other saved entries', () => {
  const store = readyStore();
  store.dispatch(actions.addFavourite(japan));
  store.dispatch(actions.addFavourite(sriLanka));
  store.dispatch(actions.removeFavourite('JPN'));
  expect(selectAllFavourites(store.getState()).map(({ cca3 }) => cca3)).toEqual(['LKA']);
});

test('toggle adds an unsaved country and removes it on the next press', () => {
  const store = readyStore();
  store.dispatch(actions.toggleFavourite(japan));
  expect(selectIsFavourite(store.getState(), 'JPN')).toBe(true);
  store.dispatch(actions.toggleFavourite(japan));
  expect(selectIsFavourite(store.getState(), 'JPN')).toBe(false);
});

test('a stale hydration result cannot populate another signed-in account', () => {
  const store = readyStore();
  store.dispatch(loginFulfilled(2));
  store.dispatch(actions.restoreFavourites({
    userId: 1, requestId: 'login-1', favourites: [actions.addFavourite(japan).payload],
  }));
  expect(selectAllFavourites(store.getState())).toEqual([]);
  expect(store.getState().favourites).toMatchObject({ hydration: 'loading', session: { userId: 2 } });
});

test('logout clears both the authenticated user and in-memory favourites', () => {
  const store = readyStore();
  store.dispatch(actions.addFavourite(japan));
  expect(store.getState().auth.user?.id).toBe(1);
  store.dispatch(logoutFulfilled);
  expect(store.getState().auth.user).toBeNull();
  expect(selectFavouritesCount(store.getState())).toBe(0);
});
