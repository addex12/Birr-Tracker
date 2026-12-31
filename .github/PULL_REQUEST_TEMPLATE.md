## 👋 Summary

Describe what this pull request changes and why it helps Birr Tracker users.

## 🔗 Related Issue

Fixes #

## 🧩 Component Affected

- [ ] `birr-tracker-pwa` (Web / Mobile PWA)
- [ ] `Birr_Tracker.html` (Standalone HTML)
- [ ] `app_src` (Shared app source bundled into Android)
- [ ] `BirrTrackerAndroid` (Android Wrapper)
- [ ] `services/web` (Ethiopian Small Business Manager)
- [ ] Documentation / GitHub workflows

## 🧪 How Tested

- [ ] `node tests/run-all.js`
- [ ] `(cd services/web && npm run typecheck)` (if `services/web` changed)
- [ ] `(cd BirrTrackerAndroid && ./gradlew assembleDebug)` (if Android changed)

## ✅ Checklist

- [ ] Core features remain **offline-first** with no forced login or external data collection.
- [ ] No secrets, keystores (`*.jks`, `*.keystore`), `local.properties`, or build artifacts are included.
- [ ] If `app_src/index.html` changed, it is copied to `BirrTrackerAndroid/app/src/main/assets/index.html` and `node tests/run-all.js` passes.
- [ ] Tested locally (e.g., `npm run typecheck` in `services/web/`, PWA local server, or Gradle build).
- [ ] Documentation / [CHANGELOG.md](CHANGELOG.md) updated if needed.
