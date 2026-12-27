# 개인 프로젝트 소개 근거

2026-11-07에 각 공개 저장소의 `main`, README·관련 구현·검증 문서, npm 메타데이터와 GitHub 릴리스를 확인했다. 2026-11-16에는 Hyeonse Design System, Flow QA, Browser Error Log, Error to Test의 아래 고정 커밋·릴리스와 검증 기록을 확인했고, 2026-11-17~20과 2026-12-10 공개본 근거를 상단에 날짜별로 추가했다. 화면의 문구는 [personal-projects.ts](../src/data/personal-projects.ts)의 한·영 데이터로 관리한다. 공개 릴리스 기능과 기록된 로컬·시뮬레이터·CI 검증을 설명하며, 실제 사용자 수·시간 절감·운영 도입률·물리 기기 검증은 주장하지 않는다.

## 2026-12-27 개인 앱과 QA 도구 보안 패치

- [QA DevTools Extension 0.1.4](https://github.com/hyeonse-swing/qa-devtools-extension/releases/tag/v0.1.4)은 기록을 중지하면 페이지 감시를 해제한다. 공유할 때 기본으로 제외되는 내용을 합성 입력으로 검사했다.
- [QA Action 1.1.2](https://github.com/hyeonse-swing/qa-action/releases/tag/v1.1.2)는 상태와 수치만 요약하고 녹화·댓글·원본 보고서를 개별 옵션으로 분리했다.
- [HoverShot 0.3.1](https://github.com/hyeonse-swing/hovershot-macos/releases/tag/v0.3.1)은 녹화마다 소리 포함 여부를 묻는다. [YouTube Music Companion 0.19.1](https://github.com/hyeonse-swing/youtube-music-companion-macos/releases/tag/v0.19.1)은 온라인 가사 검색을 사용자가 켜야 요청한다. 두 앱 모두 Apple 미공증이다. 아래의 실기기 검증 기록은 각 당시 버전 기준이다.

## 2026-12-27 공개 QA 패키지 12종

[QA Suite 버전표](https://qa.hyeonse.dev/?lang=ko#matrix)와 npm 공개 설치본의 버전, Node 지원 범위, 무결성을 대조했다. [Ubuntu·Windows 연동 검사](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/51975919871)에서 npm과 pnpm으로 설치해 실행했다. [Node 호환성 검사](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/51975923159)는 Ubuntu·Windows·macOS에서 각 패키지가 지원하는 버전만 검사했다.

- [Browser Error Log 0.2.52](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.52)는 SDK, React, Protocol을 같은 버전으로 설치했다. Chromium·Firefox·WebKit에서 전체판과 경량판의 합성 오류를 검사했다. 브라우저에서 읽은 React와 React DOM은 두 환경에서 각각 18.3.1과 19.3.1이었다.
- [Flow QA 0.16.5](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.16.5)의 [Windows·Node 26 검사](https://github.com/hyeonse-swing/flow-qa/actions/runs/51974946301/job/160698074616)에서 설정 동시 저장, 잠금 재시도와 원본 보존을 포함한 193개 테스트를 통과했다. [Error to Test 0.5.28](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.5.28)과 연결해 제목 길이 경계를 확인했고 [Demo Video 0.5.3](https://github.com/hyeonse-swing/demo-video/releases/tag/v0.5.3)으로 1280×720 H.264 영상을 만들었다. [리턴 데스크 0.4.9](https://github.com/hyeonse-swing/return-review-console/releases/tag/v0.4.9)는 0.1.4의 승인 기록을 복원해 대조했다.
- Flow QA와 Error to Test, [QA MCP 0.3.7](https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.3.7), [A11y Gate 0.1.5](https://github.com/hyeonse-swing/a11y-gate/releases/tag/v0.1.5), [Perf Median 0.1.7](https://github.com/hyeonse-swing/perf-median/releases/tag/v0.1.7), [WebView Bridge Mock 0.1.6](https://github.com/hyeonse-swing/webview-bridge-mock/releases/tag/v0.1.6)의 진입점 10개를 ESM과 CommonJS에서 실행하고 TypeScript 7.1.2로 타입을 확인했다.
- [WebView QA Shell 0.1.9](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.9)는 새로 생성한 프로젝트에서 주소 7개를 다시 검사했다. iOS 18.6 시뮬레이터와 Android API 36 에뮬레이터의 페이지 열기는 같은 버전의 12월 24일 검증 기록에 근거한다. 실기기 검증은 남아 있다.

## 2026-12-24 Browser Error Log 공개 뷰어

[공개 뷰어](https://logs.hyeonse.dev/)는 로그 JSON과 릴리스별 소스맵을 현재 탭에서 읽는다. Chromium과 WebKit에서 [합성 예제](https://logs.hyeonse.dev/source-map-example.zip)의 A·B 오류를 각각 원본 파일 2행과 7행으로 복원했다. 두 파일을 읽고 결과를 확인한 뒤 1.35초까지 추가 요청이 없었다. [SDK·React·Protocol 0.2.49](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.49)의 ESM 파일을 Node.js의 gzip 기본 설정으로 압축하면 전체판이 16.0 KiB, 경량판이 7.7 KiB다.

## 2026-12-23 버전과 작업 흐름

| 프로젝트 | 현재 설치본과 달라진 동작 |
| --- | --- |
| Browser Error Log | [SDK](https://www.npmjs.com/package/@ihyeon/browser-error-log/v/0.2.48) · [React](https://www.npmjs.com/package/@ihyeon/browser-error-log-react/v/0.2.48) · [Protocol](https://www.npmjs.com/package/@ihyeon/browser-error-log-protocol/v/0.2.48). SDK는 전송 전 삭제한 React 컴포넌트 스택을 제외하고 연속 전송 호출 사이에 추가된 이벤트도 처리한다. |
| Error to Test | [npm 0.5.27](https://www.npmjs.com/package/@ihyeon/error-to-test/v/0.5.27). Flow QA가 사용할 최종 케이스 제목의 길이를 실행 준비 단계에서 확인한다. |
| Demo Video | [npm 0.5.2](https://www.npmjs.com/package/@ihyeon/demo-video/v/0.5.2). 저장한 Flow QA 실행을 재생할 때 화면에 표시된 텍스트를 기준으로 확인한다. |
| 리턴 데스크 | [npm 0.4.8](https://www.npmjs.com/package/@ihyeon/return-review-console/v/0.4.8). 이전 형식의 SQLite 데이터를 마이그레이션 전에 백업할 수 있다. |
| QA MCP · Perf Median · A11y Gate | [QA MCP 0.3.5](https://www.npmjs.com/package/@ihyeon/qa-mcp/v/0.3.5) · [Perf Median 0.1.5](https://www.npmjs.com/package/@ihyeon/perf-median/v/0.1.5) · [A11y Gate 0.1.3](https://www.npmjs.com/package/@ihyeon/a11y-gate/v/0.1.3). 예산에 필요한 측정값이 없으면 통과를 보류하고, 접근성 비교에서는 실행하지 않은 규칙을 미검사로 구분한다. |
| WebView QA Shell | [npm 0.1.9](https://www.npmjs.com/package/@ihyeon/webview-qa-shell/v/0.1.9) · [v0.1.9 릴리스](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.9). 앱 입력과 시작 명령에 같은 URL 검증을 적용한다. |
| QA Suite · 포트폴리오 | [QA Hub](https://qa.hyeonse.dev/?lang=ko#builder)에서 선택한 패키지가 모두 지원하는 Node 버전과 실행 순서를 안내한다. 검증기와 웹뷰 섹션 공유 링크를 바로 열 수 있고, 좁은 화면과 키보드로 코드 예시를 읽을 수 있다. |

## 2026-12-21 후속 배포와 확인

| 프로젝트 | 공개본과 소개 근거 |
| --- | --- |
| WebView QA Shell | [npm 0.1.5](https://www.npmjs.com/package/@ihyeon/webview-qa-shell/v/0.1.5) · [v0.1.5 릴리스](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.5). 런타임 의존성 없는 CLI로 소스·잠금 파일을 생성한다. `npx @ihyeon/webview-qa-shell@0.1.5 init qa-shell`을 실행한 뒤 생성한 폴더에서 `pnpm install --frozen-lockfile`, `pnpm run doctor`를 실행한다. iOS·Android 실행은 각 플랫폼 SDK와 시뮬레이터 또는 에뮬레이터가 필요하다. |
| WebView QA Shell · 네이티브 및 웹 검증 | [v0.1.4 릴리스](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.4). iOS 18.6 시뮬레이터와 Android 16 에뮬레이터에서 합성 URL의 503을 같은 주소의 200으로 복구했다. Chromium에서 쿠키 판정과 IndexedDB 중단 후 계속 진행을 검증했고 CLI와 앱의 URL 처리를 대조했다. |
| WebView Bridge Mock | [v0.1.3 릴리스](https://github.com/hyeonse-swing/webview-bridge-mock/releases/tag/v0.1.3). 초기화·시나리오 전환 실패 후 상태 보존, Playwright 타입 호환, 브라우저 세 엔진의 성공·취소·시간 초과 모의 응답을 확인했다. |
| QA MCP | [v0.3.2 릴리스](https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.3.2). 미검사 세 건을 해결에서 제외했고, HTTP 404와 지원하지 않는 예산 키를 거절했다. |
| Perf Median | [v0.1.3 릴리스](https://github.com/hyeonse-swing/perf-median/releases/tag/v0.1.3). 예산 키 오타의 거절과 수정 제안, 정상 통과와 제한 초과를 확인했다. |
| A11y Gate | [v0.1.1 릴리스](https://github.com/hyeonse-swing/a11y-gate/releases/tag/v0.1.1). HTTP 404를 차단하고 미검사 세 건을 별도로 집계했다. 실제 위반 수정 뒤에는 네 건이 해결로 표시됐다. |
| Flow QA | [v0.16.1 릴리스](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.16.1). 제한을 넘긴 한글 케이스 제목을 사전에 거절했다. 실패한 C1만 다시 실행하고 원본과 비교했다. |
| Browser Error Log | [SDK 0.2.45](https://www.npmjs.com/package/@ihyeon/browser-error-log/v/0.2.45) · [React 0.2.45](https://www.npmjs.com/package/@ihyeon/browser-error-log-react/v/0.2.45) · [Protocol 0.2.45](https://www.npmjs.com/package/@ihyeon/browser-error-log-protocol/v/0.2.45). SDK 전체판·경량판의 브라우저와 Worker 8개 조합에서 503 뒤 같은 ID로 재전송해 204를 받았고, React 18.3.1에서 대체 화면과 전송 ID를 대조했다. |
| Error to Test | [0.5.23](https://www.npmjs.com/package/@ihyeon/error-to-test/v/0.5.23). 4천·1만 건 입력의 ID를 보존했고 검토 시나리오의 Chromium 결과를 원본 오류 두 건에 연결했다. |
| @ihyeon QA Suite | [QA Hub](https://qa.hyeonse.dev/) 카탈로그의 npm 패키지 12종에는 Shell 생성 CLI가 한 번 포함된다. 브라우저에서 앱 메시지와 예외 응답을 모의할 때는 Bridge Mock, 네이티브 WebView에서 실제 화면과 로드 복구를 점검할 때는 Shell을 사용한다. |

## 2026-12-21 이전 공개본과 검증

| 프로젝트 | 공개본과 소개 근거 |
| --- | --- |
| A11y Gate | [@ihyeon/a11y-gate 0.1.0](https://www.npmjs.com/package/@ihyeon/a11y-gate/v/0.1.0) · [v0.1.0 릴리스](https://github.com/hyeonse-swing/a11y-gate/releases/tag/v0.1.0): Light/Dark × Desktop/Mobile `axe-core` WCAG 2.1 A/AA 회귀 게이트, SHA-256 지문 베이스라인·만료 waiver, 0-deps `./core`, 자체 HTML 리포트 8타겟 도그푸딩 0건, 첫 버전부터 OIDC Sigstore provenance 적용([CI 50713847558](https://github.com/hyeonse-swing/a11y-gate/actions/runs/50713847558)). |
| QA MCP | [@ihyeon/qa-mcp 0.3.0](https://www.npmjs.com/package/@ihyeon/qa-mcp/v/0.3.0) · [v0.3.0 릴리스](https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.3.0): MCP 도구 9종(`qa_check_a11y`·`qa_measure_perf`·`qa_check_bridge_timeline` 포함), 계약 스키마 11종·교차 페어 5종, 선택 피어 7종, 8개 클라이언트 `init-config`, 51회 동시 stdio 소크, OIDC Sigstore provenance 적용. |
| Perf Median | [@ihyeon/perf-median 0.1.2](https://www.npmjs.com/package/@ihyeon/perf-median/v/0.1.2) · [v0.1.2 릴리스](https://github.com/hyeonse-swing/perf-median/releases/tag/v0.1.2): Playwright Chromium 캐시 자동 탐색 폴백, 라이트/다크 HTML 리포트 실 Chrome Lighthouse 접근성 100/100, `--serve`/`--cmd` 프로세스 트리 정리 및 멀티-런 E2E, OIDC Sigstore provenance 적용([CI 50229141748](https://github.com/hyeonse-swing/perf-median/actions/runs/50229141748)). |
| WebView Bridge Mock | [@ihyeon/webview-bridge-mock 0.1.2](https://www.npmjs.com/package/@ihyeon/webview-bridge-mock/v/0.1.2) · [v0.1.2 릴리스](https://github.com/hyeonse-swing/webview-bridge-mock/releases/tag/v0.1.2): 실 Apple WebKit·Chromium·Firefox 3엔진 Playwright E2E + 라이트/다크 `axe-core` 위반 0건, RN WebView `document`/`window` 패리티, O(1) 링버퍼(1,500건 회귀), 0 deps, OIDC Sigstore provenance 적용([CI 50229137549](https://github.com/hyeonse-swing/webview-bridge-mock/actions/runs/50229137549)). |
| QA DevTools Extension | [v0.1.2 Chrome·Firefox MV3 릴리스](https://github.com/hyeonse-swing/qa-devtools-extension/releases/tag/v0.1.2): Chromium MV3 + Firefox MV3(`gecko`) 듀얼 빌드·`.zip`·`SHA256SUMS`, 16/48/128px PNG 아이콘, Shadow DOM·SPA·폼 컨트롤·500스텝/200오류 링버퍼, Chromium·Firefox 양 브라우저 E2E 및 `axe-core` 위반 0건([CI 50229133515](https://github.com/hyeonse-swing/qa-devtools-extension/actions/runs/50229133515)). |
| QA Action | [hyeonse-swing/qa-action v1.1.0 (`@v1`)](https://github.com/hyeonse-swing/qa-action/releases/tag/v1.1.0): `uses: hyeonse-swing/qa-action@v1` 0-의존성 Composite Action(`flow-qa` → `demo-video` MP4/WebM 폴백 → `perf-median` → `a11y-gate` → Step Summary + 멱등 PR 코멘트). |
| @ihyeon QA Suite | [qa.hyeonse.dev](https://qa.hyeonse.dev/) 11종 npm(11/11 OIDC provenance) + Chrome·Firefox MV3 + `qa-action@v1` 동기화, 11종 스키마·5종 교차 페어 계약 검증기 및 Ubuntu+Windows 11종 주간 카나리 E2E 확장. |

## 2026-12-17 공개본

| 프로젝트 | 공개본과 소개 근거 |
| --- | --- |
| QA MCP | [@ihyeon/qa-mcp 0.1.0](https://www.npmjs.com/package/@ihyeon/qa-mcp/v/0.1.0) · [v0.1.0 릴리스](https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.1.0): 로컬 stdio MCP 서버(도구 6종 + `qa://workspace/runs`), `--workspace` realpath 경로 샌드박스, 선택 `peerDependencies` 지연 로드, `doctor`/`init-config` CLI. 빈 캐시 npm·strict 격리 `pnpm@10` 공개 설치에서 ESM/CJS 22개 심볼 및 실제 stdio MCP 핸드셰이크, Ubuntu(Node 22/24/26)·macOS·Windows CI([CI 49975328457](https://github.com/hyeonse-swing/qa-mcp/actions/runs/49975328457)), `publint --strict`·`attw` 통과. |
| Perf Median | [@ihyeon/perf-median 0.1.0](https://www.npmjs.com/package/@ihyeon/perf-median/v/0.1.0) · [v0.1.0 릴리스](https://github.com/hyeonse-swing/perf-median/releases/tag/v0.1.0): N회 Lighthouse 중앙값·IQR, 에셋별 초기 전송량 분해, SHA-256 환경 지문, 절대/델타 예산 게이트, 0-의존성 `./core`, Markdown/단일 HTML 리포트. 빈 캐시 npm·strict `pnpm@10` 공개 설치, Ubuntu·macOS·Windows 실제 Chrome+Lighthouse E2E([CI 49978753352](https://github.com/hyeonse-swing/perf-median/actions/runs/49978753352)), `publint --strict`·`attw`(8/8) 통과. |
| WebView Bridge Mock | [@ihyeon/webview-bridge-mock 0.1.0](https://www.npmjs.com/package/@ihyeon/webview-bridge-mock/v/0.1.0) · [v0.1.0 릴리스](https://github.com/hyeonse-swing/webview-bridge-mock/releases/tag/v0.1.0): 0 런타임 의존성(코어 ~4.1KB gz) iOS WKWebView·Android Interface·RN WebView 모킹, Safe Area 시뮬레이터, `./playwright` 헬퍼, `./inspector` 플로팅 인스펙터(`axe-core` WCAG 2.0 A/AA 위반 0건). Ubuntu·macOS·Windows CI([CI 49982691653](https://github.com/hyeonse-swing/webview-bridge-mock/actions/runs/49982691653)), `publint --strict`·`attw`(12/12) 통과. |
| QA DevTools Extension | [v0.1.0 MV3 .zip 릴리스](https://github.com/hyeonse-swing/qa-devtools-extension/releases/tag/v0.1.0): 최소 권한 Chrome MV3 DevTools 확장(`activeTab`/`scripting`/`storage`, `<all_urls>` 없음), `flow-qa/suite-1` 녹화·민감 입력 자동 마스킹, `browser-error-log/v1` 오류 수집. 실제 `@ihyeon/flow-qa@0.16.0` Chromium 실행 통과 및 `@ihyeon/error-to-test@0.5.23` 분석 통과, 패널 4상태 `axe-core` 위반 0건, Ubuntu·macOS·Windows CI([CI 49982538872](https://github.com/hyeonse-swing/qa-devtools-extension/actions/runs/49982538872)) 통과. |
| @ihyeon QA Suite | [qa.hyeonse.dev](https://qa.hyeonse.dev/) 10종 npm 패키지 + Chrome MV3 확장 매트릭스·Stack Builder 및 10종 strict 격리 `pnpm@10` 카나리 검증 동기화. |

## 2026-12-14 공개본

| 프로젝트 | 공개본과 소개 근거 |
| --- | --- |
| Browser Error Log | SDK·React·Protocol [0.2.43 릴리스](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.43)의 Web Worker 전역 가드(`524/524` 테스트), 엄격 CSP(`strict-dynamic`·nonce) Chromium/WebKit 검증, Webpack 5 프로덕션 번들·트리셰이킹·`"use client"` 보존 검증([Prepare CI 49199601409](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49199601409) · [Publish CI 49200096734](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49200096734)). |
| Error to Test | [0.5.21 릴리스](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.5.21)의 10,000건 JSONL 성능·메모리 회귀 테스트, 검토 UI WCAG AA 명도 대비 수정 및 `axe-core` 자동 감사 위반 0건([CI 49199604843](https://github.com/hyeonse-swing/error-to-test/actions/runs/49199604843)). |
| Flow QA | [0.15.5 릴리스](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.15.5)의 fail-closed 예상 API 시퀀스 폴백으로 Windows `smoke:steps` 단계별 비교 해소 및 Linux·macOS·Windows CI 전체 통과([CI 49199613999](https://github.com/hyeonse-swing/flow-qa/actions/runs/49199613999)). |
| Demo Video | [0.5.0 공개 패키지](https://www.npmjs.com/package/@ihyeon/demo-video/v/0.5.0)의 FFmpeg 미설치 환경용 `--format webm` 폴백(CLI·API·스킬) 및 한글/CJK 자막 폰트 폴백([CI 49199618158](https://github.com/hyeonse-swing/demo-video/actions/runs/49199618158)). |
| 리턴 데스크 | `0.1.x`·`0.2.x`·`0.3.x` SQLite 하위 호환 마이그레이션 회귀 테스트 및 한·영 데스크톱·모바일 16개 화면 `axe-core` WCAG 2.0 A/AA 위반 0건([CI 49199622041](https://github.com/hyeonse-swing/return-review-console/actions/runs/49199622041)). |
| @ihyeon QA Suite | [qa.hyeonse.dev](https://qa.hyeonse.dev/) 브라우저 전용 Contract Validator(5종 스키마·교차 페어 검증, 100% 로컬 처리) 및 7종 최신 버전 동기화. |

## 2026-12-11 공개본

| 프로젝트 | 공개본과 소개 근거 |
| --- | --- |
| Browser Error Log | SDK·React·Protocol [0.2.42 릴리스](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.42)의 CJS `.d.cts` 선언·`typesVersions`·`engines.node >=18`, 신규 `windows-latest` CI, `publint --strict`·`attw`·`pnpm` 엄격 설치 통과([Prepare CI 48728986170](https://github.com/hyeonse-swing/browser-error-log/actions/runs/48728986170) · [Publish CI 48729481312](https://github.com/hyeonse-swing/browser-error-log/actions/runs/48729481312)). |
| Error to Test | [0.5.20 릴리스](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.5.20)의 실제 CommonJS 듀얼 빌드(`tsconfig.cjs.json`)·0 런타임 의존성 유지·`publint --strict`·`attw`·`pnpm` 엄격 설치 통과([CI 48728990158](https://github.com/hyeonse-swing/error-to-test/actions/runs/48728990158)). |
| Flow QA | [0.15.4 릴리스](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.15.4)의 `sideEffects: false`, `dist/cjs/index.cjs`·86심볼 `.d.cts`, `publint --strict`·`attw`·`pnpm` 엄격 설치 통과([CI 48729002713](https://github.com/hyeonse-swing/flow-qa/actions/runs/48729002713)). |
| Demo Video | [0.4.2 공개 패키지](https://www.npmjs.com/package/@ihyeon/demo-video/v/0.4.2)의 `sideEffects: false`, `publint --strict`·`attw`·`pnpm` 엄격 설치 통과([CI 48729008525](https://github.com/hyeonse-swing/demo-video/actions/runs/48729008525)). |
| 리턴 데스크 | [npm 0.4.6](https://www.npmjs.com/package/@ihyeon/return-review-console/v/0.4.6)의 `server/*.{cjs,d.cts}`·`typesVersions`, 6개 진입점 `attw` 통과, `publint --strict`·`pnpm` 엄격 설치 통과([CI 48729013625](https://github.com/hyeonse-swing/return-review-console/actions/runs/48729013625)). |
| @ihyeon QA Suite | [qa.hyeonse.dev](https://qa.hyeonse.dev/) 7종 최신 버전 동기화 및 `ubuntu-latest` + `windows-latest` 7종 카나리 E2E + `pnpm` 엄격 공존 검증 통과([Canary 48730523806](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/48730523806)). |

## 2026-12-10 공개본

| 프로젝트 | 공개본과 소개 근거 |
| --- | --- |
| Flow QA | [0.15.3 릴리스](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.15.3)의 CLI 연결 `rerun`·`--dry-run`, 교차 환경 `journey`, ESM/CJS `.d.ts` API, Linux·macOS·Windows CI([CI 48216249917](https://github.com/hyeonse-swing/flow-qa/actions/runs/48216249917)). Windows는 `e2e@0.22.0` 제약으로 단계별 소스 줄 비교를 제외해 명시. [공개 패키지](https://www.npmjs.com/package/@ihyeon/flow-qa/v/0.15.3) |
| Browser Error Log | SDK·React·Protocol [0.2.41 릴리스](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.41)의 `@ihyeon/browser-error-log/lite`(6,326 B gzip, `sideEffects: false`), React `"use client"`·`resetKey`, Next.js 16·Vite 8 SSR 소비 검사, 뷰어 오류 참조 복사, iOS 18.6 시뮬레이터 Safari·Android 16 System WebView 에뮬레이터 검증(물리 기기·Android Chrome 미검증). [Prepare CI](https://github.com/hyeonse-swing/browser-error-log/actions/runs/48213990567) · [Publish CI](https://github.com/hyeonse-swing/browser-error-log/actions/runs/48214553714) |
| Error to Test | [0.5.19 릴리스](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.5.19)의 0 런타임 의존성, ESM/CJS + TS 4모드, 복사 참조 조회·초안 유지, Chromium 검토 UI E2E 및 Linux·macOS·Windows(한글·공백 경로 포함) CI([CI 48494303516](https://github.com/hyeonse-swing/error-to-test/actions/runs/48494303516)). [공개 패키지](https://www.npmjs.com/package/@ihyeon/error-to-test/v/0.5.19) |
| Demo Video | [0.4.1 공개 패키지](https://www.npmjs.com/package/@ihyeon/demo-video/v/0.4.1)의 사전 컴파일 `dist/`(`tsx` 런타임 제거, `playwright` 단일 런타임 의존성), ESM/CJS `.d.ts` API, 외부 FFmpeg/FFprobe 자동 탐색(`ffmpeg-static` 포함), Ubuntu·Windows·macOS CI([CI 48214065078](https://github.com/hyeonse-swing/demo-video/actions/runs/48214065078)). 모바일 시뮬레이터 직접 녹화는 범위 밖이며 저장된 여정 클립을 합성. |
| 리턴 데스크 | [npm 0.4.5](https://www.npmjs.com/package/@ihyeon/return-review-console/v/0.4.5)의 로캘 기반 한·영 기본 언어, 작업공간·검수자별 보류 필터·정렬 복원, SQLite 백업·복구, ESM/CJS `.d.ts` API, Windows Node 22.13 동적 검증([CI 48494299335](https://github.com/hyeonse-swing/return-review-console/actions/runs/48494299335) · [Windows 48495528651](https://github.com/hyeonse-swing/return-review-console/actions/runs/48495528651)). [운영 웹](https://return-desk.hyeonse.dev/) |
| @ihyeon QA Suite | [qa.hyeonse.dev](https://qa.hyeonse.dev/) 7종 최신 버전 동기화 및 격리된 5개 소비 폴더에서 공개 npm `@latest` 7종 연계를 검증하는 주간 카나리 E2E CI([Canary 48495514739](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/48495514739)). |

## 2026-11-20 공개본

| 프로젝트 | 공개본과 소개 근거 |
| --- | --- |
| Hyeonse Design System | [0.5.0 아카이브](https://design-system.hyeonse.dev/releases/hyeonse-design-system-0.5.0.tgz)의 DataTable을 리턴 데스크 보류 목록에 적용. [공개 쇼케이스](https://design-system.hyeonse.dev) · [소비 앱 검증 절차](https://github.com/hyeonse-swing/hyeonse-design-system/blob/edb19ca224e860d27a334d1f18b32b6d6b2a8423/AGENTS.md) |
| Flow QA | [0.10.2 릴리스](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.10.2)의 CLI 실행 단계 비교. 공개 npm 설치본에서 장애를 재현한 뒤 복구한 실행의 단계 변화 확인. [공개 패키지](https://www.npmjs.com/package/@ihyeon/flow-qa/v/0.10.2) |
| Browser Error Log | SDK·React·Protocol [0.2.22 릴리스](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.22)의 공통 이벤트 참조. [0.2.21 소스맵 예제](https://logs.hyeonse.dev/source-map-example.zip) · [0.2.22 공개 설치 CI](https://github.com/hyeonse-swing/browser-error-log/actions/runs/44689712877) |
| Error to Test | [0.5.2 릴리스](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.5.2)의 검토 화면·프로젝트별 이벤트 추적과 한국어 안내. [공개 패키지](https://www.npmjs.com/package/@ihyeon/error-to-test/v/0.5.2) |
| 리턴 데스크 | [npm 0.2.3](https://www.npmjs.com/package/@ihyeon/return-review-console/v/0.2.3)의 보류·재검수와 한 건의 이력 복사. [운영 웹](https://return-desk.hyeonse.dev/) · [공개 배포 CI](https://github.com/hyeonse-swing/return-review-console/actions/runs/44690530277) |
| HoverShot | [0.2.3 릴리스](https://github.com/hyeonse-swing/hovershot-macos/releases/tag/v0.2.3)의 GIF 타이밍 수정. 합성 MOV 두 건과 공개 ZIP 해시·서명 확인. |
| YouTube Music Companion | [0.18.0 릴리스](https://github.com/hyeonse-swing/youtube-music-companion-macos/releases/tag/v0.18.0)의 Discord 표지·주간 곡 수·현재 곡 링크. 공개 ZIP 해시·서명과 친구 계정에서 곡 링크 확인. |
| WebView QA Shell | [0.1.3 릴리스](https://github.com/hyeonse-swing/webview-qa-shell/releases/tag/v0.1.3)의 실패 후 Retry와 보고서 복사. 공개 소스 아카이브를 설치해 iOS 시뮬레이터·Android 에뮬레이터에서 확인. |

아래 표와 프로젝트별 문단은 2026-11-16~17에 확인한 이전 버전의 근거를 보존한다.

| 프로젝트 | 확인한 공개 소스 | npm / 릴리스 상태 |
| --- | --- | --- |
| Hyeonse Design System | [v0.4.0 배포 파일·해시](https://design-system.hyeonse.dev/releases/manifest.json) · 이전 GitHub 안정 태그 v0.3.0 | [공개 쇼케이스](https://design-system.hyeonse.dev)에서 설치하는 버전별 패키지 파일. GitHub v0.4.0 태그·npm 레지스트리 게시로 소개하지 않음 |
| Flow QA | [`4985307`](https://github.com/hyeonse-swing/flow-qa/tree/4985307e803e31da2795369e8396e0af29eed5a3) | [`@ihyeon/flow-qa` 0.9.0](https://www.npmjs.com/package/@ihyeon/flow-qa/v/0.9.0), [v0.9.0 릴리스](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.9.0) |
| Browser Error Log | [`d261307`](https://github.com/hyeonse-swing/browser-error-log/tree/d26130776800a38bb844d07e4861f2bf2c13f71e) | [v0.2.13 릴리스](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.13): [`@ihyeon/browser-error-log`](https://www.npmjs.com/package/@ihyeon/browser-error-log/v/0.2.13), [`@ihyeon/browser-error-log-react`](https://www.npmjs.com/package/@ihyeon/browser-error-log-react/v/0.2.13), [`@ihyeon/browser-error-log-protocol`](https://www.npmjs.com/package/@ihyeon/browser-error-log-protocol/v/0.2.13) 모두 0.2.13 |
| Error to Test | [`7a81c38`](https://github.com/hyeonse-swing/error-to-test/tree/7a81c383be36c2487a0aee9f732152cac1ff9769) | [`@ihyeon/error-to-test` 0.4.0](https://www.npmjs.com/package/@ihyeon/error-to-test/v/0.4.0), [v0.4.0 릴리스](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.4.0) |
| HoverShot | [`5eecf73`](https://github.com/hyeonse-swing/hovershot-macos/tree/5eecf737103b5965060645096812369b9393aebd) | [v0.2.2 릴리스](https://github.com/hyeonse-swing/hovershot-macos/releases/tag/v0.2.2)의 macOS 14+ Apple Silicon ZIP. 녹화는 macOS 15+에서 지원. 로컬 개발 서명, Apple 미공증 |

이 표는 각 행의 확인일에 공개된 상태다. Browser Error Log의 무스코프 npm 패키지 3개는 2026-11-07에 `deprecated` 안내를 확인했으므로 화면에는 새 `@ihyeon/*` 주소만 연결했다. 아래의 2026-11-07 설명 중 갱신하지 않은 항목은 당시 고정 커밋에 근거한다.

## Hyeonse Design System

- 2026-11-17 후속: 공통 컴포넌트·5단계 크기·레이아웃과 포털 상속을 v0.4.0 패키지 파일로 제공했다. [현재 API](https://design-system.hyeonse.dev/docs/api.md)·[검증 범위](https://design-system.hyeonse.dev/docs/code-freeze.md). 당시 로컬 Node·패키지 소비와 세 브라우저 사이징 검사를 통과했다. 당시 미확인으로 남긴 WebKit VoiceOver 초점 가드는 2026-11-19 macOS Safari 27·VoiceOver에서 0.4.8 모달의 닫기 버튼, 초점 가드 이름과 Escape 뒤 초점 복귀를 확인했다. 아래는 이전 버전의 역사적 근거다.
- [v0.2.0 README](https://github.com/hyeonse-swing/hyeonse-design-system/blob/090e10e066b933c3c9565b4553c4c35ace45eb99/README.md), [설정 구현](https://github.com/hyeonse-swing/hyeonse-design-system/blob/d04bda5240e1c22bfc4dc165d8a34fa753ac3dd6/src/preferences.ts): 역할별 CSS 토큰과 React 설정 UI, 첫 페인트 스크립트·Provider에 같은 사이트 기본값 전달, 저장된 유효한 선택 우선.
- [AI 사용 안내](https://github.com/hyeonse-swing/hyeonse-design-system/blob/090e10e066b933c3c9565b4553c4c35ace45eb99/docs/ai.md), [카탈로그 스키마](https://github.com/hyeonse-swing/hyeonse-design-system/blob/090e10e066b933c3c9565b4553c4c35ace45eb99/schemas/catalog.schema.json): 설치 버전의 공개 API·토큰·예제를 읽기 전용 `hds` CLI, 카탈로그와 문서에서 조회한다. v0.2.0 당시에는 일반 Button·Input·Card React 컴포넌트를 제공하지 않았다. 2026-11-17 배포한 v0.4.0 아카이브에는 폼·오버레이·표시·레이아웃 컴포넌트와 5단계 크기가 포함된다. v0.2.0의 별도 `npm run verify` 기록은 타입·빌드·소비 예제 타입 검사·17개 테스트와 설치 패키지의 CLI·카탈로그·예제 확인을 포함한다. 이 포트폴리오 편집자가 그 검사를 재실행한 것은 아니다. [v0.2.0 CI](https://github.com/hyeonse-swing/hyeonse-design-system/actions/runs/43814736366)의 성공과 대상 커밋 일치를 확인했다.
- [CSS 점검 범위](https://github.com/hyeonse-swing/hyeonse-design-system/blob/d04bda5240e1c22bfc4dc165d8a34fa753ac3dd6/docs/audit.md): 원시 CSS 색상과 공유 토큰 재정의 검사. TS·JS·3D 재질 전체를 검사한다고 확대하지 않는다.
- [통합 검증 기록](https://github.com/hyeonse-swing/hyeonse-design-system/blob/d04bda5240e1c22bfc4dc165d8a34fa753ac3dd6/docs/verification.md): 포트폴리오 이관 전후 로컬 Chrome 36개 조건과 화면 설정 복원·탭 동기화 등. 실제 기기·운영 배포 확인이 아니다. Flow QA에 적용한 사실은 공개 [Flow QA README](https://github.com/hyeonse-swing/flow-qa/blob/45aa9dce110f9a2b1397b11b14fc2e3a47810d12/README.ko.md)의 구현·출처에도 적혀 있다.

## Flow QA

- 2026-11-17 후속: [v0.9.0 외부 에이전트 전달 안내](https://github.com/hyeonse-swing/flow-qa/blob/4985307e803e31da2795369e8396e0af29eed5a3/docs/agent-handoff.md)에서 검토한 웹 스위트와 대상, 결과 양식·증거 경로를 묶어 다른 에이전트에 넘기는 경로를 확인했다. 묶음을 받는 에이전트는 자체 브라우저 도구를 쓰며 Flow QA/e2e 설치가 필요하지 않다. 반환 결과의 요청 해시·케이스·assertion 관찰 순서·증거 파일은 검사하지만 실제 방문을 인증하거나 기존 엔진 보고서에 합치지 않는다. 로컬 타입·UI 검사와 테스트 124개, 새 설치 패키지 및 브라우저 검사 통과, CI Linux·macOS와 npm/릴리스 검증을 확인했다. 아래 v0.8.9 이전 설명은 당시 범위를 기록한 것이다.
- [README](https://github.com/hyeonse-swing/flow-qa/blob/45aa9dce110f9a2b1397b11b14fc2e3a47810d12/README.ko.md), [아키텍처](https://github.com/hyeonse-swing/flow-qa/blob/45aa9dce110f9a2b1397b11b14fc2e3a47810d12/docs/architecture.md): 원본 플로우 해시, 명시적 assertion과 단계 허용 목록, 미확인 질문의 실행 차단. 플로우 계획과 실행을 분리하고 실제 브라우저 실행은 `tester-army/e2e`에 위임한다.
- [케이스 선택 구현](https://github.com/hyeonse-swing/flow-qa/blob/45aa9dce110f9a2b1397b11b14fc2e3a47810d12/src/case-selection.ts), [UI 안내](https://github.com/hyeonse-swing/flow-qa/blob/45aa9dce110f9a2b1397b11b14fc2e3a47810d12/docs/ui.md): 선택 실행, 실패·오류 케이스 재실행 준비, 저장 기록 검색·두 실행 비교, 상세 보고서의 케이스 검색과 시도·증거 탐색. 누락된 케이스와 실패 결과를 구분한다.
- [v0.8.7–0.8.9 검증 기록](https://github.com/hyeonse-swing/flow-qa/blob/413c07c615bc2f3b02ead438e647147be28088a6/docs/releases.md): 두 번 이상 시도한 케이스 필터와 화면에 보이는 케이스 ID 내보내기를 추가했다. 브라우저 저장소 읽기·쓰기 실패 시 현재 탭 적용 상태를 안내하고, 이후 정상 저장·초기화 시 안내가 사라지는 복구를 브라우저 fixture로 확인했다. 2026-11-16 공개 기록상 macOS Node 24.22.1에서 118개 테스트·타입 검사, UI smoke 8개, 패키지 검사와 새 설치 브라우저 케이스 7개를 통과했다. 이번 포트폴리오 편집자가 그 명령을 재실행한 것은 아니다. 실제 브라우저 정책·기기 권한, iOS/Android 기기와 인증된 외부 서비스 결과를 이 검증으로 설명하지 않는다.

## Browser Error Log

- 2026-11-17 후속: [v0.2.13 SDK 안내](https://github.com/hyeonse-swing/browser-error-log/blob/d26130776800a38bb844d07e4861f2bf2c13f71e/packages/browser/README.ko.md)에 수동 `captureException`의 큐 수락 ID와 `minimal | standard | detailed` 프리셋, 스택 제어를 반영했다. 프리셋은 같은 SDK 파일의 자동 계측과 기록량을 고르며, 개별 boolean 옵션이 우선하고 `enabled: false`는 전체 수집을 끈다. ID는 서버 저장 확인이 아니다. 로컬 테스트 381개·타입·빌드·패키지 검사와 Chromium/WebKit 54개 검사를 통과했다. ESM gzip은 9,080바이트이며 CPU·메모리 절감률은 측정하지 않았다. [공개 배포 검증](https://github.com/hyeonse-swing/browser-error-log/actions/runs/44036110609)의 새 설치 검사와 릴리스 작업이 성공했고, 세 npm 패키지 0.2.13의 무결성 값이 태그에 기록된 값과 일치했다.
- [README](https://github.com/hyeonse-swing/browser-error-log/blob/413c8d1e42532a84a314e6b1003b52f9eb64a091/README.ko.md), [브라우저 SDK](https://github.com/hyeonse-swing/browser-error-log/blob/413c8d1e42532a84a314e6b1003b52f9eb64a091/packages/browser/src/index.ts): 기본 오류 수집, 선택적인 페이지 이동·네트워크 breadcrumb, `beforeBreadcrumb`·`beforeSend` 훅과 URL 정제, 큐·재시도 한도. 자동 맥락은 opt-in이며 사용자 지정 transport가 네트워크 수집을 켜려면 endpoint가 필요하다.
- [수집기·뷰어 설명](https://github.com/hyeonse-swing/browser-error-log/blob/413c8d1e42532a84a314e6b1003b52f9eb64a091/README.ko.md#얻을-수-있는-것): Node 마이크로 서버의 SQLite/회전 JSONL 보관과 조회 제한, 뷰어 필터·스택·JSON 스냅샷. 수집량 차트는 사용자 수나 오류율이 아니다.
- [v0.2.11 릴리스](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.11), [SQLite 내보내기 변경](https://github.com/hyeonse-swing/browser-error-log/commit/62be06359dbb0c706925bb2508ed2cdfcbc37007): 2026-11-16 공개된 CLI 내보내기는 저장소 선택과 크기 제한을 명시하며 원본 SQLite 로그를 바꾸지 않는다. 커밋 기록은 내보내기 후 원본 해시와 수집기 재시작 검증을 설명한다. 기존 [검증 명령](https://github.com/hyeonse-swing/browser-error-log/blob/413c8d1e42532a84a314e6b1003b52f9eb64a091/README.ko.md#다른-실행-경로)의 패키지·마이크로 서버·Chromium/WebKit 전송 검사는 별도의 과거 기록이다. 이번 포트폴리오 편집자가 직접 재실행한 검사는 아니며, 전달 보장·완전한 비식별화·운영 인증 검증도 뜻하지 않는다.

## Error to Test

- 2026-11-17 후속: [v0.4.0의 coverage 구현·설명](https://github.com/hyeonse-swing/error-to-test/blob/7a81c383be36c2487a0aee9f732152cac1ff9769/README.ko.md)은 검증된 저장 번들의 모든 관측 오류 묶음을 `unselected`·`blocked`·`review-ready`로 구분하고 다음 행동을 안내한다. 원본 오류·질문 전문을 다시 출력하거나 기록되지 않은 제외 이유를 추측하지 않는다. 최종 로컬 검사 206개, 타입·빌드·새 설치 패키지 검사와 연결 검사 10개가 통과했다. [원격 CI](https://github.com/hyeonse-swing/error-to-test/actions/runs/44034804404)의 Linux·macOS·제품 연결·npm·릴리스 검사 6개 작업이 성공했고, 공개 패키지 gitHead와 다운로드 무결성 및 릴리스 태그가 소스와 일치한다. 분모는 저장 입력에서 관측한 오류 묶음이며 서비스 전체 커버리지나 테스트 통과율이 아니다.
- [README](https://github.com/hyeonse-swing/error-to-test/blob/514616f3cb7a1c31845b07de6faad26f14b8f935/README.ko.md): Browser Error Log JSON, 수동 오류 메시지, 텍스트, 엄격하게 파싱하는 JSONL 입력. 여러 파일의 원본 바이트 해시와 순서를 보존하고 중복 ID 충돌·부분 입력을 검사한다.
- [원본 지문 구현](https://github.com/hyeonse-swing/error-to-test/blob/514616f3cb7a1c31845b07de6faad26f14b8f935/src/input-source.ts), [비교 구현](https://github.com/hyeonse-swing/error-to-test/blob/514616f3cb7a1c31845b07de6faad26f14b8f935/src/comparison.ts): 이전/현재에만 있거나 양쪽에 있는 서명을 구분하고 입력 범위·부분 내보내기 경고를 유지한다. 이전에만 남은 서명은 수정 완료를 뜻하지 않는다.
- [후보·Flow QA 내보내기](https://github.com/hyeonse-swing/error-to-test/blob/514616f3cb7a1c31845b07de6faad26f14b8f935/src/candidates.ts), [결과 연결](https://github.com/hyeonse-swing/error-to-test/blob/514616f3cb7a1c31845b07de6faad26f14b8f935/src/results.ts): 사람의 검토가 필요한 질문과 실행 차단 상태, suite 해시·case ID 검사, 오류 묶음별 결과 연결.
- [v0.3.0 릴리스 기록](https://github.com/hyeonse-swing/error-to-test/blob/8fa0651ea18833206423010e1d71be99537afea6/docs/releases.md), [대상별 결과 변경](https://github.com/hyeonse-swing/error-to-test/commit/8fa0651ea18833206423010e1d71be99537afea6): Flow QA의 정규화된 실제 웹·모바일 대상 식별값에서 SHA-256 지문을 만들어 같은 이름의 다른 대상을 구분한다. 대상별 최신 실행 조회·실패 판정에 적용하며, 구형·대상 없는 결과는 읽되 특정 대상 범위에 합치지 않는다. 선택 실행에서 빠진 케이스도 이전 통과로 채우지 않는다. 2026-11-16 공개 로컬 기록은 203개 테스트·타입 검사·빌드와 격리 설치 패키지 검사를 통과했다고 적는다. 2026-10-13의 통제된 Chromium 통합 기록은 별도 과거 검증이며, 이번 포트폴리오 편집자가 검사들을 재실행하거나 실제 서비스·기기에서 확인한 것은 아니다.

## HoverShot

- [README](https://github.com/hyeonse-swing/hovershot-macos/blob/5eecf737103b5965060645096812369b9393aebd/README.md), [떠 있는 창 구현](https://github.com/hyeonse-swing/hovershot-macos/blob/5eecf737103b5965060645096812369b9393aebd/Apps/HoverShotMac/FloatingShots/FloatingWindowCoordinator.swift): 영역·창·시간 지연 캡처를 다른 앱 위에 띄운다. 투명도·클릭 통과와 창 상태를 사용자가 조절한다. v0.2.2는 전역 화면 좌표를 AppKit 창 생성 뒤 다시 적용해, 여러 모니터에서 캡처 결과와 사용자가 옮긴 창 위치를 보존한다.
- [OCR 구현](https://github.com/hyeonse-swing/hovershot-macos/blob/5eecf737103b5965060645096812369b9393aebd/Apps/HoverShotMac/Analysis/TextRecognitionService.swift), [녹화 자르기](https://github.com/hyeonse-swing/hovershot-macos/blob/5eecf737103b5965060645096812369b9393aebd/Apps/HoverShotMac/Capture/RecordingTrimExportService.swift), [GIF 내보내기](https://github.com/hyeonse-swing/hovershot-macos/blob/5eecf737103b5965060645096812369b9393aebd/Apps/HoverShotMac/Capture/RecordingGIFExportService.swift): 캡처 라이브러리의 OCR 검색·편집·주석·내보내기와 영역·창 녹화의 자르기·GIF 내보내기를 제공한다.
- [v0.2.2 릴리스 기록](https://github.com/hyeonse-swing/hovershot-macos/releases/tag/v0.2.2): 2026-11-16 확인한 공개 기록상 연결된 모니터 3대에서 합성 이미지로 실제 AppKit 창 표시·위치 복원과 25개 회귀 테스트를 확인했다. Release 빌드·서명·ZIP 무결성 검사도 기록됐다. 이번 포트폴리오 편집자가 재실행한 검사는 아니며, 사용자 환경의 실제 캡처·권한 흐름 전체는 검증되지 않았다. 다운로드 ZIP은 로컬 서명으로 패키징한 Apple 미공증 빌드다.
