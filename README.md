# GlobeTrail – Explore Beyond Borders

GlobeTrail is a mobile country discovery app for IN3210 Mobile Applications Development, Assignment 2: Build Your Own Discovery App. Browse countries, explore their details, and save destinations to a personal travel wishlist. The assigned domain is **Travel & Countries**, the assigned twist is **Smart Search**, and the selected bonus feature is **Persistent Dark Mode**.

GlobeTrail uses the teal globe-and-trail artwork for its app icon, in-app header, and web favicon. The Android adaptive icon uses separate colour and monochrome foreground assets. The native splash uses the transparent mark on a navy background. Expo Go can preview the in-app branding. Use a standalone release build to verify the installed icon and native splash on an iPhone. [Expo splash screen documentation](https://docs.expo.dev/versions/v58.0.0/sdk/splash-screen/)

The supplied artwork is archived under `docs/branding` and is available for future design edits. [Original GlobeTrail artwork](docs/branding/globetrail-original.png)

## Features

| Area | What you can do |
| --- | --- |
| Authentication | Sign in with a public DummyJSON demo account, try simulated registration, restore a saved session, and log out. |
| Discovery | Browse flags, names, capitals, regions, and populations. Refresh the list and open country details. Loading, empty, and retry states cover different request outcomes. |
| Smart Search | Match common or official names and capitals. Combine text with a region chip, see the result count, clear the query, or reset both filters. |
| Favourites | Save or remove countries from Home and Details, then view or remove them in the Favourites tab. Saves persist per account on the device. |
| Appearance | Switch between Light and Dark Mode. The preference carries across app restarts and account changes. |

## Run in Expo Go

You need Git, npm, an internet connection, and an iPhone with Expo Go compatible with SDK 58. Use Node.js 22 LTS (22.13.0 or later in the 22.x line). [Expo SDK compatibility](https://docs.expo.dev/versions/v58.0.0/#each-expo-sdk-version-depends-on-a-react-native-version)

```powershell
git clone --branch dev https://github.com/shara-kmrn/GlobeQuest.git
cd GlobeQuest
npm ci
npx expo start
```

Keep the computer and iPhone on the same Wi-Fi network. Scan the Metro QR code with the iPhone Camera and open it in Expo Go. If Expo CLI or Expo Go requests sign-in, sign in with the same Expo account on both devices. If PowerShell blocks `npm.ps1` or `npx.ps1`, use `npm.cmd ci` and `npx.cmd expo start`. If the phone cannot connect, verify the network and allow Metro through the Windows firewall on the private network. For stale bundles, restart with `npx.cmd expo start --clear`. [Expo device setup](https://docs.expo.dev/get-started/start-developing/)

### Public demo account

| Username | Password | Use |
| --- | --- | --- |
| `emilys` | `emilyspass` | Tap **Use demo credentials**, then **Sign In**. |
| `michaelw` | `michaelwpass` | Enter manually to demonstrate account-specific favourites. Verified in the Phase 04 API check. |

Registration accepts sample details and displays a simulated success response. The newly entered account cannot sign in through DummyJSON. [DummyJSON authentication](https://dummyjson.com/docs/auth) · [DummyJSON users](https://dummyjson.com/docs/users)

## Technology stack

Versions below are resolved in [package-lock.json](package-lock.json).

| Technology | Version | Use |
| --- | --- | --- |
| Expo / React Native / React | 58.1.3 / 0.88.2 / 19.3.0 | Development runtime and mobile UI |
| TypeScript | 6.0.3 | Strict typing for application code and tests |
| React Navigation | Native 7.5.3, native stack 7.21.2, bottom tabs 7.22.1 | Auth stack, tabs, and country details |
| Redux Toolkit / RTK Query | 2.16.0 | Auth and favourites state, requests, caching, and persistence listeners |
| React Hook Form / Zod | 7.93.0 / 4.6.7 | Forms and runtime validation |
| Expo SecureStore / AsyncStorage | 58.0.4 / 2.2.0 | Session tokens, account favourites, and device theme preference |
| Feather via Expo Vector Icons | 15.1.1 | Controls, tab icons, and state indicators |
| Jest / jest-expo / React Native Testing Library | 30.5.2 / 58.0.16 / 14.1.1 | Automated tests with Expo mocks |
| ESLint | 9.39.5 | Application and test linting |

## API integration

| Service | Requests |
| --- | --- |
| DummyJSON, `https://dummyjson.com` | `POST /auth/login`, `GET /auth/me`, `POST /auth/refresh`, and simulated `POST /users/add` |
| Countrydrop, `https://pw-d20261017a29.plainwork-apps.workers.dev/v3.1` | `GET /all?fields=name,cca3,flags,capital,region,population` and `GET /alpha/{countryCode}` |

[Authentication API source](src/features/auth/authApi.ts) · [Country API source](src/features/countries/countriesApi.ts) · [Country response normalization](src/features/countries/countryUtils.ts)

### Why Countrydrop

During Phase 03, the original REST Countries v3.1 endpoints returned a deprecation payload in place of country data. The official v5 replacement requires an account key for full access. Countrydrop is a third-party service with public, keyless v3.1-compatible routes, which keeps Expo Go setup simple. Its documentation identifies the source as the upstream February 2026 snapshot. Service outages, free-tier limits, and snapshot age can affect what is available. Phase 08 automation used mocked network requests. [REST Countries migration notice](https://restcountries.com/docs/countries/legacy-api-deprecation) · [Countrydrop API reference](https://plainworkdigital.com/d20261017a29/api-reference)

## Architecture and state management

```text
RootNavigator
├── AuthNavigator
│   ├── Login
│   └── Register
└── MainNavigator
    ├── Home → HomeNavigator → Discover / CountryDetails
    └── Favourites → FavouritesNavigator → SavedDestinations / CountryDetails
```

[RootNavigator](src/navigation/RootNavigator.tsx) waits for session and theme hydration, then chooses the auth or authenticated tree. Each details route takes only a typed `countryCode` and queries that country's details independently. Back returns to the originating stack. [Route types](src/navigation/types.ts)

| State | Owner and reason |
| --- | --- |
| Authentication and favourites | Redux Toolkit shares the user and saved-country state across screens. The favourites listener persists changes outside reducers. |
| Remote API data | RTK Query centralizes request status, errors, caching, retries, and independent details queries. Home can reuse cached country summaries while filtering. |
| Search input and region | Home owns this screen-local state. The search utility reads the cached country list without issuing requests. |
| Theme | ThemeProvider owns the mode and storage status. Shared components and React Navigation consume the active palette. |

```text
src/
  components/        AppButton.tsx, AppTextInput.tsx, shared screen states
  features/
    auth/            forms, API, validation, auth state
    countries/       screens, cards, country queries and normalization
    favourites/      saved summaries, selectors, storage and listener
    search/          useDebounce.ts, searchUtils.ts, search controls
  navigation/        typed root, tab and stack navigators
  services/          secureStorage.ts
  store/             store.ts, typed hooks
  theme/             ThemeProvider.tsx, tokens.ts, themeStorage.ts
__tests__/           feature and component tests, typed fixtures
assets/              app icons and splash graphics
docs/                submission, screenshots, and video preparation
```

### Authentication and security

React Hook Form and Zod validate login and registration inputs, including rejection of whitespace-only passwords without altering valid password values. SecureStore holds the access and refresh tokens. On startup, the app calls `/auth/me` with a saved access token, refreshes it if rejected, and clears invalid credentials when refresh is rejected. Temporary failures offer a retry. Logout removes tokens and clears the authenticated user and auth API cache. AsyncStorage holds favourites and the theme preference because those values do not require encrypted credential storage. [Auth schemas](src/features/auth/authSchemas.ts) · [Secure storage](src/services/secureStorage.ts) · [Redux store](src/store/store.ts)

### Favourites persistence

Favourites use compact country summaries keyed by `cca3`, which prevents duplicates and lets the Favourites tab render without refetching country records once the authenticated app is accessible. AsyncStorage uses `@globequest/favourites/v1/{userId}`. The [listener](src/features/favourites/favouritesListener.ts) queues reads and writes per account, and the slice checks session identity before accepting a load. Logout clears the in-memory list while preserving saved records for that account. Flags still rely on the image cache or internet access.

### Smart Search – assigned twist

```text
Input → raw query → 500 ms debounce → applied query + selected region
      → memoized local filter → country cards and count, or no-results state
```

[useDebounce](src/features/search/useDebounce.ts) replaces the pending timeout when the input changes and cancels it on unmount. The clear action cancels pending work and immediately clears the applied query. [Home](src/features/countries/screens/HomeScreen.tsx) memoizes the sorted cached dataset and recomputes matching on an applied query, region, or dataset change. The [filter](src/features/search/searchUtils.ts) normalizes case, whitespace, and common accent marks and partially matches common names, official names, and any capital. Region and text conditions both apply when selected.

Try `Japan`, `Tokyo`, or `SRI LANKA`. Select **Europe** by itself for region-only results, or combine it with `Japan` to see no results. **Clear search** keeps the region. **Clear Filters** restores **All** and the full list.

### Persistent Dark Mode – selected bonus

The header moon and sun switch between [centralized colour tokens](src/theme/tokens.ts). [ThemeProvider](src/theme/ThemeProvider.tsx) restores the app-wide preference in parallel with authentication and gates normal screens until both complete. [Theme storage](src/theme/themeStorage.ts) saves only the mode to `@globequest/theme/v1` and serializes writes. Missing or invalid data falls back to Light Mode. Failed storage operations offer a retry in the header. Navigation, status-bar content, and the iOS keyboard appearance follow the active mode. To demonstrate persistence, toggle, let the write finish, force-close, and reopen.

### UI and accessibility

Shared components use centralized palette, typography, spacing, and touch targets. Interactive controls use accessible labels and selected, busy, or disabled states where relevant. The touch-target token is 44 pt on iOS and 48 dp on Android. Flexible layouts, safe areas, scrolling forms, and list virtualization support different screen sizes. Physical-device checks remain pending. [Tokens](src/theme/tokens.ts) · [Shared components](src/components)

## Testing and code quality

Jest uses [jest-expo](jest.config.js) and React Native Testing Library. [Test setup](jest.setup.js) mocks AsyncStorage, SecureStore, and Feather rendering, and rejects unexpected network calls. Tests use fixtures and fake timers where needed.

```powershell
npm.cmd test -- --watch=false --runInBand
npm.cmd run test:coverage
npm.cmd run typecheck
npm.cmd run lint
npx.cmd --yes expo-doctor
git diff --check
npx.cmd expo export --platform ios --max-workers 1 --output-dir .expo/final-verification-export
```

Use `npm.cmd run test:watch` while editing or `npm.cmd run test:ci` for a single CI run. Generated reports are ignored in `coverage/`.

| Test area | Tests |
| --- | ---: |
| Authentication and SecureStore | 9 |
| Country normalization | 2 |
| Search and debounce | 11 |
| Favourites and persistence | 8 |
| Theme restoration and persistence | 6 |
| Shared UI | 3 |

After the password validation correction, verification passed **9 suites and 39 tests**, with **0 failures and 0 skips**. Coverage across `src/` was **40.43% statements, 22.82% branches, 42.98% functions, and 42.13% lines**. TypeScript, ESLint and `git diff --check` passed. The earlier Phase 08 verification also passed all 20 Expo Doctor checks and the iOS JavaScript bundle export. These automated checks do not replace physical-device testing. The Expo Go walkthrough is pending.

During Phase 09, TypeScript, ESLint, `git diff --check`, PNG configuration checks, and the iOS bundle export passed. Two shared UI tests exceeded the default 20-second Jest timeout. A rerun with `npm.cmd test -- --watch=false --runInBand --testTimeout=180000 --coverage` passed all 39 tests across nine suites with no failures or skips. Coverage was 40.49% statements, 22.82% branches, 42.98% functions, and 42.20% lines. Expo Doctor could not complete its remote configuration schema check due to a TLS connection error.

In the Phase 09 follow-up, the standard Jest and coverage commands both passed all 39 tests across nine suites with the original timeout and the same coverage figures. The TLS error did not recur on the network-enabled retry. Expo Doctor passed all 20 checks after updating Expo to 58.1.3. TypeScript and ESLint also passed after the update.

## Screenshots

GlobeTrail running on an iPhone in Expo Go. See the [screenshot inventory](docs/screenshots/README.md) for the original captures.

### Authentication

| Login | Registration |
| --- | --- |
| <img src="docs/screenshots/login.jpeg" alt="GlobeTrail sign-in screen with empty fields" width="260"> | <img src="docs/screenshots/registration.jpeg" alt="GlobeTrail registration form with empty fields" width="260"> |
| Sign in with a username and password or fill the demo credentials. | The simulated registration form collects sample account details. |

### Country Discovery

| Home | Country list |
| --- | --- |
| <img src="docs/screenshots/home.jpeg" alt="GlobeTrail Home with search, region filters, and a count of 250 countries" width="260"> | <img src="docs/screenshots/home%201.jpeg" alt="Scrolled country list with flags and favourites controls" width="260"> |
| Home shows search, region chips, and the total country count. | Country cards show flags, capitals, regions, populations, and a save control. |

### Country Details

| Country overview | More details |
| --- | --- |
| <img src="docs/screenshots/country%20details.jpeg" alt="Australia country details with its flag and Add to Favourites button" width="260"> | <img src="docs/screenshots/country%20details1.jpeg" alt="Additional facts about Australia on the scrolled details screen" width="260"> |
| Australia's overview shows its flag, official name, and Add to Favourites button. | Scrolling reveals population, area, currency, language, and time zones. |

### Persistent Favourites

<img src="docs/screenshots/favourites.jpeg" alt="My Favourites in dark mode showing five saved destinations" width="260">

My Favourites shows five saved destinations for the signed-in account, with a heart control beside each entry.

### Smart Search and Region Filtering

<img src="docs/screenshots/smart%20search1.jpeg" alt="Tokyo search with Asia selected returning Japan" width="260">

Searching for `tokyo` with Asia selected returns Japan and shows a result count of one.

### Empty Search Results

<img src="docs/screenshots/smart%20search.jpeg" alt="Tokyo search with Europe selected showing no countries found" width="260">

The same search with Europe selected returns zero matches and offers **Clear Filters**.

### Dark Mode

The [Favourites capture](docs/screenshots/favourites.jpeg) shows the dark palette on saved country cards. The [empty search capture](docs/screenshots/smart%20search.jpeg) shows it on the search field, selected region chip, and result message.

## Key decisions

### 1. State Management with Redux Toolkit and RTK Query

I chose Redux Toolkit because I needed to share authentication and favourites data between different screens. I used RTK Query to handle API requests, caching, loading states, and errors. This helped reduce repeated code and made state management easier.

### 2. Feature-Based Folder Structure

I separated the application into features such as authentication, countries, favourites, and search. I chose this structure because it makes the code more organized and easier to understand, maintain, and test. Reusable components and theme settings are stored separately to avoid code duplication.

### 3. Debounced Smart Search

I implemented a 500 ms debounce to prevent filtering the country list every time the user types a character. Instead of sending new API requests, the application filters the cached country data using the search text and selected region. I chose this approach to reduce unnecessary operations and improve the user experience..

## Known limitations

Registration is simulated. Remote country data depends on provider availability and the snapshot; flags may require network access. A force-close during a pending save can restore the last successful favourites or theme write. The native launch screen can differ from the app theme. Mocked tests and an iOS JavaScript bundle export leave device navigation, appearance, keyboard, and real storage restart checks pending.

## AI usage and submission

See the [AI usage record](AI_USAGE.md), [submission checklist](docs/submission-checklist.md), and [demo video plan](docs/demo-video-plan.md). The password validation correction and two regression tests have been implemented and verified with AI assistance; see the AI usage record. The iPhone screenshots are included above. The manual device checklist and narrated recording remain pending.
