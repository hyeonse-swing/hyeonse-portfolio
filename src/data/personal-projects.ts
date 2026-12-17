import type { Locale } from '../lib/locale';

export type PersonalProject = {
  id: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  decisions: readonly { title: string; detail: string }[];
  highlights: readonly string[];
  verification: string;
  stack: readonly string[];
  release: string;
  links: readonly { label: string; href: string }[];
};

const personalProjects: Record<Locale, readonly PersonalProject[]> = {
  ko: [
    {
      id: 'hyeonse-design-system',
      name: 'Hyeonse Design System',
      category: 'DESIGN FOUNDATIONS',
      summary: '화면 설정과 공통 컴포넌트를 재사용하고, 크기와 간격을 같은 기준으로 맞추는 디자인 시스템이에요.',
      problem: '사이트마다 색과 화면 설정이 달라지지 않도록, 같은 시각 언어를 여러 개인 프로젝트에서 재사용하고 싶었어요.',
      decisions: [
        { title: '역할로 이름 붙인 토큰', detail: '바탕·글자·강조처럼 쓰임을 기준으로 CSS 토큰을 나눠 화면별 색값 복사를 줄였어요.' },
        { title: '첫 화면과 저장 설정의 일치', detail: '사이트별 기본값을 초기 스크립트와 React Provider에 함께 전달하고, 방문자가 저장한 유효한 선택은 우선하도록 했어요.' },
      ],
      highlights: [
        '색상·서체·간격을 역할별 CSS 토큰으로 정리하고, 테마·강조색·밀도·모서리·움직임 설정을 React UI와 함께 패키지로 제공해요.',
        '포트폴리오, 리턴 데스크, QA Suite와 Flow QA에서 같은 화면 설정을 사용해요. 리턴 데스크의 보류 목록에는 0.5.0의 DataTable을 적용해 정렬이나 페이지 이동 뒤에도 선택한 반품을 기억해요.',
        'CSS 원시 색상과 공유 토큰 재정의를 검사하는 CLI, 화면 제작·이관·리뷰용 재사용 스킬도 제공해요.',
        '버튼·입력·메뉴·모달·표와 Stack·Grid를 제공해요. 영역 전체에 xs부터 xl까지 크기를 적용하고, 설치 버전의 API·토큰·예제는 hds CLI로 조회해요.',
      ],
      verification: '로컬 컴포넌트·패키지 소비 검사와 Chromium·Firefox·WebKit의 크기·레이아웃 검사를 거쳤어요. macOS Safari 27·VoiceOver에서 HDS 0.4.8 모달의 닫기 버튼, 초점 이동 가드 이름과 Escape 후 초점 복귀를 확인했어요.',
      stack: ['TypeScript', 'React', 'CSS tokens'],
      release: '쇼케이스·설치 패키지 제공 · 포트폴리오 적용',
      links: [
        { label: '쇼케이스', href: 'https://design-system.hyeonse.dev' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/hyeonse-design-system' },
        { label: '적용 예제 · 리턴 데스크', href: 'https://return-desk.hyeonse.dev/?lang=ko' },
        { label: '통합 검증 기록', href: 'https://design-system.hyeonse.dev/docs/code-freeze.md' },
        { label: 'AI 사용 안내', href: 'https://design-system.hyeonse.dev/docs/ai.md' },
      ],
    },
    {
      id: 'flow-qa',
      name: 'Flow QA',
      category: 'TESTING & EVIDENCE',
      summary: '사용자 흐름을 테스트 케이스로 실행하고, 두 실행에서 어느 단계부터 결과가 달라졌는지 보여주는 로컬 QA 도구예요.',
      problem: '플로우 문서, 실행할 케이스, 실제 브라우저 결과가 흩어지면 어떤 기대값을 검증했는지 되짚기 어려워요.',
      decisions: [
        { title: '검토와 실행을 분리', detail: '원본 해시와 허용된 단계·명시적 assertion을 검사하고, 질문이 남은 케이스는 실행을 차단해요.' },
        { title: '실행 경로와 근거를 구분', detail: '기존 브라우저 실행은 전체 스위트와 선택 범위를 기록해요. 외부 에이전트에 맡긴 경우에는 관찰 결과를 따로 검토하고, 누락된 케이스를 통과로 해석하지 않아요.' },
      ],
      highlights: [
        '플로우·케이스 스키마, CLI, 한국어/영어 로컬 UI와 타입 선언을 포함한 ESM/CJS 프로그래밍 API를 제공해요. 기존 브라우저 실행은 tester-army/e2e를 사용하고, 고정 단계는 모델 없이 실행할 수 있어요.',
        '선택 케이스 실행, 원본 실행에 연결되는 CLI 실패 재실행(rerun·--dry-run), 웹과 모바일 단계를 한 보고서로 묶는 교차 환경 여정(journey)을 지원해요. 웹 케이스는 외부 에이전트 전달 묶음으로도 내보낼 수 있어요.',
        'flow-qa compare는 단계 정보가 있는 두 보고서에서 마지막으로 함께 성공한 단계와 처음 결과가 갈린 단계를 짚어줘요. 이전 형식의 보고서도 케이스 단위로 비교할 수 있어요.',
      ],
      verification: 'npm에서 0.15.5를 설치해 합성 반품 승인의 2회 실행 단계 비교(compare)와 실패 케이스만 원본에 연결해 재실행하는 rerun을 확인했어요. Linux·macOS·Windows CI 모두에서 테스트·단계별 비교(smoke:steps)·패키지 소비·publint·attw·pnpm 엄격 설치를 통과했어요.',
      stack: ['TypeScript', 'Node.js', 'e2e', 'Zod'],
      release: 'npm 공개 · CLI·로컬 웹 UI·프로그래밍 API',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=ko' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/flow-qa' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/flow-qa' },
        { label: '릴리스 기록', href: 'https://github.com/hyeonse-swing/flow-qa/blob/main/docs/releases.md' },
        { label: '검증 예제 · 리턴 데스크', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md' },
      ],
    },
    {
      id: 'browser-error-log',
      name: 'Browser Error Log',
      category: 'ERROR COLLECTION & INSPECTION',
      summary: '브라우저 오류를 직접 수집·보관하고, 프로젝트와 이벤트 ID로 기록을 찾아 해당 릴리스의 원본 코드 위치를 확인하는 도구예요.',
      problem: '오류가 난 페이지와 직전 맥락을 확인하고 싶어도, 수집 데이터를 외부 서비스에 맡기기 어려운 경우가 있어요.',
      decisions: [
        { title: '필요한 만큼 수집', detail: '수동 기록만 하는 minimal부터 기본 standard, 추가 맥락을 모으는 detailed까지 고르고 개별 수집 옵션으로 조정해요. 요청 본문·헤더·쿠키는 자동 수집하지 않아요.' },
        { title: '전송·보관에 상한 두기', detail: 'SDK 전송 큐·재시도를 제한하고, 자체 호스팅 수집기는 SQLite 또는 JSONL로 저장하며 보관량을 제한해요.' },
      ],
      highlights: [
        '브라우저 SDK, 선택적 React Error Boundary 어댑터, 공유 이벤트 계약을 별도의 @ihyeon npm 패키지로 공개했어요. 번들 크기를 줄여야 할 때는 6.3KB gzip 크기의 @ihyeon/browser-error-log/lite 하위 경로를 선택할 수 있어요.',
        'SDK의 수동 기록, React 오류 경계("use client"·resetKey 지원), 자체 호스팅 뷰어에서 프로젝트와 이벤트 ID 참조를 함께 받거나 복사해 문의·테스트 검토에 바로 연결해요.',
        '뷰어에서 릴리스별 소스맵을 열면 같은 app.js 위치에서 난 오류도 빌드에 맞는 원본 파일과 줄로 따라갈 수 있어요. 전송 측은 Retry-After 대기 반영과 flushWithResult를 지원해요.',
        '자체 호스팅 Node.js 수집기와 뷰어에서 SQLite/JSONL 보관, 프로젝트·종류·기간 필터, 스택 확인을 제공해요. SQLite 로그는 원본을 바꾸지 않고 크기 제한을 둔 내보내기로 옮길 수 있어요.',
      ],
      verification: '0.2.43 공개 패키지로 합성 React 오류·릴리스별 소스맵(Chromium·Firefox·WebKit), 엄격 CSP(strict-dynamic·nonce), Web Worker 전역 가드, Next.js 16·Vite 8 SSR·Webpack 5 번들링, Linux·Windows CI·publint·attw·pnpm 엄격 설치를 통과했어요. iOS 18.6 시뮬레이터 Safari와 Android 16 System WebView 에뮬레이터에서 수집·오프라인 복구 동일 eventId·pagehide 전송을 검증했으며, 실제 물리 기기와 Android Chrome은 미검증 범위로 남겼어요.',
      stack: ['TypeScript', 'React', 'Node.js', 'SQLite'],
      release: 'npm 패키지 3개 공개 · 자체 호스팅 수집기·뷰어',
      links: [
        { label: '오류 뷰어', href: 'https://hyeonse-swing.github.io/browser-error-log/' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/browser-error-log' },
        { label: 'SDK · npm', href: 'https://www.npmjs.com/package/@ihyeon/browser-error-log' },
        { label: 'React · npm', href: 'https://www.npmjs.com/package/@ihyeon/browser-error-log-react' },
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=ko' },
        { label: '오류 ID → 테스트 → 복구 예제', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md#한국어' },
      ],
    },
    {
      id: 'error-to-test',
      name: 'Error to Test',
      category: 'ERRORS TO REGRESSION TESTS',
      summary: '브라우저 오류와 텍스트 제보를 회귀 테스트 후보로 바꾸고, Flow QA 실행 결과까지 원본 오류에 연결하는 로컬 도구예요.',
      problem: '오류 로그만으로는 재현 방법과 정상 기대 동작을 알 수 없어, 곧바로 실행 가능한 테스트라고 볼 수 없어요.',
      decisions: [
        { title: '모르는 것은 질문으로 남기기', detail: '재현 조건·기대 결과의 출처가 없으면 실행을 막고, 사람이 확인한 내용으로 다시 분석하도록 했어요.' },
        { title: '원본과 결과를 대조하기', detail: '여러 입력의 바이트 해시와 순서를 기록하고, 분석 번들·Flow QA 리포트의 스위트 해시와 케이스 ID를 검증해요.' },
      ],
      highlights: [
        '외부 런타임 의존성 없이 Browser Error Log 내보내기, 직접 입력한 메시지와 JSONL을 로컬에서 분석해 오류를 묶고 회귀 테스트 후보를 만들어요. ESM·CommonJS와 TypeScript 4가지 모듈 해석 모드를 함께 지원해요.',
        '뷰어에서 복사한 오류 참조(프로젝트·이벤트 ID)를 검토 화면에 붙여 넣어 해당 묶음을 바로 열고, 다른 묶음으로 이동해도 작성 중이던 검토 초안을 유지해요.',
        '관측된 오류 묶음을 미선택·차단·검토 준비로 나눠 후보에서 빠진 범위를 확인해요. 검토 준비는 테스트 통과나 서비스 전체 커버리지를 뜻하지 않아요.',
        '검토한 케이스의 Flow QA 결과를 원본 오류에 연결해요. 대상별 결과 이력을 분리해 다른 대상이나 이전 통과가 현재 실패·미실행을 가리지 않도록 해요.',
      ],
      verification: '0.5.21 공개 설치본에서 같은 이벤트 ID의 프로젝트별 분리 조회, 10,000건 JSONL 성능·메모리 회귀 테스트, Chromium 검토 UI E2E 및 axe-core WCAG 2.0 A/AA(위반 0건), Linux·macOS·Windows(한글·공백 경로 포함) CI, publint·attw·pnpm 엄격 설치를 통과했어요.',
      stack: ['TypeScript', 'Node.js', 'CLI', 'Flow QA'],
      release: 'npm 공개 · 무의존성 CLI·ESM/CJS API',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=ko' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/error-to-test' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/error-to-test' },
        { label: '최신 릴리스', href: 'https://github.com/hyeonse-swing/error-to-test/releases/latest' },
        { label: '검증 예제 · 리턴 데스크', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md' },
      ],
    },
    {
      id: 'demo-video',
      name: 'Demo Video',
      category: 'QA REPLAY & VIDEO',
      summary: '웹 흐름이나 저장된 Flow QA 실행을 자막과 클릭 강조가 담긴 MP4 영상으로 녹화하는 CLI·Node.js API·스킬 도구예요.',
      problem: 'PR 리뷰나 QA 결과를 글과 스크린샷만으로 공유하면 실제 화면 전환과 실패 지점을 한눈에 전달하기 어려웠어요.',
      decisions: [
        { title: '외부 FFmpeg 자동 탐색', detail: 'GPL 바이너리를 패키지에 번들하지 않고 CLI 플래그, 환경 변수, 시스템 PATH, 선택 설치 패키지(ffmpeg-static 등) 순으로 찾아 doctor에서 출처를 안내해요.' },
        { title: '가벼운 사전 컴파일 런타임', detail: 'TypeScript를 dist/로 사전 컴파일해 tsx 런타임 의존성을 제거하고, playwright 의존성만으로 단독 PR·URL 녹화와 Flow QA 재실행을 모두 처리해요.' },
      ],
      highlights: [
        'GitHub PR, 웹 URL, 저장된 Flow QA 실행에서 자막과 클릭 강조가 들어간 H.264 MP4를 생성하고, 외부 FFmpeg가 없는 환경에서는 --format webm으로 Playwright 녹화를 바로 내보낼 수 있어요. 자막 카드는 Hyeonse Design System의 둥근 모서리 스타일과 한글/CJK 폰트 폴백을 사용해요.',
        '단일 웹 실행뿐 아니라 여러 환경을 오간 Flow QA 여정(journey) 보고서의 클립을 실행 순서대로 합치고 검증 결과·실패 단계를 자막으로 남겨요.',
        '사전 컴파일된 ESM·CommonJS 프로그래밍 API와 .d.ts 타입 선언, 환경 진단(doctor), Codex 스킬 설치(install-skills)를 함께 제공해요.',
      ],
      verification: '0.5.0 공개 설치본을 Ubuntu·Windows·macOS CI(Node 22.13~26)에서 검증했어요. 빈 폴더 설치 후 ESM/CJS 로딩, publint·attw·pnpm 엄격 설치, FFmpeg 없는 --format webm 한국어 자막 출력과 FFprobe H.264 MP4 출력을 확인했고, 모바일 시뮬레이터 직접 녹화는 범위 밖이며 저장된 클립 합성만 지원해요.',
      stack: ['TypeScript', 'Node.js', 'Playwright', 'FFmpeg'],
      release: 'npm 공개 · CLI·Node.js API·Codex 스킬',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=ko' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/demo-video' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/demo-video' },
        { label: '호환성 CI', href: 'https://github.com/hyeonse-swing/demo-video/actions/workflows/compatibility.yml' },
      ],
    },
    {
      id: 'return-review-console',
      name: 'Return Desk · 리턴 데스크',
      category: 'RETURN REVIEW DEMO',
      summary: '합성 반품을 보류했다가 다시 검수하고, 한 건의 처리 이력을 복사할 수 있는 한·영 웹 데모와 설치형 콘솔이에요.',
      problem: '두 담당자가 같은 반품을 처리할 때 승인 기록이 하나만 남는지, 실패와 재시도 뒤에도 결과를 확인할 수 있는지 보여주고 싶었어요.',
      decisions: [
        { title: '승인 결과를 보존', detail: '로컬 콘솔은 승인과 같은 요청의 재시도 응답을 SQLite에 저장해요. 브라우저 데모의 합성 기록은 방문자의 브라우저에 저장해요.' },
        { title: '검증 도구를 한 흐름에 연결', detail: '로컬 QA에서는 Browser Error Log로 수집한 오류를 Error to Test의 후보로 검토하고, Flow QA로 실패·복구를 실행해요.' },
      ],
      highlights: [
        '보류 목록에서 반품을 골라 재검수하고, 같은 탭에서 새로고침해도 작업공간·검수자별 필터와 정렬을 복원해 최신 목록을 보여줘요. 상세 화면에서는 상태와 시간순 처리 이력·담당자·메모를 한 번에 복사해요.',
        '웹 데모는 합성 데이터로 동작하며 방문자의 브라우저에 기록을 보관해요. 로컬 콘솔은 OS 로캘 기반 한·영 기본 언어, SQLite 승인·재시도 보관과 백업·복구, ESM/CJS 프로그래밍 API를 제공해요.',
        '로컬 QA 예제와 QA Suite 주간 카나리 CI는 Browser Error Log → Error to Test → Flow QA → Demo Video까지 같은 오류와 복구 흐름을 공개 npm 최신본으로 함께 검증해요.',
      ],
      verification: '공개 웹 데모와 npm 0.4.6 설치본에서 한·영 이력 복사, 새로고침 뒤 보류 필터·정렬 복원, 0.1.x~0.3.x SQLite 마이그레이션 회귀, 동시 최종 결정 중 단건 반영, 16개 화면 axe-core WCAG 2.0 A/AA(위반 0건)를 확인했어요. Linux·macOS·Windows(Node 22.13) 공개 패키지 소비와 publint·attw·pnpm 엄격 설치도 통과했어요.',
      stack: ['TypeScript', 'React', 'Hyeonse Design System', 'SQLite', 'Playwright'],
      release: '웹 데모 · npm CLI·API · GitHub',
      links: [
        { label: '웹 데모', href: 'https://return-desk.hyeonse.dev/?lang=ko' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/return-review-console' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/return-review-console' },
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=ko' },
        { label: 'QA 연결 예제', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md' },
        { label: '실행 근거 사례', href: '/notes/return-desk-approval-regression/' },
      ],
    },
    {
      id: 'qa-mcp',
      name: 'QA MCP',
      category: 'AI AGENT MCP SERVER',
      summary: 'Claude Code·Codex·Antigravity 같은 AI 코딩 에이전트가 @ihyeon QA 도구 6종을 워크스페이스 샌드박스 안에서 표준 MCP stdio로 호출하는 로컬 서버예요.',
      problem: 'AI 에이전트가 여러 QA CLI를 셸 인자로 직접 조합하면 OS별 쿼팅 오류나 워크스페이스 바깥 경로 접근 위험이 생기기 쉬웠어요.',
      decisions: [
        { title: '최소 의존성과 선택 피어 지연 로드', detail: '런타임 의존성은 @modelcontextprotocol/sdk와 zod 두 개만 설치하고, 기존 @ihyeon QA 패키지는 선택 peerDependencies로 필요할 때만 워크스페이스에서 로드해요.' },
        { title: '경로 샌드박스와 검토 게이트 보존', detail: '모든 입출력 경로를 --workspace 기준 realpath로 검증해 상위 경로 탈출과 심볼릭 링크 우회를 차단하고, Error to Test의 사람 검토 게이트를 그대로 유지해요.' },
      ],
      highlights: [
        '내장 계약 검증(qa_validate_contract, 0 선택 피어), 오류 분석·추적(qa_analyze_errors·qa_trace_error), Flow QA 실행·연결 재실행·비교(qa_run_flow·qa_compare_runs), 영상 리플레이(qa_record_replay)와 읽기 전용 qa://workspace/runs 리소스를 제공해요.',
        'qa-mcp doctor로 워크스페이스와 설치된 선택 피어를 점검하고, qa-mcp init-config로 Claude·Codex·Antigravity용 설정 스니펫을 바로 생성해요.',
        '자식 프로세스 실행 전 시크릿·토큰 환경변수를 제거하며 ESM·CommonJS·.d.ts 듀얼 빌드를 함께 제공해요.',
      ],
      verification: '공개 npm 0.1.0 빈 캐시 설치와 strict 격리 pnpm@10에서 ESM·CJS 22개 심볼, CLI, 실제 stdio MCP 6개 도구 핸드셰이크를 확인했어요. 로컬 실제 @ihyeon 패키지로 Chromium 실패→연결 재실행 통과→단계 비교와 Ubuntu(Node 22/24/26)·macOS·Windows CI, publint --strict·attw를 통과했어요.',
      stack: ['TypeScript', 'Node.js', 'MCP', 'Zod'],
      release: 'npm 공개 · 로컬 stdio MCP 서버·CLI·API',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=ko' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/qa-mcp' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/qa-mcp' },
        { label: 'v0.1.0 릴리스', href: 'https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.1.0' },
      ],
    },
    {
      id: 'hovershot',
      name: 'HoverShot',
      category: 'NATIVE DESKTOP APP',
      summary: '화면 일부나 창을 캡처해 다른 앱 위에 띄우고, 필요한 장면을 찾거나 녹화 파일로 정리하는 macOS 메뉴 막대 앱이에요.',
      problem: '작업 중 참고할 화면을 계속 전환하지 않고 가까이 두면서, 캡처와 짧은 녹화를 다시 찾아 활용하고 싶었어요.',
      decisions: [
        { title: '사용자가 정하는 떠 있는 창', detail: '투명도와 클릭 통과 여부를 조절하고 창 상태를 저장해, 다른 앱에서 작업하는 동안 필요한 장면만 띄울 수 있게 했어요.' },
        { title: '모니터 위치 복원', detail: '전체 화면 좌표로 창 위치를 계산하고 AppKit의 패널 생성이 끝난 뒤 다시 적용해, 캡처한 모니터와 사용자가 옮긴 위치를 유지해요.' },
      ],
      highlights: [
        '영역·창·시간 지연 캡처를 떠 있는 패널로 열고, 주석·OCR 검색·메타데이터 편집·내보내기를 제공해요.',
        '영역·창 녹화를 라이브러리에서 찾아 자르고, 1초보다 짧은 장면도 원래 재생 길이를 살려 GIF로 내보낼 수 있어요.',
      ],
      verification: 'macOS 26.6.2의 Apple Silicon Mac에서 공개 앱 0.2.3으로 시험용 창을 캡처하고 녹화했어요. 내보낸 60프레임 GIF와 원본은 모두 9.92초였고, 별도로 만든 0.40초·0.84초 영상도 GIF에서 길이를 유지했어요.',
      stack: ['Swift', 'SwiftUI', 'AppKit', 'ScreenCaptureKit', 'Vision'],
      release: 'macOS 앱 · GitHub 다운로드 · Apple 미공증',
      links: [
        { label: '최신 릴리스 다운로드', href: 'https://github.com/hyeonse-swing/hovershot-macos/releases/latest' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/hovershot-macos' },
      ],
    },
    {
      id: 'yt-music-companion',
      name: 'YouTube Music Companion',
      category: 'NATIVE DESKTOP APP',
      summary: '가사를 띄우고 지금 듣는 곡을 Discord에서 공유하는 macOS 메뉴 막대 앱이에요. 직접 설계하면서 노코드로 어디까지 만들 수 있는지 시험해 본 취미 프로젝트예요.',
      problem: '작업 창을 떠나지 않고 가사를 읽고, 친구가 내 프로필에서 지금 듣는 곡을 바로 열 수 있게 하고 싶었어요.',
      decisions: [
        { title: '플레이어에서 곡 주소 읽기', detail: '제목이 같은 다른 곡을 열지 않도록 설치형 YouTube Music 플레이어의 현재 영상 ID를 공유 링크에 사용해요.' },
        { title: '원할 때만 주간 곡 수 공유', detail: '사용자가 켜면 이 Mac에서 이번 주에 들은 해당 아티스트의 곡을 세요. 같은 곡을 여러 번 들어도 한 번만 세요.' },
      ],
      highlights: [
        '투명한 가사 창을 다른 앱 위에 띄우고, 미니 플레이어에서 앨범 표지와 곡 진행 시간을 볼 수 있어요.',
        'Discord 프로필에서 곡 제목이나 듣기 버튼을 누르면 같은 곡이 열려요. 곡이 바뀌면 표지와 링크도 갱신해요.',
      ],
      verification: '0.18.0에서 다른 Discord 계정으로 주간 곡 수와 듣기 버튼을 각각 눌러 같은 영상 ID가 열리는지 확인했어요. 플레이어가 백그라운드에서 다음 곡으로 넘어갔을 때도 프로필 링크를 원본과 대조했어요.',
      stack: ['Swift', 'AppKit', 'Discord Rich Presence'],
      release: 'macOS 앱 · Intel·Apple Silicon · Apple 미공증',
      links: [
        { label: '최신 릴리스 다운로드', href: 'https://github.com/hyeonse-swing/youtube-music-companion-macos/releases/latest' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/youtube-music-companion-macos' },
      ],
    },
  ],
  en: [
    {
      id: 'hyeonse-design-system',
      name: 'Hyeonse Design System',
      category: 'DESIGN FOUNDATIONS',
      summary: 'Reusable display settings and UI components with consistent sizing and spacing across personal projects.',
      problem: 'I wanted one visual language and set of display controls to stay consistent across my personal projects.',
      decisions: [
        { title: 'Name tokens by role', detail: 'Paper, text and accent roles replace copied color values in individual screens.' },
        { title: 'Align the first paint with saved settings', detail: 'A site passes the same defaults to the initial script and React provider, while a valid saved visitor choice still takes priority.' },
      ],
      highlights: [
        'Packaged semantic CSS tokens for color, type and spacing with React controls for theme, accent, density, corners and motion.',
        'The portfolio, Return Desk, QA Suite and Flow QA share the display settings. Return Desk uses the 0.5.0 DataTable to keep a return selected when a reviewer sorts the hold queue or changes pages.',
        'Includes a CLI that checks raw CSS colors and shared-token overrides, plus a reusable skill for building, migrating and reviewing interfaces.',
        'Includes buttons, fields, menus, dialogs, tables, Stack and Grid, with inherited sizes from xs to xl. The hds CLI reads APIs, tokens and examples from the installed version.',
      ],
      verification: 'Local component and package-consumer checks cover sizing and layout in Chromium, Firefox and WebKit. macOS Safari 27 with VoiceOver confirmed the HDS 0.4.8 modal close button, focus-guard names and focus returning to the opener after Escape.',
      stack: ['TypeScript', 'React', 'CSS tokens'],
      release: 'Showcase and installable package · Used in this portfolio',
      links: [
        { label: 'Showcase', href: 'https://design-system.hyeonse.dev' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/hyeonse-design-system' },
        { label: 'Example · Return Desk', href: 'https://return-desk.hyeonse.dev/?lang=en' },
        { label: 'Integration checks', href: 'https://design-system.hyeonse.dev/docs/code-freeze.md' },
        { label: 'AI usage guide', href: 'https://design-system.hyeonse.dev/docs/ai.md' },
      ],
    },
    {
      id: 'flow-qa',
      name: 'Flow QA',
      category: 'TESTING & EVIDENCE',
      summary: 'A local QA tool that runs a user flow as a test case and shows the first step where two runs differ.',
      problem: 'When a flow description, runnable cases and browser results live apart, it is hard to tell which expectation was actually checked.',
      decisions: [
        { title: 'Separate review from execution', detail: 'Source hashes, allowed steps and explicit assertions are checked before a run; unresolved questions block their cases.' },
        { title: 'Distinguish execution from observation', detail: 'The browser runner records suite and selection scope. Results returned by an external agent are reviewed separately, and omitted cases never become passes.' },
      ],
      highlights: [
        'Built flow and case schemas, a CLI, an English/Korean local UI, and typed ESM/CJS programmatic APIs. Existing browser runs use tester-army/e2e; fixed steps can run without a model.',
        'Supports selected-case runs, CLI reruns linked to the original run (rerun and --dry-run), and cross-environment journeys that combine web and mobile steps in one report. Web cases can also be exported as a separate agent handoff bundle.',
        'With step evidence in both reports, flow-qa compare shows the last step that passed in both runs and the first step where their results differed. Older reports still support case-level comparisons.',
      ],
      verification: 'I installed 0.15.5 from npm and verified two-run step comparison (compare) and linked CLI reruns of failing cases on a synthetic return approval flow. Linux, macOS and Windows CI all passed tests, per-step comparison (smoke:steps), packed installs, publint, attw and strict pnpm isolation.',
      stack: ['TypeScript', 'Node.js', 'e2e', 'Zod'],
      release: 'Published on npm · CLI, local web UI and programmatic API',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=en' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/flow-qa' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/flow-qa' },
        { label: 'Release notes', href: 'https://github.com/hyeonse-swing/flow-qa/blob/main/docs/releases.md' },
        { label: 'QA example · Return Desk', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md' },
      ],
    },
    {
      id: 'browser-error-log',
      name: 'Browser Error Log',
      category: 'ERROR COLLECTION & INSPECTION',
      summary: 'A self-hosted toolkit for finding a browser error by project and event ID and tracing it to the original source location for that release.',
      problem: 'I wanted to inspect the page and preceding context of a browser error while keeping collection and storage under the operator’s control.',
      decisions: [
        { title: 'Choose collection depth', detail: 'Choose minimal for manual logging, standard for existing defaults, or detailed for more diagnostic context, then override individual switches. Automatic capture omits request bodies, headers and cookies.' },
        { title: 'Bound delivery and retention', detail: 'The SDK limits its queue and retries, while the self-hosted collector stores events in SQLite or JSONL with retention limits.' },
      ],
      highlights: [
        'Published the browser SDK, optional React Error Boundary adapter and event contract as separate @ihyeon npm packages, plus a 6.3 KB gzip @ihyeon/browser-error-log/lite subpath for tighter bundle budgets.',
        'Manual SDK capture, the React error boundary ("use client" and resetKey support) and the self-hosted viewer can return or copy the project and event ID reference together for support reports and test review.',
        'The viewer opens a source map for each release so errors at the same app.js position trace to build-specific original lines. Delivery also supports Retry-After backoff and flushWithResult.',
        'A self-hosted Node.js collector and viewer provide SQLite/JSONL storage, project/type/date filters and stack inspection. SQLite logs can be exported with a size limit without changing the source database.',
      ],
      verification: 'With published 0.2.43 packages, I verified synthetic React errors and per-release source maps (Chromium, Firefox, WebKit), strict CSP (strict-dynamic and nonce), Web Worker guards, Next.js 16, Vite 8 SSR, Webpack 5 bundling, Linux/Windows CI, publint, attw and strict pnpm checks. Capture, offline-to-online same eventId delivery and pagehide sending were verified on iOS 18.6 Simulator Safari and an Android 16 System WebView emulator; physical devices and Android Chrome remain unverified.',
      stack: ['TypeScript', 'React', 'Node.js', 'SQLite'],
      release: 'Three npm packages · Self-hosted collector and viewer',
      links: [
        { label: 'Error viewer', href: 'https://hyeonse-swing.github.io/browser-error-log/' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/browser-error-log' },
        { label: 'SDK · npm', href: 'https://www.npmjs.com/package/@ihyeon/browser-error-log' },
        { label: 'React · npm', href: 'https://www.npmjs.com/package/@ihyeon/browser-error-log-react' },
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=en' },
        { label: 'Error ID → test → recovery example', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md#english' },
      ],
    },
    {
      id: 'error-to-test',
      name: 'Error to Test',
      category: 'ERRORS TO REGRESSION TESTS',
      summary: 'A local tool that turns browser errors and pasted reports into regression test candidates, then links Flow QA results back to the original errors.',
      problem: 'An error log alone cannot tell me how to reproduce a problem or what the correct behavior should be.',
      decisions: [
        { title: 'Leave unknowns as questions', detail: 'Missing setup or a source for expected behavior blocks the candidate until a reviewer supplies it and analyzes again.' },
        { title: 'Check source against results', detail: 'Input byte hashes and order are recorded; analysis bundles and Flow QA reports are checked against suite hashes and case IDs.' },
      ],
      highlights: [
        'Accepts Browser Error Log exports, pasted errors and JSONL through one zero-dependency local pipeline, supporting ESM, CommonJS and four TypeScript module resolution modes.',
        'Paste a copied error reference (project and event ID) into the review UI to open the matching group directly while keeping unsaved review drafts intact across group switches.',
        'Lists every observed error group as unselected, blocked, or review-ready, so excluded groups remain visible. Review-ready does not mean a test passed or that production coverage is complete.',
        'Links reviewed Flow QA results back to source error groups, separating targets by identity so another target or an earlier pass cannot mask a current failure or unrun case.',
      ],
      verification: 'With published 0.5.21 installs, I verified per-project lookup across two projects sharing an event ID, a 10,000-event JSONL performance/memory regression test, Chromium review UI E2E with axe-core WCAG 2.0 A/AA (0 violations), Linux, macOS and Windows CI (including Korean and space paths), plus publint, attw and strict pnpm checks.',
      stack: ['TypeScript', 'Node.js', 'CLI', 'Flow QA'],
      release: 'Published on npm · Zero-dependency CLI and ESM/CJS API',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=en' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/error-to-test' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/error-to-test' },
        { label: 'Latest release', href: 'https://github.com/hyeonse-swing/error-to-test/releases/latest' },
        { label: 'QA example · Return Desk', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md' },
      ],
    },
    {
      id: 'demo-video',
      name: 'Demo Video',
      category: 'QA REPLAY & VIDEO',
      summary: 'A CLI, Node.js API and skill toolkit that records web flows or saved Flow QA runs into captioned MP4 videos with click highlights.',
      problem: 'Sharing PR reviews or QA results through text and static screenshots alone makes it hard to show screen transitions and the exact failing step.',
      decisions: [
        { title: 'Auto-discover external FFmpeg', detail: 'Instead of bundling GPL binaries, Demo Video resolves CLI flags, environment variables, system PATH and optional packages (such as ffmpeg-static) in order, reporting each source in doctor.' },
        { title: 'Precompiled lightweight runtime', detail: 'Precompiling TypeScript into dist/ removes the tsx runtime dependency so standalone PR/URL recording and Flow QA replay run with only playwright at runtime.' },
      ],
      highlights: [
        'Generates H.264 MP4 recordings with captions and click highlights from a GitHub PR, web URL or saved Flow QA run, plus a --format webm fallback when external FFmpeg is absent. Caption cards use Hyeonse Design System radii and CJK font fallbacks.',
        'Replays both single-web Flow QA runs and multi-environment journey reports, stitching embedded clips in execution order with pass/fail step captions.',
        'Ships typed ESM and CommonJS programmatic APIs, environment diagnostics (doctor) and Codex skill installation (install-skills).',
      ],
      verification: 'Verified published 0.5.0 installs in Ubuntu, Windows and macOS CI (Node 22.13–26), covering fresh installs, ESM/CJS loading, publint, attw, strict pnpm isolation, FFmpeg-free --format webm Korean caption output and FFprobe H.264 MP4 output. Direct mobile simulator recording is out of scope; it stitches saved journey clips.',
      stack: ['TypeScript', 'Node.js', 'Playwright', 'FFmpeg'],
      release: 'Published on npm · CLI, Node.js API and Codex skills',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=en' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/demo-video' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/demo-video' },
        { label: 'Compatibility CI', href: 'https://github.com/hyeonse-swing/demo-video/actions/workflows/compatibility.yml' },
      ],
    },
    {
      id: 'return-review-console',
      name: 'Return Desk',
      category: 'RETURN REVIEW DEMO',
      summary: 'A bilingual web demo and installable console for putting a synthetic return on hold, reviewing it again and copying its history.',
      problem: 'I wanted to show what happens when two reviewers process the same return, and how a saved approval can be checked after a failed response or retry.',
      decisions: [
        { title: 'Preserve approval results', detail: 'The local console saves approvals and replay responses in SQLite. The browser demo keeps its synthetic history in each visitor’s browser.' },
        { title: 'Connect the QA tools', detail: 'The local QA example collects an error with Browser Error Log, reviews a candidate in Error to Test, and runs failure and recovery cases with Flow QA.' },
      ],
      highlights: [
        'Pick a return from the hold queue for reinspection; refreshing the same tab restores workspace- and reviewer-scoped filters and sort order on fresh queue data. From the detail view, copy status, chronological history, reviewers and notes together.',
        'The web demo runs on synthetic data and keeps history in the visitor’s browser. The local console adds locale-based EN/KO defaults, SQLite approval and replay storage with backup/restore, and typed ESM/CJS programmatic APIs.',
        'The local QA example and the QA Suite weekly canary CI verify the end-to-end flow across published npm latest packages: Browser Error Log → Error to Test → Flow QA → Demo Video.',
      ],
      verification: 'Verified Korean and English history copy, hold-queue filter restoration after reload, legacy 0.1.x–0.3.x SQLite migration regressions, single-winner concurrent approvals and axe-core WCAG 2.0 A/AA (0 violations across 16 views) across the public demo and npm 0.4.6, plus Linux, macOS and Windows (Node 22.13) publint, attw and strict pnpm checks.',
      stack: ['TypeScript', 'React', 'Hyeonse Design System', 'SQLite', 'Playwright'],
      release: 'Web demo · npm CLI and API · GitHub',
      links: [
        { label: 'Web demo', href: 'https://return-desk.hyeonse.dev/?lang=en' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/return-review-console' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/return-review-console' },
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=en' },
        { label: 'QA example', href: 'https://github.com/hyeonse-swing/return-review-console/blob/main/qa/README.md' },
        { label: 'Case with execution evidence', href: '/en/notes/return-desk-approval-regression/' },
      ],
    },
    {
      id: 'qa-mcp',
      name: 'QA MCP',
      category: 'AI AGENT MCP SERVER',
      summary: 'A local-first stdio MCP server exposing six @ihyeon QA tools inside a workspace sandbox for Claude Code, Codex and Antigravity.',
      problem: 'Asking AI coding agents to stitch CLI flags across multiple QA tools invites shell-quoting bugs and unintended file access outside the active workspace.',
      decisions: [
        { title: 'Minimal runtime with lazy optional peers', detail: 'Installs only @modelcontextprotocol/sdk and zod at runtime; existing @ihyeon QA packages are optional peerDependencies loaded lazily from the workspace.' },
        { title: 'Workspace realpath sandbox and review gate', detail: 'Every input and output path is verified against --workspace via realpath to block traversal and symlink escapes, while keeping the Error to Test human review gate intact.' },
      ],
      highlights: [
        'Exposes built-in contract validation (qa_validate_contract, zero optional peers), error analysis/trace (qa_analyze_errors, qa_trace_error), Flow QA run/linked rerun/compare (qa_run_flow, qa_compare_runs), replay recording (qa_record_replay) and the read-only qa://workspace/runs resource.',
        'Ships qa-mcp doctor to inspect workspace and optional peers, plus qa-mcp init-config to print ready-to-use snippets for Claude, Codex and Antigravity.',
        'Strips secret/token environment variables before spawning child processes and provides dual ESM/CJS builds with .d.ts declarations.',
      ],
      verification: 'Verified fresh empty-cache npm 0.1.0 and strict isolated pnpm@10 installs (22 ESM/CJS exports, CLI, and live stdio MCP handshake across 6 tools), local end-to-end integration with real @ihyeon packages (Chromium fail → linked rerun pass → step diff), plus Ubuntu (Node 22/24/26), macOS and Windows CI, publint --strict and attw.',
      stack: ['TypeScript', 'Node.js', 'MCP', 'Zod'],
      release: 'Published on npm · Local stdio MCP server, CLI and API',
      links: [
        { label: 'QA Suite', href: 'https://qa.hyeonse.dev/?lang=en' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/qa-mcp' },
        { label: 'npm', href: 'https://www.npmjs.com/package/@ihyeon/qa-mcp' },
        { label: 'v0.1.0 release', href: 'https://github.com/hyeonse-swing/qa-mcp/releases/tag/v0.1.0' },
      ],
    },
    {
      id: 'hovershot',
      name: 'HoverShot',
      category: 'NATIVE DESKTOP APP',
      summary: 'A macOS menu bar app for keeping screen captures above other apps and finding or preparing saved shots and recordings.',
      problem: 'I wanted to keep a reference on screen while working elsewhere, then find and reuse captures and short recordings later.',
      decisions: [
        { title: 'User-controlled floating panels', detail: 'Opacity and click-through controls, with saved window state, let people keep only the references they need over other apps.' },
        { title: 'Restore positions across monitors', detail: 'Panel positions use global screen coordinates and are reapplied after AppKit creates each window, preserving the captured monitor and user-moved position.' },
      ],
      highlights: [
        'Opens area, window and timed captures in floating panels, with annotations, OCR search, metadata editing and export.',
        'Find and trim area or window recordings in the library. Even clips under a second keep their playback duration when exported as GIFs.',
      ],
      verification: 'I captured and recorded a test window with the published 0.2.3 app on an Apple Silicon Mac running macOS 26.6.2. The 60-frame GIF and its source recording both lasted 9.92 seconds. Separate 0.40- and 0.84-second test clips also kept their duration after export.',
      stack: ['Swift', 'SwiftUI', 'AppKit', 'ScreenCaptureKit', 'Vision'],
      release: 'macOS app · GitHub download · Not Apple-notarized',
      links: [
        { label: 'Latest release', href: 'https://github.com/hyeonse-swing/hovershot-macos/releases/latest' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/hovershot-macos' },
      ],
    },
    {
      id: 'yt-music-companion',
      name: 'YouTube Music Companion',
      category: 'NATIVE DESKTOP APP',
      summary: 'A Mac menu bar app that puts lyrics over other apps and shares the current track on Discord. I designed it as a hobby project to see how far I could get with no-code tools.',
      problem: 'I wanted to read lyrics without leaving my work and let a friend open the exact song from my Discord profile.',
      decisions: [
        { title: 'Read the song link from the player', detail: 'The shared link uses the video ID from the installed YouTube Music player, so songs with the same title lead to the right recording.' },
        { title: 'Make the weekly count optional', detail: 'When enabled, the app counts the distinct songs by the current artist played on this Mac this week. Repeat plays count once.' },
      ],
      highlights: [
        'A transparent lyrics overlay stays above other apps. The mini player shows album art and playback progress.',
        'A friend can open the song from its title or the listen button on Discord. The artwork and link update when the track changes.',
      ],
      verification: 'With 0.18.0, I opened the weekly count and the listen button from a second Discord account. Both led to the same video ID as the player. I checked the link again when the player advanced to the next song in the background.',
      stack: ['Swift', 'AppKit', 'Discord Rich Presence'],
      release: 'macOS app · Intel and Apple Silicon · Not Apple-notarized',
      links: [
        { label: 'Latest release', href: 'https://github.com/hyeonse-swing/youtube-music-companion-macos/releases/latest' },
        { label: 'GitHub', href: 'https://github.com/hyeonse-swing/youtube-music-companion-macos' },
      ],
    },
  ],
};

export function getPersonalProjects(locale: Locale): readonly PersonalProject[] {
  return personalProjects[locale];
}

export function isHobbyProject(id: string): boolean {
  return id === 'hovershot' || id === 'yt-music-companion';
}
