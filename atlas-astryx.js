'use strict';
const ASTRYX = {
 name:'Astryx', status:'외부 UI 라이브러리 / Codex 플러그인 · 기기별 설치 확인 필요', checked:'2026.11.08',
 revision:'590d90164198f68d7eea1eddee4cb93e90b69372',
 source:'https://github.com/meta/astryx',
 docs:'https://astryx.atmeta.com',
 description:'React 화면을 만드는 컴포넌트·테마 모음입니다. lete-on의 학생 관리·리포트·자료실처럼 표와 입력이 많은 화면에서 일부만 검토할 후보입니다.',
 groups:[
  {title:'학생·리포트 목록',names:['Table','Pagination'],use:'학생 목록과 결과 표, 정렬·선택·페이지 이동에 사용합니다.',limit:'정렬·필터링은 Table 플러그인과 데이터 연결을 확인합니다. 성적 계산·저장·권한은 별도입니다.',doc:'Table'},
  {title:'자료실 검색·필터',names:['TextInput','PowerSearch','EmptyState'],use:'간단한 검색은 TextInput부터, 과목·학년·상태를 조합하는 검색은 PowerSearch를 검토합니다. 결과 없음에는 EmptyState를 씁니다.',limit:'PowerSearch는 조건 입력 UI입니다. 실제 검색 쿼리와 서버 처리는 따로 연결합니다.',doc:'PowerSearch'},
  {title:'학생 입력·로드맵 질문',names:['TextInput','NumberInput','Selector','RadioList','FieldStatus'],use:'학생 정보 입력과 단일 선택 질문, 오류·도움말 표시를 일관되게 만듭니다.',limit:'SelectableCard는 복수 선택용입니다. 하나만 고르는 질문에는 RadioList·Selector를 우선합니다. 내장 입력을 Field로 중복 감싸지 않습니다.',doc:'Field'},
  {title:'상세 보기·처리 결과',names:['Dialog','AlertDialog','Toast','Skeleton'],use:'상세 패널, 변경 전 확인, 처리 완료·로딩 상태를 보여줍니다.',limit:'확인 창만으로 권한·저장 성공이 보장되지는 않습니다. 실제 처리 결과와 키보드·초점 이동을 검수합니다.',doc:'Dialog'},
  {title:'화면 틀·일관된 테마',names:['Layout','TabList','AppShell'],use:'새 관리 화면의 구획·탭·탐색 구조와 테마를 맞출 때 필요한 부분만 선택합니다.',limit:'기존 디자인 시스템을 우선합니다. 공식 템플릿은 화면 본문 중심이며 탐색 틀은 별도로 구성합니다.',doc:null}
 ]
};
function astryxSearchText(){return [ASTRYX.name,'아스트릭스 아스트릭 메타 외부 라이브러리 미설치 React 디자인',ASTRYX.description,...ASTRYX.groups.flatMap(g=>[g.title,...g.names,g.use,g.limit]),'Impeccable 임페커블'].join(' ').toLowerCase();}
function openAstryx(){
 const fixed=ASTRYX.source+'/blob/'+ASTRYX.revision;
 $('#dialog-body').innerHTML=`<span class="meta-label">${ASTRYX.status} · 공식 문서 확인 ${ASTRYX.checked}</span><h2 id="dialog-title">Astryx · 필요한 UI 부품만</h2><p>${ASTRYX.description}</p><p class="notice">2026.11.08 검토 당시 문서만 지도에 추가했습니다. 이후 공식 Codex 플러그인과 CLI가 제공되며, 현재 기기 설치·인증·프로젝트 적용은 별도 확인합니다. 이 외부 기록은 등록 스킬·Mac 파일·실행 검수 집계에 포함하지 않습니다.</p><h3>먼저 검토할 다섯 묶음</h3><div class="astryx-groups">${ASTRYX.groups.map(g=>`<section><h4>${esc(g.title)}</h4><p class="astryx-components">${g.names.map(n=>`<code>${esc(n)}</code>`).join(' ')}</p><p>${esc(g.use)}</p><p class="evidence-caveat">${esc(g.limit)}</p>${g.doc?`<a href="${fixed}/packages/core/src/${g.doc}/${g.doc}.doc.mjs" target="_blank" rel="noopener noreferrer">${esc(g.doc)} 원본 설명 ↗</a>`:''}</section>`).join('')}</div><h3>Impeccable과 역할 나누기</h3><p><strong>Astryx는 구현 부품</strong>, <strong>Impeccable은 화면 진단·다듬기 스킬</strong>입니다. 자동으로 연결되는 제품이라는 뜻은 아닙니다. 도입을 결정한 작은 화면에서 Astryx로 구현하고, Impeccable의 critique → layout·clarify → adapt → polish 순서를 검토합니다.</p><p><a class="atlas-link" href="#impeccable" data-astryx-impeccable>Impeccable의 명령·주의점 보기</a></p><h3>우리 작업에서 시작할 범위</h3><ol class="copy-policy"><li>기존 React 버전·디자인 시스템·학생 권한과 실제 데이터 흐름을 먼저 확인합니다.</li><li>새 학생 목록이나 자료실 한 화면만 후보로 잡습니다. React를 쓰지 않는 화면을 이 라이브러리 때문에 전환하지 않습니다.</li><li>도입이 승인되면 표·검색·입력 중 필요한 부품만 선택하고 빈 상태·긴 한국어·오류·모바일·키보드 조작을 검수합니다.</li><li>수학 용어·정답·채점·A4 인쇄·필수 3D는 기존 규칙을 지킵니다. UI 교체로 학습 의미나 계산식을 바꾸지 않습니다.</li></ol><h3>도입 전 확인</h3><p>현재 베타이며 공식 core 패키지는 React·React DOM 19 이상과 StyleX peer 의존성을 명시합니다. 미리 만들어진 CSS를 사용해 일반 사용자는 StyleX 빌드 설정 없이 시작할 수 있지만, 기존 프로젝트 호환성 검토가 먼저입니다.</p><p>차트·Vega 패키지는 현재 canary 배포입니다. 첫 적용에서는 표부터 검토합니다. CLI init은 AGENTS.md·CLAUDE.md에 컴포넌트 색인을 쓸 수 있으므로 기존 작업 규칙을 보존하며 별도로 승인받아야 합니다. 2026.11.08 문서 검토 당시 CLI는 실행하지 않았습니다.</p><h3>확인한 근거와 한계</h3><p>Meta · MIT · 2026.11.08 확인. README, core 패키지 정보와 주요 컴포넌트 문서를 검토했습니다. 성능·접근성·lete-on 호환성을 실제 적용으로 입증한 기록은 아닙니다.</p><p><a href="${fixed}/README.md" target="_blank" rel="noopener noreferrer">확인한 README 리비전 ↗</a> · <a href="${fixed}/packages/core/package.json" target="_blank" rel="noopener noreferrer">core 의존성 ↗</a> · <a href="${ASTRYX.docs}" target="_blank" rel="noopener noreferrer">공식 문서 ↗</a> · <a href="https://astryx.atmeta.com/storybook/" target="_blank" rel="noopener noreferrer">컴포넌트 예시 ↗</a></p>`;
 $('#dialog-body').querySelector('[data-astryx-impeccable]').addEventListener('click',e=>{e.preventDefault();showView('impeccable');$('#skill-dialog').scrollTop=0;$('#skill-dialog .dialog-close').focus({preventScroll:true});});
 const dialog=$('#skill-dialog');if(!dialog.open)dialog.showModal();document.body.classList.add('no-scroll');dialog.scrollTop=0;
}
