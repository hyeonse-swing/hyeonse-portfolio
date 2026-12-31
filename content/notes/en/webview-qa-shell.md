---
title: 'A QA Shell for iOS and Android WebViews'
description: 'A public tool for opening local and staging screens in native WebViews and inspecting safe areas and logs.'
date: '2026-11-16'
updated: '2026-12-21'
activity:
  label: 'Public development'
  start: '2026-05'
  end: '2026-12-21'
  point: '2026-11-20'
  pointLabel: 'v0.1.3 release'
tags: ['React Native', 'WebView', 'QA tool']
projects: ['webview-qa-shell']
draft: false
---

## One page, two safe-area modes

Once a page moves from the browser into an app WebView, it is worth checking who handles the notch, status bar, and bottom gesture area. I published [WebView QA Shell](/en/work/archive/#archive-webview-qa-shell) to open local and staging web services in iOS WKWebView and Android WebView. The native shell is a React Native app; the optional web QA console sits in a separate layer. Launch paths and inspection features are in the [public README](https://github.com/hyeonse-swing/webview-qa-shell#readme).

In `Edge` mode the page draws to the device edges. In `Safe` mode native insets keep it within the safe area. Switching between them lets me inspect a page that handles its own insets and one framed by the shell. The QA panel handles target URLs and navigation, while the web console exposes viewport, storage, and logs. Local targets and staging URLs can both be opened in the same shell. Back navigation is another behavior to check outside the desktop browser.

## Retrying a failed page at the same address

In public v0.1.3, a connection refusal or HTTP 503 can be followed by `Retry` to load the same URL again. The Android fix keeps a late history notification for the failed URL from replacing the error screen. When copying the QA report or event log fails, the web console reports the failure and restores keyboard focus to the button.

Fresh copies of the public source were run in an iOS 18.6 simulator and an Android 16 emulator. The checks covered initial loading, switching `Edge` and `Safe`, recovery to a 200 response at the same URL, and pasting the report through each system clipboard. Both environments used synthetic pages and data with clipboard sharing to the host Mac disabled. The same Flow QA case also clicked `Retry` and checked recovery on both platforms.

- [WebView QA Shell v0.1.3 release](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.3)

## What I checked again in 0.1.4

The cookie check reports success when both the name and the value match the write it just attempted. In Chromium, aborting an IndexedDB write showed the failure and let the cookie check run next. A second attempt succeeded. The launch CLI and app both default to HTTP for local addresses without a scheme and HTTPS for external domains.

On the v0.1.4 release candidate, Retry took a test URL from HTTP 503 to 200 in an iOS 18.6 simulator and Android 16 emulator. I checked both directions between Edge and Safe on iOS and the change from Edge to Safe on Android. These checks used synthetic pages and virtual devices. [v0.1.4 release](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.4)

## Create a project from npm

As of v0.1.5, a CLI with zero runtime dependencies creates a folder with the shell source and lockfile.

```sh
npx @ihyeon/webview-qa-shell@0.1.10 init qa-shell
cd qa-shell
pnpm install --frozen-lockfile
pnpm run doctor
```

In the generated project, use `pnpm launch:ios <url>` or `pnpm launch:android <url>` for your platform. The iOS Simulator needs macOS and Xcode. The Android emulator needs the Android SDK and emulator setup.

Use [WebView Bridge Mock](/en/about/#webview-bridge-mock) to simulate app messages and success, cancellation or timeout responses in a browser or Playwright. Use the Shell to check safe areas, navigation and load recovery in a native WebView.

- [npm 0.1.10](https://www.npmjs.com/package/@ihyeon/webview-qa-shell/v/0.1.10)
- [v0.1.10 release](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.10)
- [Platform requirements in the README](https://github.com/hyeonse-swing/webview-qa-shell/tree/v0.1.10#readme)
