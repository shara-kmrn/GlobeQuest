# GlobeTrail demo video plan

Target length **2:54 (174 seconds)**. Record the actual Expo Go app and narrate the code in your own words. Open the files below in order before recording. Rehearse a cold reopen with Expo Go connected so the persistence step fits the time budget.

## Application flow (0:00–0:59)

| Time | Demonstrate |
| --- | --- |
| 0:00–0:10 | Open Login, tap **Use demo credentials**, and sign in. |
| 0:10–0:20 | Show the greeting, country cards, and one Country Details screen. Save that country. |
| 0:20–0:29 | Open Favourites and show the saved card. |
| 0:29–0:44 | Force-close and reopen the app. Return to Favourites and show the same saved country. |
| 0:44–0:59 | On Home, search `Japan` with Asia selected. Switch to Europe and show no results. Demonstrate Dark Mode here only if time remains. |

## Narrated code walkthrough (0:59–2:54)

| Time | Files to open | Points to explain |
| --- | --- | --- |
| 0:59–1:13 | [App.tsx](../App.tsx), [package.json](../package.json), [source tree](../src) | React Native renders the app, Expo runs it in Expo Go, and TypeScript checks the feature boundaries. |
| 1:13–1:30 | [RootNavigator](../src/navigation/RootNavigator.tsx), [route types](../src/navigation/types.ts), [HomeNavigator](../src/navigation/HomeNavigator.tsx) | Auth and theme restore before navigation. Tabs contain stacks. Details receives only a country code. |
| 1:30–1:49 | [store](../src/store/store.ts), [authApi](../src/features/auth/authApi.ts), [secureStorage](../src/services/secureStorage.ts), [countriesApi](../src/features/countries/countriesApi.ts) | Redux shares app state; RTK Query owns remote request state and caches. SecureStore holds tokens. Countrydrop supplies independent list and details data. |
| 1:49–2:06 | [favourites slice](../src/features/favourites/favouritesSlice.ts), [listener](../src/features/favourites/favouritesListener.ts), [storage](../src/features/favourites/favouritesStorage.ts) | The code indexes favourites by country code and serializes storage operations per account. |
| 2:06–2:29 | [HomeScreen](../src/features/countries/screens/HomeScreen.tsx), [useDebounce](../src/features/search/useDebounce.ts), [searchUtils](../src/features/search/searchUtils.ts) | Raw text changes immediately; a replacement timer applies it after 500 ms. The memoized filter combines cached data, region, and applied text. |
| 2:29–2:42 | [ThemeProvider](../src/theme/ThemeProvider.tsx), [themeStorage](../src/theme/themeStorage.ts) | The provider restores a device-wide mode and queues writes. Theme changes preserve navigation state. |
| 2:42–2:54 | [Jest config](../jest.config.js), [debounce test](../__tests__/search/useDebounce.test.tsx) | Explain how fake timers check the 499/500 ms boundary and how mocks keep tests independent of APIs and device storage. |

Practice answering these questions before recording:

- Which state is in Redux, in RTK Query, in Home, and in ThemeProvider?
- What becomes of the previous timer when someone types again or clears the query?
- Why does Details fetch independently, and how does it return to the originating tab?
- How does a per-user favourites key differ from the theme key?
- What can the mocked Jest tests verify, and what must be checked on an iPhone?

The student records the demonstration and narration. Review the final file for readable text, audible narration, and a total duration of 180 seconds or less.
