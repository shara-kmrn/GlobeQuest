import { configureStore } from '@reduxjs/toolkit';
import * as SecureStore from 'expo-secure-store';
import { authApi } from '../../src/features/auth/authApi';
import { authSlice } from '../../src/features/auth/authSlice';
import { loginFulfilled } from '../fixtures/auth';

const key = 'globequest.auth.session';
const tokens = { accessToken: 'fixture-access', refreshToken: 'fixture-refresh' };

function makeStore() {
  return configureStore({
    reducer: { auth: authSlice.reducer, [authApi.reducerPath]: authApi.reducer },
    middleware: (getDefault) => getDefault().concat(authApi.middleware),
    // The tests read store state directly, so no React Native frame callback is needed.
    enhancers: (getDefault) => getDefault({ autoBatch: false }),
  });
}

test('login saves tokens in SecureStore and returns only the profile to Redux', async () => {
  const profile = loginFulfilled(1).payload;
  jest.mocked(fetch).mockResolvedValueOnce(new Response(JSON.stringify({ ...profile, ...tokens })));
  const store = makeStore();
  const result = await store.dispatch(authApi.endpoints.login.initiate({
    username: 'sample', password: 'fixture-password',
  })).unwrap();
  expect(result).toEqual(profile);
  expect(store.getState().auth.user).toEqual(profile);
  expect(SecureStore.setItemAsync).toHaveBeenCalledWith(key, JSON.stringify(tokens));
  expect(JSON.stringify(store.getState())).not.toContain(tokens.accessToken);
});

test('restoring malformed secure storage clears the session before making a network call', async () => {
  jest.mocked(SecureStore.getItemAsync).mockResolvedValueOnce('{invalid');
  const store = makeStore();
  const result = await store.dispatch(authApi.endpoints.restoreSession.initiate()).unwrap();
  expect(result.user).toBeNull();
  expect(store.getState().auth.initialization).toBe('ready');
  expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith(key);
  expect(fetch).not.toHaveBeenCalled();
});
