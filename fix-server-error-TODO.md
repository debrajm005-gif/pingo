# Fix "Unable to reach the server" on login — COMPLETE

## Root cause
The backend server was **not running** on port 4000, and even when it runs it bound only to
`localhost` with CORS restricted to `http://localhost:5173`. The Capacitor APK loads from
`https://localhost`/`capacitor://localhost`, so its requests were blocked by CORS and the device
could not reach the server.

## Fixes applied
- [x] `server/index.js` — CORS now allows **all origins** (`app.use(cors())`)
- [x] `server/index.js` — server binds to **`0.0.0.0`** so LAN devices / emulator can reach it
- [x] `server/index.js` — added request logging middleware
- [x] `server/index.js` — added centralized error handler that returns the real error message
- [x] `server/index.js` — added `asyncHandler` helper for async routes
- [x] `src/config.js` — API_BASE_URL set to `http://192.168.1.44:4000` (PC LAN IP)
- [x] `src/components/AuthPage.jsx` — improved error handling to surface real server error + diagnostics
- [x] `src/components/AuthPage.jsx` — added request timeout (15s) and network logging
- [x] Add cleartext HTTP permission to `android/app/src/main/AndroidManifest.xml` (already present)

## Verification (all passed)
- Backend server starts on `0.0.0.0:4000`
- `GET /api/health` → `{"status":"ok"}`
- CORS header `Access-Control-Allow-Origin: *` present
- `POST /api/signup` → created user successfully (MongoDB)
- `POST /api/login` → returned user successfully

## Follow-up (rebuild APK)
Rebuild web assets, sync Capacitor, and rebuild the APK:
```
npm run build
npx cap sync android
cd android && ./gradlew assembleRelease
```
Then install the rebuilt APK on your device. Ensure the phone and PC are on the same Wi-Fi
network and the server is running (`npm run server`).
