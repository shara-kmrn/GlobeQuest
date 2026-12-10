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
