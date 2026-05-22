# Rhythmix - Jamendo Music Streaming App

Frontend-only music streaming web app built with React, Vite, Tailwind CSS, React Router, Zustand, and Axios.

## Features
- Trending songs from Jamendo
- Search tracks/artists/albums
- Album and artist pages
- Liked songs and custom playlists
- Queue with next/previous, shuffle, repeat
- Persistent playback state with localStorage
- Responsive layout with desktop sidebar and mobile bottom player
- Keyboard shortcuts: `Space` play/pause, `Shift + Left/Right` previous/next
- Route lazy loading and image lazy loading

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example` and set your keys:
   ```bash
   VITE_JAMENDO_CLIENT_ID=your_key_here
   VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
   VITE_SPOTIFY_REDIRECT_URI=http://127.0.0.1:5173
   ```
   If you skip this, the app falls back to Jamendo's demo client ID so you can test playback right away.
   Spotify client ID is optional and only needed for Spotify metadata rows.
3. Run dev server:
   ```bash
   npm run dev
   ```

## Build
```bash
npm run build
npm run preview
```

## Spotify Setup (Free Metadata Integration)
1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) and create an app.
2. Add Redirect URI: `http://127.0.0.1:5173`.
3. Copy Client ID into `.env` as `VITE_SPOTIFY_CLIENT_ID`.
4. Open app with `http://127.0.0.1:5173` (not `localhost`) and click `Connect Spotify (Free)` on Home page.
5. Spotify cards open in Spotify and are not directly playable in this app.

## Folder Structure
- `src/components`: reusable UI, player, layout
- `src/pages`: route pages
- `src/services`: Jamendo API integration layer
- `src/store`: Zustand player/store state
- `src/hooks`: custom hooks
- `src/utils`: helpers/formatters
