---
title: 'Hardening module compatibility, Windows CI and accessibility across seven npm packages'
description: 'What publint, attw and strict isolated pnpm caught across seven @ihyeon packages, how Flow QA solved Windows step comparison without monkey-patching, plus a11y, scale and weekly canary checks.'
date: '2026-12-15'
activity:
  label: 'Hardening and releases'
  start: '2026-12-09'
  end: '2026-12-14'
tags: ['npm packages', 'cross-platform', 'compatibility', 'QA']
projects: ['browser-error-log', 'error-to-test', 'flow-qa', 'demo-video', 'return-review-console']
draft: false
---

## Package boundaries that unit tests missed

The seven public `@ihyeon/*` packages—[Browser Error Log](/en/about/#browser-error-log) (SDK, React and Protocol `0.2.43`), [Error to Test](/en/about/#error-to-test) (`0.5.21`), [Flow QA](/en/about/#flow-qa) (`0.15.5`), [Demo Video](/en/about/#demo-video) (`0.5.0`) and [Return Desk](/en/about/#return-review-console) (`0.4.6`)—are designed to install standalone and connect optionally. Every repository already passed its unit tests and local builds, yet passing local tests does not prove that external consumers under different module resolvers and operating systems will see clean types and runtime loading.

Between December 9 and December 14, 2026, I audited all seven packages with ecosystem packaging tools (`publint --strict`, `@arethetypeswrong/cli` (`attw`) and strict isolated `pnpm@10`), cross-OS CI, and targeted browser, accessibility and scale regressions. Those checks surfaced packaging defects and platform constraints that unit tests never hit.

## What `publint`, `attw` and isolated `pnpm` caught

Local test runners typically execute under a single Node resolution mode with hoisted dependencies, hiding subtle mismatches between `exports`, module formats and declaration files until dedicated checkers inspect the packed tarball.

- **Browser Error Log trio (`0.2.42` → `0.2.43`)**: The CommonJS entry points pointed to ESM `.d.ts` files, triggering `Masquerading as ESM` in `attw`. I added explicit `.d.cts` declarations, `typesVersions`, `engines.node >=18` and a new `windows-latest` CI job.
- **Error to Test (`0.5.20` → `0.5.21`)**: `attw` and `publint` flagged `Masquerading as CJS` and an exports error. I switched to a genuine `tsconfig.cjs.json` dual build while keeping zero runtime dependencies, passing ESM, CommonJS and all four TypeScript module resolution modes.
- **Flow QA (`0.15.4` → `0.15.5`)**: CommonJS consumers resolved ESM declarations (`CJSResolvesToESM`). I shipped `dist/cjs/index.cjs` alongside an auto-generated 86-symbol `.d.cts` file and marked `sideEffects: false`.
- **Return Desk (`0.4.6`)**: Legacy `node10` resolution could not find subpath declarations. Adding `server/*.{cjs,d.cts}` and `typesVersions` brought all six entry points to green in `attw`.
- **Demo Video (`0.4.2` → `0.5.0`)**: Added `sideEffects: false` and wired `publint --strict` and `attw` checks into CI.
- **Strict zero-hoisting `pnpm@10` across all seven packages**: Every package now passes consumer smoke tests under `pnpm@10` with `node-linker=isolated` and `hoist=false`, verifying that no entry point depends on undeclared transitive packages.

## Solving Windows per-step comparison without monkey-patching `e2e@0.22.0`

Through Flow QA `0.15.3`, Linux and macOS CI verified per-step comparison (`smoke:steps`) for `flow-qa compare`, while Windows CI had to skip it. The underlying browser runner, `e2e@0.22.0`, uses an internal `FRAME_PATTERN` regex that rejects Windows drive letters (`C:\`), causing steps to land in reports with `UNKNOWN_STEP_SOURCE`.

Rather than monkey-patching an external dependency at runtime, `0.15.5` solved the mapping inside Flow QA itself. `compiler.ts` now records the exact expected `setupApis` and `stepApis` sequence for each case, and `report.ts` applies a fail-closed `linkOrderedExpectedSteps()` fallback when stack frames do not resolve. It links steps only when observed calls cleanly match the expected API sequence and refuses to guess on any mismatch.

With that change, `smoke:steps` passed on `windows-latest` CI ([CI 49199613999](https://github.com/hyeonse-swing/flow-qa/actions/runs/49199613999)) alongside Linux and macOS without touching `e2e@0.22.0`.

## Browser, accessibility, scale and FFmpeg-free checks

After locking down packaging and cross-OS behavior, I added targeted checks for constraints that appear in real consumer setups.

- **Error to Test `0.5.21` ([CI 49199604843](https://github.com/hyeonse-swing/error-to-test/actions/runs/49199604843))**: Running `axe-core` WCAG 2.0 A/AA against the review UI caught a real contrast failure on muted text (`#65756a` at `4.44:1`, just under the `4.5:1` AA floor). Adjusting it to `#536559` (`5.68:1`) brought violations to zero. I also added a 10,000-event JSONL scale regression test (`415.7ms` runtime, `50.0 MiB` heap delta).
- **Return Desk `0.4.6` ([CI 49199622041](https://github.com/hyeonse-swing/return-review-console/actions/runs/49199622041))**: Added backward-compatibility migration regression tests covering legacy `0.1.x`–`0.3.x` SQLite databases, and verified zero `axe-core` WCAG 2.0 A/AA violations across 16 views (Korean and English on desktop and mobile).
- **Browser Error Log `0.2.43` ([Prepare CI 49199601409](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49199601409) · [Publish CI 49200096734](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49200096734))**: Added Web Worker global guards (`524/524` tests), verified strict CSP (`strict-dynamic` and nonce) in Chromium and WebKit, and checked Webpack 5 production bundling, tree-shaking and `"use client"` preservation, with `./lite` measured at `6,658 B` gzip.
- **Demo Video `0.5.0` ([CI 49199618158](https://github.com/hyeonse-swing/demo-video/actions/runs/49199618158))**: Added an FFmpeg-free `--format webm` fallback across the CLI, Node.js API and skill so environments without FFmpeg can still export Playwright recordings directly, plus a Korean/CJK caption font fallback stack.

## Weekly 7-package canary CI and honest scope boundaries

Per-repository CI cannot prove on its own that the published npm `@latest` versions still interoperate cleanly. The hub site [@ihyeon QA Suite](https://qa.hyeonse.dev/) (`ihyeon-qa-hub`) runs a weekly Ubuntu and Windows 7-package canary E2E workflow ([Canary 49201002523](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/49201002523)) across isolated consumer directories, and also hosts a browser-only **Contract Validator** that validates five JSON schemas and cross-artifact pairs 100% locally in the browser.

What remains outside verified scope is equally explicit. Mobile browser behavior was verified on iOS 18.6 Simulator Safari and an Android 16 System WebView emulator; physical iPhone Safari and Android Chrome devices remain unverified. Direct mobile simulator recording in Demo Video is out of scope (it stitches saved journey clips). All seven packages also remain on `0.x` SemVer, where pre-1.0 contract adjustments can still occur.

## Public sources

- **Browser Error Log `0.2.43`**: [v0.2.43 release](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.43) · [Prepare CI 49199601409](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49199601409) · [Publish CI 49200096734](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49200096734) · [SDK npm](https://www.npmjs.com/package/@ihyeon/browser-error-log/v/0.2.43) · [React npm](https://www.npmjs.com/package/@ihyeon/browser-error-log-react/v/0.2.43) · [Protocol npm](https://www.npmjs.com/package/@ihyeon/browser-error-log-protocol/v/0.2.43)
- **Error to Test `0.5.21`**: [v0.5.21 release](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.5.21) · [CI 49199604843](https://github.com/hyeonse-swing/error-to-test/actions/runs/49199604843) · [npm](https://www.npmjs.com/package/@ihyeon/error-to-test/v/0.5.21)
- **Flow QA `0.15.5`**: [v0.15.5 release](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.15.5) · [CI 49199613999](https://github.com/hyeonse-swing/flow-qa/actions/runs/49199613999) · [npm](https://www.npmjs.com/package/@ihyeon/flow-qa/v/0.15.5)
- **Demo Video `0.5.0`**: [CI 49199618158](https://github.com/hyeonse-swing/demo-video/actions/runs/49199618158) · [npm](https://www.npmjs.com/package/@ihyeon/demo-video/v/0.5.0)
- **Return Desk `0.4.6`**: [CI 49199622041](https://github.com/hyeonse-swing/return-review-console/actions/runs/49199622041) · [npm](https://www.npmjs.com/package/@ihyeon/return-review-console/v/0.4.6)
- **@ihyeon QA Suite**: [qa.hyeonse.dev](https://qa.hyeonse.dev/) · [Weekly Canary CI 49201002523](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/49201002523)
