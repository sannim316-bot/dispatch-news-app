# Dispatch — news feed app

A React + Vite news reader. Pulls live headlines from public RSS feeds (via
rss2json), caches them so the last-seen feed works offline, lets you bookmark
stories, and supports light/dark mode. No login, no backend — everything is
local to the device.

## Run it locally (web preview)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## What's inside

- `src/data/feeds.js` — the 5 categories and which RSS feed each one pulls from.
  Swap URLs here to change sources, or add a new category object to add a tab.
- `src/utils/fetchNews.js` — fetches + normalizes RSS via rss2json.com (free,
  no key needed at low volume — see note below for scaling up).
- `src/utils/storage.js` — bookmarks, per-category cache, and theme, all in
  `localStorage`.
- `src/pages/` — Feed, Bookmarks, and ArticleDetail screens.
- `HashRouter` is used (not BrowserRouter) because the built app will be
  loaded from a local `file://` path inside the Android WebView, where normal
  browser routing doesn't work.

## Before you scale up: get a free rss2json API key

The app works out of the box, but rss2json's free tier without a key is
rate-limited (~10 requests/hour per IP). For real Play Store traffic:

1. Get a free key at https://rss2json.com/
2. Open `src/utils/fetchNews.js` and set `const API_KEY = "your-key-here"`
3. Rebuild (`npm run build`)

## Turning this into an Android app (Play Store)

Capacitor is already installed and configured (`capacitor.config.ts`), and
the native Android project already exists in `/android` — it was generated
for you and is ready to open directly.

Every time you change the app's code, repeat these two steps before opening
Android Studio:

```bash
npm run build
npx cap sync android
```

Then:

1. Open the `android` folder in **Android Studio** (Open an existing project).
2. Let Gradle sync finish.
3. Update the app icon: `android/app/src/main/res/mipmap-*` — replace with
   your own icon, or use Android Studio's Image Asset tool
   (`res` folder → right-click → New → Image Asset).
4. **Build → Generate Signed Bundle / APK** → choose **Android App Bundle**
   (`.aab` — this is what Play Console wants, not a raw `.apk`).
5. Create a signing key the first time (Android Studio walks you through
   this) — keep that keystore file somewhere safe, you'll need the exact
   same one for every future update.
6. Upload the resulting `.aab` to Play Console → your app → Production
   (or Internal testing first, recommended).

## App identity

- App name: **Dispatch**
- Package ID: `com.dispatch.news` (set in `capacitor.config.ts` — change
  before your first Play Console upload if you want a different one; it
  can't be changed after you publish)

## Notes on Play Store review

- The app needs internet access to load fresh headlines (already declared
  in `AndroidManifest.xml`); it degrades gracefully to cached/offline
  content when there's no connection, which reviewers like to see.
- Consider adding a short privacy policy page (a static link is enough)
  since Play Console asks for one even for apps that store no personal
  data — you can note that Dispatch stores only bookmarks and preferences
  locally on-device and sends no personal data anywhere.
