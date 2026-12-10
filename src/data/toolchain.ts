import type { Locale } from '../lib/locale';

export type ToolchainStage = {
  id: 'browser-error-log' | 'error-to-test' | 'flow-qa';
  name: string;
  role: string;
  input: string;
  output: string;
  example: string;
  handoff: string;
};

type ToolchainCopy = {
  title: string;
  intro: string;
  exampleLabel: string;
  selectLabel: string;
  inputLabel: string;
  outputLabel: string;
  handoffLabel: string;
  projectLabel: string;
  allLabel: string;
  note: string;
  stages: readonly ToolchainStage[];
};

const copy: Record<Locale, ToolchainCopy> = {
  ko: {
    title: '오류 수집부터 테스트 실행까지',
    intro: '각 도구는 단독으로 사용할 수 있고, 원할 때 브라우저 오류를 회귀 테스트 후보와 실행 결과로 이어 볼 수 있어요.',
    exampleLabel: '가상 예시',
    selectLabel: '살펴볼 도구',
    inputLabel: '받는 정보',
    outputLabel: '남기는 정보',
    handoffLabel: '다음으로 넘길 때',
    projectLabel: '프로젝트 자세히',
    allLabel: '세 단계 전체 읽기',
    note: '오류가 이전 기록에서만 보인다고 수정됐다는 뜻은 아니에요. 후보의 재현 조건과 기대 결과는 사람이 확인해야 해요. 외부 에이전트의 관찰은 증거 파일을 검토하더라도 기존 실행 엔진의 보고서가 아니에요.',
    stages: [
      {
        id: 'browser-error-log',
        name: 'Browser Error Log',
        role: '브라우저 오류 수집과 조회',
        input: '앱의 수동 오류 기록부터 자동 진단 수집까지 모드를 고르고, 번들 크기에 따라 전체 SDK 또는 경량 ./lite 하위 경로를 선택해요.',
        output: 'SDK, React 오류 경계, 자체 호스팅 뷰어에서 프로젝트와 이벤트 ID 참조를 함께 받거나 복사해요. 이 값으로 수집한 기록을 찾아 내보낼 수 있어요.',
        example: '예: 가상의 주문 화면에서 “Cannot read properties of undefined” 오류가 기록돼요. 주문 정보나 실제 URL은 이 예시에 없어요.',
        handoff: '검토할 오류 기록을 JSON으로 내보내거나 오류 참조를 복사해 Error to Test로 전달해요.',
      },
      {
        id: 'error-to-test',
        name: 'Error to Test',
        role: '오류를 회귀 테스트 후보로 정리',
        input: 'Browser Error Log 내보내기나 직접 적은 오류 제보를 받아요.',
        output: '프로젝트와 이벤트 ID로 오류를 찾고, 검토 화면에서 적용할 규칙과 연결된 후보를 확인해요. 재현 조건이나 기대 결과가 비면 질문으로 남겨요.',
        example: '예: “주문 확인 화면을 열기 전 어떤 상태였나요?”와 “정상 화면의 근거는 무엇인가요?”가 미확인 질문으로 남아요.',
        handoff: '사람이 질문을 확인하고 다시 분석한 뒤 Flow QA 묶음을 준비해요. 미확인 후보는 실행을 막아요.',
      },
      {
        id: 'flow-qa',
        name: 'Flow QA',
        role: '검토된 케이스 실행과 근거 기록',
        input: '원본 해시와 명시적 단계·assertion을 가진 검토된 케이스를 받아요.',
        output: '보고서에 단계별 근거가 있으면 두 실행의 차이를 비교(compare)하고, 실패한 케이스만 원본에 연결해 재실행(rerun)할 수 있어요.',
        example: '예: 사람이 기대 결과를 확인한 가상 케이스만 선택해 실행하면, 그 케이스의 시도와 결과를 보고서에서 살펴봐요.',
        handoff: 'Error to Test에는 기존 실행 보고서를 원본 오류와 연결할 수 있고, 저장한 실행 파일은 Demo Video로 자막 MP4 영상으로도 남길 수 있어요. 공개 npm 7종 간 연결은 QA Suite의 주간 카나리 CI에서도 함께 확인해요.',
      },
    ],
  },
  en: {
    title: 'From a captured error to a test run',
    intro: 'Each tool works on its own, or you can pair them from a browser error to a regression test candidate and a run result.',
    exampleLabel: 'Fictional example',
    selectLabel: 'Choose a tool',
    inputLabel: 'Input',
    outputLabel: 'Output',
    handoffLabel: 'Handoff',
    projectLabel: 'Project details',
    allLabel: 'Read all three stages',
    note: 'An error appearing only in an earlier input is not proof of a fix. A person must confirm a candidate’s setup and expected result. External agent observations remain separate from runner reports even when their evidence files are checked.',
    stages: [
      {
        id: 'browser-error-log',
        name: 'Browser Error Log',
        role: 'Collect and inspect browser errors',
        input: 'Takes manual error records or selected automatic diagnostics, choosing either the full SDK or the lightweight ./lite subpath.',
        output: 'The SDK, React error boundary and self-hosted viewer return or copy the project and event ID reference together to find and export the collected record.',
        example: 'Example: a fictional order page records “Cannot read properties of undefined”. No order data or real URL appears here.',
        handoff: 'Export the error record as JSON or copy its error reference to open in Error to Test.',
      },
      {
        id: 'error-to-test',
        name: 'Error to Test',
        role: 'Shape errors into regression test candidates',
        input: 'Takes a Browser Error Log export or a manually entered error report.',
        output: 'Find an error by project and event ID, then see which candidates each review rule covers. Missing setup or expected behavior stays open as a question.',
        example: 'Example: “What state led to the order confirmation page?” and “What is the source for the expected screen?” remain open questions.',
        handoff: 'A person checks the questions and analyzes again before preparing a Flow QA suite. Unresolved candidates are blocked from execution.',
      },
      {
        id: 'flow-qa',
        name: 'Flow QA',
        role: 'Run reviewed cases and record evidence',
        input: 'Takes reviewed cases with a source hash, explicit steps and assertions.',
        output: 'When both reports include step evidence, compare where two runs diverged and rerun only failed cases while staying linked to the original run.',
        example: 'Example: once a person confirms the expected behavior, the fictional case can be selected for a run and its attempts and results inspected.',
        handoff: 'Error to Test can link runner reports to source groups, and saved run files can optionally be replayed into a captioned MP4 with Demo Video. QA Suite also checks cross-package handoff across all seven public npm packages in a weekly canary CI.',
      },
    ],
  },
};

export function getToolchainCopy(locale: Locale): ToolchainCopy {
  return copy[locale];
}
