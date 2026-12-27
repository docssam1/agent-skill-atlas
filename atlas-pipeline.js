'use strict';

// The six original workflows supply their own skills, steps and checks.
const pipelineRules = {
  sources: ['스킬지도', '스킬 지도', '스킬 감별', '스킬 업데이트', '기존 스킬', '인수인계', '판본 비교', '원본 찾', '원본을 찾', '자료 찾', '자료를 찾', '출처 찾', 'handoff'],
  lesson: ['수업 설계', '수업 계획', '수업안', '커리큘럼', '교육 과정', '수업 준비', '수업 활동', '지도안', '수업을 설계', '복습 계획'],
  paper: ['문항', '문제은행', '시험지', '교재', '모의고사', '학습지', '각호', '각 표시', '각도 표시', '직각 표시', '풀이 pdf', '오답노트', '정답지', '유사문제', '문제지'],
  data: ['데이터 분석', '통계', '성적 분석', '정답률', '성취도 분석', '출석률', '대시보드', '집계', 'kpi'],
  media: ['실사 아바타', '실사 영상', '실사로 영상', '실사 판서', '실사 강의', 'talkinghead-mac', '말하는 사진', '립싱크', 'ltx', '독쌤 아바타', '강의 영상', '판서', '손글씨', '손필기', '음성', '녹음', '자막', '영상', '일러스트', '이미지 생성', '캐릭터', 'tts'],
  game: ['게임', '가상 실험', '3d', '시뮬레이션', '인터랙티브'],
  ui: ['화면', '버튼', '모바일', '접근성', '레이아웃', '웹사이트', '웹페이지', '홈페이지', '사이트 디자인', '디자인 수정', 'ui', 'ux'],
  audit: ['읽기 전용', '읽기전용', '검수만', '검토만', '수정 없이', '변경 없이', '변경하지 말', '코드 리뷰', '감사'],
  engineering: ['버그', '코드 수정', '회귀검사', '회귀 테스트', '빌드 오류', '배포 실패', '디버깅', '테스트 실패', '오류 수정', '오류를 수정', '파이프라인', '파이프 라인', 'ci 실패'],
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
  {id:'audit', title:'읽기 전용 검토·근거 확인', skills:['review-agent','gfield-skill-curator'],
   steps:['현재 원본과 변경 범위를 읽고 실제 근거·재현 조건 확인', '수정이 별도로 승인되지 않았다면 파일·학생 기록·원격 브랜치·배포를 변경하지 않고 결과와 수정안을 정리'],
   checks:['실제 조사 범위와 미확인 사항, 재현·검사 결과 구분', '검사 완료를 파일 반영이나 배포 완료로 표시하지 않기']},
  {id:'engineering', title:'코드 수정·회귀 검수', skills:['iterate-until-verified'],
   steps:['발생 조건과 기대 동작을 정리하고 기존 오류를 확인','관련 코드에 최소 변경을 적용한 뒤 같은 조건으로 다시 검사'],
   checks:['원래 실패 사례와 기존 정상 흐름의 검사 결과를 함께 기록']}
];
const pipelineFocus = [
  {id:'paper', words:['각호','각 표시','각도 표시','직각 표시','gfield-angle-marks'], skill:'gfield-angle-marks',
   step:'각호의 중심과 양 끝점을 원본 그림의 꼭짓점·두 변에 맞춰 그리기', check:'각호의 방향과 각도 숫자가 변에 겹치지 않는지 확인'},
  {id:'paper', words:['도형','겨냥도','전개도'], skill:'gfield-geometry-layout-validator', check:'원본과 출력본의 선·꼭짓점·라벨 위치를 대조'},
  {id:'paper', words:['문제은행','유사문제','유사문항'], skill:'gfield-question-bank-build', check:'원문과 변형 문항의 정답을 각각 독립 검산'},
  {id:'media', words:['실사 아바타','실사 영상','실사로 영상','실사 판서','실사 강의','말하는 사진','립싱크','ltx','독쌤 아바타','gfield-real-avatar-video','talkinghead-mac'], skill:'gfield-real-avatar-video',
   step:'승인된 원본 사진과 원음(또는 승인된 로컬 OmniVoice)을 사용하고 모델·캐시·렌더는 외장 SSD에 둔다. 기존 승인 영상 보존, 얼굴 덧씌우기·강한 다중 참조 제외.', check:'음성 대본·해시, 시작/중간/끝의 얼굴·손·입·옷·배경·가짜 자막 확인. 직접 재생 후 승인; 원본과 비공개 자료 보존.'},
  {id:'media', words:['이미지','일러스트','캐릭터'], skill:'imagegen'},
  {id:'media', words:['elevenlabs'], skill:'elevenlabs-tts', check:'명시적으로 선택한 외부 음성 서비스의 계정·과금·전송 범위 확인, 대본과 음성 발음 대조'},
  {id:'media', words:['판서','손글씨','손필기'], skill:'gfield-lecture-board', check:'원문 지문과 실제 SVG 위에 단계별 손글씨·밑줄·풀이를 누적하고 음성 cue 및 오른쪽 상세 풀이와 검산 확인'},
  {id:'media', words:['2d 캐릭터 판서','캐릭터 발표자','docssam-board-presenter'], skill:'docssam-board-presenter'},
  {id:'media', words:['대본','어색한 표현','ai 말투'], skill:'korean-humanizer'},
  {id:'paper', words:['과학 문제은행','과학 문항','과학 시험지'], skill:'gfield-science-question-bank'},
  {id:'paper', words:['골든벨 그림'], skill:'golden-bell-figure-style'},
  {id:'media', words:['기하 작도','기하 논증','그림으로 따져 보기'], skill:'geometry-construction-proof'},
  {id:'game', words:['사이언스 랩 3d','science-lab 3d','3d 실험실'], skill:'science-lab-3d'},
  {id:'ui', words:['새 화면','새 홈페이지','신규 화면','신규 웹사이트','hallmark'], skill:'hallmark'},
  {id:'ui', words:['ai 느낌','ai 티','촌스럽','기존 화면 다듬','unslop'], skill:'unslop'},
  {id:'ui', words:['astryx','아스트릭스'], skill:'astryx'},
  {id:'ui', words:['21st'], skill:'21st'},
  {id:'game', words:['3d','threejs'], skill:'threejs'}
];
function printChecks(text, id) {
  if (id !== 'paper' || !containsTerm(text, 'a4')) return [];
  const perPage = text.match(/(?:한\s*(?:쪽|페이지|장)|1\s*(?:쪽|페이지|장|p)|쪽|페이지|장)\s*(?:에|당)?\s*(\d{1,2})\s*(?:문항|문제)/iu);
  return [perPage ? 'A4 출력본에서 한 쪽에 '+perPage[1]+'문항씩 배치되는지 확인' : 'A4 출력본의 여백과 페이지 나눔 확인'];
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
function separateCopyRequest(text) {
  const copy = ['별도 복사본','별도의 복사본','별도 사본','별도의 사본','새 복사본','새 사본','새 파일','새 교재','새 pdf','별도 pdf','별도 파일','복사본으로','사본으로'].some(w=>containsTerm(text,w));
  return copy && ['만들','제작','생성','작성','저장','출력','편집해','편집하','수정해','수정하','복사해','복사하'].some(w=>containsTerm(text,w));
}
function isReadOnlyRequest(text) {
  // "검수만" or an explicit read-only request remains read-only; a prohibition
  // on altering the original is not a ban on producing an expressly requested copy.
  if (['읽기 전용','읽기전용','검수만','검토만','파일 쓰기 금지','일체 쓰기 금지','모든 파일 수정 금지'].some(w=>containsTerm(text,w))) return true;
  const noEdit = ['수정 금지','변경 금지','수정 없이','변경 없이','변경하지 말','수정하지 말','수정하지 마','변경하지 마','원본 건드리지 말','원본 건드리지 마'].some(w=>containsTerm(text,w));
  if(noEdit) return !separateCopyRequest(text);
  const mutation=['수정','고쳐','변경','구현','반영','업그레이드','업데이트','정리','제작','만들','생성','개선','설치','출력','배포','병합','추가','삭제','보완'].some(w=>containsTerm(text,w));
  return !mutation && ['확인','살펴봐','살펴보','검수','검토','비교','점검','코드 리뷰','감사'].some(w=>containsTerm(text,w));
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
  // Specific focus phrases can establish a route even without a generic noun.
  for (const f of pipelineFocus) {
    for (const word of f.words) if (containsTerm(text,word) && (matches.has(f.id) || ['gfield-angle-marks','gfield-lecture-board','gfield-science-question-bank','science-lab-3d','geometry-construction-proof','astryx','21st','korean-humanizer','elevenlabs-tts','gfield-real-avatar-video'].includes(f.skill))) record(f.id,word,f.skill);
  }
  for (const name of explicit) {
    const focus = pipelineFocus.find(f => f.skill === name);
    const owners = types.filter(t => t.skills.includes(name));
    const type = owners.find(t => matches.has(t.id)) || owners[0];
    const id = focus?.id || type?.id || byCategory[catalog.find(s => s.name === name).category];
    if (id) record(id, name, name);
  }
  if (isReadOnlyRequest(text) && (matches.size || ['확인','검수','검토','비교','점검','감사'].some(w=>containsTerm(text,w)))) record('audit','읽기 전용 요청');
  if (separateCopyRequest(text) && !matches.size && !isReadOnlyRequest(text)) record('documents','별도 복사본');
  return [...matches.values()].sort((a,b) => b.reasons.length - a.reasons.length);
}
function avatarProductionModes(text) {
  const high = ['고급형','고품질 실사','상체','몸통','손동작','전 구간 실사','전체 실사','ltx 전체'].some(w => containsTerm(text,w));
  const intro = ['도입형','강의형','사라지','사라져','페이드','fade','인사만','처음에만','도입부','판서 중심','대량 제작','모의고사','문제 풀이','시그니처','단평'].some(w => containsTerm(text,w));
  const fast = ['talkinghead-mac','ampixa','빠른 얼굴','빠른 방식'].some(w => containsTerm(text,w));
  const steps = [], checks = [];
  if (high) {
    steps.push('A. 고급형 LTX: 단일 사진+해당 음성으로 4–5초 A2V 샘플부터 검수하고 승인된 표정·손·몸통 기준으로 발화 구간을 제작한다.');
    checks.push('고급형: 얼굴 동일성·립싱크·자연스러운 손과 몸통, 배경 매트와 의상 경계를 실제 재생 검수한다.');
  }
  if (intro) {
    steps.push('B. 도입 후 사라지는 판서 강의: 승인된 짧은 LTX 인사 영상과 동일 음원 재사용 → 1초 부드러운 페이드 아웃 → 원문 위 손글씨·오른쪽 풀이·원음 → 정답·유사문제(필요 시 마무리 얼굴만).');
    checks.push('강의형: 인사 음성 일치, 페이드 중간/끝의 잔상 없음, 원문·검산·판서 cue·정답·다음 문제 링크 일치.');
  }
  if (fast) {
    steps.push('C. 빠른 얼굴 중심 대안: TalkingHead-Mac Full 검증 샘플을 비교한다. 본문에서 얼굴이 사라지는 B형과 구분하고 손·상체 품질을 별도 확인한다.');
  }
  if (!high && !intro && !fast) {
    steps.push('제작 방식을 선택한다: A 고급형 LTX(4–5초 시험), B 승인된 LTX 도입 후 1초 페이드 아웃과 판서 중심 강의. 대량 문항은 B형을 우선한다.');
  }
  return {intro, steps, checks};
}
function buildPipeline(request, selected, matches) {
  const text = request.normalize('NFKC').toLowerCase();
  // Keep source review before production and reports after their inputs are ready.
  return Object.keys(pipelineRules).filter(id => selected.includes(id)).map(id => {
    const task = pipelineTypes().find(t => t.id === id);
    const readOnly = isReadOnlyRequest(text);
    const bankRequest = ['문제은행','문항','시험지','학습지','유사문제'].some(w=>containsTerm(text,w));
    const sciencePaper = id === 'paper' && containsTerm(text,'과학') && bankRequest;
    const mathPaper = id === 'paper' && ['수학','황소','필즈','연산','알지브라','algebra'].some(w=>containsTerm(text,w)) && bankRequest;
    const mixedScienceMath = sciencePaper && mathPaper && (['각각','둘 다','두 개','두 가지','모두','과학과 수학','수학과 과학','과학 문제은행과 수학 문제은행','수학 문제은행과 과학 문제은행'].some(w=>containsTerm(text,w)) || /(?:수학|황소|필즈|연산|과학)\s*(?:문제은행|문항|시험지|학습지)\s*(?:과|와|및|하고)\s*(?:과학|수학|황소|필즈|연산)/u.test(text));
    const scienceOnly = sciencePaper && !mixedScienceMath;
    const copyOnly = !readOnly && separateCopyRequest(text);
    const avatarMode = id === 'media' && pipelineFocus.find(f => f.skill === 'gfield-real-avatar-video').words.some(w => containsTerm(text,w));
    const avatar = avatarMode ? avatarProductionModes(text) : {intro:false,steps:[],checks:[]};
    const audio = id === 'media' && ['음성','녹음','내레이션','나레이션','tts','대본'].some(w=>containsTerm(text,w));
    const focus = pipelineFocus.filter(f => f.id === id && f.words.some(w => containsTerm(text,w)) && (!avatarMode || !['elevenlabs-tts','docssam-board-presenter'].includes(f.skill)) && (!scienceOnly || f.skill!=='gfield-question-bank-build'));
    const names = [...focus.map(f=>f.skill), ...(avatar.intro?['gfield-lecture-board']:[]), ...(sciencePaper?['gfield-science-question-bank']:[]), ...(mixedScienceMath?['gfield-question-bank-build']:[]), ...(matches.find(m=>m.id===id)?.skills||[]), ...task.skills];
    const chosen = uniqueItems(names.filter(name=>!((avatarMode && ['elevenlabs-tts','docssam-board-presenter'].includes(name)) || (scienceOnly && name==='gfield-question-bank-build'))));
    const safeSteps = readOnly ? ['읽기 전용 검토: 원본·현재 구현을 읽고 수정안/차이/재현 근거만 반환. 설치·생성·파일 쓰기·병합·배포는 하지 않는다.'] : [
      ...(copyOnly?['원본 파일·원격 원본·학생 기록은 수정하지 않는다. 승인된 별도 복사본/새 파일에서만 편집·저장·검수한다.']:[]),
      ...(mixedScienceMath?['수학 문제은행과 과학 문제은행을 별개 작업 단위로 분리한다. 수학은 gfield-question-bank-build, 과학은 gfield-science-question-bank를 적용하고 원문·문항·정답·풀이·검산 및 결과 파일을 각각 관리한다.']:[]),
      ...task.steps,...focus.flatMap(f=>f.step?[f.step]:[]),...avatar.steps,
      ...(audio&&!avatarMode&&!containsTerm(text,'elevenlabs')?['사용자가 제공한 원음·녹음 우선. 새 대사가 정말 필요하면 승인된 로컬 OmniVoice 경로와 음성 권한 확인; 외부 API 자동 선택 금지.']:[]),
      ...(id==='ui'?['새 UI는 필요할 때 Hallmark, 기존 AI풍 개선은 Unslop. Astryx는 해당 프로젝트/요청에 맞을 때, 21st 외부 입력·생성은 인증과 비용·전송 범위 확인 후 사용.']:[]),
      ...(id==='paper'?['실제 교재 원본과 시리즈별 디자인·판형·난이도를 먼저 대조. 방탈출은 이야기 도입과 원리·미션·힌트·검산, 미국 수학은 현지 교과 용어·예제/유제/연습/심화 및 과제 워크북.']:[])];
    return {...task,
      skills:chosen,
      steps:uniqueItems(safeSteps),
      checks:uniqueItems(readOnly?['읽은 원본·근거·재현 조건·미확인 사항 표시','변경 사항 없음 및 조사 범위 명시']:[...task.checks, ...printChecks(text, id), ...focus.flatMap(f => f.check ? [f.check] : []), ...avatar.checks, ...(mixedScienceMath?['수학의 계산·도형 검산과 과학의 원리·탐구·관찰 근거 검증을 따로 수행하고 서로의 문항·출처·자료를 섞지 않는다.']:[]), ...(copyOnly?['원본 지문·정답·파일 및 학생 기록 변경 없음, 새 복사본 경로 확인']:[]), ...(audio&&!avatarMode?['원음/새 음성의 발음·누락·길이 및 실제 청취 확인; 유료 API 사용 여부 명시.']:[])])
    };
  });
}

function initPipeline() {
  const form = $('#intake-form'), input = $('#intake-request'), result = $('#intake-result');
  const key = 'atlas-pipeline-tab-v2';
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
    const progress = `<p class="intake-progress" role="status">${status}${plan.length?' · 검수 '+done+'/'+checkIds.length:''}</p>`;
    result.innerHTML = `<h2 tabindex="-1" id="intake-result-title">작업 판단 결과</h2><p class="intake-request-text"></p>
      <fieldset><legend>${matched.length?'추천 작업 유형':'어떤 결과물이 필요한가요?'}</legend>
      ${matched.length ? choices(matched) : '<p>입력에서 작업 유형을 특정하기 어렵습니다. 결과물이나 수정할 부분을 덧붙이거나 아래에서 유형을 선택하세요.</p>'}
      ${matched.length ? '<details'+(others.some(id=>state.selected.includes(id))?' open':'')+'><summary>다른 유형 선택</summary>'+choices(others)+'</details>' : choices(others)}</fieldset>
      ${progress}${plan.length ? `<h3>필요한 스킬</h3><div class="intake-skills">${skillButtons}</div><h3>실행 순서</h3><ol class="intake-stages">${plan.map(t=>'<li><strong>'+esc(t.title)+'</strong><ul>'+t.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></li>').join('')}</ol>
      <h3>검수 항목</h3><div class="intake-checks">${plan.map(t=>t.checks.map((s,i)=>`<label><input type="checkbox" data-intake-check="${t.id}-${i}" ${state.checked.includes(t.id+'-'+i)?'checked':''}><span>${esc(s)}</span></label>`).join('')).join('')}</div>
      <button class="atlas-secondary" type="button" id="intake-export">작업 지시문 저장</button>` : ''}`;
    result.querySelector('.intake-request-text').textContent = state.request;
    bindSkillButtons(result);
    result.querySelector('#intake-export')?.addEventListener('click', () => {
      const lines = plan.flatMap(t => [t.title, '필요한 스킬 · '+t.skills.join(', '), ...t.steps.map((s,i)=>(i+1)+'. '+s), ...t.checks.map((s,i)=>(state.checked.includes(t.id+'-'+i)?'[x] ':'[ ] ')+s), '']);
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
globalThis.ATLAS_PIPELINE = {judgeRequest, buildPipeline};
