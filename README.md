<div align="center">

<img src="Ethio%20Birr%20Tracker%20Logo.png" alt="Birr Tracker Logo" width="150" />

# Birr Tracker 🇪🇹

### Offline-first Ethiopian Birr (`ETB`) personal finance, budgeting, and small-business tracker

*Track every Birr on your own device — fast, private, and built for everyday life in Ethiopia.*  
*በኢትዮጵያ ብር ገቢዎን፣ ወጪዎንና ንግድዎን ያለ ኢንተርኔት በቀላሉ ይቆጣጠሩ።*

<p>
  <a href="https://github.com/addex12/Birr-Tracker/actions/workflows/ci.yml"><img src="https://github.com/addex12/Birr-Tracker/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://addex12.github.io/Birr-Tracker/"><img src="https://img.shields.io/badge/Try_PWA-Live_Demo-0b7a3e?style=flat&logo=googlechrome&logoColor=white" alt="Try Live PWA" /></a>
  <img src="https://img.shields.io/badge/Platforms-PWA%20%7C%20Android%20%7C%20Expo-1d4ed8" alt="Platforms" />
  <img src="https://img.shields.io/badge/Languages-English%20%7C%20%E1%8A%A0%E1%88%9B%E1%88%AD%E1%8A%9B-f2b705" alt="Languages: English and Amharic" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License: MIT" /></a>
  <a href="CODE_OF_CONDUCT.md"><img src="https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg" alt="Contributor Covenant" /></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome" /></a>
</p>

<p>
  <a href="#-why-birr-tracker">Why Birr Tracker</a> •
  <a href="#-features">Features</a> •
  <a href="#-try-it-now">Try It Now</a> •
  <a href="#-platforms-included">Platforms</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-faq">FAQ</a> •
  <a href="#-contributing">Contributing</a>
</p>

</div>

---

## 👋 Welcome!

**Birr Tracker** is a privacy-first, offline-first toolkit designed specifically for tracking **Ethiopian Birr (`ETB`)** finances—from everyday personal expenses and *Equb / Edir* contributions to full small-business sales, inventory, and customer/supplier debt ledgers.

> **100% Local & Private:** No account creation, no sign-in walls, and no hidden cloud sync. Your financial records stay strictly on your device unless *you* choose to export or share a backup.

---

## 💡 Why Birr Tracker?

Most finance apps assume constant internet access, foreign currencies, and Western categories. **Birr Tracker** is built around how money actually moves in Ethiopia:

- 🏦 **Ethiopian Accounts Ready:** Pre-configured with **Cash**, **CBE**, **Telebirr**, **CBE Birr**, **Awash**, **Dashen**, **Abyssinia**, and custom accounts.
- 📅 **Ethiopian Calendar Support:** Automatically converts dates to the **Ethiopian Calendar** (*Meskerem* through *Pagume*) across summaries and CSV exports.
- 🍲 **Everyday Ethiopian Categories:** Includes *Food & Injera*, *Coffee & Café*, *Transport (Taxi/Bajaj)*, *Equb / Edir*, *Church / Mosque / Gifts*, *Airtime & Data*, and *Family Support*.
- 🏪 **Grows With Your Business:** Includes **Ethiopian Small Business Manager** (`services/web/`) with **English & Amharic (`አማርኛ`)** support, SQLite persistence, inventory tracking, and PDF receipts.

---

## ✨ Features

| Area | What You Get |
| --- | --- |
| **💸 Daily Tracking** | Fast income, expense, and account-to-account transfer logging with tags, notes, and filters. |
| **📊 Interactive Charts** | Touch-friendly SVG charts for spending breakdowns, 6-month trends, net worth, and cash flow. |
| **🎯 Budgets & Alerts** | Per-category monthly budgets, configurable alert thresholds (default 80%), savings goals, and protected reserves. |
| **🔁 Smart Insights** | Automatic recurring payment detection, monthly summaries, and an interactive **Home & Loan Planner**. |
| **📅 Dual Calendar** | Seamless Gregorian + Ethiopian date conversion (`Meskerem`–`Pagume`) inside summaries and exports. |
| **🏪 Small Business Suite** | Sales, purchases, product stock adjustments, customer & supplier debt ledgers, and Profit & Loss reports. |
| **🧾 Backups & Exports** | One-tap JSON backup/restore, shareable PDF receipts & P&L reports, and UTF-8 CSV exports. |
| **🌗 Adaptive Theme** | Clean light and dark modes with mobile-friendly bottom navigation and installable PWA shortcuts. |

---

## 🚀 Try It Now

Choose whichever setup fits you best—expand any section below for step-by-step instructions:

<details open>
<summary><b>🌐 Option 1: Interactive PWA (Browser / Mobile Install)</b></summary>

If GitHub Pages is enabled on this repository, launch the app directly in your browser:
👉 **[Open Birr Tracker Live PWA](https://addex12.github.io/Birr-Tracker/)** *(works offline after first load!)*

Or run it locally in **10 seconds**:

```bash
cd birr-tracker-pwa
python3 -m http.server 8000
```

Then open **`http://localhost:8000`** in Chrome, Edge, or Safari and tap **Install / Add to Home Screen**.

</details>

<details>
<summary><b>📄 Option 2: Zero-Setup Single HTML File</b></summary>

Want zero servers or installation? Just open [`Birr_Tracker.html`](Birr_Tracker.html) directly in any modern desktop or mobile browser—it runs completely standalone in a single file!

</details>

<details>
<summary><b>📱 Option 3: Native Android App (<code>BirrTrackerAndroid/</code>)</b></summary>

Packages the offline tracker with native Android capabilities (`com.example.birrtracker`):
- Native saving of JSON backups to your `Downloads` folder (`MediaStore`)
- Android Share Sheet integration (e.g., send backups to Google Drive)
- Native Android Print / Save as PDF reports
- Scheduled reminder notifications (`POST_NOTIFICATIONS`)

**Build from source** *(requires JDK 17 & Android SDK API 34)*:

```bash
cd BirrTrackerAndroid
./gradlew assembleDebug
```

> 💡 On Windows, run `gradlew.bat assembleDebug`. You can also check the **Releases** page for pre-built APKs (`My-Birr-Tracker.apk`).

</details>

<details>
<summary><b>🏪 Option 4: Ethiopian Small Business Manager (<code>services/web/</code>)</b></summary>

An Android-first **React Native + Expo + SQLite** application supporting **English & Amharic (`አማርኛ`)**, inventory, customer/supplier debts, PDF receipts, and legacy Birr Tracker backup imports.

**Run locally** *(requires Node.js 18+ and npm)*:

```bash
cd services/web
npm install
npm run typecheck
npm start
```

Press `a` in the Expo CLI (or run `npm run android`) to launch on an Android emulator or device.

</details>

---

## 🧩 Platforms Included

| Component | Path | Tech Stack | Best For |
| --- | --- | --- | --- |
| **Progressive Web App** | [`birr-tracker-pwa/`](birr-tracker-pwa/) | Vanilla HTML/CSS/JS, Service Worker, Web Manifest | Instant mobile/desktop install & offline personal finance |
| **Standalone File** | [`Birr_Tracker.html`](Birr_Tracker.html) | Single-file HTML5 + `localStorage` | Opening anywhere offline without a server |
| **Android Wrapper** | [`BirrTrackerAndroid/`](BirrTrackerAndroid/) | Java, Android WebView, `AlarmManager`, `PrintManager` | Native APK with Downloads export, Drive share & reminders |
| **Small Business Manager** | [`services/web/`](services/web/) | TypeScript, React Native, Expo, SQLite, `expo-print` | Shop & SME inventory, sales, purchases, debts & PDF reports |
| **Shared PWA Assets** | [`app_src/`](app_src/) | HTML, Service Worker, Icons (`192px`, `512px`) | Core web source templates and branding icons |

---

## 🗺️ Architecture

```mermaid
flowchart TB
    User([👤 User in Ethiopia])

    subgraph Personal["Personal Finance Tracker"]
        PWA["🌐 PWA / Standalone HTML<br/>birr-tracker-pwa/ & Birr_Tracker.html"]
        Local["💾 Browser localStorage +<br/>Service Worker Cache"]
        Android["📱 Native Android Bridge<br/>BirrTrackerAndroid (Java)"]
        PWA --> Local
        Android -->|"Wraps & adds Print, Share, Alarms"| PWA
    end

    subgraph Business["Ethiopian Small Business Manager"]
        Expo["🏪 Expo React Native App<br/>services/web/ (EN / አማርኛ)"]
        SQLite[("🗄️ Local SQLite DB<br/>Sales, Inventory, Debts, P&L")]
        PDF["🧾 PDF Receipts & P&L<br/>expo-print + expo-sharing"]
        Expo --> SQLite
        Expo --> PDF
    end

    Backup["📦 JSON Backup & Restore<br/>(User-Initiated Export Only)"]

    User --> Personal
    User --> Business
    Local -.->|"Export / Import JSON"| Backup
    Backup -.->|"Compatible Import"| Expo
```

---

<details>
<summary><b>📂 Repository Structure (Click to expand)</b></summary>

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/       # Bug report, feature request & feedback forms
│   ├── workflows/            # Automated CI checks & GitHub Pages deployment
│   ├── CODEOWNERS            # Repository maintainer assignment
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml        # Automated dependency update checks
├── app_src/                  # Shared PWA templates and icons
├── birr-tracker-pwa/         # Ready-to-deploy offline Progressive Web App
├── birr-tracker-pwa.zip      # Zipped PWA distribution archive
├── Birr_Tracker.html         # Single-file standalone tracker
├── BirrTrackerAndroid/       # Native Android Gradle project
├── services/web/             # Expo React Native + SQLite Small Business Manager
├── Ethio Birr Tracker Logo.png
├── CHANGELOG.md              # Version history and release notes
├── CODE_OF_CONDUCT.md        # Community guidelines (Contributor Covenant 2.1)
├── CONTRIBUTING.md           # How to contribute, test, and open PRs
├── LICENSE                   # MIT License
├── SECURITY.md               # Responsible security reporting & privacy model
└── SUPPORT.md                # Getting help and contacting the maintainer
```

</details>

<details>
<summary><b>🗺️ Roadmap & Future Ideas</b></summary>

- [x] Offline-first PWA with Service Worker caching & dark/light themes
- [x] Ethiopian bank/mobile-money accounts & dual Gregorian/Ethiopian calendar
- [x] Interactive SVG analytics, budgets, savings goals & Home/Loan planner
- [x] Native Android wrapper with reminders, PDF printing & Drive share sheet
- [x] Expo + SQLite Ethiopian Small Business Manager with English & Amharic (`አማርኛ`)
- [ ] Full Amharic (`አማርኛ`) translation in the Personal Finance PWA
- [ ] Automated APK build artifact on tagged GitHub Releases
- [ ] Optional encrypted local backup export

Have an idea? **[Request a feature!](https://github.com/addex12/Birr-Tracker/issues/new?template=feature_request.yml)**

</details>

---

## ❓ FAQ

<details>
<summary><b>Does Birr Tracker require an internet connection or login?</b></summary>

**No.** Both the Personal Finance PWA and the Ethiopian Small Business Manager are designed to work 100% offline with no accounts or sign-ins required.

</details>

<details>
<summary><b>Where is my financial data stored?</b></summary>

- **PWA / Standalone HTML:** Stored locally on your device in browser `localStorage` (with persistent storage requested automatically).
- **Small Business Manager (`services/web`):** Stored locally in an on-device SQLite database (`business-manager.db`).
- **Backups:** Data only leaves your device when you explicitly export a JSON/CSV/PDF file or share a backup.

</details>

<details>
<summary><b>Can I move my data between devices?</b></summary>

Yes! Export a `.json` backup from Settings / More, save it to your device or Google Drive, and restore it on another device—or import it into the Small Business Manager.

</details>

<details>
<summary><b>How do I enable the live GitHub Pages PWA & About section on GitHub?</b></summary>

1. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions** (the included `.github/workflows/deploy-pages.yml` workflow will publish `birr-tracker-pwa/` automatically to `https://addex12.github.io/Birr-Tracker/`).
2. Click the gear icon (⚙️) next to **About** on your repository homepage and paste:
   - **Description:** `Offline-first Ethiopian Birr (ETB) personal finance, budgeting, and small-business tracker (PWA, Android & Expo SQLite)`
   - **Website:** `https://addex12.github.io/Birr-Tracker/`
   - **Topics:** `ethiopian-birr`, `ethiopia`, `expense-tracker`, `personal-finance`, `small-business`, `offline-first`, `pwa`, `android`, `expo`, `react-native`, `sqlite`

</details>

---

## 🤝 Contributing

We warmly welcome contributions of every size—bug fixes, UI improvements, **Amharic (`አማርኛ`) / local language translations**, documentation updates, and feature ideas!

- 💬 Have a question or feedback? [Open a Question / Feedback issue](https://github.com/addex12/Birr-Tracker/issues/new?template=question_feedback.yml)
- 🐛 Found a bug? [Submit a Bug Report](https://github.com/addex12/Birr-Tracker/issues/new?template=bug_report.yml)
- ✨ Want a new feature? [Suggest a Feature](https://github.com/addex12/Birr-Tracker/issues/new?template=feature_request.yml)
- 📖 Ready to code? Check out [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md)

## 🛡️ Security & Support

- **Security:** Please report vulnerabilities privately—see [SECURITY.md](SECURITY.md).
- **Support:** Need a hand? Visit [SUPPORT.md](SUPPORT.md) or contact **Adugna Gizaw** at [gizawadugna@gmail.com](mailto:gizawadugna@gmail.com).
- **Releases:** See [CHANGELOG.md](CHANGELOG.md) for version history.

## 📄 License

This project is licensed under the [MIT License](LICENSE) — Copyright (c) 2026 **Adugna Gizaw**.

---

<div align="center">
  Made with ❤️ in Ethiopia — if <b>Birr Tracker</b> helps you manage your finances, please consider giving the repo a ⭐!
</div>
