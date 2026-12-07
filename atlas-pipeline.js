'use strict';

// The six original workflows supply their own skills, steps and checks.
const angleMarkTerms = ['각호', '각 표시', '각도 표시', '직각 표시'];
const pipelineRules = {
  sources: ['인수인계', '판본 비교', '원본 찾', '원본을 찾', '자료 찾', '자료를 찾', '출처 찾', 'handoff'],
  lesson: ['수업 설계', '수업 계획', '수업안', '커리큘럼', '교육 과정', '수업 준비', '수업 활동', '지도안', '수업을 설계', '복습 계획'],
  paper: ['문항', '문제은행', '시험지', '교재', '모의고사', '학습지', ...angleMarkTerms, '오답노트', '정답지', '유사문제', '문제지'],
  data: ['데이터 분석', '통계', '성적 분석', '정답률', '성취도 분석', '출석률', '대시보드', '집계', 'kpi'],
  media: ['강의 영상', '음성', '녹음', '자막', '영상', '일러스트', '이미지 생성', '캐릭터', 'tts'],
  game: ['게임', '가상 실험', '3d', '시뮬레이션', '인터랙티브'],
  ui: ['화면', '버튼', '모바일', '접근성', '레이아웃', '웹사이트', '웹페이지', '홈페이지', '사이트 디자인', 'ui', 'ux'],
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
  {id:'paper', words:[...angleMarkTerms, 'gfield-angle-marks'], skill:'gfield-angle-marks',
   step:'각호의 중심과 양 끝점을 원본 그림의 꼭짓점·두 변에 맞춰 그리기', check:'각호의 방향과 각도 숫자가 변에 겹치지 않는지 확인'},
  {id:'paper', words:['도형','겨냥도','전개도'], skill:'gfield-geometry-layout-validator', check:'원본과 출력본의 선·꼭짓점·라벨 위치를 대조'},
  {id:'paper', words:['문제은행','유사문제','유사문항'], skill:'gfield-question-bank-build', check:'원문과 변형 문항의 정답을 각각 독립 검산'},
  {id:'media', words:['이미지','일러스트','캐릭터'], skill:'imagegen'},
  {id:'media', words:['음성','녹음','내레이션','나레이션','tts'], skill:'elevenlabs-tts', check:'대본과 음성의 발음·누락을 대조'},
  {id:'media', words:['판서','독쌤'], skill:'docssam-board-presenter'},
  {id:'game', words:['3d','threejs'], skill:'threejs'}
];
// A bare count elsewhere in the request can be a total, an exercise number or an example.
const explicitPageCount = /(?:한\s*(?:쪽|페이지|장)|(?<![\d.])1\s*(?:쪽|페이지|장|p)|(?:페이지|쪽|장)\s*당)\s*(?:에|당|마다)?\s*([1-9]\d?)\s*(?:문항|문제)/giu;
const excludedLayout = /^\s*(?:씩|으로|로)?\s*(?:은|는|이|을|를)?\s*(?:(?:배치|출력|인쇄)(?:을|를)?\s*)?(?:말고|아니라|아닌|제외|빼고|금지|하지\s*(?:마|말|않))/u;
const shortPageCount = /(?<![\w-])a4\s*(?:에|용지에?)?\s*[/·:]?\s*([1-9]\d?)\s*(?:문항|문제)(?=\s*(?:씩|으로|로|(?:을|를)?\s*(?:배치|출력|인쇄)|[.,;!?)]|$))/giu;
function pageCounts(text, pattern) {
  const counts = new Set();
  for (const match of text.matchAll(pattern)) {
    const after = text.slice(match.index + match[0].length);
    if (!excludedLayout.test(after)) {
      counts.add(Number(match[1]));
    }
  }
  return [...counts];
}
function getPrintLayout(text) {
  if (!containsTerm(text, 'a4')) return undefined;
  const explicit = pageCounts(text, explicitPageCount);
  const counts = explicit.length ? explicit : pageCounts(text, shortPageCount);
  return {paperSize:'A4', itemsPerPage:counts.length === 1 ? counts[0] : null,
    ...(counts.length > 1 ? {candidateCounts:counts} : {})};
}
function layoutCheck(layout) {
  if (layout.candidateCounts) return 'A4 출력본의 페이지당 문항 수를 원래 요청과 대조하여 확인';
  if (layout.itemsPerPage) return 'A4 출력본에서 한 쪽에 '+layout.itemsPerPage+'문항씩 배치되는지 확인';
  return 'A4 출력본의 여백과 페이지 나눔 확인';
}

// Retain the user's wording, including conditions, exceptions and prohibitions.
// Keep a compound sentence together when splitting it would lose a qualifier.
function extractConstraints(request) {
  function isRequirement(clause) {
    const text = clause.normalize('NFKC').replace(/\s+/gu,'');
    const preservation = /(?:원문|원본|학생(?:의|별)?(?:학습|풀이|성적|답안)?기록)/u.test(text) &&
      /보존|보전|보호|유지|그대로|건드리지|손대지|(?:훼손|변경|삭제)금지|(?:바꾸|변경하|수정하|삭제하|초기화하)지/u.test(text);
    const verification = /독립(?:적으로|적|된)?(?:다시)?검산|독립(?:적으로)?계산|(?:별도(?:로)?|따로|다른방법으로)(?:다시)?검산/u.test(text);
    const release = /병합|배포|머지/u.test(text) &&
      /승인|허락|금지|보류|제외|없이|하지(?:마|말|않)|하지는(?:마|말)|하지못|안(?:함|돼)|하면안/u.test(text);
    return preservation || verification || release;
  }
  const result = [];
  for (const sentence of request.split(/(?<=[.!?。！？])\s+/u)) {
    if (!isRequirement(sentence)) continue;
    const parts = sentence.split(/[,，;；\n]+/u).map(part => part.trim()).filter(Boolean);
    const independent = parts.every(isRequirement) && !/승인|허락|단,|경우|한해|제외하고/u.test(parts.slice(0,-1).join(' '));
    result.push(...(independent ? parts : [sentence.trim()]));
  }
  return uniqueItems(result);
}
const pipelineTypes = () => [...ATLAS_CURRENT.tasks, ...pipelineExtra];
const uniqueItems = items => [...new Set(items)];
function containsTerm(text, term) {
  const words = term.toLowerCase().split(/\s+/);
  const pattern = words.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s*');
  const start = /^[a-z0-9]/.test(term) ? '(?<![a-z0-9_-])' : '';
  const end = /[a-z0-9]$/.test(term) ? '(?![a-z0-9_-])' : '';
  const excluded = /^(?:[은는이가을를도만]\s*)?\s*(?:(?:제작|작성|생성|작업|출력)(?:은|는|을|를)?\s*)?(?:말고|빼고|제외|없이|아닌|아니라|필요\s*없|하지\s*(?:마|말|않))/u;
  for (const match of text.matchAll(new RegExp(start + pattern + end, 'gu'))) {
    if (!excluded.test(text.slice(match.index + match[0].length))) return true;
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
    const printLayout = id === 'paper' ? getPrintLayout(text) : undefined;
    return {...task, ...(printLayout ? {printLayout} : {}),
      skills:uniqueItems([...focus.map(f => f.skill), ...(matches.find(m => m.id === id)?.skills || []), ...task.skills]),
      steps:uniqueItems([...task.steps, ...focus.flatMap(f => f.step ? [f.step] : [])]),
      checks:uniqueItems([...task.checks, ...(printLayout ? [layoutCheck(printLayout)] : []), ...focus.flatMap(f => f.check ? [f.check] : [])])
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
      if (!saved.layoutRuleVersion) {
        // v1 stored checks by position. A tick on the generic margins check
        // cannot certify a newly recognized per-page count at that same position.
        const text = state.request.normalize('NFKC').toLowerCase();
        const current = getPrintLayout(text);
        if (current) {
          const previous = text.match(/(?:한\s*(?:쪽|페이지|장)|1\s*(?:쪽|페이지|장|p))\s*(?:에|당)?\s*(\d{1,2})\s*(?:문항|문제)/iu);
          const oldLabel = previous ? 'A4 출력본에서 한 쪽에 '+previous[1]+'문항씩 배치되는지 확인' : 'A4 출력본의 여백과 페이지 나눔 확인';
          if (layoutCheck(current) !== oldLabel) {
            const layoutId = 'paper-'+ATLAS_CURRENT.tasks.find(t => t.id === 'paper').checks.length;
            state.checked = state.checked.filter(id => id !== layoutId);
          }
        }
      }
      input.value = state.request;
      matches = judgeRequest(state.request, DATA.skills);
    }
  } catch {}
  function save() { try { sessionStorage.setItem(key, JSON.stringify({...state, layoutRuleVersion:2})); } catch {} }
  function render() {
    result.hidden = !state.request;
    if (result.hidden) { result.replaceChildren(); return; }
    const plan = buildPipeline(state.request, state.selected, matches);
    const constraints = extractConstraints(state.request);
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
    const progress = `<p class="intake-progress" role="status">${status}${plan.length?' · 검수 '+done+'/'+checkIds.length:''}</p>`;
    result.innerHTML = `<h2 tabindex="-1" id="intake-result-title">작업 판단 결과</h2><p class="intake-request-text"></p>
      <fieldset><legend>${matched.length?'추천 작업 유형':'어떤 결과물이 필요한가요?'}</legend>
      ${matched.length ? choices(matched) : '<p>입력에서 작업 유형을 특정하기 어렵습니다. 결과물이나 수정할 부분을 덧붙이거나 아래에서 유형을 선택하세요.</p>'}
      ${matched.length ? '<details'+(others.some(id=>state.selected.includes(id))?' open':'')+'><summary>다른 유형 선택</summary>'+choices(others)+'</details>' : choices(others)}</fieldset>
      ${constraints.length ? '<section class="intake-constraints"><h3>요청 조건</h3><ul>'+constraints.map(c => '<li>'+esc(c)+'</li>').join('')+'</ul></section>' : ''}
      ${progress}${plan.length ? `<h3>필요한 스킬</h3><div class="intake-skills">${skillButtons}</div><h3>실행 순서</h3><ol class="intake-stages">${plan.map(t=>'<li><strong>'+esc(t.title)+'</strong><ul>'+t.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></li>').join('')}</ol>
      <h3>검수 항목</h3><div class="intake-checks">${plan.map(t=>t.checks.map((s,i)=>`<label><input type="checkbox" data-intake-check="${t.id}-${i}" ${state.checked.includes(t.id+'-'+i)?'checked':''}><span>${esc(s)}</span></label>`).join('')).join('')}</div>
      <button class="atlas-secondary" type="button" id="intake-export">작업 지시문 저장</button>` : ''}`;
    result.querySelector('.intake-request-text').textContent = state.request;
    bindSkillButtons(result);
    result.querySelector('#intake-export')?.addEventListener('click', () => {
      const lines = plan.flatMap(t => [t.title, '필요한 스킬 · '+t.skills.join(', '), ...t.steps.map((s,i)=>(i+1)+'. '+s), ...t.checks.map((s,i)=>(state.checked.includes(t.id+'-'+i)?'[x] ':'[ ] ')+s), '']);
      saveText('스킬지도-작업지시문.txt', ['작업 요청',state.request,'',...(constraints.length ? ['요청 조건',...constraints,''] : []),...lines].join('\n'));
    });
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const request = input.value;
    if (!request.trim()) { input.setCustomValidity('판단할 작업을 입력해 주세요.'); input.reportValidity(); return; }
    if (request !== state.request || !state.selected.length) {
      matches = judgeRequest(request, DATA.skills);
      state = {request, selected:matches.map(m=>m.id), checked:[]};
    }
    save(); render(); $('#intake-result-title').focus();
  });
  input.addEventListener('input', () => {
    input.setCustomValidity('');
    result.hidden = input.value !== state.request || !state.request;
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
globalThis.ATLAS_PIPELINE = {judgeRequest, buildPipeline, extractConstraints};
