---
title: '10종 QA 생태계 확장, OIDC Trusted Publishing 전환, 멀티엔진·듀얼 MV3 검증기'
description: 'QA MCP·Perf Median·WebView Bridge Mock·Chrome/Firefox MV3 확장·QA Action까지 5개 저장소를 새로 릴리스하며 겪은 OIDC 토큰 교환 함정, 3엔진·다크모드 접근성 검증, 10종 주간 카나리 확장 기록이에요.'
date: '2026-12-21'
activity:
  label: '확장·배포'
  start: '2026-12-17'
  end: '2026-12-21'
tags: ['npm 패키지', 'MCP', 'GitHub Actions', 'QA', '크로스 브라우저']
projects: ['qa-mcp', 'perf-median', 'webview-bridge-mock', 'qa-devtools-extension', 'qa-action']
draft: false
---

## 7종에서 10종 npm 패키지 + MV3 확장 + 원라인 Action으로

기존 7종 `@ihyeon/*` 패키지의 모듈 호환성과 Windows CI를 정리한 뒤에도 실제 로컬 QA 루프에는 네 가지 빈틈이 남아 있었어요. AI 코딩 에이전트가 여러 CLI 플래그를 셸로 조합할 때 생기는 경로·인용 오류, 단일 Lighthouse 실행의 점수 흔들림, 데스크톱 브라우저에서 네이티브 웹뷰 브리지와 Safe Area를 재현하기 어려운 점, 그리고 Flow QA JSON을 처음 손으로 적어야 하는 진입 장벽이었어요.

2026년 12월 17일부터 21일 사이에 이 네 공백을 채우는 [QA MCP](/about/#qa-mcp)(`@ihyeon/qa-mcp 0.2.0`), [Perf Median](/about/#perf-median)(`@ihyeon/perf-median 0.1.2`), [WebView Bridge Mock](/about/#webview-bridge-mock)(`@ihyeon/webview-bridge-mock 0.1.2`), [QA DevTools Extension](/about/#qa-devtools-extension)(`v0.1.2`)을 개발·배포했고, 외부 저장소에서 한 줄로 이 도구를 묶어 실행할 수 있는 [QA Action](/about/#qa-action)(`hyeonse-swing/qa-action v1.0.0`)까지 추가했어요.

## `actions/setup-node@v4`가 막았던 npm OIDC Trusted Publishing

기존 7종 패키지는 이미 GitHub Actions OIDC 기반 Trusted Publishing으로 `provenance` 서명(`hasAttestations: true`)이 붙어 있었어요. 그런데 새로 만든 npm 3종(`qa-mcp`, `perf-median`, `webview-bridge-mock`)의 첫 자동 배포(`0.1.1`)에서는 Sigstore provenance 서명까지 마친 직후 npm 레지스트리가 `E404 Not Found`를 반환하며 실패했어요.

원인은 두 가지가 겹쳐 있었어요. 첫째, npm Trusted Publisher는 패키지가 레지스트리에 한 번 이상 존재해야 웹 설정에서 연결할 수 있어요. 둘째, 워크플로가 `actions/setup-node@v4`에 `registry-url: https://registry.npmjs.org`를 넘기자 러너가 더미 `NODE_AUTH_TOKEN: XXXXX-XXXXX-XXXXX-XXXXX`와 `always-auth=true`를 `.npmrc`에 주입했고, npm CLI가 이 더미 토큰을 우선 사용하면서 OIDC JWT 교환을 시도조차 하지 않았어요.

세 저장소의 `publish` 잡을 기존 성숙 패키지와 같은 `actions/setup-node@v7` + `npm@11.21.0`으로 맞추고 npm Trusted Publisher를 연결한 뒤에는 `0.1.1`·`0.1.2`와 `qa-mcp 0.2.0` 모두 수동 토큰 없이 1회차에 OIDC 배포와 GitHub Release 생성이 통과했어요. 이제 공개 `@ihyeon/*` 10종 전부 `provenance: true` 상태를 유지해요.

## 멀티 엔진, 다크모드 명도 대비, strict `exports`에서 잡힌 실제 결함들

단위 테스트만으로는 놓치기 쉬운 환경 차이를 겨냥해 검증 범위를 넓히자, 코드 수정이 필요한 실제 문제들이 바로 드러났어요.

- **WebView Bridge Mock `0.1.2`([CI 50229137549](https://github.com/hyeonse-swing/webview-bridge-mock/actions/runs/50229137549))**: 플로팅 인스펙터를 같은 컨테이너에 두 번 마운트할 때 `keydown` 리스너와 `<style>`이 중복될 수 있는 경로를 `WeakMap` 기반 자동 정리와 멱등 `unmount()`로 막았어요. 타임라인을 O(1) 링버퍼(`maxTimelineEntries`)로 바꾸고 React Native WebView의 Android(`document`)·iOS(`window`) 비버블링 동시 수신을 맞춘 뒤, 실제 Apple WebKit·Chromium·Firefox 3개 엔진에서 17개 테스트와 라이트/다크 `axe-core` 위반 0건을 통과시켰어요.
- **Perf Median `0.1.2`([CI 50229141748](https://github.com/hyeonse-swing/perf-median/actions/runs/50229141748))**: 추가 의존성 없이 자체 `lighthouse` 엔진으로 `renderHtmlReport()` 출력물의 접근성 감사를 돌렸더니 다크모드 실패 배지(`#f87171` / `#7f1d1d`) 명도 대비가 `3.62:1`로 WCAG AA에 못 미치는 결함이 잡혔어요. 팔레트와 테이블 `<th scope>`·`<main>` 랜드마크를 정리해 라이트·다크 PASS/FAIL 모두 Lighthouse 접근성 `100/100`을 확인했어요. 시스템 Chrome이 없는 컨테이너·CI 환경을 위해 Playwright 캐시 Chromium 자동 탐색 폴백도 추가했어요.
- **QA DevTools Extension `v0.1.2`([CI 50229133515](https://github.com/hyeonse-swing/qa-devtools-extension/actions/runs/50229133515))**: `event.composedPath()`와 MAIN-world 라우트 탭으로 오픈 Shadow DOM과 SPA `pushState`/`replaceState`를 기록하게 확장하는 과정에서, 민감 입력 필터가 `"Shipping Method"`의 `pin`이나 `"Author"`의 `auth`를 오탐 마스킹하던 문제를 단어·camelCase 경계 매칭으로 고쳤어요. Chromium MV3와 Firefox MV3(`background.scripts` + `gecko`) 듀얼 빌드·16/48/128px PNG 아이콘을 묶어 양 브라우저 Playwright E2E와 `axe-core` 위반 0건을 확인했어요.
- **QA MCP `0.2.0`([CI 50704146138](https://github.com/hyeonse-swing/qa-mcp/actions/runs/50704146138))**: `./package.json`을 `exports`에 노출하지 않는 `@ihyeon/error-to-test` 같은 strict 패키지에서 `doctor`가 버전을 읽지 못하던 문제를 상위 디렉터리 탐색 폴백으로 해결했어요. 도구도 기존 6종에서 `qa_measure_perf`와 `qa_check_bridge_timeline`을 더해 8종으로 넓히고, 51회 동시 stdio 소크와 >10 MiB 페이로드 거부 가드, 비모킹 실 `@ihyeon/perf-median` 연동을 통과시켰어요.

## 10종 주간 카나리, 계약 검증기, 원라인 `qa-action@v1`

패키지가 10종으로 늘면서 개별 CI만으로는 도구 간 계약이 깨지는 순간을 놓치기 쉬워졌어요. [@ihyeon QA Suite](https://qa.hyeonse.dev/?lang=ko)(`ihyeon-qa-hub`)의 주간 카나리 E2E를 8단계(10종 전체)로 확장해 `ubuntu-latest`와 `windows-latest`에서 공개 `@latest` 패키지 간 연동을 검증했어요([Canary 50221438048](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/50221438048)). 브라우저 전용 계약 검증기에도 `perf-median/report-1`, `perf-median/budget-1`, `webview-bridge-mock/timeline-1`과 `perf-report+budget` 교차 검증을 추가했어요.

외부 저장소 도입 장벽을 줄이기 위해 만든 [QA Action](https://github.com/hyeonse-swing/qa-action) `v1.0.0`(`@v1`)은 사용자 저장소의 `node_modules`를 건드리지 않고 임시 디렉터리에 필요한 `@ihyeon` CLI만 격리 설치해요. FFmpeg가 없으면 Demo Video를 WebM으로 자동 폴백하고, PR 코멘트는 고정 마커(`<!-- ihyeon-qa-action -->`)로 중복 없이 갱신하며 포크 PR(HTTP 403)에서는 실패시키지 않고 Step Summary만 남겨요. 워크플로 자체에서 `uses: ./`로 실제 3종 CLI를 돌리는 셀프테스트까지 통과했어요([CI 50703997786](https://github.com/hyeonse-swing/qa-action/actions/runs/50703997786)).

아직 남아 있는 범위도 명확해요. `qa-devtools-extension`은 Chrome Web Store·Firefox AMO 제출용 `.zip`과 문서를 갖췄지만 실제 스토어 등록 심사는 아직 진행하지 않았어요. `webview-bridge-mock`은 데스크톱 WebKit·Chromium·Firefox 엔진 검증까지 마쳤고 물리 iOS/Android 실기기 WebView 대조는 범위 밖이에요. 10종 npm 패키지 모두 `0.x` 단계이므로 안정 API 동결(`1.0.0`)은 별도 마일스톤으로 남겨 두었어요.

## 공개 소스

- **QA MCP `0.2.0`**: [v0.2.0 릴리스](https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.2.0) · [CI 50704146138](https://github.com/hyeonse-swing/qa-mcp/actions/runs/50704146138) · [npm](https://www.npmjs.com/package/@ihyeon/qa-mcp/v/0.2.0)
- **Perf Median `0.1.2`**: [v0.1.2 릴리스](https://github.com/hyeonse-swing/perf-median/releases/tag/v0.1.2) · [CI 50229141748](https://github.com/hyeonse-swing/perf-median/actions/runs/50229141748) · [npm](https://www.npmjs.com/package/@ihyeon/perf-median/v/0.1.2)
- **WebView Bridge Mock `0.1.2`**: [v0.1.2 릴리스](https://github.com/hyeonse-swing/webview-bridge-mock/releases/tag/v0.1.2) · [CI 50229137549](https://github.com/hyeonse-swing/webview-bridge-mock/actions/runs/50229137549) · [npm](https://www.npmjs.com/package/@ihyeon/webview-bridge-mock/v/0.1.2)
- **QA DevTools Extension `v0.1.2`**: [v0.1.2 Chrome·Firefox .zip](https://github.com/hyeonse-swing/qa-devtools-extension/releases/tag/v0.1.2) · [CI 50229133515](https://github.com/hyeonse-swing/qa-devtools-extension/actions/runs/50229133515)
- **QA Action `v1.0.0` (`@v1`)**: [v1.0.0 릴리스](https://github.com/hyeonse-swing/qa-action/releases/tag/v1.0.0) · [CI 50703997786](https://github.com/hyeonse-swing/qa-action/actions/runs/50703997786)
- **@ihyeon QA Suite**: [qa.hyeonse.dev](https://qa.hyeonse.dev/?lang=ko) · [10종 주간 카나리 50221438048](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/50221438048) · [허브 CI 50704848071](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/50704848071)
