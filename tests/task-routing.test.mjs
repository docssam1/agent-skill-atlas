import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import '../atlas-current.js';
import '../atlas-pipeline.js';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const {skills} = JSON.parse(html.match(/const DATA = ([\s\S]*?);<\/script>/)[1]);
const {judgeRequest, buildPipeline, extractConstraints} = globalThis.ATLAS_PIPELINE;
function cli(request, viaStdin = false) {
  return JSON.parse(execFileSync(process.execPath, ['route-task.mjs', ...(viaStdin ? [] : [request])], {
    cwd:root, encoding:'utf8', input:viaStdin ? request : ''
  }));
}
function printCheck(instruction) {
  const request = '황소 시험지 '+instruction;
  const stages = buildPipeline(request, ['paper'], judgeRequest(request, skills));
  return stages[0].checks.find(check => check.startsWith('A4 출력본'));
}
const perPage = n => 'A4 출력본에서 한 쪽에 '+n+'문항씩 배치되는지 확인';

test('실제 황소 요청이 paper와 각 표시 스킬로 연결된다', () => {
  const request = '황소 각도 표시 수정해 줘';
  const result = cli(request);
  assert.equal(result.status, 'planned');
  assert.deepEqual(result.matches.map(m => m.id), ['paper']);
  assert.ok(result.matches[0].reasons.includes('각도 표시'));
  assert.ok(result.stages[0].skills.includes('gfield-angle-marks'));
  assert.ok(result.stages[0].checks.some(check => check.includes('각호')));
  for (const alias of ['각도표시', '각호', '직각 표시', '각 표시']) {
    assert.ok(judgeRequest('황소 '+alias+' 수정해 줘', skills).some(m => m.id === 'paper'), alias);
  }
  assert.deepEqual(judgeRequest('각도 표시는 제외하고 학부모 안내문을 써줘', skills).map(m => m.id), ['notice']);
});

test('A4 축약형과 한 쪽에·페이지당 표현에서 실제 수량을 읽는다', () => {
  const result = cli('황소 시험지 A4 4문항으로 출력해 줘');
  assert.ok(result.stages[0].checks.includes(perPage(4)));
  assert.deepEqual(result.stages[0].printLayout,{paperSize:'A4',itemsPerPage:4});
  assert.equal(cli('황소 시험지 총 4문항을 A4로 출력').stages[0].printLayout.itemsPerPage,null);
  for (const [text, count] of [
    ['A4 2문제씩 인쇄', 2], ['A4 3문항을 출력', 3], ['Ａ４ ６문항으로 출력', 6], ['A4 한 쪽에 3문항씩', 3],
    ['A4 1p 5문항', 5], ['총 24문항을 A4 페이지당 4문제로 배치', 4],
    ['A4 3문항이 아니라 A4 2문항으로 출력', 2]
  ]) assert.equal(printCheck(text), perPage(count), text);
});

test('전체 개수·문항 번호·수량이 빠진 요청은 쪽당 수량으로 확정하지 않는다', () => {
  for (const text of ['총 4문항을 A4로 출력','A4 총 4문항으로 출력','A4 4번 문항을 출력',
    'A4 4문항 중 2번을 골라 줘','A4로 1.5문항씩','A4 4문항 말고 검토만','A4 4문항으로 출력하지 마','A4 인쇄']) {
    assert.equal(printCheck(text), 'A4 출력본의 여백과 페이지 나눔 확인', text);
  }
  assert.ok(!printCheck('A4 한 쪽에 3문항 또는 한 쪽에 4문항').includes('문항씩'));
});

test('CLI 인수·표준 입력 및 공용 규칙이 승인 범위와 요청 문구를 보존한다', () => {
  const requirements = ['원문을 보존해.', '학생 기록은 그대로 유지해.', '정답을 독립 검산해.',
    '승인 없이 병합·배포하지 마.'];
  const request = '  황소 각도 표시 수정해 줘.\n'+requirements.join('\n')+'\n';
  for (const result of [cli(request), cli(request, true)]) {
    assert.equal(result.request, request);
    assert.deepEqual(result.constraints, requirements);
    assert.deepEqual(result.constraints, extractConstraints(request));
  }
  assert.deepEqual(extractConstraints('원문 보존, 학생 기록 유지, 독립 검산, 배포 금지'),
    ['원문 보존','학생 기록 유지','독립 검산','배포 금지']);
  assert.deepEqual(extractConstraints('승인 전에는, 병합·배포하지 마.'), ['승인 전에는, 병합·배포하지 마.']);
  assert.deepEqual(extractConstraints('배포하지 말고 승인 후에만 병합해.'), ['배포하지 말고 승인 후에만 병합해.']);
});

test('유형을 모르는 작업도 명시 조건을 전달하고 일반적인 언급에는 요구를 만들지 않는다', () => {
  const result = cli('이것 좀 봐줘. 승인 없이 배포하지 마.');
  assert.equal(result.status, 'needs_clarification');
  assert.deepEqual(result.constraints, ['승인 없이 배포하지 마.']);
  assert.deepEqual(extractConstraints('배포 실패 원인을 찾아줘. 학생 기록을 집계해. 원문을 찾아줘.'), []);
  assert.deepEqual(extractConstraints('배포 금지 해제 여부만 확인해.'), ['배포 금지 해제 여부만 확인해.']);
});

test('카탈로그 205문서의 204개 스킬 이름이 모두 직접 입력으로 연결된다', () => {
  const names = new Set(skills.map(skill => skill.name));
  assert.equal(skills.length, 205);
  assert.equal(names.size, 204);
  for (const name of names) {
    assert.ok(judgeRequest(name, skills).some(m => m.skills.includes(name)), name);
  }
});
