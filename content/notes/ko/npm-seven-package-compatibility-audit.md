---
title: '공개 npm 7종 패키지의 모듈 호환성·Windows·접근성 점검 기록'
description: 'publint·attw·pnpm 엄격 격리 설치로 잡아낸 ESM/CJS 타입 문제부터 Flow QA의 Windows 단계별 비교 해소, 접근성·규모 회귀 검증과 주간 카나리 CI까지 정리했어요.'
date: '2026-12-15'
activity:
  label: '개선·배포'
  start: '2026-12-09'
  end: '2026-12-14'
tags: ['npm 패키지', '크로스 플랫폼', '호환성', 'QA']
projects: ['browser-error-log', 'error-to-test', 'flow-qa', 'demo-video', 'return-review-console']
draft: false
---

## 단위 테스트만으로는 보이지 않던 패키지 경계

[Browser Error Log](/about/#browser-error-log)(SDK·React·Protocol `0.2.43`), [Error to Test](/about/#error-to-test)(`0.5.21`), [Flow QA](/about/#flow-qa)(`0.15.5`), [Demo Video](/about/#demo-video)(`0.5.0`), [리턴 데스크](/about/#return-review-console)(`0.4.6`)까지 공개 npm 7종 패키지는 모두 단독 설치와 선택적 연결을 전제로 만들었어요. 각 저장소의 단위 테스트와 로컬 빌드는 이미 통과하고 있었지만, 실제 소비자가 다양한 모듈 설정과 OS에서 패키지를 설치했을 때도 같은 보장이 되는지는 별도의 문제였어요.

2026년 12월 9일부터 14일 사이에 일곱 패키지 전체를 대상으로 생태계 검증 도구(`publint --strict`, `@arethetypeswrong/cli`(`attw`), `pnpm@10` 엄격 격리 설치), 크로스 OS CI, 실제 브라우저·접근성·규모 회귀 검사를 차례로 적용했어요. 그 과정에서 단위 테스트가 잡지 못했던 패키징 결함과 플랫폼별 제약을 여러 건 찾아 고쳤어요.

## `publint`, `attw`, `pnpm` 격리 설치가 잡아낸 것들

로컬 테스트 환경은 대부분 하나의 Node 모듈 해석 방식과 느슨한 의존성 호이스팅 아래에서 돌아가요. 그래서 패키지 `exports`와 타입 선언의 불일치는 정적 패키징 검사기를 돌리기 전까지 잘 드러나지 않았어요.

- **Browser Error Log 3종(`0.2.42` → `0.2.43`)**: CommonJS 진입점이 ESM용 `.d.ts`를 그대로 가리켜 `attw`에서 `Masquerading as ESM` 경고가 떴어요. CJS 전용 `.d.cts` 선언과 `typesVersions`, `engines.node >=18`을 추가하고 `windows-latest` CI를 새로 붙여 해결했어요.
- **Error to Test(`0.5.20` → `0.5.21`)**: `Masquerading as CJS`와 `publint` 오류가 나왔어요. 외부 런타임 의존성 0개 원칙은 유지한 채 `tsconfig.cjs.json` 기반의 실제 CommonJS 듀얼 빌드로 전환해 ESM·CJS와 TypeScript 모듈 해석 4모드를 모두 통과시켰어요.
- **Flow QA(`0.15.4` → `0.15.5`)**: CJS 소비자가 ESM 타입을 해석하는 `CJSResolvesToESM` 문제가 있었어요. `dist/cjs/index.cjs`와 86개 심볼을 자동 생성한 `.d.cts` 선언을 추가하고 `sideEffects: false`를 명시했어요.
- **리턴 데스크(`0.4.6`)**: 구형 `node10` 모듈 해석에서 하위 경로 타입이 누락됐어요. `server/*.{cjs,d.cts}`와 `typesVersions`를 보강해 6개 진입점 모두 `attw`를 통과하게 했어요.
- **Demo Video(`0.4.2` → `0.5.0`)**: `sideEffects: false`를 선언하고 `publint --strict`와 `attw` 검사를 CI에 묶었어요.
- **전 패키지 공통 `pnpm@10` 엄격 격리 검증**: 일곱 패키지 모두 `node-linker=isolated`, `hoist=false` 조건의 `pnpm@10` 설치로 소비 검사를 통과시켜, 선언하지 않은 전이 의존성에 기대는 경로가 없는지 확인했어요.

## `e2e@0.22.0`을 패치하지 않고 Windows 단계별 비교 풀기

Flow QA `0.15.3`까지는 Linux와 macOS에서 `flow-qa compare`의 단계별 비교(`smoke:steps`)를 검증하면서도 Windows CI에서는 이 항목을 제외해 뒀어요. 실제 브라우저 실행을 위임하는 `e2e@0.22.0` 내부의 `FRAME_PATTERN` 정규식이 Windows 드라이브 문자(`C:\`)를 허용하지 않아, 스택 프레임에서 단계 출처를 찾지 못하고 `UNKNOWN_STEP_SOURCE`로 남았기 때문이에요.

외부 패키지인 `e2e@0.22.0`을 런타임에서 몽키패치하는 대신, Flow QA 쪽에서 안전하게 우회할 수 있는 구조를 택했어요. `0.15.5`에서는 `compiler.ts`가 케이스별 예상 API 호출 순서(`setupApis`·`stepApis`)를 정확히 기록하도록 하고, `report.ts`에 fail-closed 방식의 `linkOrderedExpectedSteps()` 폴백을 추가했어요. 스택 프레임 매핑이 비어 있을 때만 관찰된 호출과 예상 API 시퀀스를 대조해 정확히 일치하는 경우에만 단계를 연결하고, 어긋나면 추측하지 않고 연결을 멈춰요.

이 변경으로 외부 의존성을 건드리지 않고도 `windows-latest` CI([CI 49199613999](https://github.com/hyeonse-swing/flow-qa/actions/runs/49199613999))에서 `smoke:steps`를 포함한 전체 테스트와 패키지 소비 검사가 Linux·macOS와 함께 통과했어요.

## 실제 브라우저, 접근성, 규모, FFmpeg 미설치 환경 검증

패키징과 OS 호환성을 정리한 뒤에는 실제 소비 환경에서 부딪히기 쉬운 조건을 패키지별로 따로 검증했어요.

- **Error to Test `0.5.21`([CI 49199604843](https://github.com/hyeonse-swing/error-to-test/actions/runs/49199604843))**: 검토 UI에 `axe-core` WCAG 2.0 A/AA 자동 감사를 붙였더니 보조 텍스트 색상 `#65756a`의 명도 대비가 `4.44:1`로 AA 기준(`4.5:1`)에 못 미치는 실제 결함을 잡아냈어요. 색상을 `#536559`(`5.68:1`)로 조정해 위반 0건을 확인했어요. 여기에 10,000건 JSONL 입력의 성능·메모리 회귀 테스트도 추가해 처리 시간 `415.7ms`, 힙 증가량 `50.0 MiB` 기준으로 회귀를 감시해요.
- **리턴 데스크 `0.4.6`([CI 49199622041](https://github.com/hyeonse-swing/return-review-console/actions/runs/49199622041))**: 기존 `0.1.x`~`0.3.x` 형식의 SQLite DB를 최신 스키마로 올리는 하위 호환 마이그레이션 회귀 테스트를 추가했어요. 한·영 데스크톱·모바일 16개 화면에 `axe-core` WCAG 2.0 A/AA 감사를 돌려 위반 0건도 확인했어요.
- **Browser Error Log `0.2.43`([Prepare CI 49199601409](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49199601409) · [Publish CI 49200096734](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49200096734))**: `window`가 없는 Web Worker 환경을 위한 전역 가드(`524/524` 테스트), Chromium·WebKit의 엄격 CSP(`strict-dynamic`·nonce) 검증, Webpack 5 프로덕션 번들링·트리셰이킹·`"use client"` 보존을 확인했어요. 경량 진입점 `./lite`는 `0.2.43` 기준 `6,658 B` gzip이에요.
- **Demo Video `0.5.0`([CI 49199618158](https://github.com/hyeonse-swing/demo-video/actions/runs/49199618158))**: 외부 FFmpeg가 없는 환경에서도 녹화 결과를 바로 얻을 수 있도록 CLI·API·스킬 전반에 `--format webm` 폴백을 추가했어요. 자막 카드에는 한글과 CJK 글자가 깨지지 않도록 폰트 폴백 스택을 넣었어요.

## 7종 주간 카나리 CI와 아직 확인하지 않은 범위

개별 저장소 CI만으로는 npm 레지스트리에 올라간 일곱 패키지가 서로 맞물려 돌아가는지까지 보장하기 어려워요. 그래서 허브 사이트인 [@ihyeon QA Suite](https://qa.hyeonse.dev/?lang=ko)(`ihyeon-qa-hub`)에 `ubuntu-latest`와 `windows-latest`에서 공개 `@latest` 7종을 격리 설치해 연동까지 확인하는 주간 카나리 E2E CI([Canary 49201002523](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/49201002523))를 운영하고 있어요. 같은 사이트에 브라우저 안에서만 동작하는 **Contract Validator**도 함께 두어, 5종 JSON 스키마와 도구 간 교차 산출물 페어를 서버 전송 없이 로컬에서 검증할 수 있어요.

이번 점검으로 확인하지 않은 범위도 분명히 남겨 두어요. 모바일 브라우저는 iOS 18.6 시뮬레이터 Safari와 Android 16 System WebView 에뮬레이터에서 검증했고, 실제 물리 iPhone Safari와 Android Chrome 기기 검증은 아직 범위 밖이에요. Demo Video의 모바일 시뮬레이터 직접 녹화도 지원 범위가 아니며 저장된 여정 클립 합성만 다뤄요. 일곱 패키지 모두 아직 `0.x` SemVer 단계여서 `1.0` 이전 계약 조정 여지도 남아 있어요.

## 공개 소스

- **Browser Error Log `0.2.43`**: [v0.2.43 릴리스](https://github.com/hyeonse-swing/browser-error-log/releases/tag/v0.2.43) · [Prepare CI 49199601409](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49199601409) · [Publish CI 49200096734](https://github.com/hyeonse-swing/browser-error-log/actions/runs/49200096734) · [SDK npm](https://www.npmjs.com/package/@ihyeon/browser-error-log/v/0.2.43) · [React npm](https://www.npmjs.com/package/@ihyeon/browser-error-log-react/v/0.2.43) · [Protocol npm](https://www.npmjs.com/package/@ihyeon/browser-error-log-protocol/v/0.2.43)
- **Error to Test `0.5.21`**: [v0.5.21 릴리스](https://github.com/hyeonse-swing/error-to-test/releases/tag/v0.5.21) · [CI 49199604843](https://github.com/hyeonse-swing/error-to-test/actions/runs/49199604843) · [npm](https://www.npmjs.com/package/@ihyeon/error-to-test/v/0.5.21)
- **Flow QA `0.15.5`**: [v0.15.5 릴리스](https://github.com/hyeonse-swing/flow-qa/releases/tag/v0.15.5) · [CI 49199613999](https://github.com/hyeonse-swing/flow-qa/actions/runs/49199613999) · [npm](https://www.npmjs.com/package/@ihyeon/flow-qa/v/0.15.5)
- **Demo Video `0.5.0`**: [CI 49199618158](https://github.com/hyeonse-swing/demo-video/actions/runs/49199618158) · [npm](https://www.npmjs.com/package/@ihyeon/demo-video/v/0.5.0)
- **리턴 데스크 `0.4.6`**: [CI 49199622041](https://github.com/hyeonse-swing/return-review-console/actions/runs/49199622041) · [npm](https://www.npmjs.com/package/@ihyeon/return-review-console/v/0.4.6)
- **@ihyeon QA Suite**: [qa.hyeonse.dev](https://qa.hyeonse.dev/?lang=ko) · [주간 카나리 CI 49201002523](https://github.com/hyeonse-swing/ihyeon-qa-hub/actions/runs/49201002523)
