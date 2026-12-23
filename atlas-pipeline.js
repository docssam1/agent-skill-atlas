'use strict';

// External design tools are candidates, not entries in the installed-skill inventory.
// Official READMEs checked 2026-12-23; runtime/installation status is device-specific.
const atlasDesignTools = [
  {name:'Hallmark',aliases:['hallmark','홀마크'],kind:'Codex 디자인 스킬',phase:'설계 / 검사',deviceStatus:'Mac Codex 2026.12.23 Hallmark 스킬 설치 파일 확인',source:'https://github.com/nutlope/hallmark',use:'새 화면의 시각 방향·정보 위계·레이아웃을 먼저 설계합니다.',limit:'기존 지필드·lete-on 화면은 기본적으로 sloplint 검사만 합니다. 기존 테마·화면을 재구성하지 않습니다. 독립된 새 페이지에서 명시적으로 새 디자인을 요청한 경우에만 시안을 만들며 참조 이미지의 라이선스를 확인합니다.',setup:'Codex: npx skills add nutlope/hallmark -g --agent codex'},
  {name:'21st',aliases:['21st','21st.dev','21st mcp'],kind:'Codex 플러그인 / MCP',phase:'부품 보강',deviceStatus:'Mac Codex 2026.12.23 플러그인 v0.6.2 활성화 확인 · MCP 인증 상태 Unknown (실제 연결 미검증)',source:'https://github.com/21st-dev/codex-plugin',use:'필요한 UI 부품·테마를 검색하고 기존 기술 스택에 맞춰 검토합니다.',limit:'계정 OAuth·사용량·라이선스·외부 전송 범위를 먼저 확인합니다. 학생 자료를 검색 요청에 보내지 않습니다.',setup:'Codex: codex plugin marketplace add 21st-dev/codex-plugin → codex plugin add 21st@21st'},
  {name:'Astryx',aliases:['astryx','아스트릭스','아스트릭'],kind:'React UI 라이브러리 / Codex 플러그인',phase:'부품 보강',deviceStatus:'Mac Codex 2026.12.23 Astryx 스킬 설치 파일 확인 · CLI/Core 0.7.33 component Button --json 성공. 기존 프로젝트 적용 미확인',source:'https://github.com/meta/astryx',use:'React 19+ 관리 화면에서 표·검색·입력 부품을 선택합니다.',limit:'기존 비React 화면을 전환하지 않습니다. CLI init의 작업 지침 변경을 별도 확인합니다.',setup:'Codex: meta/astryx 공식 플러그인·CLI 지원; React 19+ 프로젝트에서 필요한 @astryxdesign/core·테마·peer 의존성만 적용'},
  {name:'Hairline',aliases:['hairline','헤어라인','hairline-create','hairline-adopt'],kind:'프로젝트 그래픽 라이브러리 / Codex 스킬',phase:'선택 효과',deviceStatus:'Mac Codex 2026.12.23 hairline-create·hairline-adopt 스킬 설치 파일 확인 · npm 라이브러리 프로젝트 적용 미확인',source:'https://github.com/lucasmarkes/hairline',use:'장식용 상호작용 선 그림, 아이콘·도형의 모션을 필요한 곳에만 구현합니다.',limit:'수학 도형·필수 3D·원본 그림을 대신하지 않습니다. 터치·움직임 줄이기·인쇄에서 핵심 정보가 유지되어야 합니다.',setup:'선 그림 라이브러리: npm i @lucasmarkes/hairline; 스킬: npx skills add lucasmarkes/hairline'},
  {name:'Unslop',aliases:['unslop','언슬롭'],kind:'Codex 디자인 검토 스킬',phase:'디자인 검수',deviceStatus:'Mac Codex 2026.12.23 Unslop 스킬 설치 파일 확인',source:'https://github.com/heydamir/unslop',use:'AI처럼 보이는 반복 패턴을 먼저 보고하고, 사용자가 승인한 범위에서만 디자인과 문구를 다듬습니다.',limit:'기존 UI가 적합하면 불필요한 재설계를 하지 않습니다. 수정 전후 비교·접근성·기능 검수, CC BY 4.0 저작자 표시를 확인합니다.',setup:'Codex: $skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop'},
  {name:'Impeccable',aliases:['impeccable','임페커블'],kind:'외부 디자인 검수 스킬',phase:'기존 검수 대안',deviceStatus:'기기별 설치 상태 미확인',source:'https://github.com/pbakaus/impeccable',use:'기존 진단·접근성·레이아웃·모바일 검수 도구입니다.',limit:'Unslop과 중복되는 디자인 검토는 필요한 것만 적용합니다.',setup:'기존 지도에 등록된 명령·주의점 참고'}
];
const externalDesignStatus = '공식 문서 검토 2026.12.23 · Windows 설치·실행 미확인 · 전체 프로젝트 적용·실행 검수 미확인';
function namedDesignTools(text) { return atlasDesignTools.filter(tool => tool.aliases.some(alias => containsTerm(text, alias))); }
function designToolsFor(text, id) {
  if(id !== 'ui') return [];
  const names = new Set(namedDesignTools(text).map(t=>t.name));
  const invoke = terms => terms.some(t=>containsTerm(text,t));
  const newPage = invoke(['새 화면','새 홈페이지','새 웹사이트','새 웹페이지','새 페이지','별도 페이지','독립 페이지','독립 프로젝트','신규 페이지','새로운 페이지','디자인 초안','시안','디자인 설계','ui 디자인','웹 디자인','랜딩페이지']);
  const gfield = /지필드|gfield|lete[ -]?on|황소|필즈|로드맵|보딩\s*스쿨|사이언스\s*랩|geometry[ -]?plus|hs[ -]?report/u.test(text);
  const existing = invoke(['기존 화면','기존 페이지','기존 사이트','기존 웹사이트','기존 ui','리디자인','다시 디자인','재디자인','점검만','검사만']);
  const separate = invoke(['별도 페이지','독립 페이지','독립 프로젝트','지필드와 무관','별도 웹사이트','별도 사이트']);
  // Existing GFIELD/lete-on design is never themed by default. A separate new page
  // needs an explicit creative request; a tool-name-only request is audit-only.
  const creativeDesign = newPage && !existing && (!gfield || separate);
  if (newPage || (gfield && invoke(['디자인 검수','디자인 점검','화면 검수','화면 개선']) && !names.has('Impeccable'))) names.add('Hallmark');
  if (invoke(['ui 부품','화면 부품','컴포넌트','ui 컴포넌트','21st','21st.dev'])) names.add('21st');
  if (invoke(['react','리액트']) && invoke(['표','검색','필터','입력','관리 화면','대시보드'])) names.add('Astryx');
  if (invoke(['선형 그래픽','선 그림','장식 모션','isometric','아이소메트릭'])) names.add('Hairline');
  if (!names.has('Impeccable') && ((names.has('Hallmark') && creativeDesign) || invoke(['ai 티','ai 느낌','디자인 검수','디자인 다듬','화면 개선','리디자인','화면 재설계']))) names.add('Unslop');
  // Respect explicit exclusions rather than reintroduce a tool by automatic inference.
  return atlasDesignTools.filter(t=>names.has(t.name) && !t.aliases.some(a=>containsTerm(text,a,true)&&!containsTerm(text,a))).map(t=>t.name==='Hallmark'
    ? creativeDesign ? {...t,phase:'설계',mode:'creative-design'} : {...t,phase:'디자인 검사',mode:'audit-only',use:'Hallmark sloplint로 현재 화면의 대비·표시·사용성을 검사하고 문제 위치만 보고합니다. 테마·레이아웃 변경은 하지 않습니다.'}
    : t);
}

// The six original workflows supply their own skills, steps and checks.
const pipelineRules = {
  sources: ['인수인계', '판본 비교', '원본 찾', '원본을 찾', '자료 찾', '자료를 찾', '출처 찾', 'handoff'],
  lesson: ['수업 설계', '수업 계획', '수업안', '커리큘럼', '교육 과정', '수업 준비', '수업 활동', '지도안', '수업을 설계', '복습 계획'],
  paper: ['문항', '문제은행', '시험지', '교재', '모의고사', '학습지', '각호', '각 표시', '오답노트', '정답지', '유사문제', '문제지'],
  data: ['데이터 분석', '통계', '성적 분석', '정답률', '성취도 분석', '출석률', '대시보드', '집계', 'kpi'],
  media: ['강의 영상', '음성', '녹음', '자막', '영상', '일러스트', '이미지 생성', '캐릭터', 'tts'],
  game: ['게임', '가상 실험', '3d', '시뮬레이션', '인터랙티브'],
  ui: ['화면', '버튼', '모바일', '접근성', '레이아웃', '웹사이트', '웹페이지', '홈페이지', '사이트 디자인', '새 화면', '새 페이지', '별도 페이지', '독립 페이지', '디자인 시안', '디자인 초안', '웹 디자인', '디자인 검수', '랜딩페이지', 'ui', 'ux'],
  engineering: ['버그', '코드 수정', '코드 리뷰', '회귀검사', '회귀 테스트', '빌드 오류', '배포 실패', '디버깅', '테스트 실패', '오류 수정', '오류를 수정', '파이프라인', '파이프 라인', 'ci 실패'],
  offer: ['모집', '소개글', '홍보', '수강료', '가격표', '신청 안내', '수업 상품'],
  notice: ['안내문', '학부모 안내', '학부모 문자', '가정통신문', '공지문', '학부모에게', '학부모께'],
  documents: ['보고서', '문서', '슬라이드', '발표 자료', '발표자료', '회의록', '기획서', 'ppt']
};
const pipelineExtra = [
  {id:'notice', title:'학부모 안내문 작성', skills:['copywriting','ux-writing'],
   steps:['전할 사실과 대상 학년·반을 확인','학부모가 알아야 할 변경 사항과 필요한 행동을 짧게 작성'],
   checks:['일정·대상·준비물을 원자료와 대조','학부모가 읽고 언제 무엇을 해야 하는지 확인']},
  {id:'data', title:'자료 집계·분석', skills:['analyze-data-quality','validate-data','visualize-data'],
   steps:['자료의 기간·단위·비교 대상을 정하고 누락과 중복을 확인','원자료에서 지표를 계산하고 결과를 표나 그래프로 정리'],
   checks:['분모·제외 기준을 확인하고 표본을 손으로 다시 계산']},
  {id:'media', title:'이미지·영상·음성 제작', skills:['source-to-memory'],
   steps:['원본과 대본 또는 장면 구성을 확인','요청한 형식으로 자료를 제작하고 처음부터 끝까지 확인'],
   checks:['원본과 결과물의 내용·순서·재생 또는 표시 상태를 대조']},
  {id:'game', title:'게임·가상실험 제작', skills:['test-playable-web-games','iterate-until-verified'],
   steps:['조작 방법과 학생이 관찰할 결과를 정하고 한 장면을 구현','입력·상태 변화·재시작을 실제 기기에서 재현'],
   checks:['시작부터 종료까지 직접 조작하고 초기 상태로 복귀하는지 확인']},
  {id:'engineering', title:'코드 수정·회귀 검수', skills:['review-agent','iterate-until-verified'],
   steps:['발생 조건과 기대 동작을 정리하고 기존 오류를 확인','관련 코드에 최소 변경을 적용한 뒤 같은 조건으로 다시 검사'],
   checks:['원래 실패 사례와 기존 정상 흐름의 검사 결과를 함께 기록']}
];
const pipelineFocus = [
  {id:'paper', words:['각호','각 표시','각도 표시','직각 표시','gfield-angle-marks'], skill:'gfield-angle-marks',
   step:'각호의 중심과 양 끝점을 원본 그림의 꼭짓점·두 변에 맞춰 그리기', check:'각호의 방향과 각도 숫자가 변에 겹치지 않는지 확인'},
  {id:'paper', words:['도형','겨냥도','전개도'], skill:'gfield-geometry-layout-validator', check:'원본과 출력본의 선·꼭짓점·라벨 위치를 대조'},
  {id:'paper', words:['문제은행','유사문제','유사문항'], skill:'gfield-question-bank-build', check:'원문과 변형 문항의 정답을 각각 독립 검산'},
  {id:'media', words:['이미지','일러스트','캐릭터'], skill:'imagegen'},
  {id:'media', words:['음성','녹음','내레이션','나레이션','tts'], skill:'elevenlabs-tts', check:'대본과 음성의 발음·누락을 대조'},
  {id:'media', words:['판서','독쌤'], skill:'docssam-board-presenter'},
  {id:'game', words:['3d','threejs'], skill:'threejs'}
];
function printChecks(text, id) {
  if (id !== 'paper' || !containsTerm(text, 'a4')) return [];
  const perPage = text.match(/(?:한\s*(?:쪽|페이지|장)|1\s*(?:쪽|페이지|장|p))\s*(?:에|당)?\s*(\d{1,2})\s*(?:문항|문제)/iu);
  return [perPage ? 'A4 출력본에서 한 쪽에 '+perPage[1]+'문항씩 배치되는지 확인' : 'A4 출력본의 여백과 페이지 나눔 확인'];
}
const pipelineTypes = () => [...ATLAS_CURRENT.tasks, ...pipelineExtra];
const uniqueItems = items => [...new Set(items)];
function containsTerm(text, term, includeExcluded=false) {
  const words = term.toLowerCase().split(/\s+/);
  const pattern = words.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s*');
  const start = /^[a-z0-9]/.test(term) ? '(?<![a-z0-9_-])' : '';
  const end = /[a-z0-9]$/.test(term) ? '(?![a-z0-9_-])' : '';
  const excluded = /^(?:[은는이가을를도만]\s*)?\s*(?:(?:제작|작성|생성|작업|출력)(?:은|는|을|를)?\s*)?(?:말고|빼고|제외|없이|아닌|아니라|필요\s*없|하지\s*(?:마|말|않))/u;
  for (const match of text.matchAll(new RegExp(start + pattern + end, 'gu'))) {
    if (includeExcluded || !excluded.test(text.slice(match.index + match[0].length))) return true;
  }
  return false;
}
function judgeRequest(request, catalog) {
  const text = request.normalize('NFKC').toLowerCase();
  const types = pipelineTypes();
  const explicit = uniqueItems(catalog.map(s => s.name)).filter(name => containsTerm(text, name));
  const matches = new Map();
  function record(id, evidence, name) {
    if (!matches.has(id)) matches.set(id, {id, reasons:[], skills:[]});
    const match = matches.get(id);
    if (!match.reasons.includes(evidence)) match.reasons.push(evidence);
    if (name && !match.skills.includes(name)) match.skills.push(name);
  }
  for (const [id, terms] of Object.entries(pipelineRules)) {
    for (const term of terms) if (containsTerm(text, term)) record(id, term);
  }
  const byCategory = {web:'ui',learning:'lesson',content:'media',language:'media',games:'game',documents:'documents',system:'engineering'};
  for (const tool of namedDesignTools(text)) record('ui', tool.name);
  for (const name of explicit) {
    const focus = pipelineFocus.find(f => f.skill === name);
    const owners = types.filter(t => t.skills.includes(name));
    const type = owners.find(t => matches.has(t.id)) || owners[0];
    const id = focus?.id || type?.id || byCategory[catalog.find(s => s.name === name).category];
    if (id) record(id, name, name);
  }
  return [...matches.values()].sort((a,b) => b.reasons.length - a.reasons.length);
}
function buildPipeline(request, selected, matches) {
  const text = request.normalize('NFKC').toLowerCase();
  // Keep source review before production and reports after their inputs are ready.
  return Object.keys(pipelineRules).filter(id => selected.includes(id)).map(id => {
    const task = pipelineTypes().find(t => t.id === id);
    const focus = pipelineFocus.filter(f => f.id === id && f.words.some(w => containsTerm(text,w)));
    const externalTools = designToolsFor(text,id);
    const designSteps = externalTools.map(t=>t.phase+' · '+t.name+': '+t.use);
    const auditOnly = externalTools.length===1 && externalTools[0].mode==='audit-only' ||
      id==='ui' && designSteps.length && ['검사만','점검만','보고만','고치지 마','수정하지 마'].some(t=>containsTerm(text,t,true));
    const steps = id==='ui' && designSteps.length
      ? auditOnly ? [...task.steps.slice(0,-1), ...designSteps.map(s=>s.includes('구현합니다')?s.replace('구현합니다','적합성만 확인합니다'):s), '승인된 별도 변경 요청 전에는 기존 파일을 수정하지 않습니다.']
        : [...task.steps.slice(0,-1), ...designSteps.filter((_,i)=>!['Unslop','Impeccable'].includes(externalTools[i].name)&&externalTools[i].mode!=='audit-only'), task.steps.at(-1), ...designSteps.filter((_,i)=>['Unslop','Impeccable'].includes(externalTools[i].name)||externalTools[i].mode==='audit-only')]
      : task.steps;
    return {...task, externalTools,
      skills:uniqueItems([...focus.map(f => f.skill), ...(matches.find(m => m.id === id)?.skills || []), ...task.skills]),
      steps:uniqueItems([...steps, ...focus.flatMap(f => f.step ? [f.step] : [])]),
      checks:uniqueItems([...task.checks, ...printChecks(text, id), ...focus.flatMap(f => f.check ? [f.check] : []), ...externalTools.map(t=>t.limit), ...(externalTools.length?['원본·학습 조건·정답·채점·학생 기록·기존 브랜드를 보존하고, 인쇄 화면은 A4 실제 출력에서 확인']:[])])
    };
  });
}

function initPipeline() {
  const form = $('#intake-form'), input = $('#intake-request'), result = $('#intake-result');
  const key = 'atlas-pipeline-tab-v1';
  let state = {request:'', selected:[], checked:[]}, matches = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (saved && typeof saved.request === 'string' && saved.request.length <= input.maxLength &&
        Array.isArray(saved.selected) && Array.isArray(saved.checked)) {
      state = saved;
      input.value = state.request;
      matches = judgeRequest(state.request, DATA.skills);
    }
  } catch {}
  function save() { try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {} }
  function render() {
    result.hidden = !state.request;
    if (result.hidden) { result.replaceChildren(); return; }
    const plan = buildPipeline(state.request, state.selected, matches);
    const types = pipelineTypes();
    const choices = (ids) => ids.map(id => {
      const task = types.find(t => t.id === id);
      const evidence = matches.find(m => m.id === id);
      return `<label><input type="checkbox" data-route="${id}" ${state.selected.includes(id)?'checked':''}><span><strong>${esc(task.title)}</strong>${evidence ? '<small>입력에서 찾은 표현 · '+esc(evidence.reasons.join(', '))+'</small>' : ''}</span></label>`;
    }).join('');
    const matched = matches.map(m => m.id);
    const others = types.map(t => t.id).filter(id => !matched.includes(id));
    const checkIds = plan.flatMap(t => t.checks.map((_,i) => t.id+'-'+i));
    const done = checkIds.filter(id => state.checked.includes(id)).length;
    const status = !plan.length ? '작업 유형 확인 필요' : done === checkIds.length ? '검수 확인 완료' : done ? '검수 중' : '작업 계획 준비됨';
    const skills = uniqueItems(plan.flatMap(t => t.skills));
    const skillButtons = skills.map(name => {
      const s = skillMatch(name);
      return s ? `<button type="button" class="atlas-secondary" data-skill="${esc(s.id)}">${esc(name)}</button>` : esc(name);
    }).join(' ');
    const tools = uniqueItems(plan.flatMap(t=>t.externalTools.map(tool=>tool.name))).map(name=>atlasDesignTools.find(tool=>tool.name===name));
    const externalCards = tools.length ? `<h3>외부 디자인 도구 (필요할 때만 적용)</h3><p>${externalDesignStatus}</p><ul>${tools.map(t=>`<li><a href="${esc(t.source)}" target="_blank" rel="noopener noreferrer">${esc(t.name)}</a> · ${esc(t.kind)} · ${esc(t.use)}<small>${esc(t.deviceStatus)}</small></li>`).join('')}</ul>` : '';
    const progress = `<p class="intake-progress" role="status">${status}${plan.length?' · 검수 '+done+'/'+checkIds.length:''}</p>`;
    result.innerHTML = `<h2 tabindex="-1" id="intake-result-title">작업 판단 결과</h2><p class="intake-request-text"></p>
      <fieldset><legend>${matched.length?'추천 작업 유형':'어떤 결과물이 필요한가요?'}</legend>
      ${matched.length ? choices(matched) : '<p>입력에서 작업 유형을 특정하기 어렵습니다. 결과물이나 수정할 부분을 덧붙이거나 아래에서 유형을 선택하세요.</p>'}
      ${matched.length ? '<details'+(others.some(id=>state.selected.includes(id))?' open':'')+'><summary>다른 유형 선택</summary>'+choices(others)+'</details>' : choices(others)}</fieldset>
      ${progress}${plan.length ? `<h3>필요한 스킬</h3><div class="intake-skills">${skillButtons}</div>${externalCards}<h3>실행 순서</h3><ol class="intake-stages">${plan.map(t=>'<li><strong>'+esc(t.title)+'</strong><ul>'+t.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></li>').join('')}</ol>
      <h3>검수 항목</h3><div class="intake-checks">${plan.map(t=>t.checks.map((s,i)=>`<label><input type="checkbox" data-intake-check="${t.id}-${i}" ${state.checked.includes(t.id+'-'+i)?'checked':''}><span>${esc(s)}</span></label>`).join('')).join('')}</div>
      <button class="atlas-secondary" type="button" id="intake-export">작업 지시문 저장</button>` : ''}`;
    result.querySelector('.intake-request-text').textContent = state.request;
    bindSkillButtons(result);
    result.querySelector('#intake-export')?.addEventListener('click', () => {
      const lines = plan.flatMap(t => [t.title, '필요한 스킬 · '+t.skills.join(', '), ...(t.externalTools.length?['외부 도구 (기기별 확인) · '+t.externalTools.map(x=>x.name+' ('+x.kind+', '+x.deviceStatus+')').join(', ')]:[]), ...t.steps.map((s,i)=>(i+1)+'. '+s), ...t.checks.map((s,i)=>(state.checked.includes(t.id+'-'+i)?'[x] ':'[ ] ')+s), '']);
      saveText('스킬지도-작업지시문.txt', ['작업 요청',state.request,'',...lines].join('\n'));
    });
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const request = input.value.trim();
    if (!request) { input.setCustomValidity('판단할 작업을 입력해 주세요.'); input.reportValidity(); return; }
    if (request !== state.request) {
      matches = judgeRequest(request, DATA.skills);
      state = {request, selected:matches.map(m=>m.id), checked:[]};
    }
    save(); render(); $('#intake-result-title').focus();
  });
  input.addEventListener('input', () => {
    input.setCustomValidity('');
    result.hidden = input.value.trim() !== state.request || !state.request;
  });
  result.addEventListener('change', e => {
    const control = e.target;
    const route = control.dataset.route, check = control.dataset.intakeCheck;
    if (!route && !check) return;
    const list = route ? 'selected' : 'checked';
    const id = route || check;
    state[list] = state[list].filter(x => x !== id);
    if (control.checked) state[list].push(id);
    if (route && !control.checked) state.checked = state.checked.filter(x => !x.startsWith(route+'-'));
    save(); render();
    const selector = route ? '[data-route="'+id+'"]' : '[data-intake-check="'+id+'"]';
    const next = result.querySelector(selector);
    if (next.closest('details')) next.closest('details').open = true;
    next.focus({preventScroll:true});
  });
  render();
}

// The GitHub command and browser use the same routing and plan builder.
globalThis.ATLAS_PIPELINE = {judgeRequest, buildPipeline, designTools:atlasDesignTools, externalDesignStatus};
