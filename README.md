# CineTrack

**Your Movies. Your Memories. Your Universe.**

CineTrack is an offline-first personal tracker for movies, anime, web series and TV series. It runs as a PWA and can be packaged as an Android app with Capacitor.

## Features
- Local library with statuses, priorities, favorites, genre/year/type filters and sorting
- TMDB search and metadata refresh (internet required); cached posters may work offline
- Personal reviews and 0–10 ratings, watch diary and statistics
- Local heuristic recommendations and random watchlist picker
- Collections, season/episode progress and reminders
- JSON backup/restore (merge or replace) and CSV export
- Bengali/English, dark/light/system theme
- PWA app shell caching and Capacitor Android configuration

## Offline and privacy
Your library, ratings, reviews, diary, collections and settings are stored in IndexedDB on this device. TMDB search and first-time poster downloads need internet. TMDB credentials are stored locally but are not secret in a client app. No account or cloud sync is provided. Export backups regularly; uninstalling the app or clearing browser data can erase local data.

PWA service-worker caching is best-effort. Web browsers do not guarantee scheduled background reminders. Android builds use Capacitor Local Notifications when permission is granted.

## TMDB
This product uses the TMDB API but is not endorsed or certified by TMDB. Add your API key/token in Settings. Never commit your personal key to a public repository.

## Termux setup
```bash
pkg update && pkg upgrade
pkg install nodejs-lts git unzip
termux-setup-storage
unzip /sdcard/Download/CineTrack-v1.0.0.zip -d ~/projects
cd ~/projects/cinetrack
npm install
npm test
npm run dev
```
Open the local Vite URL shown in Termux in your Android browser.

## Android APK
Install Java 17 and Android SDK/command-line tools, then:
```bash
npm install
npm run build
npx cap add android
npx cap sync android
```
Open the generated `android/` project in Android Studio on a computer, or configure Android SDK/Gradle in a supported build environment. Build a debug APK with:
```bash
cd android
./gradlew assembleDebug
```
The APK is normally at `android/app/build/outputs/apk/debug/app-debug.apk`. Android SDK/Gradle build has not been executed as part of this source ZIP.

## Tests
```bash
npm test
npm run build
```
