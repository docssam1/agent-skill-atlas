import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const route=request=>JSON.parse(execFileSync(process.execPath,['route-task.mjs',request],{encoding:'utf8'}));
for (const request of ['독쌤 실사 아바타를 한국어 음성으로 제작해 줘','LTX 립싱크 영상 5초 시험','gfield-real-avatar-video','말하는 사진으로 인사말 만들기']) {
 const media=route(request).stages.find(x=>x.id==='media');
 assert.ok(media,request);
 assert.ok(media.skills.includes('gfield-real-avatar-video'),request);
 assert.ok(!media.skills.includes('elevenlabs-tts'),request);
 assert.ok(!media.skills.includes('docssam-board-presenter'),request);
 assert.ok(media.steps.some(s=>s.includes('외장 SSD')),request);
 assert.ok(media.checks.some(s=>s.includes('가짜 자막')),request);
}
assert.ok(route('독쌤 판서 음성 제작').stages.find(s=>s.id==='media').skills.includes('docssam-board-presenter'));
assert.ok(route('일반 음성 내레이션 제작').stages.find(s=>s.id==='media').skills.includes('elevenlabs-tts'));
assert.ok(!route('실사 아바타 말고 시험지 제작').stages.some(s=>s.skills.includes('gfield-real-avatar-video')));
console.log('avatar route regression checks passed');
