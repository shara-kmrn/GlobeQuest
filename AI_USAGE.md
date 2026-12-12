# AI Usage

## AI Tools Used

- OpenAI Codex
- ChatGPT

## Purpose of AI Usage

AI tools were used to assist with the development of GlobeTrail, originally named GlobeQuest, in the following areas:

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

## Phase 09 – GlobeTrail rebranding

Codex updated the display name, tagline, shared header, launch visuals, and project documentation. The image generation tool extended the teal background of the supplied logo to create a square, full-bleed app icon. Codex used the supplied artwork to prepare the transparent mark, Android adaptive layers, and favicon, and configured the native splash with the Expo SDK-compatible `expo-splash-screen` plugin. The repository URL, Expo slug, native identifiers, and storage keys retain their existing values. Physical iPhone verification is pending.

Codex verified the resolved Expo configuration and the format and dimensions of all five configured PNGs. TypeScript, ESLint, `git diff --check`, and the iOS bundle export passed. Expo Doctor reported a TLS connection failure while contacting the Expo API to validate the configuration schema.

The default Jest and coverage runs passed 37 of 39 existing tests. Two shared UI tests exceeded the configured timeout. A coverage rerun with `--testTimeout=180000` passed all 39 tests across nine suites with 40.49% statements, 22.82% branches, 42.98% functions, and 42.20% lines. The repository retains its existing Jest timeout and assertions.

In the follow-up, Codex traced the shared UI tests and confirmed that they do not load the rebranding assets or native splash plugin. Both standard Jest commands then passed all 39 tests without test changes. Expo Doctor's network-enabled retry reached the remote schema service and flagged an Expo patch mismatch. Updating Expo to 58.1.3 resolved that check. Expo Doctor passed 20 of 20 checks, and the standard tests, coverage, TypeScript, and ESLint passed again. Codex also archived the supplied artwork under `docs/branding` and verified that its checksum was unchanged.
