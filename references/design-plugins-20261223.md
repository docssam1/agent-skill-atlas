# 디자인 플러그인 검토 기록 · 2026-12-23

- 계기: 원장이 보낸 31brand 「클로드 플러그인」 글의 5개. Astryx는 `references/astryx-20261108.md`에 이미 있다.
- 상태: Unslop·Hallmark는 원장이 Claude 계정 스킬로 저장했다(2026-12-23 목록에서 확인). Mac의 Claude Code 설치는 미확인. Hairline·21st는 미설치.
- 계정에 저장한 Hallmark는 설명란 기호와 항목을 고치고 테스트 파일을 뺀 사본이다. 디자인 지침과 테마는 원본 그대로다.
- 구분: 외부 도구. 등록 스킬 수·기기 파일·실행 검수 집계와 분리한다.
- 먼저 따를 것: 원장 결정 → `gfield-textbook-design` → lete-on `.claude/skills/web-ui-library-picks/SKILL.md` 판정.

| 도구 | 하는 일 | 판정 | 확인한 판 | 라이선스 |
|---|---|---|---|---|
| Unslop | 다 만든 화면의 AI 티 점검·수정 | 먼저 써 볼 후보. 점검만 먼저 | 커밋 7b01aa9 | CC BY 4.0 |
| Hallmark | 새 페이지 짓기, 검사기 sloplint | 짓는 데는 안 씀, 검사기만 가끔(2026-11-05 판정 유지) | 2.0.0 · 커밋 04977e1 | MIT |
| Hairline | 마우스에 반응하는 선 그림 33개 | 소개 페이지 장식이 필요할 때만 | npm 0.5.1 | MIT |
| 21st | 화면 부품 검색·설치 | React 작업에서만 검토 | npm 1.19.12 | MIT |

## 설치 명령

```sh
claude plugin install unslop --marketplace heydamir/unslop
npx skills add nutlope/hallmark -g
npm i @lucasmarkes/hairline
npx @21st-dev/cli@latest init --client claude
```

앞의 두 줄은 Claude Code 전체에, Hairline은 쓸 프로젝트 폴더에 설치한다. 21st의 init은 편집기의 MCP 설정을 바꾸므로 따로 승인받는다.

## 글이 권한 순서와 우리 순서

글은 Hallmark로 첫 버전 → 21st·Hairline으로 보강 → Unslop으로 점검을 권한다. 우리 화면은 디자인이 이미 정해져 있고 대부분 React가 없으므로 Unslop 점검부터 시작하고 나머지는 필요할 때만 쓴다.

## 확인한 범위와 한계

Unslop·Hallmark는 저장소를 내려받아 파일 목록·설명을 보고 위험해 보이는 명령을 키워드로 찾았다. Hairline·21st는 npm 등록 정보와 Hairline 설명서를 확인했다. 21st는 npm에 설명서와 저장소 주소가 없다. 코드 전체 보안 점검, 실행, 우리 화면 적용은 하지 않았다.
