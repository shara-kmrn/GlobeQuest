# AI usage

## Phase 01 — Application architecture and design system

- OpenAI Codex inspected the existing Expo project and used the installed SDK version to select the relevant Expo documentation.
- Codex implemented the feature directory layout, typed light and dark theme tokens, eight shared UI components, and a temporary interactive preview in `App.tsx`.
- The preview uses local React state for destination validation and theme switching. It uses the existing Expo entry point and installed Feather and safe-area packages.
- The empty `src/app`, `src/navigation`, `src/features`, `src/hooks`, `src/services`, `src/types`, `src/utils`, and `__tests__` directories are workspace scaffolding. Git records these directories when they contain tracked files.

## Verification

- `npx.cmd tsc --noEmit` passed.
- `npx.cmd expo lint App.tsx src` passed. Expo's lint setup added ESLint and the Expo ESLint configuration as development tooling.
- `npx.cmd --yes expo-doctor` passed all 20 checks.

## Student review

- Review of AI-assisted code: Pending.
- Student corrections: Pending.
- Physical-device verification of the preview: Pending.

## Phase 02 — Authentication and navigation

- The prompt asked Codex to implement DummyJSON sign-in and simulated registration, secure session restoration and logout, and the initial Redux store and native navigation.
- Codex added React Hook Form and Zod validation, a user-triggered public demo credential action, password visibility controls, and accessible feedback. The Home and Favourites tabs provide temporary screens.
- The store lives in `src/store/` to keep `src/app/` available for routes. The current entry point renders the installed React Navigation native stack and bottom tabs.
- The access and refresh tokens are saved together in Expo SecureStore. The auth API exposes only the required user fields to Redux and discards unused response fields. Redux DevTools are disabled because RTK Query mutation actions contain the request arguments.
- At launch, the app verifies saved credentials with `/auth/me` and refreshes rejected access tokens via `/auth/refresh`. Temporary failures offer a retry and retain the stored session. Rejected refresh credentials clear the saved session.
- DummyJSON `/users/add` returns the result of a simulated creation. The Login screen explains that new users cannot sign in and offers the public demo account.
- Student review, student corrections, and physical-device authentication testing: Pending.

### Authentication verification

- `npx.cmd tsc --noEmit` and `npx.cmd expo lint` passed.
- `npx.cmd --yes expo-doctor` passed all 20 checks.
- `npx.cmd expo export --platform ios --output-dir .expo/auth-phase-export` produced an iOS bundle. This was a bundling check.
- A live DummyJSON smoke test returned HTTP 200 for public demo login, current-user lookup, and token refresh, HTTP 403 for an invalid refresh token, and HTTP 201 for simulated registration. The test printed status and non-secret fields only.
- `git diff --check` passed.

## Phase 03 — Country discovery and details

- The prompt asked Codex to replace the Home placeholder with live country discovery and add an independent country details screen.
- The requested REST Countries v3.1 list and LKA detail URLs returned HTTP 200 with a deprecation payload and no data. The official v5 equivalents are `GET /countries/v5` and `GET /countries/v5/codes.alpha_3/LKA` on `api.restcountries.com`. Full access requires an account key. Codex used [Countrydrop](https://plainworkdigital.com/d20261017a29/api-reference), a public third-party v3.1-compatible service, to keep the mobile integration keyless. Countrydrop serves the upstream snapshot last changed on 25 February 2026 and applies free-tier request limits.
- Codex added a separate RTK Query API to the existing store. Country requests omit credentials. Runtime schemas normalize optional fields, deduplicate list records by `cca3`, and validate the returned detail code. Both queries retain unused results for five minutes.
- Home uses a virtualized, alphabetized list with pull-to-refresh. Reusable country cards, flag fallbacks, and detail rows share the existing theme. A typed native stack under the Home tab passes only the country code to the details screen.
- Live checks on Countrydrop returned HTTP 200 for the list and LKA details, and HTTP 404 for an unknown code. The app schemas accepted 250 unique list records and the Sri Lanka record with currency LKR and languages Sinhala and Tamil.
- TypeScript, ESLint, all 20 Expo Doctor checks, and `git diff --check` passed. The Expo iOS bundle exported successfully to the ignored `.expo/country-phase-export` directory.
- Student review, student corrections, and physical-device verification: Pending.
