import type { AuthUser } from '../../src/features/auth/authTypes';

export function loginFulfilled(id: number, requestId = `login-${id}`) {
  const payload: AuthUser = { id, firstName: 'Sample', lastName: 'User', username: 'sample', email: 'sample@example.test' };
  return {
    type: 'authApi/executeMutation/fulfilled',
    payload,
    meta: { arg: { endpointName: 'login' }, requestStatus: 'fulfilled', requestId },
  };
}

export const logoutFulfilled = {
  type: 'authApi/executeMutation/fulfilled',
  payload: null,
  meta: { arg: { endpointName: 'logout' }, requestStatus: 'fulfilled', requestId: 'logout' },
};
