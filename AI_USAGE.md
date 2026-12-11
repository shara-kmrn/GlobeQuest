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

## Phase 04 — Persistent favourites

- The prompt asked Codex to implement per-account saved destinations across Home, Country Details, and Favourites using Redux Toolkit and the installed AsyncStorage package.
- The favourites slice indexes records by `cca3` and stores a small country summary with a save timestamp. Typed selectors drive every heart and the newest-first wishlist. Card navigation and the heart use separate touch targets.
- The storage format is versioned and validated. Each account has its own `@globequest/favourites/v1/{userId}` key. Authentication continues to use SecureStore. The README documents the existing Countrydrop provider.
- Login and session restoration start hydration. Buttons stay disabled while loading. The listener queues reads and writes by user ID, including pending saves across logout, and the reducer rejects stale session responses. Logout immediately clears the Redux list. Read and write failures have retry actions. Malformed data is retained in storage and reported as a load failure.
- The Favourites tab has its own typed stack and uses the shared Country Details screen. It passes only `countryCode`, so Back returns to the originating list and Details can fetch independently.
- A Node smoke check with mocked native storage exercised validation, hydration guards, add/remove idempotence, selectors, rapid toggles, logout, account isolation, fresh-store restoration, stale reads, and retries after read/write failures. Live HTTP checks confirmed two public DummyJSON accounts and the existing Countrydrop Sri Lanka lookup returned HTTP 200.
- `npx.cmd tsc --noEmit`, `npx.cmd expo lint`, and `git diff --check` passed. Expo Doctor passed all 20 checks, and the iOS bundle exported to the ignored `.expo/favourites-phase-export` directory.
- Jest is not configured. For the testing phase, cover the slice actions, duplicate prevention, storage keys and version validation, write ordering, stale hydration, and retry paths. Device tests should cover real AsyncStorage after a force-close and navigation from each tab.
- Saved summaries work while the country service is unavailable once the authenticated app is accessible. Flags still depend on the image cache or network, and an interrupted or failed save may leave the last successfully written snapshot on disk.
- Student review, student corrections, and physical-device verification: Pending.

## Phase 05 — Smart Search

- The prompt asked Codex to implement the assigned Smart Search twist on Home, including a debounce, region chips, and a no-results state.
- The reusable `useDebounce` hook maintains an applied value and cancels its timer when its input or delay changes or when it unmounts. Home applies typed queries after 500 ms and uses the hook's immediate update to cancel pending searches on clear.
- Pure utilities normalize case, whitespace, and common accent marks, then partially match the common name, official name when available, and every listed capital. Text and region restrictions are combined using AND logic. Region chips use the supported regions found in the normalized list. All includes records with missing or unexpected regions.
- Home memoizes the alphabetized RTK Query dataset independently of the search. Filtering depends on that dataset, the applied query, and the selected region. The existing argument-free country-list query handles initial loading, pull-to-refresh, and retry. Search and chip handlers only update local UI state.
- The search field, region chips, counts, clear actions, and no-results state reuse the app theme and shared components. Home retains local filters while its navigation screen stays mounted. Search covers fields in the country-list response, and the feature does not query each country's details.
- A live Countrydrop check returned HTTP 200 with 250 records, official names on all 250, and the six expected region labels.
- Local smoke checks passed for partial, case-insensitive, whitespace-normalized, and accent-insensitive matching, multiple capitals, regions, missing fields, and frozen input. A simulated hook with fake timers checked the 500 ms delay, latest value, immediate clear, delay changes, and unmount cleanup.
- An instrumented RTK Query smoke check with mocked fetch recorded one request on initial load, zero additional requests during local filtering and clear, and one for an explicit refresh. Live DummyJSON demo login and current-user lookup both returned HTTP 200.
- Jest is not configured. The dedicated testing phase can port the utility and timer cases into Jest and exercise the search input, empty-state reset, and navigation in a mounted screen.
- After the interruption, Codex audited the existing implementation on `dev` and preserved the application source. The rerun of `npx.cmd tsc --noEmit`, `npx.cmd expo lint`, `npx.cmd --yes expo-doctor` (20 of 20 checks), and `git diff --check` passed. A fresh Node smoke check passed for search utilities and simulated debounce timers, including immediate clear, delay changes, and unmount cleanup.
- Student review, corrections, and physical-device verification: Pending.
- The iOS bundle export passed and wrote to the ignored `.expo/smart-search-phase-export` directory.

## Phase 06 — Persistent Dark Mode

- The prompt asked Codex to extend the existing light and dark themes with device-local persistence. ThemeProvider now owns mode and storage status. AsyncStorage stores only the validated mode under a versioned key, separate from favourites and SecureStore.
- Theme and authentication restoration start in parallel. Normal routes wait for both to resolve. Missing or malformed values fall back to Light Mode, and the startup read schedules no default write. Saves are serialized. The GlobeQuest header reports failures and offers a retry.
- React Navigation receives the active palette through the existing container. Expo StatusBar follows the mode, and shared text inputs request the matching iOS keyboard appearance. Codex audited authentication, Home and Smart Search, Country Details, Favourites, navigation, and shared component colour usage. Existing tokens cover their shared colour roles.
- A force-close before the final write may restore the last successful save. Native launch appearance is outside this JavaScript startup gate.
- Jest is not configured. Future tests should cover mounted startup gating, failure recovery, rapid toggle sequences, and a real restart with AsyncStorage.
- TypeScript, Expo lint, and all 20 Expo Doctor checks passed. The iOS bundle exported to the ignored `.expo/theme-phase-export` directory.
- `git diff --check` passed. A Node smoke check with mocked AsyncStorage passed for invalid and missing values, no default write on load, ordered rapid saves, and recovery after read and write failures.
- Student review, student corrections, and physical-device testing: Pending.

## Phase 07 — Jest testing and code quality

- The prompt asked Codex to add deterministic regression tests for the existing Expo SDK 58 application. The suite uses Jest, the `jest-expo` preset, React Native Testing Library, its compatible renderer, and Jest TypeScript types. The Expo preset handles React Native and TypeScript transforms, with an additional allowlist for the Redux dependencies that can resolve to ESM.
- Tests exercise authentication validation and SecureStore boundaries, country normalization, Smart Search and debounce, favourites reducers and per-account persistence, theme persistence, and shared UI controls. AsyncStorage uses its supplied Jest mock. SecureStore and Feather rendering are mocked at their boundaries. The fetch mock rejects unexpected requests and supplies synthetic responses for authentication tests.
- The interrupted work left test packages in runtime dependencies and the documented commands without scripts. Codex moved the packages to development dependencies, synchronized the lockfile, added the scripts, and scoped Jest globals to test linting. Jest 30.5.2 matches the Expo SDK recommendation. The remaining direct test dependencies are jest-expo 58.0.16, React Native Testing Library 14.1.1, test-renderer 1.3.0, and @types/jest 30.0.0.
- The debounce assertion now checks cancellation of its own timer. Two test stores disable Redux frame batching because a renderer callback could outlive the test environment. These changes apply to the tests only.
- Jest coverage ran 9 suites and 37 tests successfully, with 0 failures or skips. Coverage across `src/` was 40.26% statements, 22.22% branches, 42.46% functions, and 41.92% lines. TypeScript, Expo lint, Expo Doctor (20/20), `git diff --check`, and the iOS export passed.
- Student review, student corrections, and physical-device testing remain pending. The student can run the authentication and country discovery flows in Expo Go and compare device behaviour with the mocked session, keyboard, and storage tests.

## Phase 08 — Documentation and submission preparation

- OpenAI Codex audited the local `dev` branch, the feature commits, the source and dependency configuration, and the tracked assets. An anonymous GitHub API check confirmed the configured repository is public and that its published `dev` matched the starting local commit. GitHub defaults to `main`.
- Codex wrote and checked the technical README, the [requirements and manual testing checklist](docs/submission-checklist.md), the [screenshot capture guide](docs/screenshots/README.md), and the [student-narrated demo plan](docs/demo-video-plan.md). The existing phase records are retained. This phase changed documentation only.
- Fresh verification passed 9 Jest suites and 37 tests with 0 failures or skips. Coverage was 40.26% statements, 22.22% branches, 42.46% functions, and 41.92% lines. TypeScript, ESLint, Expo Doctor (20/20), and the iOS JavaScript export passed. Tests mocked storage and API requests, and the export did not exercise a physical device.
- No actual screenshots or student-performed correction were found in the supplied project records. The repository contains app and splash artwork. Student-authored decisions, screenshots, iPhone testing, and the actual video remain pending.
- The [student correction opportunities](docs/submission-checklist.md#student-correction-opportunities) are suggestions based on current source. Codex left both changes for the student to consider and make personally.

### Student correction — pending student completion

| Field | Student entry |
| --- | --- |
| File | |
| Original AI-generated behaviour | |
| Change personally made by the student | |
| Reason for the change | |
| Verification performed | |
| Actual result | |
