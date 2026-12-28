# Contributing to Birr Tracker

Thank you for your interest in contributing to **Birr Tracker**! Contributions of all kinds—bug reports, feature suggestions, documentation improvements, translations (English / Amharic), and pull requests—are welcome.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## How to Contribute

### Reporting Bugs

Before opening a bug report, please search existing issues to avoid duplicates. When creating a new issue, use the **Bug Report** template and include:

- Which component is affected (`birr-tracker-pwa`, `BirrTrackerAndroid`, or `services/web`)
- Steps to reproduce the issue
- Expected vs. actual behavior
- Device / OS / browser version

### Suggesting Features

Use the **Feature Request** template to describe the problem you are trying to solve and how the feature would help Ethiopian Birr / small-business users.

### Submitting Pull Requests

1. Fork the repository and create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes, keeping commits clear and focused.
3. Verify your changes:
   - **PWA**: Open `birr-tracker-pwa/index.html` via a local static server and test offline behavior.
   - **Expo App (`services/web`)**:
     ```bash
     cd services/web
     npm install
     npm run typecheck
     ```
   - **Android App (`BirrTrackerAndroid`)**:
     ```bash
     cd BirrTrackerAndroid
     ./gradlew assembleDebug
     ```
4. Push your branch and open a Pull Request using the PR template.

## Coding Guidelines

- Keep offline-first behavior intact—core features should work without internet access.
- Do not commit secrets, keystores (`*.jks`, `*.keystore`), `local.properties`, or build artifacts.
- Keep user financial data strictly on-device unless the user explicitly exports or shares it.
