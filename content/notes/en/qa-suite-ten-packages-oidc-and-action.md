---
title: 'Expanding the @ihyeon QA suite to 10 packages, OIDC provenance, 3-engine E2E and qa-action'
description: 'Shipping QA MCP, Perf Median, WebView Bridge Mock, a dual Chrome/Firefox MV3 extension and qa-action@v1—including the setup-node@v4 OIDC pitfall, dark-mode contrast fixes and a 10-package canary.'
date: '2026-12-21'
activity:
  label: 'Expansion and releases'
  start: '2026-12-17'
  end: '2026-12-21'
tags: ['npm packages', 'MCP', 'GitHub Actions', 'QA', 'cross-browser']
projects: ['qa-mcp', 'perf-median', 'webview-bridge-mock', 'qa-devtools-extension', 'qa-action']
draft: false
---

## From seven packages to ten npm packages, a dual MV3 extension and a one-line Action

Even after hardening module compatibility and Windows CI across the first seven `@ihyeon/*` packages, four practical gaps remained in the local QA loop: shell-quoting and workspace-boundary errors when AI agents stitched CLI flags by hand, single-run Lighthouse jitter, reproducing native WebView bridges and Safe Area insets on desktop browsers, and the manual friction of writing initial Flow QA suite JSON.

Between December 17 and December 21, 2026, I shipped [QA MCP](/en/about/#qa-mcp) (`@ihyeon/qa-mcp 0.2.0`), [Perf Median](/en/about/#perf-median) (`@ihyeon/perf-median 0.1.2`), [WebView Bridge Mock](/en/about/#webview-bridge-mock) (`@ihyeon/webview-bridge-mock 0.1.2`) and [QA DevTools Extension](/en/about/#qa-devtools-extension) (`v0.1.2`), followed by [QA Action](/en/about/#qa-action) (`hyeonse-swing/qa-action v1.0.0`) so external repositories can adopt the pipeline in a single workflow line.

## The `actions/setup-node@v4` trap in npm OIDC Trusted Publishing

The original seven packages already published through GitHub Actions OIDC Trusted Publishing with Sigstore provenance (`hasAttestations: true`). On the first automated `0.1.1` publish of the three new npm packages, however, `npm publish --provenance` signed the provenance statement and then failed with `E404 Not Found`.

Two details combined to cause it. First, npm only allows registering a Trusted Publisher after the package exists on the registry. Second, passing `registry-url: https://registry.npmjs.org` to `actions/setup-node@v4` injected a placeholder `NODE_AUTH_TOKEN: XXXXX-XXXXX-XXXXX-XXXXX` and `always-auth=true` into `.npmrc`. Seeing a non-empty token, npm sent the placeholder instead of exchanging the GitHub Actions OIDC JWT.

Upgrading the `publish` job in all three repositories to `actions/setup-node@v7` with `npm@11.21.0` and registering the Trusted Publishers made `0.1.1`, `0.1.2` and `qa-mcp 0.2.0` publish cleanly with automatic GitHub Releases and zero long-lived tokens. All ten public `@ihyeon/*` packages now carry verified `provenance: true` attestations.

## Real defects caught by 3-engine E2E, dark-mode audits and strict `exports`

Broadening checks beyond unit tests immediately uncovered concrete edge cases worth fixing before release.

- **WebView Bridge Mock `0.1.2` ([CI 50229137549](https://github.com/hyeonse-swing/webview-bridge-mock/actions/runs/50229137549))**: Hardened `mountBridgeInspector` with `WeakMap`-tracked automatic teardown and idempotent `unmount()` so repeated mounts on the same host never leak `keydown` listeners or `<style>` tags. Replaced timeline array slicing with an O(1) circular ring buffer (`maxTimelineEntries`), aligned React Native WebView non-bubbling `document` (Android) + `window` (iOS) `postMessage` parity, and passed 17 tests with 0 `axe-core` WCAG 2.0 A/AA violations in light and dark modes across real Apple WebKit, Chromium and Firefox.
- **Perf Median `0.1.2` ([CI 50229141748](https://github.com/hyeonse-swing/perf-median/actions/runs/50229141748))**: Running Lighthouse's own accessibility audit against the rendered HTML report (`renderHtmlReport()`, zero extra dependencies) flagged a real dark-mode WCAG AA contrast failure (`#f87171` on `#7f1d1d` at `3.62:1`). Tightening the dark/light palettes and adding `<main>` and `<th scope>` semantics brought both PASS and FAIL HTML reports to `100/100` accessibility in light and dark modes. I also added Playwright Chromium cache auto-discovery so headless CI and containers without system Chrome work out of the box.
- **QA DevTools Extension `v0.1.2` ([CI 50229133515](https://github.com/hyeonse-swing/qa-devtools-extension/actions/runs/50229133515))**: While adding `event.composedPath()` Shadow DOM recording and a MAIN-world SPA route tap (`pushState`/`replaceState`/`hashchange`), tests caught false-positive redaction where `"Shipping Method"` matched `pin` and `"Author"` matched `auth`. Switching to word/camelCase boundary matching fixed it. The build now outputs both Chromium MV3 and Firefox MV3 (`background.scripts` + `gecko`) archives with bundled 16/48/128px PNG icons, passing dual Chromium + Firefox Playwright E2E and 0 `axe-core` violations.
- **QA MCP `0.2.0` ([CI 50704146138](https://github.com/hyeonse-swing/qa-mcp/actions/runs/50704146138))**: Fixed peer version inspection for strict `exports` packages that do not expose `./package.json` (like `@ihyeon/error-to-test`), expanded the server from 6 to 8 tools (`qa_measure_perf` and `qa_check_bridge_timeline`) across 9 contract schemas and 6 optional peers, and verified a 51-call concurrent stdio soak, >10 MiB payload guards and non-mocked `@ihyeon/perf-median` interop.

## Ten-package weekly canary, expanded Contract Validator and `qa-action@v1`

With ten published packages, per-repo CI alone cannot guarantee cross-package interoperability. The hub site [@ihyeon QA Suite](https://qa.hyeonse.dev/) (`ihyeon-qa-hub`) now runs an 8-step, 10-package cross-package canary E2E workflow on both `ubuntu-latest` and `windows-latest` ([Canary 50221438048](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/50221438048)), and its browser-only Contract Validator validates `perf-median/report-1`, `perf-median/budget-1`, `webview-bridge-mock/timeline-1` and `perf-report+budget` pairs locally.

To make CI adoption one line (`uses: hyeonse-swing/qa-action@v1`), [QA Action](https://github.com/hyeonse-swing/qa-action) `v1.0.0` installs only the needed `@ihyeon` CLIs into an isolated runner temp directory, falls back to WebM automatically when FFmpeg is absent, upserts a single PR comment marked `<!-- ihyeon-qa-action -->`, and skips read-only fork PRs (HTTP 403) without failing the job. Its own CI runs a live `uses: ./` self-test executing real `@ihyeon/flow-qa`, `@ihyeon/demo-video` and `@ihyeon/perf-median` ([CI 50703997786](https://github.com/hyeonse-swing/qa-action/actions/runs/50703997786)).

Clear boundaries remain: `qa-devtools-extension` includes Chrome Web Store and Firefox AMO `.zip` bundles and listing docs, but store review submission has not been performed yet; `webview-bridge-mock` is verified on desktop WebKit, Chromium and Firefox engines rather than physical mobile devices; and all ten npm packages remain on `0.x` SemVer ahead of a dedicated `1.0.0` GA milestone.

## Public sources

- **QA MCP `0.2.0`**: [v0.2.0 release](https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.2.0) · [CI 50704146138](https://github.com/hyeonse-swing/qa-mcp/actions/runs/50704146138) · [npm](https://www.npmjs.com/package/@ihyeon/qa-mcp/v/0.2.0)
- **Perf Median `0.1.2`**: [v0.1.2 release](https://github.com/hyeonse-swing/perf-median/releases/tag/v0.1.2) · [CI 50229141748](https://github.com/hyeonse-swing/perf-median/actions/runs/50229141748) · [npm](https://www.npmjs.com/package/@ihyeon/perf-median/v/0.1.2)
- **WebView Bridge Mock `0.1.2`**: [v0.1.2 release](https://github.com/hyeonse-swing/webview-bridge-mock/releases/tag/v0.1.2) · [CI 50229137549](https://github.com/hyeonse-swing/webview-bridge-mock/actions/runs/50229137549) · [npm](https://www.npmjs.com/package/@ihyeon/webview-bridge-mock/v/0.1.2)
- **QA DevTools Extension `v0.1.2`**: [v0.1.2 Chrome & Firefox .zip](https://github.com/hyeonse-swing/qa-devtools-extension/releases/tag/v0.1.2) · [CI 50229133515](https://github.com/hyeonse-swing/qa-devtools-extension/actions/runs/50229133515)
- **QA Action `v1.0.0` (`@v1`)**: [v1.0.0 release](https://github.com/hyeonse-swing/qa-action/releases/tag/v1.0.0) · [CI 50703997786](https://github.com/hyeonse-swing/qa-action/actions/runs/50703997786)
- **@ihyeon QA Suite**: [qa.hyeonse.dev](https://qa.hyeonse.dev/) · [10-package Weekly Canary 50221438048](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/50221438048) · [Hub CI 50704848071](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/50704848071)
