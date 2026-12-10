export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  firstName: string;
  lastName: string;
  email: string;
}

export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse extends AuthUser, AuthTokens {}

export interface RegisterResponse {
  id: number;
}

export interface SessionResult {
  user: AuthUser | null;
  notice?: string;
}
