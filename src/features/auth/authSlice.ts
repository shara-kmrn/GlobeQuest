import { createSlice } from '@reduxjs/toolkit';
import { authApi, authErrorMessage } from './authApi';
import type { AuthUser } from './authTypes';

interface AuthState {
  user: AuthUser | null;
  initialization: 'pending' | 'ready' | 'failed';
  sessionError?: string;
  notice?: string;
}

const initialState: AuthState = { user: null, initialization: 'pending' };

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addMatcher(authApi.endpoints.restoreSession.matchPending, (state) => {
        state.initialization = 'pending';
        state.sessionError = undefined;
      })
      .addMatcher(authApi.endpoints.restoreSession.matchFulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.notice = payload.notice;
        state.initialization = 'ready';
      })
      .addMatcher(authApi.endpoints.restoreSession.matchRejected, (state, { payload }) => {
        state.initialization = 'failed';
        state.sessionError = authErrorMessage(payload, 'Your session could not be verified. Try again.');
      })
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
        state.user = payload;
        state.notice = undefined;
      })
      .addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
        state.user = null;
        state.notice = undefined;
      });
  },
});
