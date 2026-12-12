# Command lines

## Run in development

### 1. Prerequisites

- [Node.js](https://nodejs.org) (v18 or later)
- An Expo account — create one free at [expo.dev](https://expo.dev)
- The **Expo Go** app installed on your Android device (available on the [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent))

### 2. Install dependencies

```bash
npm install
```

### 3. Log in to Expo

Required once so the tunnel can be created.

```bash
npx expo login
```

### 4. Start the dev server

```bash
npx expo start --tunnel --clear
```

The `--tunnel` flag routes traffic through ngrok so your phone doesn't need to be on the same Wi-Fi network as your PC. The `--clear` flag wipes the Metro cache to avoid stale bundle issues.

### 5. Open the app on your phone

Scan the QR code that appears in the terminal using the **Expo Go** app on your Android device.

## Build a release APK

```bash
eas build --platform android --profile preview
```

This is no longer the normal path: releases are built by GitHub Actions (below). EAS stays available as a fallback, and it holds the original signing key.

## Release through GitHub Actions

Pushing a tag `vX.Y.Z` runs [.github/workflows/release.yml](../../.github/workflows/release.yml): it generates the native project (`expo prebuild`), builds a signed arm64 APK with Gradle, and publishes it as the GitHub release `vX.Y.Z` with the asset `Whist-X.Y.Z.apk`. The `/release` command bumps the README link, commits, tags and pushes.

- The version comes from the tag: `versionName` is `X.Y.Z`, `versionCode` is `X*10000 + Y*100 + Z`. It must never decrease, or Android refuses to install the update.
- The APK must be signed with the same key as the installed app, or Android refuses the update and the only way out is to uninstall it, which deletes the saved games.

### One-time setup: signing secrets

The signing key is the one EAS generated for the first releases. Download it once:

```bash
eas credentials --platform android
# → profile "preview" → Keystore → "Download existing keystore"
```

This saves a `.jks` file and prints the keystore password, key alias and key password. Store them as repository secrets:

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$PWD\@chezmose__whist.jks")) | gh secret set ANDROID_KEYSTORE_BASE64
gh secret set ANDROID_KEYSTORE_PASSWORD
gh secret set ANDROID_KEY_ALIAS
gh secret set ANDROID_KEY_PASSWORD
```

Each `gh secret set` without a value prompts for it. Keep a backup of the `.jks` outside the repository (`*.jks` is gitignored): losing it means the next APK cannot update the installed app.
