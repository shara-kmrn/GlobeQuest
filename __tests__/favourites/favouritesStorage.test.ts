import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { waitFor } from '@testing-library/react-native';
import { createFavouritesListener } from '../../src/features/favourites/favouritesListener';
import { favouritesActions as actions, favouritesSlice } from '../../src/features/favourites/favouritesSlice';
import { favouritesKey, favouritesStorage, InvalidFavouritesDataError } from '../../src/features/favourites/favouritesStorage';
import { loginFulfilled } from '../fixtures/auth';
import { japan, sriLanka } from '../fixtures/countries';

const savedJapan = { ...japan, savedAt: 100 };

test('saved favourites round trip through the versioned key for their account only', async () => {
  await favouritesStorage.save(12, [savedJapan]);
  expect(favouritesKey(12)).toBe('@globequest/favourites/v1/12');
  expect(await favouritesStorage.load(12)).toEqual([savedJapan]);
  expect(await favouritesStorage.load(13)).toEqual([]);
  expect(AsyncStorage.setItem).toHaveBeenCalledWith(favouritesKey(12), expect.stringContaining('"version":1'));
});

test('corrupt storage is rejected and the original value is preserved', async () => {
  const key = favouritesKey(12);
  await AsyncStorage.setItem(key, '{broken');
  await expect(favouritesStorage.load(12)).rejects.toBeInstanceOf(InvalidFavouritesDataError);
  expect(await AsyncStorage.getItem(key)).toBe('{broken');
});

test('the listener serializes rapid updates and persists the final list', async () => {
  const listener = createFavouritesListener();
  const store = configureStore({
    reducer: { favourites: favouritesSlice.reducer },
    middleware: (getDefault) => getDefault().prepend(listener.middleware),
  });
  store.dispatch(loginFulfilled(12));
  await waitFor(() => expect(store.getState().favourites.hydration).toBe('ready'));

  let release: () => void = () => { throw new Error('First write has not started'); };
  jest.mocked(AsyncStorage.setItem).mockImplementationOnce((...args) => new Promise<void>((resolve) => {
    release = () => { void AsyncStorage.setItem(...args).then(resolve); };
  }));
  store.dispatch(actions.addFavourite(japan));
  store.dispatch(actions.addFavourite(sriLanka));
  store.dispatch(actions.removeFavourite('JPN'));
  await waitFor(() => expect(AsyncStorage.setItem).toHaveBeenCalledTimes(1));
  release();
  await waitFor(() => expect(store.getState().favourites.persistence).toBe('idle'));
  expect((await favouritesStorage.load(12)).map(({ cca3 }) => cca3)).toEqual(['LKA']);
  expect(await favouritesStorage.load(13)).toEqual([]);
});
