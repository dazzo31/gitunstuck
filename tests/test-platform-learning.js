/* Behaviour checks and disposable Git outcomes for the authored platform example. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const platforms=require('../platform-learning.js');
const learning=require('../learning.js');

assert.deepEqual(platforms.validate(),[]);
for(const id of platforms.providerIds) {
  for(const point of platforms.collaboration.checkpoints) {
    const url=platforms.lessonUrl(id,point.id);
    assert.deepEqual(platforms.route(url),{valid:true,view:'lesson',provider:id,lesson:'collaboration',checkpoint:point.id});
    const reference=platforms.referenceUrl('card-sync',id,point.id,'?q=diff&terminal=private');
    assert.deepEqual(platforms.returnContext(reference.split('#')[0]),{provider:id,lesson:'collaboration',checkpoint:point.id});
    assert.ok(reference.includes('q=diff')&&!reference.includes('terminal')&&!reference.includes('private'));
    assert.equal(learning.returnContext(reference.split('#')[0]),null,'Platform returns cannot become core lesson returns');
  }
  const initial=platforms.createReview(id),copy=structuredClone(initial);
  assert.equal(platforms.mergeStatus(initial).ready,false);
  assert.equal(platforms.transitionReview(initial,{type:'merge'}),null,'Failed check and stale approval block an enforced merge');
  const checked=platforms.transitionReview(initial,{type:'check-passed'});
  assert.equal(platforms.mergeStatus(checked).ready,false,'A check does not supply a current approval');
  const approved=platforms.transitionReview(initial,{type:'approve'});
  assert.equal(platforms.mergeStatus(approved).ready,false,'Approval does not fix a failed check');
  const ready=platforms.transitionReview(checked,{type:'approve'});
  assert.equal(platforms.mergeStatus(ready).ready,true);
  const merged=platforms.transitionReview(ready,{type:'merge'});
  assert.equal(merged.request,'merged');
  assert.equal(platforms.transitionReview(merged,{type:'merge'}),null,'A merged example cannot merge again');
  assert.deepEqual(initial,copy,'Pure transitions preserve the prior revision and observations');
  const pushed=platforms.transitionReview(ready,{type:'push',revision:'c3'});
  assert.equal(pushed.approval.revision,'c2');
  assert.equal(pushed.check.status,'pending');
  assert.equal(platforms.mergeStatus(pushed).ready,false,'New revisions require new evidence under this example policy');
  const staleCheck={...ready,check:{revision:'c1',status:'passed'}};
  assert.equal(platforms.mergeStatus(staleCheck).ready,false,'An old successful check does not establish latest-revision success');
  assert.equal(platforms.mergeStatus({...ready,canMerge:false}).ready,false,'Checks cannot grant merge permission');
  assert.equal(platforms.mergeStatus({...ready,conflicts:true}).ready,false,'Checks cannot resolve conflicts');
  assert.equal(platforms.transitionReview(initial,{type:'delete-rules'}),null);
}
const recommended=platforms.createReview('bitbucket','recommended');
assert.equal(platforms.mergeStatus(recommended).ready,true);
assert.equal(platforms.mergeStatus(recommended).warnings.length,2);
assert.equal(platforms.transitionReview(recommended,{type:'merge'}).request,'merged','Recommendations do not become enforced requirements');
assert.equal(platforms.mergeStatus({...recommended,canMerge:false}).ready,false,'Recommended checks do not bypass permissions');
assert.equal(platforms.mergeStatus({...recommended,conflicts:true}).ready,false);
assert.equal(platforms.createReview('github','recommended'),null);
assert.equal(platforms.createReview('unknown'),null);
assert.equal(platforms.lessonUrl('github','unknown'),null);
for(const hash of ['#learn/platforms/','\u0023learn/platforms/unknown/collaboration/inspect','#learn/platforms/github/unknown/inspect','#learn/platforms/github/collaboration/missing','#learn/platforms/github/collaboration/inspect/extra','#learn/platforms/%3Cscript%3E/collaboration/inspect','#learn/platformsx'])assert.equal(platforms.route(hash).valid,false,hash);
const valid='?platformProvider=gitlab&platformLesson=collaboration&platformStep=review';
for(const search of [valid+'&platformProvider=github',valid+'&platformStep=inspect',valid+'&platformLesson=collaboration',valid+'&learnReturn=staging',valid+'&learnStep=initial','?platformProvider=gitlab&platformLesson=collaboration&platformStep=missing','?platformProvider=https://example.com&platformLesson=collaboration&platformStep=review'])assert.equal(platforms.returnContext(search),null,search);
assert.equal(learning.returnContext('?learnReturn=staging&learnStep=initial&platformProvider=github'),null,'Mixed return contexts are rejected in both directions');
assert.equal(platforms.referenceUrl('https://example.com','github','review'),null);
assert.equal(platforms.referenceUrl('forge-gitlab/auth','github','review'),null,'Provider incident links stay with their own provider');

const fixture=fs.mkdtempSync(path.join(os.tmpdir(),'gitunstuck-platform-'));
const repo=path.join(fixture,'learner'),remote=path.join(fixture,'shared.git');
const gitEnv={...process.env,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:path.join(fixture,'no-global'),GIT_TERMINAL_PROMPT:'0',GIT_AUTHOR_NAME:'Practice Learner',GIT_AUTHOR_EMAIL:'learner@example.invalid',GIT_COMMITTER_NAME:'Practice Learner',GIT_COMMITTER_EMAIL:'learner@example.invalid'};
function git(cwd,args) {
  const result=spawnSync('git',args,{cwd,env:gitEnv,encoding:'utf8'});
  assert.equal(result.status,0,result.stderr||result.error?.message||args.join(' '));return result.stdout.trim();
}
try {
  fs.mkdirSync(repo);
  git(fixture,['-c','init.templateDir=','init','--bare',remote]);
  git(repo,['-c','init.templateDir=','init']);
  git(repo,['symbolic-ref','HEAD','refs/heads/main']);
  git(repo,['config','--local','commit.gpgSign','false']);
  git(repo,['config','--local','core.hooksPath','.git/hooks']);
  git(repo,['remote','add','origin',remote]);
  fs.writeFileSync(path.join(repo,'notes.txt'),platforms.collaboration.initialContent);
  git(repo,['add','--','notes.txt']);git(repo,['commit','-m','Record the initial note']);git(repo,['push','-u','origin','main']);
  const original=git(repo,['rev-parse','HEAD']);
  for(const step of ['publish','review']) {
    for(const action of platforms.checkpoint(step).commands) {
      if(action.kind==='edit')fs.writeFileSync(path.join(repo,action.file),action.content);
      else git(repo,action.args);
    }
    const tip=git(repo,['rev-parse','HEAD']);
    assert.equal(git(remote,['rev-parse','refs/heads/docs/clarify-note']),tip,'The displayed push publishes the current topic revision');
    assert.equal(git(remote,['rev-parse','refs/heads/main']),original,'Proposing a change does not move shared main');
    assert.equal(git(repo,['status','--porcelain']),'');
    assert.equal(git(repo,['show','HEAD:notes.txt']),platforms.collaboration[step==='publish'?'changedContent':'reviewedContent'].trim());
  }
  assert.equal(git(repo,['rev-list','--count','main..docs/clarify-note']),'2','Review feedback adds a follow-up commit to the same branch');
} finally {
  assert.equal(path.dirname(path.resolve(fixture)),path.resolve(os.tmpdir()));
  assert.ok(path.basename(fixture).startsWith('gitunstuck-platform-'));
  fs.rmSync(fixture,{recursive:true,force:true});
}
console.log('Platform learning: routes, return contexts, review policies, revision evidence, and real Git workflow passed.');
