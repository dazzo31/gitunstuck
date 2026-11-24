/* Authored hosted-platform examples. No network, storage, or command execution. */
(function (root) {
  'use strict';
  const lastReviewed = '2026-11-23';
  const source = (label, url) => ({label, url, lastReviewed});
  const providers = {
    github: {
      id:'github', name:'GitHub', product:'GitHub.com', request:'pull request', destination:'base branch',
      ownership:'A personal account or organisation owns the repository. Organisation teams can group access.',
      automation:'GitHub Actions', config:'.github/workflows/check.yml',
      policy:'Rulesets and branch protection can restrict changes. Availability depends on plan and repository visibility.',
      policyScope:'This example assumes an eligible repository with the displayed review and check requirements configured.',
      sources:{
        review:source('GitHub pull requests','https://docs.github.com/en/pull-requests/reference/pull-requests'),
        ownership:source('GitHub account types','https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts'),
        automation:source('GitHub Actions workflows','https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows'),
        policy:source('GitHub rulesets','https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets'),
        feature:source('GitHub Codespaces','https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces')
      },
      feature:{title:'Develop in a Codespace',text:'A Codespace is a cloud development environment. It gives you an editing and development environment; publishing the finished website is a separate task.',prerequisite:'Repository access, Codespaces availability, and sufficient compute allowance or billing configuration.',task:'You need to edit on a new computer. Explain why a Codespace could help, and why opening it would not publish your website.'},
      steps:{
        inspect:'Find the owner and repository. Confirm you can propose work and that main is the intended base branch.',
        publish:'Publishing a topic branch makes its commits available on GitHub. It does not open a pull request.',
        'open-request':'Open Pull requests and choose New pull request. Set base to main and compare to docs/clarify-note. Read Files changed, then choose Create pull request and enter a title and description.',
        review:'Read Files changed and the review conversation. Push the follow-up commit to the same topic branch, then inspect checks and review requirements again.',
        readiness:'Read the pull request merge status, review requirements, and checks for the latest revision. Passing tests alone does not establish merge permission.'
      }
    },
    bitbucket: {
      id:'bitbucket', name:'Bitbucket Cloud', product:'Bitbucket Cloud', request:'pull request', destination:'destination branch',
      ownership:'Repositories live in a workspace and can be organised into projects. Administration depends on how the workspace was provisioned.',
      automation:'Bitbucket Pipelines', config:'bitbucket-pipelines.yml',
      policy:'Branch permissions and merge checks serve different purposes. Recommended checks can warn; enforcing unresolved merge checks requires the applicable Premium configuration.',
      policyScope:'The required-check example assumes Bitbucket Cloud Premium with enforcement configured. Compare the recommended-check example below.',
      sources:{
        review:source('Bitbucket pull requests','https://support.atlassian.com/bitbucket-cloud/docs/create-a-pull-request/'),
        ownership:source('Bitbucket workspaces','https://support.atlassian.com/bitbucket-cloud/docs/what-is-a-workspace/'),
        automation:source('Bitbucket Pipelines','https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/'),
        policy:source('Bitbucket merge checks','https://support.atlassian.com/bitbucket-cloud/docs/suggest-or-require-checks-before-a-merge/'),
        feature:source('Jira and Pipelines','https://support.atlassian.com/bitbucket-cloud/docs/integrate-jira-and-pipelines/')
      },
      feature:{title:'Follow work from Jira to deployment',text:'A connected Jira work item can show associated build and deployment information from Bitbucket Pipelines, using work item keys in branches and commits.',prerequisite:'A connected Jira instance, configured Pipelines, and the appropriate work item keys in branches or commits.',task:'A branch contains TEAM-12, but Jira shows no deployment. What connection and pipeline evidence would you check before assuming the code was deployed?'},
      steps:{
        inspect:'Find the workspace and repository, including its project context. Check access to this repository and the intended destination branch.',
        publish:'Push your topic branch to the checked repository. Bitbucket authentication and branch permissions determine whether the push is accepted.',
        'open-request':'In the repository, choose Create, then Pull request under This repository. Choose docs/clarify-note as the source and main as the destination. Read the diff, add a title and description, and select Create pull request.',
        review:'Read the diff, review comments, and tasks. Push the follow-up commit to the same branch, then check the newest build and approval state.',
        readiness:'Inspect branch permissions and merge checks separately. Determine whether an unresolved check is a recommendation or an enforced requirement.'
      }
    },
    gitlab: {
      id:'gitlab', name:'GitLab', product:'GitLab.com', request:'merge request', destination:'target branch',
      ownership:'A project contains its repository. Groups and subgroups organise projects, and group membership can grant project access.',
      automation:'GitLab CI/CD', config:'.gitlab-ci.yml',
      policy:'Branch rules, protected branches, and merge settings affect who can push or merge. Approval enforcement and other controls depend on configuration and tier.',
      policyScope:'This example assumes the displayed approval and successful-pipeline requirements are available and configured for the project.',
      sources:{
        review:source('GitLab merge requests','https://docs.gitlab.com/user/project/merge_requests/'),
        ownership:source('GitLab groups','https://docs.gitlab.com/user/group/'),
        automation:source('GitLab first pipeline','https://docs.gitlab.com/ci/quick_start/'),
        policy:source('GitLab protected branches','https://docs.gitlab.com/user/project/repository/branches/protected/'),
        feature:source('GitLab Review Apps','https://docs.gitlab.com/ci/review_apps/')
      },
      feature:{title:'Preview a change with a Review App',text:'A configured pipeline can create a temporary testing environment for a branch or merge request. Its preview URL is separate from production.',prerequisite:'CI/CD configuration, suitable project access, and infrastructure to host and deploy the preview.',task:'A merge request has a working preview URL. Explain what that tells you, and what evidence you still need before saying the change is in production.'},
      steps:{
        inspect:'Identify the project and its personal or group namespace. Check your effective access and the intended target branch.',
        publish:'Push the topic branch into the checked project. Its commits exist remotely before a merge request is opened.',
        'open-request':'In the project, open Code → Merge requests and select New merge request. Set docs/clarify-note as the source and main as the target. Compare the branches, enter a title and description, then create the merge request.',
        review:'Read Changes and the review discussion. Push the revised commit to the source branch, then inspect the pipeline and current approval requirements.',
        readiness:'Read mergeability, pipeline results, approvals, and target-branch permissions. A merge request is not the same operation as git pull.'
      }
    }
  };
  const providerIds = Object.keys(providers);
  const comparison = [
    {id:'review', title:'Propose and review a change', shared:'Publish a branch, compare it with an intended destination, discuss the change, and merge when permitted.', check:'A request proposes a merge. git pull fetches and integrates Git changes; it does not approve a review.', values:{github:'Pull request; compare branch into base branch.',bitbucket:'Pull request; source branch into destination branch.',gitlab:'Merge request; source branch into target branch.'}},
    {id:'ownership',title:'Find the repository and access',shared:'Confirm the actual host, repository, and permission for the operation you need.',check:'Role names do not map exactly across services. Ask whether you can push, review, or merge this specific change.',values:Object.fromEntries(providerIds.map(id=>[id,providers[id].ownership]))},
    {id:'automation',title:'Locate the automation',shared:'Continuous integration runs automated checks. Continuous delivery or deployment builds on that workflow. A configuration describes triggers and jobs; an execution environment runs them.',check:'These files use different schemas and event rules. Renaming a file does not translate a working pipeline.',values:Object.fromEntries(providerIds.map(id=>[id,providers[id].automation+' — '+providers[id].config]))},
    {id:'policy',title:'Understand restrictions',shared:'Permission, conflicts, review, and automated checks are separate questions.',check:'Read the configured policy and current revision. A successful check does not grant permission, and a recommendation may not block a merge.',values:Object.fromEntries(providerIds.map(id=>[id,providers[id].policy]))}
  ];
  const git = (...args) => ({kind:'git',args});
  const edit = content => ({kind:'edit',file:'notes.txt',content});
  const collaboration = {
    id:'collaboration', title:'Propose the same change on each platform',
    outcome:'Publish a topic branch, propose the correct merge, respond to feedback, and explain the requirements for the latest revision.',
    prerequisites:'Know the difference between a commit, branch, and remote. This browser example requires no account or terminal.',
    initialContent:'Bring note.\n', changedContent:'Bring notes.\n', reviewedContent:'Bring your meeting notes.\n',
    sourceBranch:'docs/clarify-note', targetBranch:'main',
    checkpoints:[
      {id:'inspect',title:'Inspect the repository',instruction:'The example repository has main at commit c0, with notes.txt containing Bring note. You can push topic branches and merge after the example requirements are met.',observation:'Your local branch and the shared main both name c0. No review request exists yet.',reference:'card-sync',commands:[git('status'),git('remote','-v'),git('branch','--show-current')],prediction:{question:'Which observation tells you that this is the intended repository?',choices:[{id:'url',text:'The host, owner or namespace, and repository in the checked remote URL.',correct:true,feedback:'Yes. Confirm the actual destination and your access. A branch name alone does not identify a repository.'},{id:'name',text:'The current branch is named main.',correct:false,feedback:'Many repositories use main. Check the remote host, owner or namespace, repository, and access.'}]}},
      {id:'publish',title:'Publish the topic branch',instruction:'Create docs/clarify-note from the checked main. Change notes.txt to Bring notes., inspect the diff, record it as c1, and publish the topic branch.',observation:'The topic branch exists locally and remotely at c1. Shared main remains at c0. Pushing has not created a review request.',reference:'card-stage',commands:[git('switch','-c','docs/clarify-note'),edit('Bring notes.\n'),git('diff','--','notes.txt'),git('add','--','notes.txt'),git('diff','--staged'),git('commit','-m','Clarify the meeting note'),git('push','-u','origin','docs/clarify-note')],prediction:{question:'After this push, what has changed?',choices:[{id:'branch',text:'The topic branch is published; opening a review request is a separate action.',correct:true,feedback:'Yes. c1 is available on the remote topic branch. main and the platform review state have not changed.'},{id:'merged',text:'The change has been reviewed and merged into main.',correct:false,feedback:'A push can publish a topic branch without review or a merge. Inspect the intended destination before opening a request.'}]}},
      {id:'open-request',title:'Choose the review destination',instruction:'Propose the spelling correction from docs/clarify-note into main. Include a short description, inspect the diff, and request review.',observation:'The example request compares c1 on docs/clarify-note with main at c0. Opening it does not move main.',reference:'card-sync',commands:[],prediction:{question:'Which source and destination match this task?',choices:[{id:'correct',text:'Source docs/clarify-note; destination main.',correct:true,feedback:'Yes. The topic branch contains the proposed correction; main is where this task asks you to integrate it.'},{id:'reverse',text:'Source main; destination docs/clarify-note.',correct:false,feedback:'That reverses the proposal. Follow the task direction: topic branch into main.'},{id:'release',text:'Source docs/clarify-note; destination release.',correct:false,feedback:'release is a different destination. It will be used in the independent task, but this task targets main.'}]}},
      {id:'review',title:'Respond with another commit',instruction:'A reviewer asks for more context. Replace notes.txt with Bring your meeting notes., inspect the diff, commit as c2, and push to the same topic branch.',observation:'The existing request now includes c2. The example still has an approval for c1 and a failed check for c2. Those observations must be considered separately.',reference:'card-sync',commands:[edit('Bring your meeting notes.\n'),git('diff','--','notes.txt'),git('add','--','notes.txt'),git('diff','--staged'),git('commit','-m','Explain which notes to bring'),git('push','origin','docs/clarify-note')],prediction:{question:'Does a successful check or approval for c1 establish readiness for c2?',choices:[{id:'inspect',text:'Inspect the latest revision and the configured review policy again.',correct:true,feedback:'Yes. This example requires a successful check and approval for the latest revision. Real policies can differ.'},{id:'reuse',text:'Yes, earlier results always apply to new commits.',correct:false,feedback:'A new revision can change the diff and results. Read the policy and the current check and approval state.'}]}},
      {id:'readiness',title:'Check whether the request can merge',instruction:'Use the example controls to update checks and review separately, then try merging. They change only the illustrated request.',observation:'The initial example has a failed check for c2 and an older approval for c1. main remains unchanged until the example merge succeeds.',reference:'card-forge-troubleshoot',commands:[]}
    ],
    independent:{title:'Try a different destination on another platform',task:'Choose a different platform. Propose docs/clarify-note into release instead of main. A check passed for c1, but the branch now contains c2 and no current approval. Explain what you would inspect before merging.',answer:'Choose source docs/clarify-note and destination release in the new platform. Inspect the diff against release, its branch permissions and review rules, the check for c2, and any approval required for that revision. Wait for required conditions and permission before merging. Changing a Git remote does not migrate review discussions, issues, permissions, or CI settings.'}
  };
  const clone = value => JSON.parse(JSON.stringify(value));
  const provider = id => Object.hasOwn(providers,id) ? providers[id] : null;
  const checkpoint = id => collaboration.checkpoints.find(point=>point.id===id) || null;
  function lessonUrl(id, step='inspect') {
    return provider(id) && checkpoint(step) ? '#learn/platforms/'+id+'/collaboration/'+step : null;
  }
  const instructions = {
  "git-and-hosting": [
    [
      "In a disposable clone, edit notes.txt and run `git status`. Stage the file with `git add -- notes.txt`, inspect it with `git diff --staged`, then run `git commit -m \"Update meeting notes\"`.",
      "Run `git log -1 --oneline` to confirm the commit. Refresh the host’s branch page and compare its latest commit with yours before pushing."
    ],
    [
      "Confirm the current branch with `git branch --show-current` and the destination with `git remote -v`. Push your topic branch to the verified remote.",
      "Open the topic branch on the host and match its latest commit to `git log -1 --oneline`. Then follow the collaboration lesson to open a review request."
    ]
  ],
  "connect": [
    [
      "Open the repository on the selected host. Read the hostname and full repository path, then copy the HTTPS or SSH URL from its clone control.",
      "In a fresh parent folder, run `git clone \"CLONE_URL\"` with the copied URL substituted. In the clone, run `git remote -v` and confirm both URLs point to the intended repository."
    ],
    [
      "Read the rejection from the attempted push. Run `git branch --show-current` and `git remote -v` to verify the branch and host.",
      "Ask someone with repository settings access whether topic pushes are allowed and whether the target requires a review request. Follow the host’s authentication instructions if the error instead points to credentials."
    ]
  ],
  "review": [
    [
      "Open the request and locate the inline comment and the changed file. Check out the request’s source branch in your practice clone.",
      "Edit the line, inspect `git diff -- notes.txt`, stage and commit the fix, then push to the same source branch. Reopen the request and confirm the new commit and revised diff appear."
    ],
    [
      "Read the merge status on the request and identify the conflicted files. In a clean practice clone, fetch the verified remote and confirm the request’s source and target branches.",
      "Follow the linked branches lesson to integrate the fetched target into the topic branch, resolve and stage each conflict, complete the merge, and push the topic branch. Confirm the conflict message clears and inspect the new checks."
    ]
  ],
  "automation": [
    [
      "Open the example CI file below and identify the push or branch-pipeline behaviour, the job or step, and its execution environment.",
      "In an optional disposable project with CI enabled and a compatible runner available, add the file at the displayed path and push a branch containing a nonempty notes.txt. Open the resulting run and confirm the file check passed."
    ],
    [
      "Open the run for the latest commit and select the notes job or step. Find the `test -s notes.txt` line and its exit status.",
      "In a disposable project, empty notes.txt and push to reproduce the failure. Restore nonempty content in a second commit and confirm the newest run passes."
    ]
  ],
  "features": [
    [
      "Choose a provider and follow its demonstration below. Use the linked vendor instructions for setup if you have access to a disposable project.",
      "Record the output you can actually observe, such as an editor session, a linked deployment, or a preview URL."
    ],
    [
      "Read the prerequisites for the selected tool and find which ones your practice project meets.",
      "If one is missing, identify the particular output it prevents and what configuration or permission would supply it."
    ]
  ],
  "transfer": [
    [
      "Start in an unfamiliar provider and open the repository containing the pushed topic branch. Create the platform’s review request and explicitly choose release as the destination.",
      "Read the diff and commit list against release. Confirm the request shows the expected source and destination before submitting in a disposable repo."
    ],
    [
      "List the Git branches and tags and inventory issues, review requests, permissions, pipeline settings, and integrations separately.",
      "Read the destination’s importer documentation. For a practice migration, compare branch tips and tags after import, then check each inventory item against what actually arrived."
    ]
  ]
};
  const featurePractice = {
    github:'Open a disposable GitHub repository, choose Code → Codespaces, and create a codespace for the practice branch if your account permits it. Open notes.txt in the editor and run git status in the integrated terminal. Stop the codespace when finished.',
    bitbucket:'In a workspace with Jira and Pipelines already connected, use a practice Jira work item key in the branch name for build tracking and in commits for deployment tracking. Run the configured practice pipeline and open the Jira work item to inspect the linked run or deployment.',
    gitlab:'Open a merge request in a practice project with Review Apps configured, find its pipeline, and confirm the preview deployment succeeded. Open the environment link and verify the branch’s change is visible there.'
  };
  const ciExamples = {
    github: 'name: Check meeting notes\non: [push]\njobs:\n  notes:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: test -s notes.txt',
    bitbucket: 'image: alpine:3\npipelines:\n  default:\n    - step:\n        name: Check meeting notes\n        script:\n          - test -s notes.txt',
    gitlab: 'notes:\n  image: alpine:3\n  script:\n    - test -s notes.txt'
  };
  const lessons = [
    {id:'git-and-hosting', title:'Git and the hosting platform', source:'review', steps:[
      ['Record a change','You edit notes.txt and commit it while offline. Where is the new snapshot?','The commit is in your local repository. A commit can be created without contacting the platform.'],
      ['Publish and propose','You push the topic branch. What can teammates see, and what must you still create?','They can see the pushed branch if they have access. Open a review request separately and check which branch it targets.']
    ], task:'Explain what must happen before the new local commit appears in the request. Then explain how a teammate can approve the revision.', answer:'Push the source branch to the remote used by the request so it shows d2. An eligible reviewer opens that revision in the hosted request and records the review there. Git pull fetches and integrates changes into a local checkout.'},
    {id:'connect',title:'Find and connect to a repository',source:'ownership',steps:[
      ['Find the right repository','Two repositories are named meeting-notes. What information identifies the intended one?','Check the host, full owner or namespace, and repository path. For an existing checkout, compare with git remote -v.'],
      ['Separate identity from permission','Your clone works but a push to the default branch is rejected. What should you check first?','Read the rejection and verify the destination and branch permissions. Successful cloning establishes read access; it does not grant write access.']
    ],task:'You can read a project but cannot push a topic branch. When would you use a fork?',answer:'If the team accepts fork contributions and permits forking, create a hosted fork, push a branch there, and target the upstream repository in the request. A clone copies Git history locally. A branch names a line of work within a repository.'},
    {id:'review',title:'Review and unblock a request',source:'policy',steps:[
      ['Inspect the actual change','A review asks you to explain which notes to bring. How do you update the existing request?','Edit the file, inspect the diff, commit, and push to the request’s source branch. Recheck the latest review and automation results.'],
      ['Identify the blocker','Checks pass but the merge control reports a conflict. What should happen next?','Inspect the conflicting changes and coordinate resolution on the topic branch. Passing checks do not resolve conflicts or grant permission.']
    ],task:'The latest check fails and an older revision was approved. What should you do?',answer:'Read the failed job log, fix the cause and recheck the new revision. Verify whether current approval is required under the repository policy.'},
    {id:'automation',title:'Understand the automated checks',source:'automation',steps:[
      ['Read the configuration','Find where the example defines when the check runs, its job or step, and where it runs.','GitHub uses a push event and an Ubuntu runner. Bitbucket uses its default pipeline for eligible branch pushes and an Alpine container. GitLab’s simple job runs in an eligible branch pipeline, using an Alpine image with a compatible runner.'],
      ['Read the failure','The job reached test -s notes.txt and returned exit code 1. What would you investigate?','Check whether notes.txt exists and is nonempty in the checkout being tested. Inspect the job’s working directory and the revision it ran against.']
    ],task:'Move the check to another provider. What transfers, and what must change?',answer:'Keep the shell check and intended behaviour. Translate the trigger, job structure, checkout and execution environment, then validate the configuration in the destination platform.'},
    {id:'features',title:'Use the distinctive tools',source:'feature',steps:[
      ['Choose a tool','Read the selected platform’s scenario. What does the tool provide?','Identify the specific development, tracking or preview task it supports.'],
      ['Check the prerequisites','What must already be available before the example can work?','Check the prerequisites in the provider notes. A missing connection, runner, entitlement or hosting environment can change the result.']
    ],task:'Compare two providers and choose a tool for your team’s specific need.',answer:'State the task, the required setup and how you would verify the result. For example, a Review App can help reviewers try a change if the team has an appropriate pipeline and preview infrastructure.'},
    {id:'transfer',title:'Transfer the workflow',source:'review',steps:[
      ['Try a new host','Choose a provider you know less well. Which branches belong in the request, and what does the pending check tell you?','Use docs/release-checklist as the source and release/2 as the destination. Review the diff against release/2. If a successful check is required, wait for the latest run and inspect the result before merging.'],
      ['Assess a move','Your team wants to move the repository to a new host. What else needs planning after moving Git history?','Inventory requests, issues, permissions, credentials, CI configuration and integrations. Check what the selected import process actually carries over.']
    ],task:'A required check failed on the latest revision in the new host. Find where the job is defined and decide your next action.',answer:'Find the provider’s CI file, read the latest failed job log, and fix the underlying issue on the topic branch. Recheck the new revision and review policy before merging.'}
  ];
  function extraUrl(id, lesson, step=1) {
    return '#learn/platforms/'+id+'/'+lesson+'/'+step;
  }
  const fixtures = {
    'git-and-hosting': [
      ['Local log\nc1 Update meeting notes\n\nHosted main\nc0 Record the first note', 'Compare the two commit IDs. Locate the new snapshot before opening the answer.'],
      ['Hosted branches\nmain                  c0\ndocs/clarify-note     c1\n\nOpen requests         0', 'Find the published branch and decide which action is still missing.']
    ],
    connect: [
      ['Team brief: use the product team repository.\n\nCandidate A: product/meeting-notes\nCandidate B: sandbox/meeting-notes\n\nBoth candidates use the selected host.', 'Compare the full paths and choose the URL you would copy.'],
      ['Clone completed.\nPush destination: main\nServer: direct updates to main require a review request.\nTopic branches: contributors may push.', 'Identify what the successful read establishes, then identify the rule that blocked this write.']
    ],
    review: [
      ['Open request · docs/clarify-note → main\nRevision c1\n\nnotes.txt\n- Bring note.\n+ Bring notes.\n\nReviewer: Which notes should I bring?', 'Use the comment and diff to decide what to edit, which branch should receive the commit, and what to recheck.'],
      ['Request status · tests passed\nMerge status · conflict in notes.txt\nSource · docs/clarify-note\nTarget · main', 'Identify the blocker and choose which branch to fix before proposing the revised result.']
    ],
    automation: [
      ['Push event · revision c1\nJob or step · Check meeting notes\nResult · passed\nnotes.txt · 22 bytes', 'Compare the run with the configuration below. Locate the trigger, task, execution environment and result.'],
      ['c1 · passed\nc2 · failed · latest revision\n\nc2 job log\nnotes.txt: 0 bytes\n$ test -s notes.txt\nExit status: 1', 'Use the latest run and its file evidence to explain the failure. State what a passing next run would prove.']
    ],
    features: [
      ['Team task: use the selected provider to help with a change. Inspect the product example below.', 'Name the output the tool produces and who uses it.'],
      ['The repository is accessible, but no additional integration, runner or environment is configured.', 'Read the selected provider’s prerequisites. Identify one missing prerequisite and explain what output it prevents.']
    ],
    transfer: [
      ['Release checklist needs a correction.\nPublished topic branch: docs/release-checklist\nTeam instruction: include it in release/2, not main.\nLatest check: pending.', 'Choose source and destination, inspect the current check state, and explain what should happen before merging.'],
      ['Migration inventory\nGit: main, release/2, tag v2.0\nHost: two open requests, one required check, three team permissions\nNew host: main, release/2, tag v2.0', 'Identify what you can verify from this inventory and what still needs checking.']
    ]
  };
  function lessonPath(id, lesson, step) {
    return lesson==='collaboration' ? lessonUrl(id,step) : extraUrl(id,lesson,step);
  }
  function contextQuery(id, lesson, step) {
    return '?'+new URLSearchParams({platformProvider:id,platformLesson:lesson,platformStep:step}).toString();
  }
  function route(hash) {
    if(hash==='#learn/platforms')return {valid:true,view:'index'};
    if(hash==='#learn/platforms/compare')return {valid:true,view:'compare'};
    const parts=hash.split('/');
    if(parts.length===5 && parts[0]==='#learn' && parts[1]==='platforms' && provider(parts[2])) {
      const lesson=lessons.find(item=>item.id===parts[3]);
      if(lesson && /^[12]$/.test(parts[4]))return {valid:true,view:'extra',provider:parts[2],lesson:lesson.id,step:Number(parts[4])};
    }
    if(parts.length===5 && parts[0]==='#learn' && parts[1]==='platforms' && provider(parts[2]) && parts[3]==='collaboration' && checkpoint(parts[4]))return {valid:true,view:'lesson',provider:parts[2],lesson:parts[3],checkpoint:parts[4]};
    return {valid:false,view:'index'};
  }
  function returnContext(search) {
    const params=new URLSearchParams(search),keys=['platformProvider','platformLesson','platformStep'];
    if(params.has('learnReturn')||params.has('learnStep')||keys.some(key=>params.getAll(key).length!==1))return null;
    const id=params.get(keys[0]),lesson=params.get(keys[1]),step=params.get(keys[2]);
    const target=lessonPath(id,lesson,step);
    return target && route(target).valid ? {provider:id,lesson,checkpoint:step} : null;
  }
  function referenceUrl(reference,id,step,search='') {
    if(!provider(id)||!checkpoint(step))return null;
    const references=['card-stage','card-sync','card-forge-troubleshoot','forge-'+id+'/auth','forge-'+id+'/protected-branch'];
    if(!references.includes(reference))return null;
    const params=new URLSearchParams(),existing=new URLSearchParams(search);
    for(const key of ['q','category','risk','mode'])if(existing.getAll(key).length===1)params.set(key,existing.get(key));
    params.set('platformProvider',id);params.set('platformLesson','collaboration');params.set('platformStep',step);
    return '?'+params.toString()+'#'+reference;
  }
  function createReview(id,mode='required') {
    if(!provider(id)||!['required','recommended'].includes(mode)||(mode==='recommended'&&id!=='bitbucket'))return null;
    return {provider:id,request:'open',revision:'c2',check:{revision:'c2',status:'failed'},approval:{revision:'c1',by:'reviewer'},canMerge:true,conflicts:false,policy:{checks:mode,approval:mode}};
  }
  function mergeStatus(state) {
    const blockers=[],warnings=[];
    if(state.request!=='open')blockers.push(state.request==='merged'?'The example request is already merged.':'Open a request before merging.');
    if(!state.canMerge)blockers.push('The acting user does not have permission to merge.');
    if(state.conflicts)blockers.push('The request has unresolved conflicts.');
    const checks=[['checks',state.check.revision===state.revision&&state.check.status==='passed','A successful check for the latest revision is missing.'],['approval',state.approval?.revision===state.revision&&state.approval.by==='reviewer','An independent approval for the latest revision is missing.']];
    for(const [key,satisfied,message] of checks)if(!satisfied)(state.policy[key]==='recommended'?warnings:blockers).push(message);
    return {ready:blockers.length===0,blockers,warnings};
  }
  function transitionReview(state,event) {
    if(!state||!event||state.request!=='open')return null;
    const next=clone(state);
    if(event.type==='check-passed')next.check={revision:next.revision,status:'passed'};
    else if(event.type==='approve')next.approval={revision:next.revision,by:'reviewer'};
    else if(event.type==='push') {
      if(typeof event.revision!=='string'||!/^c[0-9]+$/.test(event.revision)||event.revision===state.revision)return null;
      next.revision=event.revision;next.check={revision:next.revision,status:'pending'};
    } else if(event.type==='merge') {
      if(!mergeStatus(state).ready)return null;
      next.request='merged';
    } else return null;
    return next;
  }
  function validate() {
    const errors=[],steps=new Set();
    for(const id of providerIds) {
      const item=providers[id];
      for(const point of collaboration.checkpoints)if(!item.steps[point.id])errors.push('Missing provider step: '+id+'/'+point.id);
      for(const entry of Object.values(item.sources)) {
        const url=new URL(entry.url);
        if(!['docs.github.com','support.atlassian.com','docs.gitlab.com'].includes(url.hostname)||url.protocol!=='https:'||!entry.label||!entry.lastReviewed)errors.push('Invalid source: '+entry.url);
      }
    }
    for(const point of collaboration.checkpoints) {
      if(steps.has(point.id)||!point.title||!point.instruction||!point.observation)errors.push('Invalid checkpoint: '+point.id);
      steps.add(point.id);
      if(point.prediction&&point.prediction.choices.filter(choice=>choice.correct).length!==1)errors.push('Invalid prediction: '+point.id);
    }
    for(const row of comparison)for(const id of providerIds)if(!row.values[id]||!providers[id].sources[row.id])errors.push('Missing comparison: '+row.id+'/'+id);
    for (const lesson of lessons) {
      if (lesson.steps.length !== instructions[lesson.id]?.length || lesson.steps.length !== fixtures[lesson.id]?.length) {
        errors.push('Missing checkpoint practice: '+lesson.id);
      }
    }
    for (const lesson of curriculum) {
      const practice=independentPractice[lesson.id];
      if (!practice?.evidence || !practice.hint || !practice.success)errors.push('Missing independent practice: '+lesson.id);
    }
    return errors;
  }
  const curriculum=[...lessons.slice(0,2),collaboration,...lessons.slice(2)];
  const independentPractice = {
    'git-and-hosting': {
      evidence:'Local branch: docs/clarify-note at d2. Shared branch: d1. The open request still shows d1. A teammate suggests running git pull to approve it.',
      hint:'Identify the operation that updates a branch, then identify where an approval is recorded.',
      success:'Explain when the request will show d2 and how an eligible reviewer records a decision on the host.'
    },
    connect: {
      evidence:'You can clone team/meeting-notes and create a fork, but the upstream rejects topic-branch pushes from your role. The contribution guide accepts requests from forks.',
      hint:'Separate the repository you can write to from the repository that should receive the change.',
      success:'Name where you would push your branch and which repository would be the destination of the request.'
    },
    collaboration: {
      evidence:'Release notes change. Source docs/clarify-note is at c2. Target requested by the team is release. The successful check belongs to c1.',
      hint:'Check the branch names against the team request, then compare the check revision with the current source revision.',
      success:'Name the correct source and destination, verify the diff, and explain why the old check result alone is insufficient.'
    },
    review: {
      evidence:'c3 is the latest revision. Its required notes check failed. The approval shown is for c2. This project requires an approval for the latest revision.',
      hint:'List each condition that affects the request and write down which revision supplied its evidence.',
      success:'Explain how you will investigate the failed check and obtain the required review for the final revision.'
    },
    automation: {
      evidence:'Current job: on a branch push, check that notes.txt is present and nonempty. The team is moving the job to another provider. No deployment is needed.',
      hint:'Keep the shell test. Compare which parts of the two configurations declare the trigger and the job environment.',
      success:'Name the destination configuration file and describe one pass and one failure that would establish equivalent behaviour.'
    },
    features: {
      evidence:'Your team needs reviewers to open a temporary preview URL before merging. It already has a runner, but has no preview deployment infrastructure.',
      hint:'Compare the output of each tool with the result the reviewers need.',
      success:'Choose a capability that supplies a preview, name the missing prerequisite, and explain how you would check that the preview contains the proposed change.'
    },
    transfer: {
      evidence:'Request from docs/release-checklist into release/2. Latest revision d3. Required notes job: failed at the file check. Previous revision d2 passed. You are using a host you have not practised on.',
      hint:'Use the host’s CI terminology to find the job for d3. Check the request target before considering a merge.',
      success:'Locate the configuration on the new host, use d3’s log to justify the next step, and say what evidence would allow the request to proceed.'
    }
  };
  const api={providers,providerIds,provider,comparison,collaboration,lessons,curriculum,instructions,fixtures,independentPractice,featurePractice,ciExamples,extraUrl,lessonPath,contextQuery,checkpoint,lessonUrl,route,returnContext,referenceUrl,createReview,mergeStatus,transitionReview,validate};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.GitPlatforms=api;
})(typeof globalThis==='object'?globalThis:this);
