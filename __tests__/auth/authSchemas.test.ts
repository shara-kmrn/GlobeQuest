import { loginSchema, registerSchema } from '../../src/features/auth/authSchemas';

const registration = {
  fullName: '  Sample User ', username: ' sample ', email: ' sample@example.test ',
  password: 'fixture-password', confirmPassword: 'fixture-password',
};

test('login trims the username and preserves the password exactly', () => {
  expect(loginSchema.parse({ username: ' sample ', password: ' pass ' }))
    .toEqual({ username: 'sample', password: ' pass ' });
});

test('login reports both a blank username and a missing password', () => {
  const result = loginSchema.safeParse({ username: '  ', password: '' });
  expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(['username', 'password']);
});

test('registration normalizes valid text fields', () => {
  expect(registerSchema.parse(registration)).toMatchObject({
    fullName: 'Sample User', username: 'sample', email: 'sample@example.test',
  });
});

test('registration reports required name, minimum lengths, and malformed email', () => {
  const result = registerSchema.safeParse({
    ...registration, fullName: ' ', username: 'ab', email: 'invalid', password: 'short', confirmPassword: 'short',
  });
  expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(['fullName', 'username', 'email', 'password']);
});

test('registration points a mismatched password at the confirmation field', () => {
  const result = registerSchema.safeParse({ ...registration, confirmPassword: 'different-fixture' });
  expect(result.error?.issues).toEqual([expect.objectContaining({ path: ['confirmPassword'] })]);
});
