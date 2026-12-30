# Superstar Mahesh Babu Cineverse

An independent, unofficial fan-made web experience celebrating Mahesh Babu's filmography and characters through a cinematic, interactive interface. The application is a frontend project built with React, TypeScript and Vite.

## Features

- Animated home view with movie-universe selection and parallax.
- Movie-detail views and character vault.
- Legacy timeline.
- Themed navigation and particle effects.
- Embedded YouTube player with playback, seek and mute controls.

## Quick start

Install Node.js (22 LTS recommended) and npm.

```bash
git clone https://github.com/sathvikn06/superstar-mahesh-babu-cineverse.git
cd superstar-mahesh-babu-cineverse
npm ci
npm run dev
```

Open **http://localhost:3000**. Stop the development server with Ctrl+C.

The original AI Studio README instructed setting `GEMINI_API_KEY` in `.env.local`. The reviewed frontend entry point and player do not require a backend API key for basic navigation and embedded YouTube playback. Configure credentials only if a corresponding feature requires them; never commit or expose a private API key in browser code.

[Original Google AI Studio project](https://ai.studio/apps/27bd15b7-a89b-4817-a059-5036bbed78f9)

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.tsx` | Root component and view transitions |
| `src/components/HomeView.tsx` | Home and universe selection |
| `src/components/MovieDetailView.tsx` | Movie detail screen |
| `src/components/CharacterVault.tsx` | Character presentation |
| `src/components/CinematicPlayer.tsx` | Embedded video interface |
| `src/components/LegacyTimeline.tsx` | Career timeline |
| `src/context/` | Shared app and theme state |
| `src/data/movies.ts` | Film metadata |
| `vite.config.ts` | React and Tailwind build configuration |

## Build and validation

```bash
npm run lint
npm run build
npm run preview
```

Open the preview URL printed in the terminal to inspect the production build. Check navigation, movie selection, character views, legacy timeline, mobile layout and embedded-player controls. Remote images and YouTube embeds depend on network availability and the provider's permissions and restrictions.

These commands and features were verified against source/configuration; installation, build and browser behavior were not executed in this documentation review.

## Status and rights

This frontend is an unofficial fan project and is not affiliated with Mahesh Babu, his representatives, any studio or YouTube. Film titles, characters, artwork, photos, trademarks and videos remain the property of their respective owners. No third-party asset license or distribution rights are claimed. Use only authorized assets and respect provider terms. Repository visibility does not grant a license.
