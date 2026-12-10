import type { SerializedError } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { createSecureStorage, InvalidStoredValueError } from '../../services/secureStorage';
import { loginResponseSchema, registerResponseSchema, tokensSchema, userSchema } from './authSchemas';
import type { AuthUser, LoginRequest, RegisterRequest, RegisterResponse, SessionResult } from './authTypes';

const storage = createSecureStorage('globequest.auth.session', tokensSchema);
const expiredNotice = 'Your session expired. Sign in again to continue.';
const invalidResponse = { status: 'CUSTOM_ERROR', error: 'DummyJSON returned an unexpected response.' } as const;

function storageError(error: string) {
  return { error: { status: 'CUSTOM_ERROR', error } as const };
}

function statusOf(error: FetchBaseQueryError) {
  return error.status === 'PARSING_ERROR' ? error.originalStatus : error.status;
}

function accessRejected(error: FetchBaseQueryError) {
  const status = statusOf(error);
  return status === 401 || status === 403;
}

async function clearInvalidSession() {
  try {
    await storage.clear();
    return { data: { user: null, notice: expiredNotice } };
  } catch {
    return storageError('The expired session could not be removed from secure storage. Try again.');
  }
}

export function authErrorMessage(error: FetchBaseQueryError | SerializedError | undefined, fallback: string) {
  if (!error || !('status' in error)) return fallback;
  if (error.status === 'FETCH_ERROR' || error.status === 'TIMEOUT_ERROR') {
    return 'Could not reach DummyJSON. Check your connection and try again.';
  }
  if (error.status === 'CUSTOM_ERROR') return error.error;
  const { status } = error;
  if (typeof status === 'number' && status >= 500) return 'DummyJSON is temporarily unavailable. Try again shortly.';
  return fallback;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com', credentials: 'omit', timeout: 12000 }),
  endpoints: (build) => ({
    login: build.mutation<AuthUser, LoginRequest>({
      async queryFn(body, _api, _options, request) {
        const result = await request({ url: '/auth/login', method: 'POST', body });
        if (result.error) {
          if (statusOf(result.error) === 400 || accessRejected(result.error)) {
            return { error: { status: 'CUSTOM_ERROR', error: 'The username or password is incorrect.' } };
          }
          return { error: sanitizedError(result.error) };
        }
        const parsed = loginResponseSchema.safeParse(result.data);
        if (!parsed.success) return { error: invalidResponse };

        try {
          await storage.save(tokensSchema.parse(parsed.data));
          return { data: userSchema.parse(parsed.data) };
        } catch {
          return storageError('Your session could not be saved securely. Try signing in again.');
        }
      },
    }),
    register: build.mutation<RegisterResponse, RegisterRequest>({
      async queryFn(body, _api, _options, request) {
        const result = await request({ url: '/users/add', method: 'POST', body });
        if (result.error) return { error: sanitizedError(result.error) };
        const parsed = registerResponseSchema.safeParse(result.data);
        return parsed.success ? { data: parsed.data } : { error: invalidResponse };
      },
    }),
    restoreSession: build.mutation<SessionResult, void>({
      async queryFn(_arg, _api, _options, request) {
        let tokens;
        try {
          tokens = await storage.read();
        } catch (error) {
          if (error instanceof InvalidStoredValueError) return clearInvalidSession();
          return storageError('Your saved session could not be read from secure storage. Try again.');
        }
        if (!tokens) return { data: { user: null } };

        const getUser = (accessToken: string) => request({
          url: '/auth/me', headers: { Authorization: `Bearer ${accessToken}` },
        });

        let current = await getUser(tokens.accessToken);
        if (current.error && accessRejected(current.error)) {
          const refreshed = await request({
            url: '/auth/refresh', method: 'POST', body: { refreshToken: tokens.refreshToken },
          });
          if (refreshed.error) {
            if (statusOf(refreshed.error) === 400 || accessRejected(refreshed.error)) return clearInvalidSession();
            return { error: sanitizedError(refreshed.error) };
          }

          const parsed = tokensSchema.safeParse(refreshed.data);
          if (!parsed.success) return { error: invalidResponse };
          try {
            await storage.save(parsed.data);
          } catch {
            return storageError('Your refreshed session could not be saved securely. Try again.');
          }

          current = await getUser(parsed.data.accessToken);
          if (current.error && accessRejected(current.error)) return clearInvalidSession();
        }

        if (current.error) return { error: sanitizedError(current.error) };
        const parsed = userSchema.safeParse(current.data);
        return parsed.success ? { data: { user: parsed.data } } : { error: invalidResponse };
      },
    }),
    logout: build.mutation<null, void>({
      async queryFn() {
        try {
          await storage.clear();
          return { data: null };
        } catch {
          return storageError('Could not remove your saved session. Try signing out again.');
        }
      },
    }),
  }),
});

function sanitizedError(error: FetchBaseQueryError): FetchBaseQueryError {
  const status = statusOf(error);
  if (typeof status === 'number') return { status, data: null };
  if (status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR') return { status, error: 'Request failed.' };
  return invalidResponse;
}
