# GlobeQuest

Discover Your Next Destination

IN3210 Mobile Applications Development, Assignment 02. The app uses Expo SDK 58 and TypeScript for travel and country discovery.

## Run in Expo Go

From the project directory on Windows, run `npm.cmd ci` and then `npx.cmd expo start`. Scan the QR code on your iPhone. On Login, tap **Use demo credentials** and then **Sign In**.

## Country data

GlobeQuest uses [Countrydrop](https://plainworkdigital.com/d20261017a29/api-reference), a public, keyless REST Countries v3.1-compatible service. The original endpoints were retired, and official v5 requires an account key for full data access. Countrydrop preserves the requested list and country-code lookup contract and serves the upstream February 2026 snapshot. Its free tier has request limits. [REST Countries migration notice](https://restcountries.com/docs/countries/legacy-api-deprecation)

## Favourites

Use the heart on a Home card or on Country Details. The Favourites tab stores country summaries on this device for the signed-in account. The tab works from those summaries when the country service is unavailable, provided the authenticated app is already accessible. Opening Country Details requires its own country query.
