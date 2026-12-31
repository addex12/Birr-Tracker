# Security Policy 🔒

## Supported Versions

| Component / Version | Supported |
| --- | --- |
| `birr-tracker-pwa` / `Birr_Tracker.html` (`1.x`) | ✅ Yes |
| `BirrTrackerAndroid` (`1.x`) | ✅ Yes |
| `services/web` (`1.0.0`) | ✅ Yes |

## Privacy & Security Model

**Birr Tracker** is built around an **offline-first, local-only** privacy model:

- 💾 Financial records live locally on your device (`localStorage` in the browser/PWA, SQLite in the Small Business Manager).
- 🚫 No cloud account, login, or tracking analytics are required.
- 📤 Backups (`JSON`, `CSV`, `PDF`) are only generated or shared when explicitly triggered by the user.
- 🤖 On-device AI analyses and the financial health score are local heuristics computed from your records; no AI service or network call is involved.

## Reporting a Vulnerability

Please **do not** disclose security vulnerabilities in public GitHub issues.

Instead, email **Adugna Gizaw** privately at **[gizawadugna@gmail.com](mailto:gizawadugna@gmail.com)** with:

- A clear summary of the vulnerability
- Steps to reproduce or a minimal proof of concept
- Affected component (`birr-tracker-pwa`, `Birr_Tracker.html`, `BirrTrackerAndroid`, or `services/web`)
- Any suggested remediation, if available

We aim to acknowledge reports within **72 hours** and keep you updated until a fix is released.
