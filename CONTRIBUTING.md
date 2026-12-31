# Contributing to Birr Tracker

Welcome, and thank you for taking the time to contribute to **Birr Tracker**! 🎉  
Whether you're reporting a bug, improving Amharic/English wording, suggesting a small-business workflow, or opening a pull request, your help makes this project better for users across Ethiopia.

## 🤝 Community Standards

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all interactions—we want this space to feel welcoming, respectful, and helpful to everyone.

## 🌟 Ways You Can Help

- **Report bugs** clearly using our [Bug Report form](https://github.com/addex12/Birr-Tracker/issues/new?template=bug_report.yml).
- **Suggest ideas** or Ethiopian-specific improvements using our [Feature Request form](https://github.com/addex12/Birr-Tracker/issues/new?template=feature_request.yml).
- **Improve translations & UX** (especially Amharic `አማርኛ` / English labels and accessibility) via our [Question / Feedback form](https://github.com/addex12/Birr-Tracker/issues/new?template=question_feedback.yml) or a PR.
- **Submit code or documentation fixes** with a Pull Request!

## 🗂️ Repository Layout & Source of Truth

- [`app_src/index.html`](app_src/index.html) is the shared personal-app source and is bundled into the Android app as [`BirrTrackerAndroid/app/src/main/assets/index.html`](BirrTrackerAndroid/app/src/main/assets/index.html). **Keep these two files identical** — CI verifies this with `cmp`.
- [`birr-tracker-pwa/`](birr-tracker-pwa/) is the deployable PWA and [`Birr_Tracker.html`](Birr_Tracker.html) is the single-file standalone build.
- [`BirrTrackerAndroid/`](BirrTrackerAndroid/) is the Gradle Android wrapper (Java WebView).
- [`services/web/`](services/web/) is the Expo + SQLite Small Business Manager.
- [`tests/`](tests/) contains Node regression tests for the shared app (syntax/sync, CRUD and 53 AI analyses).
- [`.github/workflows/`](.github/workflows/) contains CI, GitHub Pages deployment and Android release workflows.

## 🧪 Checks to Run Before Opening a PR

```bash
node tests/run-all.js                                # syntax, source sync, CRUD and AI tests
(cd services/web && npm run typecheck)               # Small Business Manager
(cd BirrTrackerAndroid && ./gradlew assembleDebug)   # Android debug APK
```

If you changed `app_src/index.html`, sync the Android bundle first:

```bash
cp app_src/index.html BirrTrackerAndroid/app/src/main/assets/index.html
```

## 🛠️ Local Development Setup

### 1. Personal Finance PWA (`birr-tracker-pwa/` & `Birr_Tracker.html`)

Serve the PWA folder locally to test offline caching and service worker behavior:

```bash
cd birr-tracker-pwa
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### 2. Ethiopian Small Business Manager (`services/web/`)

Requires Node.js 18+ and npm:

```bash
cd services/web
npm install
npm run typecheck
npm start
```

### 3. Android App (`BirrTrackerAndroid/`)

Requires JDK 17 and Android SDK (API 34). Make sure `JAVA_HOME` points to JDK 17:

```bash
cd BirrTrackerAndroid
./gradlew assembleDebug
```

## 🚀 Pull Request Workflow

1. **Fork** the repository and create a branch from `main`:
   ```bash
   git checkout -b feat/your-improvement
   ```
2. Keep changes focused and well-tested across the component you edited.
3. Run `node tests/run-all.js`, `npm run typecheck` (if you modified `services/web/`), and `./gradlew assembleDebug` (if you modified Android).
4. Keep offline-first privacy intact:
   - Core features must work without internet access or forced login.
   - Never collect or transmit user financial records externally.
   - Never commit keystores (`*.jks`, `*.keystore`), `.env` files, `local.properties`, or build artifacts.
5. Open a Pull Request using the [PR template](.github/PULL_REQUEST_TEMPLATE.md) and describe what changed and how you tested it.
6. Maintainers release Android builds by pushing a `v*` tag or running the **Build Android APK & Release** workflow. Update `CHANGELOG.md` and the Android `versionCode`/`versionName` before releasing.

Thank you for helping build better financial tools! 💚
