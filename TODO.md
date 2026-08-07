# APK Build TODO

## Steps
- [x] Understand project structure (React + Vite app "Pingo")
- [x] Verify environment (Node, npm, Java, Android SDK present)
- [x] Create configurable API base URL for the web app
- [x] Update frontend API calls to use the configurable base URL
- [x] Install Capacitor core, CLI, and Android platform
- [x] Build the web app (npm run build) → dist/
- [x] Create capacitor.config.json
- [x] Add Android platform (npx cap add android)
- [x] Configure Android SDK & Java env for Gradle
- [x] Generate signing keystore for release APK
- [x] Sync web assets to Android (npx cap sync android)
- [x] Build release APK with Gradle (assembleRelease)
- [x] Verify APK output at android/app/build/outputs/apk/release/
