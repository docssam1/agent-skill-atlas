# 지필드 스킬 현행 점검 · 2026-12-27

## 범위와 결과
- 기준: main PR #9 병합 후의 206문서·205종. 원래 카드·사본·출처와 사용자 작업 기록을 그대로 보존.
- Mac 지정 범위: Codex, Claude 사용자 스킬, Hermes, Agent 공유 스킬, lete-on/lete-on-final 프로젝트 작업본, 현재 문서·PDF·발표·스프레드시트·템플릿 및 21st 0.6.2 플러그인 파일.
- 위 범위에서 기존 41종의 파일을 확인했고, 아직 지도에 없던 16종을 추가했다. 합계 222문서·221종, 현행 Mac 관측 57종/71파일. 현재 세션의 클라우드 제공 스킬은 기존 목록 중 43종과 이름이 일치한다. 클라우드 도구와 Mac 설치는 별도이며, 동일 이름만으로 모든 본문이 같다고 단정하지 않는다.
- 11월 관측 해시와 대조해 동일 지문이 발견되지 않은 5종: openai-docs, gfield-textbook-design, documents, presentations, spreadsheets. 해당 공급자/프로젝트의 현재 스킬을 읽는다. 과거 Google Drive 계열 5종은 이번 지정 Mac 경로에서 미확인이나 클라우드 제공 목록에서 확인했다.
- 전체 221종에 현행 파일·현재 제공·저장소 문서·참고/현행 미확인 상태를 표시한다. Windows 및 지정 범위 밖 경로는 미확인. 존재 확인은 본문 전수 검수·실행 성공·최신 공급자 버전 보증이 아니다.
- 새로 등록한 16종: astryx, hallmark, unslop, hairline-create, hairline-adopt, 21st, 21st-ai, 21st-video, 21st-design-sync, 21st-registry, gfield-science-question-bank, gfield-lecture-board, golden-bell-figure-style, korean-humanizer, geometry-construction-proof, science-lab-3d. 모두 현재 파일을 확인했지만 새 설치나 외부 서비스 로그인/생성·게시를 실행하지 않았다. 45개 과거 본문 선별 검토 집계는 그대로 둔다.

## 바로잡은 업무 분기
| 기존 혼동 | 현행 기준 |
|---|---|
| 실사 독쌤과 2D 발표자 판서 | [실사 영상 스킬](../skills/gfield-real-avatar-video/SKILL.md) A 고급형 LTX / B 승인 인사 재사용+1초 fade / C 빠른 얼굴형. 원문 판서는 [gfield-lecture-board](https://github.com/docssam1/lete-on/blob/main/.claude/skills/gfield-lecture-board/SKILL.md). 기존 docssam-board-presenter는 2D/카툰형이 요구된 경우에만. |
| 일반 음성 자동 ElevenLabs | 사용자 원음·기존 녹음 우선, 새 문장은 승인된 로컬 OmniVoice와 실제 발음·누락 검수. ElevenLabs는 명시적 요청 및 비용·전송 확인 시만. 강의는 기존 원음과 판서 cue 동기화, 불필요하게 긴 무음이나 과도한 속도 변조 금지. 필즈 베이직 연령은 고려하되 생각 시간은 일률적으로 삽입하지 않는다. |
| 교재 디자인을 한 가지 색·양식으로 강제 | [gfield-textbook-design](https://github.com/docssam1/lete-on/blob/main/.claude/skills/gfield-textbook-design/SKILL.md)의 실제 시리즈와 판본 규칙 우선. 수학·과학·연산 방탈출은 표지·캐릭터·정확한 인쇄 삽화, 원리와 실제 미션·힌트·해설을 맞춘다. 보딩스쿨 수학은 잡지형 사진/도입 외에는 예제·유제·연습·심화, 충분한 문항·과제 워크북. 스토리는 도입에 사용하며 교재 전체를 대화로 채우지 않는다. A4 한 쪽 4문항은 그렇게 요청된 시험지에서만 적용. 인쇄 글꼴 내장·재단/도련은 인쇄소 규격에 따르고, 문제 그림의 수량/비율/기하 조건 검산. 과도한 배경 잉크와 AI풍 문구 제거. |
| 수학/과학 문제은행 혼용 | 수학은 [gfield-question-bank-build](https://github.com/docssam1/lete-on/blob/main/.claude/skills/gfield-question-bank-build/SKILL.md), 과학은 [gfield-science-question-bank](https://github.com/docssam1/lete-on/blob/main/.claude/skills/gfield-science-question-bank/SKILL.md). 원본 근거·독립 검산·풀이·도형/표 누락 검사. 오답노트/교사용 인쇄는 정답만이 아니라 실제 풀이·계산·그림 포함. 학생용에 해설 노출 금지. |
| 신규 디자인과 기존 UI의 무분별한 재설계 | Hallmark 신규 디자인, Unslop 기존 AI풍 개선, Astryx 프로젝트에 맞을 때, Hairline은 요청된 일러스트 전용. 21st UI/영상/테마 게시 기능 구분. 외부 업로드·크레딧·공개는 요청 권한을 확인하고 로컬 우선. |
| 코드/스킬 검수 요청을 변경 작업으로 해석 | 읽기 전용·검수만·변경 없이 등의 요구는 모든 단계에서 쓰기 없이 조사, 수정안 제시. 명시적 변경만 해당 범위에서 작업. 원문·학생 기록 보존, 브랜치 병합·배포는 별도 승인 범위. |

## 남은 경계
지도는 설치/자동 업데이트 프로그램이 아니다. 외부 upstream이나 버전이 불명확한 스킬을 무조건 교체하지 않는다. 현재 관측되지 않은 레거시 시각효과·게임·플러그인 문서는 참고로 두며 기존 프로젝트가 요구하는 경우 실제 제공 경로를 확인한다. 동일 이름의 서로 다른 사본과 project/agent 규칙은 보존한다. 실사 영상 생성 및 유료 도구 호출, 개인 원음·사진 업로드, 실제 학생 자료·개인 정보 이동은 이번 점검에서 실행하지 않았다.
