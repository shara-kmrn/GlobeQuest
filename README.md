# GlobeQuest

Discover Your Next Destination

IN3210 Mobile Applications Development, Assignment 02. The app uses Expo SDK 58 and TypeScript for travel and country discovery.

## Run in Expo Go

From the project directory on Windows, run `npm.cmd ci` and then `npx.cmd expo start`. Scan the QR code on your iPhone. On Login, tap **Use demo credentials** and then **Sign In**.

## Country data

GlobeQuest uses [Countrydrop](https://plainworkdigital.com/d20261017a29/api-reference), a public, keyless REST Countries v3.1-compatible service. The original endpoints were retired, and official v5 requires an account key for full data access. Countrydrop preserves the requested list and country-code lookup contract and serves the upstream February 2026 snapshot. Its free tier has request limits. [REST Countries migration notice](https://restcountries.com/docs/countries/legacy-api-deprecation)

## Favourites

Use the heart on a Home card or on Country Details. The Favourites tab stores country summaries on this device for the signed-in account. The tab works from those summaries when the country service is unavailable, provided the authenticated app is already accessible. Opening Country Details requires its own country query.

## Smart Search

The assigned twist combines debounced search, region filter chips, and a clear no-results state. Home matches partial text against common names, official names when present, and every listed capital. Matching ignores case, extra whitespace, and common accent marks.

The input displays each edit immediately. The reusable `useDebounce` hook replaces its pending timer on each edit and applies the latest query after 500 ms. Home memoizes the filtered list using the alphabetized RTK Query dataset, the applied query, and the selected region. A region change applies immediately to the current query. When both filters are active, a country must satisfy both.

The result count reflects the applied filters. The **Clear search** icon clears the query immediately and keeps the selected region. **Clear Filters** also selects **All**. If a loaded country list has no matches, the empty state offers the same reset. All search and region filtering runs locally, so typing, changing chips, and clearing filters consume zero additional Countrydrop requests.

### Try it in Expo Go

1. Sign in and type `Tokyo` quickly. Wait 500 ms after the last edit and confirm Japan appears. Repeat with `FRENCH REPUBLIC` and `  sri   lanka  `.
2. Search `Japan` with **Asia** selected, then select **Europe** to see the no-results state. Tap **Clear Filters** and verify the full list returns with **All** selected.
3. Select **Europe**, type a query, and tap the clear icon before the debounce completes. The European list should return immediately and stay visible.
4. Save a filtered country, open its details, go back, and switch to Favourites and back. Verify the heart and Home filters remain correct. Repeat in dark mode.

Phase 05 verification passed for TypeScript, Expo lint, Expo Doctor (20 of 20 checks), `git diff --check`, and local search and simulated-timer smoke checks. The Expo Go walkthrough is pending.

## Persistent Dark Mode

Use the moon or sun in the GlobeQuest header on Home, Login, or Registration. The existing ThemeProvider owns the active mode and applies the centralized light or dark tokens to screens and shared controls. React Navigation receives the same palette. Expo StatusBar follows the active mode, and shared text inputs request the matching iOS keyboard appearance.

AsyncStorage saves only `light` or `dark` under `@globequest/theme/v1`. The preference belongs to the app on this device and carries across accounts. At startup, the app shows a loading screen while the theme and authentication session restore in parallel. Missing or invalid preferences fall back to Light Mode. Read and write failures offer a retry in the GlobeQuest header. A failed save keeps the selected mode active in memory.

To demonstrate persistence, select Dark Mode, give the save time to finish, fully close the app, and reopen it in Expo Go. Verify the restored mode on Home, Details, Favourites, Login, and Registration. Switch to Light Mode and repeat. Try rapid toggles, leaving Dark Mode selected on the final tap, then reopen again. Toggle while a search and region are active and check that both remain selected. Log out and sign into another account to verify the device theme carries across while favourites remain account-specific.

A force-close during a pending save may restore the last successfully saved preference. The native launch screen and system-owned appearance can differ from the in-app theme.

## Key decisions

Pending student review and completion.
