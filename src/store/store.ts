import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/authApi';
import { authSlice } from '../features/auth/authSlice';

export const store = configureStore({
  reducer: { auth: authSlice.reducer, [authApi.reducerPath]: authApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(authApi.middleware),
  // RTK Query mutation actions carry form arguments. Keep them out of DevTools.
  devTools: false,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
