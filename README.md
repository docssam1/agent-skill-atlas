# 나의 스킬 지도

작업을 문장으로 입력하면 요청에서 찾은 표현을 근거로 작업 유형과 스킬을 추천합니다. 복합 요청은 여러 유형을 조합하고, 어느 유형에도 맞지 않으면 결과물을 물어봅니다. 유형을 직접 고치고 검수 항목을 체크하거나 원래 요청을 담은 작업 지시문을 내려받을 수 있습니다. 작업 판단과 검수 상태는 브라우저에서 처리하며 현재 요청은 해당 탭에 보관합니다. 기존 비교 글·추천·분야·로드맵·원본 근거도 메뉴에서 볼 수 있습니다.

## 실행

Node.js가 있는 환경에서 실행합니다. 별도 설치나 외부 API가 필요하지 않습니다.

```sh
node tests/preview-server.mjs
```

브라우저에서 `http://127.0.0.1:43118/`을 엽니다. 기본 화면은 작업 입력이며 `#workflows/ui`처럼 작업별 주소로 바로 열 수 있습니다. 지시문 복사·파일 저장과 체크리스트는 외부로 전송하지 않습니다. 체크리스트와 기존 로드맵 선택은 해당 브라우저에만 저장됩니다.

## 기록을 읽는 법

- 등록 목록: 205개 문서, 이름 204종. `DATA.skills`에서 자동 계산합니다.
- 본문 선별 검토: 44개. 실제 실행 성공과 다른 지표입니다.
- Mac 파일 확인: 2026-11-08에 같은 이름 38종의 파일 경로·SHA-256을 확인했습니다. 현재 제공되는 정확한 사본과 초기 목록 본문의 일치는 별도 확인이 필요합니다.
- Windows: 이번에 대조하지 않았으므로 미확인입니다. 설치되지 않았다는 뜻이 아닙니다.
- 적용 검수: 기록이 있는 네 스킬만 날짜·프로젝트·검사 범위를 표시합니다. 다른 과업의 성공이나 학습 효과를 보장하지 않습니다.

`source-to-memory` 두 사본은 내용이 다르므로 모두 보존합니다. 현재 사용자 지시 → 프로젝트 규칙이 지정한 사본 → 현재 기기에 제공된 실제 경로 순으로 확인합니다. 불명확하면 기준 사본을 미확인으로 남깁니다.

## 파일

- `index.html`: 기존 목록·비교·근거와 화면 진입점
- `atlas-pipeline.js`: 작업 분류 규칙, 복합 작업의 실행 순서, 스킬 근거 연결과 검수 상태
- `atlas-astryx.js`: Sites 11판에서 가져온 Astryx 외부 UI 도구 검토
- `atlas-current.js`: 이번 등록, 파일 관측, 범위가 있는 검수 기록, 작업별 절차
- `atlas-ui.js` / `atlas-ui.css`: 작업 선택·상태·사본 비교 화면
- `atlas-history.js` / `atlas-history-ui.js`: 기존 공개본의 추가 스킬 근거·디자인 참고자료·미설치 외부 스킬
- `references/previous-map-v9.html`: 이전 공개본 보존. 당시 상태이며 최신 목록과 구분
- `build.mjs` / `.openai/hosting.json`: 기존 Sites Worker 빌드와 사이트 식별자
- `docs/`: 변경 기준·확인 기록·인수인계

스킬 설치, 자동 스캔, AI API 실행, 인증 동기화 기능은 없습니다. 공개 사이트는 https://agent-skill-atlas.docssam1.chatgpt.site 입니다. GitHub와 별도로 관리되던 Sites 소스를 회수했고, 같은 project_id와 공개 범위를 유지합니다. `.openai/hosting.json`의 기존 Worker 구성을 사용하며 `node build.mjs`가 HTML·CSS·JS·보존 기록의 정해진 경로만 제공합니다. 인증·테스트·Git 파일은 제공하지 않습니다.

## 검증

Node.js와 기존 Playwright/Chromium이 있는 환경에서 실행합니다.

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node tests/verify.mjs
```

등록 집계, 기존 195문서·출처 보존, 기기·검수 필터, 작업 전환·뒤로가기·직접 주소, 복사·대체 복사, 체크 메모, 사본 비교, 기존 메뉴·저장, 1440/390/320px 화면과 키보드·인쇄 상태를 확인합니다. 스크린샷과 로그는 `output/`에 생성되며 Git에는 포함하지 않습니다.

기존 공개본에서 Taste 2개와 gfield-clarify 1개의 당시 기록을 회수했습니다. 이 세 문서를 포함해 205문서·204종이며 디자인 참고자료 15곳과 외부 도구 Astryx·Impeccable·Hallmark·21st·Hairline·Unslop은 집계에서 제외합니다. 이 기록 회수는 새 설치가 아닙니다.

## GitHub 작업에서 호출

같은 분류 규칙을 명령줄에서도 사용할 수 있습니다. 요청을 인수 또는 표준 입력으로 전달하면 판단 근거, 추천 스킬, 실행 단계와 검수 항목을 JSON으로 반환합니다. 결과의 `status`는 계획이 있으면 `planned`, 유형을 확인해야 하면 `needs_clarification`입니다.

```sh
node route-task.mjs "황소 시험지 각호를 고치고 A4 한 쪽에 4문항씩 배치해 줘"
```

## 디자인 도구 연결 (2026-12-23)

지도에서 기존 지필드·lete-on 화면의 Hallmark는 sloplint 검사만 사용합니다. 별도 독립 페이지의 새 디자인을 명시적으로 요청한 경우에만 Hallmark 시안을 검토합니다. 필요한 UI 부품 탐색에 21st, React 19+ 부품 후보에 Astryx, 선택적인 선 그림에 Hairline, 마지막 디자인 검수에 Unslop 또는 기존 Impeccable을 추천합니다. 외부 도구는 설치 스킬 목록과 별개이며, 이름을 명시하거나 실제 작업과 맞는 경우에만 외부 후보로 표시됩니다. 원본·학습 내용·채점·학생 기록·지필드 디자인을 변경하는 권한이나 설치된 상태를 뜻하지 않습니다. [외부 디자인 도구 목록](https://docssam1.github.io/agent-skill-atlas/#design-references)에는 공식 README와 적용 주의점을 연결했습니다. 2026-12-23 Mac Codex에서 Hallmark·Unslop·Hairline-create·Hairline-adopt·Astryx 5개 스킬 설치 파일을 확인했습니다. Astryx CLI/Core 0.7.33의 Button 조회가 성공했습니다. 21st 플러그인 0.6.2는 활성화 확인, MCP 인증은 Unknown입니다. Windows 설치와 기존 프로젝트 기능 적용·브라우저 검수는 미확인입니다. 이 별도 날짜 기록은 기존 205문서·204종 기준 집계를 변경하지 않습니다.
