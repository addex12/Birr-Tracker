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

Requires JDK 17 and Android SDK (API 34):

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
3. Make sure `npm run typecheck` passes if you modified `services/web/`.
4. Keep offline-first privacy intact:
   - Core features must work without internet access or forced login.
   - Never collect or transmit user financial records externally.
   - Never commit keystores (`*.jks`, `*.keystore`), `.env` files, `local.properties`, or build artifacts.
5. Open a Pull Request using the [PR template](.github/PULL_REQUEST_TEMPLATE.md) and describe what changed and how you tested it.

Thank you for helping build better financial tools! 💚
