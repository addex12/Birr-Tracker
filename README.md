<p align="center">
  <img src="Ethio%20Birr%20Tracker%20Logo.png" alt="Birr Tracker Logo" width="140" />
</p>

<h1 align="center">Birr Tracker</h1>

<p align="center">
  <strong>Offline-first Ethiopian Birr (ETB) income, expense, and small-business tracker.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License: MIT" /></a>
  <a href="CODE_OF_CONDUCT.md"><img src="https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg" alt="Contributor Covenant" /></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome" /></a>
</p>

---

## Overview

**Birr Tracker** helps individuals and small businesses in Ethiopia track Ethiopian Birr (`ETB`) finances completely offline. Your financial records stay on your device unless you explicitly export or share a backup.

This repository includes:

| Component | Path | Description |
| --- | --- | --- |
| **Progressive Web App (PWA)** | [`birr-tracker-pwa/`](birr-tracker-pwa/) | Installable offline-first web app with service worker and web manifest (`birr-tracker-pwa.zip` archive included). |
| **Standalone HTML App** | [`Birr_Tracker.html`](Birr_Tracker.html) | Single-file offline Birr Tracker that runs directly in any modern browser. |
| **Android App (Native Wrapper)** | [`BirrTrackerAndroid/`](BirrTrackerAndroid/) | Android Studio / Gradle project packaging the tracker with reminder notifications (`com.example.birrtracker`). |
| **Ethiopian Small Business Manager** | [`services/web/`](services/web/) | React Native + Expo (`SQLite`) Android-first app with sales, inventory, customer/supplier debts, expenses, profit & loss reports, PDF receipts, backup/restore, and English/Amharic localization. |
| **App Source Assets** | [`app_src/`](app_src/) | Source web files, service worker, manifest, and app icons (`192x192`, `512x512`). |

## Key Features

- **Offline-first & private**: Works without an internet connection or required sign-in; data stays locally on-device.
- **Income & expense tracking**: Record daily Ethiopian Birr (`ETB`) transactions cleanly and quickly.
- **Small business management (`services/web/`)**:
  - Sales and purchase recording
  - Product inventory and stock movements
  - Customer & supplier debts and payments
  - Profit & loss reports and printable/shareable PDF receipts
  - Backup and restore (including compatibility with Birr Tracker JSON backups)
  - English and Amharic (`i18n`) localization
- **Installable everywhere**: Use as a single HTML file, install as a PWA on mobile/desktop, or build as an Android APK.

## Getting Started

### 1. Standalone HTML / PWA

Open [`Birr_Tracker.html`](Birr_Tracker.html) directly in a browser, or serve [`birr-tracker-pwa/`](birr-tracker-pwa/) over HTTP to enable service-worker installation:

```bash
cd birr-tracker-pwa
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

### 2. Android App (`BirrTrackerAndroid/`)

Requirements: JDK 17 and Android SDK (API 34).

```bash
cd BirrTrackerAndroid
./gradlew assembleDebug
```

> On Windows, use `gradlew.bat assembleDebug`.

### 3. Ethiopian Small Business Manager (`services/web/`)

Requirements: Node.js 18+ and npm.

```bash
cd services/web
npm install
npm run typecheck
npm start
```

To target Android directly:

```bash
npm run android
```

## Project Structure

```text
.
├── app_src/                  # Shared PWA source files and icons
├── birr-tracker-pwa/         # Ready-to-host Progressive Web App
├── birr-tracker-pwa.zip      # Packaged PWA archive
├── Birr_Tracker.html         # Single-file standalone web app
├── BirrTrackerAndroid/       # Native Android Gradle project
├── services/web/             # Expo / React Native Small Business Manager app
├── Ethio Birr Tracker Logo.png
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
└── SUPPORT.md
```

## Contributing

Contributions, bug reports, feature ideas, and English/Amharic translation improvements are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) before submitting a pull request.

## Security

If you find a security vulnerability, please report it privately following our [Security Policy](SECURITY.md).

## Support

Need help? See [SUPPORT.md](SUPPORT.md) or open an issue on [GitHub Issues](https://github.com/addex12/Birr-Tracker/issues).

## License

This project is licensed under the [MIT License](LICENSE) — Copyright (c) 2026 Adugna Gizaw.
