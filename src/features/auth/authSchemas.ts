
import { z } from 'zod';
import type { AuthTokens, AuthUser, LoginResponse, RegisterResponse } from './authTypes';

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Enter your username.'),

  password: z.string()
    .min(1, 'Enter your password.')
    .refine(
      (value) => value.length === 0 || value.trim().length > 0,
      {
        message: 'Password cannot contain only spaces.',
      }
    ),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(1, 'Enter your full name.'),

  username: z.string().trim().min(3, 'Use at least 3 characters.'),

  email: z.string().trim().pipe(
    z.email('Enter a valid email address.')
  ),

  password: z.string()
    .min(8, 'Use at least 8 characters.')
    .refine(
      (value) => value.length < 8 || value.trim().length > 0,
      {
        message: 'Password cannot contain only spaces.',
      }
    ),

  confirmPassword: z.string().min(1, 'Confirm your password.'),

}).refine(({ password, confirmPassword }) => password === confirmPassword, {
  path: ['confirmPassword'],
  message: 'Passwords must match.',
});

export const userSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  username: z.string(),
  email: z.string(),
}) satisfies z.ZodType<AuthUser>;

export const tokensSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
}) satisfies z.ZodType<AuthTokens>;

export const loginResponseSchema = userSchema.extend(
  tokensSchema.shape
) satisfies z.ZodType<LoginResponse>;

export const registerResponseSchema = z.object({
  id: z.number(),
}) satisfies z.ZodType<RegisterResponse>;

export type LoginFields = z.infer<typeof loginSchema>;
export type RegisterFields = z.infer<typeof registerSchema>;
