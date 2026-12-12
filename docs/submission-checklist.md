# GlobeTrail submission checklist

IN3210 Mobile Applications Development, Assignment 2. Deadline supplied in the brief is **13 December 2026 at 11:59 PM**. Confirm the submission portal's time zone and upload instructions.

## Requirements traceability

The marks below are the rubric weights. Automated checks and source inspection cover specific behaviours. The device checklist remains pending.

| Assignment requirement | Implementation location | Verification evidence | Status | Remaining action |
| --- | --- | --- | --- | --- |
| Authentication and validation (15) | [Schemas](../src/features/auth/authSchemas.ts), [auth API](../src/features/auth/authApi.ts), [SecureStore adapter](../src/services/secureStorage.ts) | Validation, token storage, invalid restore and logout tests | Automated verification passed | Verify sign-in, simulated registration, greeting, restoration, and logout on iPhone |
| Navigation (10) | [Root](../src/navigation/RootNavigator.tsx), [route types](../src/navigation/types.ts), [Home](../src/navigation/HomeNavigator.tsx) and [Favourites](../src/navigation/FavouritesNavigator.tsx) stacks | TypeScript verifies typed country-code routes and navigator wiring | Implemented | Verify tab switching, Back, and authenticated route protection |
| API and data display (15) | [Country queries](../src/features/countries/countriesApi.ts), [normalization](../src/features/countries/countryUtils.ts), [cards](../src/features/countries/components/CountryCard.tsx), [details](../src/features/countries/screens/CountryDetailsScreen.tsx) | Normalization tests and source inspection of independent details query and retry | Implemented | Verify live data, flag images, loading, empty and retry on device |
| State and persistence (15) | [Store](../src/store/store.ts), [favourites slice](../src/features/favourites/favouritesSlice.ts), [listener](../src/features/favourites/favouritesListener.ts) | Tests cover duplicate prevention, stale hydration, account isolation, and ordered saves | Automated verification passed | Verify actual AsyncStorage across a restart |
| Smart Search twist (10) | [Home](../src/features/countries/screens/HomeScreen.tsx), [debounce](../src/features/search/useDebounce.ts), [filters](../src/features/search/searchUtils.ts) | Search, fake timer and chip tests; code inspection confirms cached local filtering | Automated verification passed | Demonstrate delay, combined filters, reset, and no-results |
| UI, UX and responsiveness (10) | [Shared UI](../src/components), [tokens](../src/theme/tokens.ts) | Button, input and selected-chip tests; 44 pt / 48 dp tokens inspected | Manual verification pending | Check keyboard, touch targets, text at larger sizes, status bar, and both palettes |
| Code quality and best practices (15) | [TypeScript config](../tsconfig.json), [ESLint config](../eslint.config.js), [Jest config](../jest.config.js), [tests](../__tests__) | Current counts and tooling results in the [README](../README.md#testing-and-code-quality) | Automated verification passed | Retain clean checks after the student correction |
| Git history, README and Key decisions (5) | Feature commits through `e346902`, [README](../README.md), [AI usage](../AI_USAGE.md) | Local `dev` history and configured GitHub remote inspected. Nine iPhone captures linked in the [README gallery](../README.md#screenshots). | Screenshots documented | Confirm public access to the submitted branch |
| Demo video (5) | [Timed storyboard](demo-video-plan.md) | Recording plan prepared | Missing | Record and narrate the actual demo, then check runtime is under three minutes |
| Persistent Dark Mode (up to +5) | [Provider](../src/theme/ThemeProvider.tsx), [storage](../src/theme/themeStorage.ts), [root](../src/navigation/RootNavigator.tsx) | Theme hydration, fallback and save/retry tests | Automated verification passed | Verify dark and light restarts in Expo Go |
| Android release APK (optional) | No release APK in repository | iOS JavaScript bundle check only | Not applicable to required deliverables | Build and verify an APK only if submitting one |

## iPhone manual test checklist

Leave these unchecked until performed on the device.

### Authentication and navigation

- [ ] Submit empty inputs and invalid credentials. Verify field and sign-in errors.
- [ ] Try invalid registration details, then valid sample details. Verify the simulated result and return to Login.
- [ ] Sign in with the public demo account and verify the greeting displays the user's name.
- [ ] Reopen while signed in and verify session restoration. Log out and confirm Back cannot reopen Home.

### Country discovery

- [ ] Verify flags, names, capitals, region and population on Home. Pull to refresh and observe loading.
- [ ] Open Details from Home and Favourites. Verify content and Back to the originating list.
- [ ] With Metro reachable, interrupt external network access and trigger a load or refresh. Verify error and Retry, then restore connectivity. Check the general empty state if a test environment can return an empty list.

### Favourites

- [ ] Add from Home and Details, verify both hearts stay in sync, remove from Favourites, and verify the empty state.
- [ ] Save two countries, wait for storage, force-close, and reopen. Verify both saves persist.
- [ ] Sign in to the other public account and verify its separate list. Return to the first account and verify the original list.

### Smart Search

- [ ] Try `Japan`, `Tokyo`, `Jap`, and `SRI LANKA`. Type quickly and observe the approximate 500 ms pause after the final edit.
- [ ] Filter by Europe alone, then combine `Japan` with Asia and Europe. Confirm the latter shows the no-results state.
- [ ] Clear the query while typing and confirm the region stays selected. Use **Clear Filters** and verify the full list returns.

### Theme and UI

- [ ] Switch Light and Dark Mode and verify both restore after a restart.
- [ ] Verify the selected theme stays after logout and across accounts. Switch themes while a search and saved favourites are active.
- [ ] Check keyboard focus, scrolling, text readability, touch targets, safe areas, header and status-bar appearance in both themes.

## Key decisions review

Write the final decisions in your own words after inspecting the code.

1. **RTK Query and Redux Toolkit.** Which values should be shared across screens, and which are remote query state? What happens if the same query is already cached? See [store](../src/store/store.ts) and [country API](../src/features/countries/countriesApi.ts).
2. **Feature boundaries.** Where would you change a country response, a saved record, or a shared button? Which screens could each change affect? See [features](../src/features) and [shared components](../src/components).
3. **Debounced local search.** Why apply text after 500 ms, and why does selecting a region work immediately? How does that affect Countrydrop traffic? See [Home](../src/features/countries/screens/HomeScreen.tsx), [debounce](../src/features/search/useDebounce.ts), and [filtering](../src/features/search/searchUtils.ts).

## Student correction opportunities

These are review options. The student should inspect the behaviour, decide whether to make the change personally, and record the actual result in [AI_USAGE.md](../AI_USAGE.md).

### Reject a whitespace-only password without altering valid input

- **File and symbol** [src/features/auth/authSchemas.ts](../src/features/auth/authSchemas.ts), `loginSchema`.
- **Current excerpt** `password: z.string().min(1, 'Enter your password.'),`
- **Behaviour and impact** Input containing only spaces reaches the login API because its length is nonzero. A local validation message can avoid that request.
- **Manual correction** Add a refinement that checks `value.trim().length > 0` on the original string. Keep the string itself intact so a password containing meaningful surrounding spaces is submitted exactly as entered.
- **Verify and test** Enter a whitespace-only password and confirm the field error. Run [auth schema tests](../__tests__/auth/authSchemas.test.ts) and retain the test that preserves password spaces. A new whitespace-only test would be useful.

### Declare Jest once as development tooling

- **Files and section** [package.json](../package.json) and [package-lock.json](../package-lock.json), root dependency lists.
- **Current excerpts** `dependencies` contains `"jest": "30.5.2"`, and `devDependencies` contains `"jest": "~30.5.2"`.
- **Behaviour and impact** The same tool has two declarations with different ranges. This obscures which version policy owns Jest and complicates dependency maintenance.
- **Manual correction** Remove the duplicate entry from `dependencies`, keep the Expo-compatible development entry, and run `npm.cmd install --package-lock-only` to regenerate lock metadata.
- **Verify and test** Inspect both root manifests, run `npm.cmd ls jest --depth=0`, then rerun the existing test suite and Expo Doctor. A unit test for this manifest cleanup is unnecessary.

## Submission handoff

An anonymous GitHub API check confirmed that the repository is public and that remote `dev` matched local commit `e346902` at the start of Phase 08. GitHub defaults to `main`, so verify the exact branch in the final submission link. Phase 08 documentation is local until it is committed and published. The tracked-file audit found app icons and splash artwork, with no screen captures, tracked generated output, common credential-pattern matches, or files larger than 1 MB. The pattern scan was limited to current tracked files.

- [x] Add the nine available [iPhone captures](screenshots/README.md) to the README.
- [ ] Optional. Capture dark-mode Home as a standalone image. Dark mode is already shown in Favourites and Empty Search Results.
- [ ] Write at least three Key decisions in the main README.
- [ ] Personally make and document an actual AI-output correction, including its reason and verification.
- [ ] Complete the iPhone checklist and record the [student-narrated video](demo-video-plan.md).
- [ ] Confirm unauthenticated GitHub access and that the submitted link opens the branch with the final source, documentation, and feature history.
- [ ] Upload or submit the requested links according to the assignment portal.
