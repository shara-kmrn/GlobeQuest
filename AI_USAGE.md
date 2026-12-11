# AI Usage

## AI Tools Used

- OpenAI Codex
- ChatGPT

## Purpose of AI Usage

AI tools were used to assist with the development of GlobeQuest in the following areas:

- Project planning and feature-based architecture.
- UI design, reusable components, and theme management.
- Authentication, form validation, and secure session storage.
- Country API integration and navigation.
- Redux state management and persistent favourites.
- Debounced Smart Search and region filtering.
- Persistent Dark Mode.
- Automated testing, debugging, and documentation.

## Student Review and Correction

### Password Validation

**Files modified:**

- `src/features/auth/authSchemas.ts`
- `__tests__/auth/authSchemas.test.ts`

**Original issue:**

The AI-generated authentication schemas validated password length but accepted passwords containing only whitespace.

**Correction:**

With ChatGPT guidance, I manually updated the login and registration schemas using Zod's conditional `.refine()` validation to reject whitespace-only passwords without changing the original password value.

The initial change caused duplicate validation errors for empty passwords. After identifying this through a failed Jest test, I applied a revised condition to preserve the existing validation behaviour.

**Reason:**

This correction prevents invalid password submissions and avoids duplicate validation errors.

## Verification

I added two regression tests for whitespace-only passwords and executed the verification commands.

- Jest: 39 tests passed across 9 test suites.
- TypeScript: Passed.
- ESLint: Passed.
- Git diff check: Passed.

Physical-device verification is pending.

## AI Assistance Disclosure

Codex assisted with application implementation, while ChatGPT provided development guidance, debugging suggestions, and assistance with the password validation correction and regression tests. I manually applied the correction and ran the verification commands.