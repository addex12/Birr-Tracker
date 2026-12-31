# Changelog

All notable changes to **Birr Tracker** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Repository hardening: Node regression tests (`tests/run-all.js`) covering source/bundle sync, syntax, category CRUD, bank-account CRUD and all 53 AI analyses.
- CI now runs shared-app validation plus tests and an Android debug APK build on every push/PR to `main`; workflows gained least-privilege permissions, concurrency controls, timeouts and manual dispatch.
- Android release workflow now verifies the shared app source and runs the tests before publishing; added `.editorconfig`, README, Contributing and PR-template updates.

## [1.3.0] - 2026-12-31

### Added
- **53 on-device AI analyses** and an **AI financial health score** in a new **AI Analyses** tab: cash flow, savings rate, category concentration and growth, essential vs want spending, food/transport/utilities/social/fees shares, weekend and weekday habits, volatility, no-spend days, small purchases, round-number bias, logging/note/tag quality, payday effects, recurring commitments, budget coverage/adherence/pace, income sources and stability, emergency runway, reserves, debt pressure, net worth, goals, account focus, unusual entries, possible duplicates, negative/idle accounts, and data coverage. The AI assistant now answers these topics too.
- Birr Tracker Android version **1.3.0** (versionCode 4).

## [1.2.0] - 2026-12-31

### Added
- Full **bank account CRUD** in the Birr Tracker Android app and shared `app_src` app: add, rename, and delete accounts (including the built-in `Cash`, `CBE`, `Telebirr`, `CBE Birr`, `Awash`, `Dashen`, `Abyssinia`, and `Other`) from the **More** tab. Renaming migrates every transaction, transfer, recurring entry, opening balance, reserve, goal, and balance adjustment; unused accounts can be deleted, in-use accounts are protected, and the last account cannot be removed.
- Birr Tracker Android version **1.2.0** (versionCode 3).

## [1.1.0] - 2026-12-31

### Added
- Full **category CRUD** in the Birr Tracker Android app and shared `app_src` app: create, rename (with emoji), and delete expense and income categories from the **More** tab. Renaming keeps entries, budgets, and reports linked; deleting moves affected entries to **Other**, cleans up budgets, blocks duplicate names, and protects the fallback **Other** category.
- Birr Tracker Android version **1.1.0** (versionCode 2).

## [1.0.0] - 2026-12-28

### Added
- **Birr Tracker PWA (`birr-tracker-pwa/` & `Birr_Tracker.html`)**:
  - Offline-first income, expense, and transfer tracking for Ethiopian Birr (`ETB`).
  - Pre-configured Ethiopian bank & mobile-money accounts (`Cash`, `CBE`, `Telebirr`, `CBE Birr`, `Awash`, `Dashen`, `Abyssinia`) and local categories (`Food & Injera`, `Coffee & Café`, `Transport`, `Equb / Edir`, etc.).
  - Dual Gregorian and Ethiopian Calendar (`Meskerem`–`Pagume`) support.
  - Monthly budgets, warning alerts, savings goals, reserves, recurring payment detection, interactive SVG charts, and Home & Loan Planner.
  - JSON backup/restore, UTF-8 CSV export, and light/dark themes.
- **Native Android App (`BirrTrackerAndroid/`)**:
  - Android WebView container with `MediaStore` backup saving to `Downloads`, Android Share Sheet support, native PDF printing, and scheduled local notification reminders.
- **Ethiopian Small Business Manager (`services/web/`)**:
  - React Native + Expo + SQLite offline-first business management app.
  - Sales, purchases, product inventory & stock adjustments, customer & supplier debt ledgers, expenses, Profit & Loss reports, PDF receipt sharing, and English / Amharic (`አማርኛ`) localization.
- **GitHub Community Standards**:
  - `README.md`, `LICENSE` (MIT), `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, and issue/PR templates.
  - GitHub repository setup with live PWA deployment workflow (GitHub Pages), automated CI checks, Dependabot configuration, `CODEOWNERS`, `CHANGELOG.md`, and `.gitattributes`.
  - Question, Feedback & Translation issue form for community engagement.
