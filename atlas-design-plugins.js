'use strict';
/* 원장이 2026-12-23에 보낸 「클로드 플러그인」 5개 중 Astryx(atlas-astryx.js)를 뺀 4개. 등록 스킬 집계와 분리. */
const DESIGN_PLUGINS = {
 checked:'2026.12.23', status:'외부 디자인 도구',
 items:[
  {name:'Unslop',ko:'언슬롭',role:'다 만든 화면의 AI 티 점검·수정',verdict:'먼저 써 볼 후보',kind:'Claude Code 플러그인(스킬)',license:'CC BY 4.0 · 출처 표시 필요',state:'Claude 계정 스킬로 저장됨(2026-12-23 목록에서 확인). Claude Code에는 설치 미확인',
   use:'이미 있는 화면에서 AI 티가 나는 곳을 찾고, 방향을 제안한 뒤 여백·색·아이콘·문구·글자·배치·세부·그림·움직임 순서로 고칩니다. 일반 HTML·CSS에도 쓸 수 있습니다.',
   limit:'문구와 색도 바꾸는 스킬입니다. 원장이 정한 말·교재 배색·수학 용어·정답은 고치지 말라고 함께 적습니다. 그림 생성은 유료 서비스를 연결할 때만 쓰며 실행 전에 묻는다고 안내합니다.',
   install:['claude plugin install unslop --marketplace heydamir/unslop'],
   example:'/unslop 이 페이지 점검만 해줘. 파일은 고치지 말고 AI 티가 나는 곳과 고칠 방향만 알려줘. 원장이 정한 말·색·수학 용어·정답은 그대로 둬.',
   source:'https://github.com/heydamir/unslop/tree/7b01aa9'},
  {name:'Hallmark',ko:'홀마크',role:'새 페이지 첫 시안 · 화면 검사기',verdict:'짓는 데는 안 씀, 검사기만 가끔',kind:'Claude Code 스킬',license:'MIT',state:'Claude 계정 스킬로 저장됨(2026-12-23 목록에서 확인). Claude Code에는 설치 미확인',
   use:'테마를 골라 새 페이지를 짓는 스킬입니다. 함께 들어 있는 검사기 sloplint로 글씨 대비, 단추 이모지 같은 문제를 찾을 수 있습니다.',
   limit:'2026-11-05 판정을 유지합니다. 자체 테마가 지필드 디자인을 덮으므로 lete-on 화면을 짓거나 다시 꾸미는 데 쓰지 않습니다. 지필드 디자인과 무관한 별도 페이지에 쓰려면 원장이 먼저 정합니다.',
   install:['npx skills add nutlope/hallmark -g'],
   example:'/hallmark audit home.html',
   source:'https://github.com/Nutlope/hallmark/tree/04977e1'},
  {name:'Hairline',ko:'헤어라인',role:'마우스에 반응하는 선 그림 33개',verdict:'필요할 때만',kind:'npm 라이브러리',license:'MIT',state:'미설치',
   use:'소개 페이지 첫 화면의 장식 그림 후보입니다. React 없이 일반 HTML에서도 쓸 수 있습니다.',
   limit:'장식용입니다. 수학 도형이나 문항 그림을 대신하지 않습니다. 쓰기로 정하면 정확한 판을 저장소 vendor에 넣고, 움직임 줄이기와 휴대폰 터치를 확인합니다.',
   install:['npm i @lucasmarkes/hairline'],
   example:'소개 페이지 첫 화면에 Hairline 선 그림 하나만 넣은 시안을 만들어 줘. 라이브러리는 vendor에 넣고 움직임 줄이기 설정을 지켜 줘.',
   source:'https://github.com/lucasmarkes/hairline'},
  {name:'21st',ko:'투애니퍼스트',role:'화면 부품 검색·설치',verdict:'React 작업에서만 검토',kind:'명령줄 도구·MCP',license:'MIT',state:'미설치',
   use:'21st.dev에 올라온 화면 부품을 찾아 프로젝트에 넣습니다. React 관리 화면을 새로 만들 때의 후보입니다.',
   limit:'lete-on은 React 없는 정적 페이지라 바로 맞지 않습니다. init은 편집기의 MCP 설정을 바꾸므로 따로 승인받고, 부품마다 라이선스를 확인합니다. npm에 설명서와 저장소 주소가 없어 등록 정보만 확인했습니다.',
   install:['npx @21st-dev/cli@latest init --client claude'],
   example:'21st에서 학생 목록 표 후보 3개를 찾아 비교만 해줘. 설치는 하지 마.',
   source:'https://www.npmjs.com/package/@21st-dev/cli'}
 ]
};
function designPluginsSearchText(){return ['디자인 플러그인 클로드 외부 도구 AI 티',...DESIGN_PLUGINS.items.flatMap(i=>[i.name,i.ko,i.role,i.verdict,i.kind,i.use,i.limit])].join(' ').toLowerCase();}
function openDesignPlugins(){
 $('#dialog-body').innerHTML=`<span class="meta-label">${DESIGN_PLUGINS.status} · 확인 ${DESIGN_PLUGINS.checked}</span><h2 id="dialog-title">디자인 플러그인 · 언제 무엇을 쓰나</h2><p class="notice">쓰임과 명령을 정리했습니다. 실행과 프로젝트 적용은 아직 하지 않았으며 등록 스킬 집계에 더하지 않습니다.</p><h3>고르는 법</h3><ol class="copy-policy"><li>이미 만든 화면에서 AI 티를 찾을 때는 Unslop으로 점검만 먼저 합니다.</li><li>글씨 대비처럼 기계로 잴 수 있는 문제는 Hallmark 검사기로 확인합니다.</li><li>React 관리 화면의 표·검색·입력은 <a href="#astryx" data-plugins-astryx>Astryx 검토</a>를 먼저 봅니다.</li><li>어느 도구든 원장 결정, gfield-textbook-design, web-ui-library-picks 판정이 먼저입니다.</li></ol><div class="astryx-groups">${DESIGN_PLUGINS.items.map(i=>`<section data-plugin="${esc(i.name)}"><h4>${esc(i.name)} · ${esc(i.role)}</h4><p><strong>판정: ${esc(i.verdict)}</strong></p><p>상태: ${esc(i.state)}</p><p>${esc(i.use)}</p><p class="evidence-caveat">${esc(i.limit)}</p><p>Mac에 설치하는 명령</p><p class="astryx-components">${i.install.map(c=>`<code>${esc(c)}</code>`).join(' ')}</p><p>시킬 때 쓰는 말</p><p class="astryx-components"><code>${esc(i.example)}</code></p><p class="evidence-caveat">${esc(i.kind)} · ${esc(i.license)}</p><a href="${esc(i.source)}" target="_blank" rel="noopener noreferrer">${esc(i.name)} 원본 ↗</a></section>`).join('')}</div><h3>확인한 근거와 한계</h3><p>Unslop과 Hallmark는 저장소를 내려받아 파일 목록과 설명을 보고 위험해 보이는 명령을 키워드로 찾았습니다. Hairline과 21st는 npm 등록 정보를 확인했습니다. 코드 전체의 보안 점검과 실제 화면 적용은 하지 않았습니다.</p><p><a href="./references/design-plugins-20261223.md" target="_blank" rel="noopener noreferrer">검토 기록 전문 보기 ↗</a></p>`;
 $('#dialog-body').querySelector('[data-plugins-astryx]').addEventListener('click',e=>{e.preventDefault();showView('astryx');$('#skill-dialog').scrollTop=0;$('#skill-dialog .dialog-close').focus({preventScroll:true});});
 const dialog=$('#skill-dialog');if(!dialog.open)dialog.showModal();document.body.classList.add('no-scroll');dialog.scrollTop=0;
}
