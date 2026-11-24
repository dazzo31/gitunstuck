# GitUnstuck platform training feature plan

22 November 2026

Status: all seven browser lessons, the comparison reference, the collaboration exercise, and optional account walkthroughs are implemented. See [learning evidence](learning-evidence.md) for verification and remaining hosted and learner checks. The sections below retain the original implementation targets.

Add **GitHub, Bitbucket and GitLab** as a companion track within **Learn Git**. Teach one collaboration workflow across all three platforms, with practical exercises showing which Git skills transfer, which platform steps change, and when a platform's distinctive tools are useful.

The intended learner can use basic Git locally but needs to collaborate through a hosting service, or knows one service and is joining a team using another. Completing the existing branches and remotes lessons is a suggested prerequisite; learners can enter this track directly and follow links to those lessons when needed.

## Product fit

The current site has three destinations: Fix a problem, Learn Git, and Find a command. Its six core Git lessons teach local repository behaviour, and its provider guidance helps with recovery. The unmet need is practising the hosted collaboration workflow: finding a repository, proposing a change, responding to review, interpreting checks, and understanding access restrictions.

Keep the three destinations and add two sections to the Learn Git index:

- **Git fundamentals:** the existing optional setup and six core lessons.
- **GitHub, Bitbucket and GitLab:** a new introduction, seven lessons, and a comparison reference.

Link into the new track from the existing remotes lesson and provider help. Offer **Compare the platforms**, **Start the lessons**, and **I know one platform** entry links. The last entry opens the workflow lesson with a short instruction to practise on a different platform; it does not require a profile or placement quiz.

Use GitHub.com, Bitbucket Cloud, and GitLab.com as the baseline. Identify the product beside provider instructions. Self-managed and enterprise installations can have different menus, authentication, versions, policies, and feature availability; their administration is follow-up scope.

## First release

Deliver the comparison reference, all seven lessons, three platform versions of the collaboration exercise, distinctive feature examples, and the independent transfer task together. The first release must give useful training on all three platforms.

Provide two ways to practise:

- **Browser examples:** authored scenarios with predictions, choices, feedback, and explicit before/after states. These require no account and never contact a provider.
- **Optional practice on your account:** one concise walkthrough per platform for creating a disposable repository, cloning it, pushing a branch, opening a review request, reading its diff, and merging when permitted. State account, access, visibility, and service requirements before the walkthrough. A second participant is needed to practise another person's review; a solo learner can use the browser review example.

Keep the site static and dependency-free at runtime. Use the current typography, colours, disclosures, shell selector, copy controls, and focus patterns. No backend, OAuth connection, credential entry, AI tutor, scores, badges, or completion tracking is required.

## Learning objectives

After the track, a learner should be able to:

1. Explain the roles of Git, a hosted repository, and the platform's collaboration tools.
2. Locate the correct repository and check access, clone transport, and source and destination branches.
3. Propose a change, review a diff, respond with another commit, and explain why a request can or cannot be merged.
4. Identify a CI configuration, trigger, job, execution environment, and failed check on each platform.
5. Describe a useful distinctive feature on each platform and the setup it requires.
6. Repeat a familiar collaboration task on another platform without copying its original walkthrough.
7. Separate changing a Git remote from migrating platform data and configuration.

## Comparison reference

Start with the common model: local files, index, commits, branches, and Git commands retain their roles across these hosts. Authentication and server policies determine which remote operations succeed. A pull request is a platform review object; `git pull` is a Git command. [Git documentation](https://git-scm.com/docs/git), [GitHub pull requests](https://docs.github.com/en/pull-requests/reference/pull-requests).

Use a compact table followed by explanations and exercises. These are conceptual correspondences, not promises of identical permissions or behaviour.

| Concept | GitHub | Bitbucket Cloud | GitLab |
| --- | --- | --- | --- |
| Propose and review a change | Pull request. [Documentation](https://docs.github.com/en/pull-requests/reference/pull-requests) | Pull request. [Documentation](https://support.atlassian.com/bitbucket-cloud/docs/create-a-pull-request/) | Merge request. [Documentation](https://docs.gitlab.com/user/project/merge_requests/) |
| Organise repositories and access | Personal or organisation ownership; teams within organisations. [Accounts](https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts) | Workspace, projects, repositories; workspace administration depends on how it was provisioned. [Workspaces](https://support.atlassian.com/bitbucket-cloud/docs/what-is-a-workspace/) | Groups, subgroups, projects; group membership affects project access. [Groups](https://docs.gitlab.com/user/group/) |
| Define native automation | GitHub Actions workflows in `.github/workflows/*.yml` or `*.yaml`. [Workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows) | Bitbucket Pipelines in root `bitbucket-pipelines.yml`. [Pipelines](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/) | GitLab CI/CD, normally root `.gitlab-ci.yml`. [First pipeline](https://docs.gitlab.com/ci/quick_start/) |
| Control changes to branches | Rulesets and branch protection. [Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) | Branch permissions and merge checks; recommended checks and enforced checks differ. [Merge checks](https://support.atlassian.com/bitbucket-cloud/docs/suggest-or-require-checks-before-a-merge/) | Branch rules and protected branches, alongside review and merge settings. [Protected branches](https://docs.gitlab.com/user/project/repository/branches/protected/) |

Add expandable task rows for clone and authentication, fork versus branch, review comments, issue links, merge methods, releases, and changing hosts. Each explains **what stays the same**, **what changes here**, and **what to check**. Show plain explanations before provider terminology. Explain continuous integration and continuous delivery or deployment before using CI/CD.

Do not translate role names into an equality such as GitHub Write = GitLab Developer. Ask whether the learner can perform the specific operation. Likewise, distinguish approval, passing checks, permission to merge, and an absence of conflicts.

Feature availability belongs beside the relevant example. GitHub rulesets vary by plan and repository visibility. Bitbucket's documented distinction between recommended merge checks and enforced Premium checks makes a useful exercise: a warning is not necessarily a merge block. [GitHub availability](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets), [Bitbucket enforcement](https://support.atlassian.com/bitbucket-cloud/docs/suggest-or-require-checks-before-a-merge/).

## Seven lessons

Allow roughly 95 minutes for the browser sequence, split into short lessons. This is an initial content budget to adjust after learner observation; optional hosted practice takes additional time.

| Lesson | Budget | Practical exercise | Independent check |
| --- | --- | --- | --- |
| 1. Git and the hosting platform | 8 minutes | Follow an edit from local file to commit, pushed branch, review request, and merged change. Sort actions by where they happen. | Explain why committing locally does not create a pull or merge request, and why `git pull` does not approve one. |
| 2. Find and connect to a repository | 12 minutes | Identify host, owner or namespace, repository, visibility, clone transport, and access in three examples. Contrast clone, fork, and branch. | Diagnose a supplied connection scenario by distinguishing authentication from repository permission; name the next useful check. |
| 3. Propose the same change on each platform | 20 minutes | Change `notes.txt`, inspect the diff, commit, push a topic branch, select source and destination, and open a request. Switch provider to see its corresponding steps. | On a second platform, propose a changed task targeting `release` rather than the example's default branch. |
| 4. Review and unblock a request | 12 minutes | Read a review comment, inspect a revised diff, and interpret missing approval, a failed check, a conflict, and branch restrictions as separate states. | Choose the next action from the evidence and explain why a force push or disabling a rule would not solve the demonstrated problem. |
| 5. Understand the automated checks | 15 minutes | Compare three annotated configurations performing the same small file check. Identify trigger, job or step, runner or execution environment, and result. Interpret a failure log. | Match each file to its platform and explain why renaming the file alone does not translate the workflow. |
| 6. Use the distinctive tools | 12 minutes | Work through one concrete feature scenario per platform, described below. | Choose a useful capability for a team scenario and identify its prerequisites and an alternative approach. |
| 7. Transfer the workflow | 15 minutes | Repeat a collaboration task on another platform with guidance initially hidden. Inspect a supplied proposal to move a repository. | Identify the correct destination, resolve the demonstrated blocker, locate the CI definition, and separate Git history from platform metadata and configuration. |

Each lesson needs a stated outcome, prerequisites, stable checkpoint IDs, a starting state, two to five checkpoints, a prediction with explanatory feedback, and a changed independent task with a worked answer. Keep the answer closed until requested. Link learners back to relevant fundamentals instead of reteaching staging, merging, or remote-tracking references.

Use the existing plain-text practice project and a fresh named directory for each exercise that uses real Git. Browser examples display **Example** beside their state. Account walkthroughs display **On your account** and ask the learner to verify the result themselves. Navigation and browser choices never claim to execute Git or inspect a hosted repository.

## Distinctive feature exercises

Teach recognisable product capabilities and differences in integration. Avoid claiming that the general capability exists on only one platform.

**GitHub:** use GitUnstuck's own repository-to-website story to explain GitHub Pages, then distinguish a Codespaces development environment from the published site. Ask which tool is appropriate for editing code on a new computer and which publishes a static website. Account access, compute allowances, and publishing configuration must be visible before optional live use. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Codespaces](https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces).

**Bitbucket Cloud:** follow a Jira work item key from a branch or commit into build and deployment information, and recognise a Pipe as a reusable integration step. Ask what must be connected for Jira to show the deployment. These examples use a connected Jira instance and configured Pipelines; they do not assume those services are available to every learner. [Jira and Pipelines](https://support.atlassian.com/bitbucket-cloud/docs/integrate-jira-and-pipelines/), [Pipes](https://support.atlassian.com/bitbucket-cloud/docs/what-are-pipes/).

**GitLab:** trace group and subgroup membership into project access, then follow a merge request through a pipeline to a Review App. Ask whether a preview URL represents production. Review Apps require CI/CD and infrastructure to host the environment; opening a merge request alone does not supply that infrastructure. [Groups](https://docs.gitlab.com/user/group/), [Review Apps](https://docs.gitlab.com/ci/review_apps/).

Add a short task-based chooser after these examples. Present tradeoffs around the team's existing tools, required workflow, hosting requirements, and feature availability. Do not rank the platforms or label an entire platform the best choice for a category of developer.

## Collaboration example

Use the same task and commit history on all three providers: correct a sentence in `notes.txt` on `docs/clarify-note`, propose it into `main`, address feedback, and interpret the merge requirements.

| Checkpoint | Shared learning | Provider-specific teaching |
| --- | --- | --- |
| Inspect the repository | Confirm the intended repository, branch, and access. | Find the owner, workspace, group, or project context. |
| Publish the change | A commit and a pushed branch have different effects. | Read the actual clone URL and choose the supported authentication method. |
| Open a request | Compare the source branch with the intended destination. | Identify pull request or merge request fields and terminology. |
| Respond to review | Inspect the requested change and push a follow-up commit. | Find the diff, review conversation, and current checks. |
| Explain readiness | Check permissions and requirements for the latest revision. | Interpret the configured policy; do not assume every host resets approvals or blocks merges identically. |

The browser example can use an authored policy requiring a successful check and another person's approval. Display that policy and its product or plan requirements explicitly. The model must distinguish a warning from a requirement. Satisfying the example's checks establishes readiness under that example policy, not universal merge permission.

For optional hosted practice, create an empty disposable repository or explain how to handle the provider's initial README commit. Inspect the actual default branch and remote name before commands. Use placeholders for account and namespace details, and link to current authentication instructions. For Bitbucket HTTPS examples, use the supported API token prompt flow rather than embedding a token in a URL. [Bitbucket API tokens](https://support.atlassian.com/bitbucket-cloud/docs/using-api-tokens/).

## Navigation and interface

Proposed routes:

```text
#learn/platforms
#learn/platforms/compare
#learn/platforms/github/collaboration/open-request
#learn/platforms/bitbucket/collaboration/open-request
#learn/platforms/gitlab/collaboration/open-request
```

Recognise this route family before the existing `#learn/<lesson>/<checkpoint>` parser. Keep all current lesson and provider links, including `#forge-github`, `#forge-gitlab`, `#forge-bitbucket`, and provider incident links.

At each checkpoint, show the task, a GitHub / Bitbucket Cloud / GitLab selector, one active provider panel, the observation or choice, and a **Compare this step** disclosure. Use annotated HTML task panels rather than reproductions of entire vendor interfaces. On mobile, stack the comparison by task; the learner should not need to scroll three full dashboards horizontally.

Switching provider retains the lesson and equivalent checkpoint. Provider-specific answers and feedback reset, with a short announcement explaining the change. Missing equivalents return to the module introduction with an explanation. The URL restores the checkpoint on reload; answers remain in tab memory only and are not reconstructed as completed work.

Reuse the validated reference-return approach with a separate platform context containing only allowlisted provider, lesson, and checkpoint IDs. Validate each ID and its relationship, reject duplicate or mixed return contexts, and never accept an arbitrary destination URL. Reference and recovery returns must preserve the selected provider through reload and Back/Forward navigation.

Use native controls, visible keyboard focus, headings that receive focus after navigation, and concise status announcements. Diagrams must have text equivalents. Verify both themes, reduced motion, contrast, narrow widths, zoom, keyboard use, and screen-reader operation. Never rely on provider colours or logos alone to identify a platform.

## Implementation approach

Keep the existing core course data in `learning.js`. Add a small `platform-learning.js` module for the new track, with authored content, a route parser, pure transitions, and validation. The existing core validator requires executable Git manifests; hosted examples need their own schema instead of invented Git actions for web operations.

Store shared lessons once and attach provider-specific text and examples. Suggested records include:

- Provider IDs, product labels, terminology, sources, and applicability conditions.
- Lesson and checkpoint IDs, prerequisites, initial and expected example state, observations, predictions, and independent tasks.
- Review source and destination, request state, latest revision, review state, check state, and configured policy, separately from Git file and reference state.
- Source URLs, applicability, and `lastReviewed` date for factual platform guidance.

Use one set of definitions in rendering and checks. Reuse existing Git fixtures and preparation helpers for genuinely shared Git actions. Build optional hosted walkthroughs from those actions plus explicitly authored web instructions. Do not execute prose or learner-provided commands.

Expected file changes during implementation:

| File | Purpose |
| --- | --- |
| `platform-learning.js` | Canonical platform content, example model, route handling, and validation. |
| `index.html` | Course entry, provider panels, comparison rendering, navigation, and return context integration. |
| `scripts/build.mjs` | Embed the new module and include it in the source fingerprint. |
| `tests/test-platform-learning.js` | Meaningful checks for routes, example transitions, independent tasks, and applicable Git fixtures. |
| `tests/test-browser.cjs` | Provider switching, return navigation, invalid links, and presentation journeys. |
| `package.json` | Include the new data and behaviour suite in the existing test command. |
| `README.md` and existing learning evidence documents | Describe the track and record actual validation results. |

The current checkout contains unrelated edits. Inspect it again before implementation and preserve work outside this feature. Follow the contribution workflow when opening an issue or pull request; this planning task does not publish either.

## Delivery sequence

| Task | Deliverable and acceptance condition | Dependency |
| --- | --- | --- |
| PT1 | Finalise lesson outcomes, comparison claims, product scope, source links, and applicability labels. Every planned topic addresses a learner task. | None |
| PT2 | Add canonical data, route support, course entry, and return context. Existing core lesson links continue to resolve. | PT1 |
| PT3 | Complete the collaboration exercise across all three providers. Each version covers source/destination selection, follow-up commits, and merge requirements. | PT2 |
| PT4 | Complete connection, review, and CI lessons plus the comparison reference. Feedback distinguishes Git state, authentication, permission, and policy. | PT3 |
| PT5 | Add the distinctive feature exercises, three optional hosted walkthroughs, and independent transfer task. | PT4 |
| PT6 | Finish behavioural, build, browser, and accessibility checks; correct demonstrated problems and update evidence. | PT5 |
| PT7 | Observe learners doing the transfer task, address their difficulties, and prepare release notes and live verification steps. | PT6 |

PT3 is the first reviewable implementation slice. The feature's first release includes PT1 through PT6; learner observations in PT7 must retain their actual status and inform subsequent corrections.

## Validation and success

Test route parsing, malformed IDs, provider changes, independent tasks, and forbidden example transitions. In particular, show that a configured failed required check prevents the example's merge, and that a merely recommended check is not represented as an enforced server rule. Never grant approval for an old revision to a new revision unless the authored policy explicitly permits it.

Run actual disposable-repository fixtures for the shared commit, branch, push, fetch, and follow-up history. Local bare remotes establish Git outcomes; they do not establish provider authentication, review enforcement, or hosted CI behaviour. Check the three CI examples with the relevant provider validation facilities and disposable hosted runs where available. Record unexecuted provider cases as such.

Exercise browser journeys against source and the built artifact: direct links, reload, Back/Forward, provider switching, comparison use, reference/recovery returns, copy feedback, invalid routes, and existing analyzer and learning paths. Confirm that browser examples make no provider requests and store no learner input. Run the existing tests and build checks for the implementation.

For the optional hosted walkthroughs, record the product, date, visibility, account role, plan assumptions, and observed outcome. Link checks alone cannot establish that a walkthrough works. Do not claim the guide can grade a learner's real account or repository.

Observe at least three learners, including a Git beginner who has completed the prerequisites and someone familiar with one platform. Ask each to use a second platform for the changed task. Record whether they independently identify the target branch, distinguish a commit from a review request, locate a failed check, choose a justified next action, and identify a useful distinctive feature with its prerequisites. Treat these sessions as formative evidence, not a statistical effectiveness claim. Repeat failed tasks after correcting the material.

The engineering release is ready when all seven lessons and three provider paths are complete, factual claims have sources and conditions, existing flows still work, and the relevant automated and manual checks have recorded results. Teaching effectiveness and any unavailable human accessibility checks remain separate evidence statuses.

## Content maintenance and later scope

Review platform claims before release, then include them in the project's normal quarterly content review. Authentication changes, menu changes, product notices, and broken documentation links should prompt an earlier review. This is a maintenance recommendation, not a request to create scheduled automation.

Keep plan, product, visibility, role, configuration, and review date close to claims that depend on them. Bitbucket workspace provisioning affects administration and built-in issue/wiki availability; do not teach those capabilities as universal. [Workspace differences](https://support.atlassian.com/bitbucket-cloud/docs/what-is-a-workspace/).

Avoid fixed pricing, free-minute comparisons, exhaustive feature checklists, and assertions that a capability is exclusive without current evidence. For moving hosts, teach that changing a remote changes Git configuration; issue discussions, reviews, permissions, secrets, and CI settings require a separate migration assessment. [Git remote](https://git-scm.com/docs/git-remote).

Potential later additions are deeper hosted CI labs, self-managed product guidance, provider CLI/API exercises, and a migration module covering platform metadata, LFS, submodules, registries, and deployment settings. Add these when learner observations demonstrate the need. AI product comparisons require their own current review and are outside this first release.
