import {readFile} from 'node:fs/promises';
import {stdin} from 'node:process';
import './atlas-current.js';
import './atlas-pipeline.js';

let request = process.argv.slice(2).join(' ');
if (!request.trim() && !stdin.isTTY) {
  request = '';
  stdin.setEncoding('utf8');
  for await (const chunk of stdin) request += chunk;
}
if (!request.trim()) {
  console.error('작업 내용을 인수 또는 표준 입력으로 전달하세요.');
  process.exitCode = 1;
} else {
  const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
  const {skills} = JSON.parse(html.match(/const DATA = ([\s\S]*?);<\/script>/)[1]);
  const {judgeRequest, buildPipeline, extractConstraints} = globalThis.ATLAS_PIPELINE;
  const matches = judgeRequest(request, skills);
  const stages = buildPipeline(request, matches.map(match => match.id), matches);
  const constraints = extractConstraints(request);
  const status = stages.length ? 'planned' : 'needs_clarification';
  const question = stages.length ? undefined : '어떤 결과물이나 수정이 필요한가요?';
  console.log(JSON.stringify({status, request, question, constraints, matches, stages}, null, 2));
}
