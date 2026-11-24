# GitUnstuck learning and design improvement plan

**Implementation roadmap.** The starting-point review covered the core course and the initial seven-lesson platform track. The targets remain proposed where learner or hosted measurements are pending. See [current implementation evidence](learning-evidence.md), [the original learning plan](learning-implementation.md), and [the platform training plan](GITUNSTUCK_PLATFORM_TRAINING_PLAN.md).

The first priority is to make every lesson teach a learner exactly what to do, where to do it, what to expect, and how to verify it. Give both learning tracks one readable layout and one predictable way to move between lessons, examples, and reference material. Keep GitUnstuck useful during an incident by making the shortest safe path to recovery easy to find.

## 1. Starting point

The core course already has useful assets. It models repository states, exercises authored commands in disposable Git repositories, distinguishes file content from branch history, and has independent tasks. The platform track adds an important application of those skills. Its shared collaboration example, provider switching, and simulated review policies give learners a place to compare real differences. Retain those strengths.

| Finding in this checkout | Effect on the learner | First response |
| --- | --- | --- |
| Core, platform collaboration, and other platform lessons use three renderers with different outlines, feedback, and end-of-lesson navigation. See [lesson rendering](../index.html#L4848). | Learners have to relearn the interface when they change tracks. | Pilot a common shell on staging and platform collaboration before migrating the other lessons. |
| Some platform instructions require a live clone, request, or CI run even though the page introduces the task as a browser example. See [platform instructions](../platform-learning.js#L104). | Learners can read the answer but have no evidence to inspect without an account or prior setup. | Supply a usable browser fixture for each required exercise. Put account practice in a labeled, optional path. |
| A number of platform checkpoints store an instruction list beside a separate question and answer tuple. The core renderer can show the expected observation before asking for a prediction. | Often the action, question, and revealed result feel like separate activities. | Author a single checkpoint record. Present evidence in the order the exercise needs. |
| Core checkpoints can repeat setup and diagnostics. Platform checkpoints can rehearse the same publish or target-selection decision across collaboration, review, and transfer. | Repetition adds reading without always requiring a new skill. | Assign each concept a home lesson. Subsequent appearances should be a brief recall cue or a new decision with changed evidence. |
| The platform index defaults lesson links to GitHub and has a separate collaboration entry. The smaller platform lessons lack a route forward at the end. A platform-to-core conflict link does not provide an exact return to the platform checkpoint. | A learner can lose their provider or their place. | Carry context explicitly across lesson lists, references, recovery links, and cross-track exercises. |
| Existing mobile screenshots show long policy prose, a tall status panel, and several equally prominent review buttons. Some desktop comparison prose spans the full three-column width. | It takes extra scanning to identify the task and current result. | Keep a readable main column, group evidence, and distinguish the next action from tools like Compare and Reset. |
| Current evidence is strongest for Git fixtures and Chromium. Live hosted walkthroughs, learner sessions, and some assistive technology checks remain open. | Engineering checks cannot establish that a beginner can learn the material independently. | Record engineering, accessibility, hosted, and learner results separately. |

The starting-point findings above come from the worktree and existing screenshots. Timing and learner targets below are provisional until the first observation round.

## 2. Goals and measures

| Goal | Target for the improvement release | How to measure it |
| --- | --- | --- |
| **G1. Every checkpoint is actionable** | 100% of required checkpoints state the starting condition, where to act, concrete steps, and how to verify. Every browser exercise is solvable from supplied evidence. | Review every checkpoint against the authoring checklist. Have a reviewer follow each path from its direct URL, starting with the documented prerequisites. |
| **G2. One consistent course** | All six core lessons and seven platform lessons use the same reading shell and navigation contract. Setup stays optional. A valid old link opens the corresponding topic and checkpoint. | Route inventory and automated source/build checks. Include provider switching, reference return after reload, and browser Back/Forward. |
| **G3. Learners can start and recover their place** | In a formative round of six first-time users of the revised interface, at least five find the intended track and first action without a hint within 45 seconds. At least five return from a reference to the same checkpoint and continue unaided. | Start each timed task from a specified URL with setup completed where relevant. Record individual times, prompts, and where people got lost. |
| **G4. Learners can apply what they learned** | At least five of six participants in the relevant pilot solve a changed core or platform task unaided or with the built-in hint. At least four solve it unaided. Zero participants execute a command against the wrong repository while following the provided exercise. | Assess repository evidence or the decisions the learner makes from the unseen case. Record unaided, built-in hint, facilitator hint, and incomplete separately. |
| **G5. Reading and controls are accessible** | No known critical accessibility defect in the required journeys. Keyboard-only navigation, visible focus, screen-reader feedback, color contrast, and reflow pass the checks in section 8. | Run automated checks and manual observation. Record browser, viewport, zoom, theme, assistive technology, and any unresolved issues. |
| **G6. Guidance is accurate and maintainable** | Each required exercise has one owner in the curriculum map. Every displayed runnable Git example has an executed fixture where practical. Platform walkthrough claims have a source, product scope, and verification date. | Build-time content checks, editorial inventory, actual Git fixtures, and hosted verification records. |
| **G7. The full site supports the next useful action** | At least 18 of 20 benchmark queries put the intended reference in the first three results. All benchmark search results honor the selected filters. At least four of five guided recovery tasks lead to the correct card or next evidence-gathering action. All sampled high-risk cases show their preflight before the mutating step. | Use a fixed set of realistic queries and synthetic error cases. Assess the top results and recovery handoff. |

Small cohorts help find problems. Treat these thresholds as product decision points. Report the counts and observed failure modes rather than generalizing to all learners. If a timing target proves unrealistic, document why and revise it after comparing the same task on both versions.

## 3. Curriculum and ownership

Keep two pathways in Learn Git. **Git fundamentals** teaches local and distributed Git. **Work with hosted repositories** applies those skills to collaboration on GitHub, Bitbucket Cloud, and GitLab. The learner can start in either track. Recommend fundamentals only where a platform activity depends on them.

| Track and lesson | Main skill it owns | Practice evidence or transfer |
| --- | --- | --- |
| Optional setup | Confirm the shell, Git version, practice directory, and repository identity. | Open a fresh practice directory and confirm its path before initialization. |
| Fundamentals 1. Inspect a repository | Read status, locate the repository, and choose the next read-only command. | Find a staged change, an unstaged change, and an untracked file in a new sample. |
| Fundamentals 2. Choose what to commit | Explain the working file, index, and commit as distinct snapshots. | Stage version B, edit to C, and independently prove which version was committed. |
| Fundamentals 3. Read history | Use history and diffs to explain what changed and identify the relevant commit. | Diagnose a surprise from a new two-file history. |
| Fundamentals 4. Work with branches and merges | Follow branch tips and explain a fast-forward, a divergent merge, and a conflict. | Resolve a small changed conflict in an optional extension once the main branch exercise is clear. |
| Fundamentals 5. Exchange work with a remote | Separate local, remote-tracking, and shared refs. Inspect before integrating. | Use two working copies and a bare remote to explain what a fetch or push changed. |
| Fundamentals 6. Recover safely | Choose an action from where the change lives and whether it is shared. | Diagnose a new case, preserve unrelated work, and verify the resulting state. |
| Hosted 1. Git and the hosting platform | Identify when a file, commit, pushed branch, and review request become visible. | Sort actions and evidence using a local and remote timeline. Recall staging through a link. |
| Hosted 2. Find and connect | Match the repository's full identity. Distinguish authentication, repository access, branch policy, and a fork. | Compare two clone paths and interpret specific read or write evidence. Start with a fresh clone only in account mode. |
| Hosted 3. Propose a change | Open and inspect a request targeting the intended branch. | Inspect the diff and choose source and destination on a selected host. Retain the existing collaboration route and map any moved checkpoints. |
| Hosted 4. Review and unblock | Interpret feedback, conflicts, permissions, checks, and the policy for the current revision. | Classify several changed cases and locate the evidence that justifies the next action. |
| Hosted 5. Understand automated checks | Match trigger, job or step, revision, runner, and result. | Read a supplied failed run, find the cause, and verify the replacement run belongs to the new commit. |
| Hosted 6. Recognise distinctive tools | Choose a capability from a team need and identify its prerequisites. | Compare a cloud editor, Jira build or deployment tracking, and a preview environment. Hands-on product labs are optional. |
| Hosted 7. Transfer to another provider | Apply several skills together in unfamiliar conditions. | Work from a new request with a different branch, revision, or blocker. Put repository migration inventory in a linked optional guide. |

Use a simple project vocabulary across the tracks, such as meeting notes and a checklist. Each locally executable lesson should have a reproducible fresh starting state. Learners who deep-link must know whether the exercise starts fresh or builds on prior actions, and how to recreate that state.

Adopt a rule for editorial repetition. A concept receives one full explanation. Reuse is justified when it prompts recall, checks an important precondition, or asks the learner to make a different decision. For example, teach the mechanics of `git fetch` in Fundamentals 5. In a hosted conflict lesson, show the precise preflight and link back when the learner needs the mental model. Keep any safety-critical instruction beside the command it governs.

## 4. Lesson and exercise standard

### Lesson structure

1. **Orientation.** One outcome written as an action the learner can demonstrate. Include an approximate time, prerequisites, and the practice mode. Keep setup and troubleshooting available without repeatedly interrupting later checkpoints.
2. **Guided checkpoints.** Each checkpoint changes or inspects a meaningful state. Use the same sequence described below and a named position in the outline. Keep background in a disclosure or directly relevant side note.
3. **Independent practice.** Change the evidence, constraints, or destination. Include a built-in hint, a worked answer the learner can reveal, and a concrete verification criterion.
4. **Next lesson.** Offer a single next action in the pathway, with access to the outline. Exploratory and deep-link readers can move freely without mandatory quiz completion.

### Checkpoint structure

| Field | Authoring standard |
| --- | --- |
| Task | Start with a verb and identify the object. Prefer “Choose the target branch” to “Working with requests.” |
| Starting state | Give the necessary file, ref, request, or revision. State what the learner sees before acting. |
| Where to act | Label Browser example, Practice terminal, or Optional hosted practice. Give the exact panel, shell, repository, or page. |
| Actions | Use ordered steps. Show one decision or operation per step. Identify the working directory and supply actual commands with correctly escaped, individually copyable text. Explain replacements beside any placeholder. |
| Expected evidence | Show the relevant content, diff, commit, reference, or status. Say which details may vary. Provide a next check when the expected result is absent. |
| Feedback | Explain why the evidence supports the result. Offer feedback about the likely misconception. Place predictions before the outcome they ask about. |
| Resources | Link to the one relevant command, recovery, or provider source. Carry a validated return to the originating checkpoint. |

Use authored browser fixtures for every required activity. Provide a text equivalent for interactive state. Illustrative results must be labeled, with an actual “show result” or choice to inspect when ordering matters. Terminal and hosted practice display their own prerequisites and verification. Avoid instructions like “check the log” without showing where to find it, which run to select, and what to look for.

Alternate worked examples with independent practice. Add short retrieval prompts only where recall helps the next decision. Reduce scaffolding over the pathway while keeping concrete instructions in the walkthrough. Treat these as instructional design choices to test with GitUnstuck learners. [What Works Clearinghouse practice guide](https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published).

### Worked specification for the CI failure checkpoint

**Outcome.** Use the run's revision and log to distinguish a failed file check from a job that has not run.

**Browser fixture.** Show two runs for `docs/clarify-note`. The older revision `c1` passed. The latest revision `c2` failed. Show an excerpt for each run and identify the check command `test -s notes.txt`. In the failed run, supply evidence that the file exists with zero bytes.

1. Select `c2` from the run list and open the failing check.
2. Find the line where `test -s notes.txt` returned exit code 1. Inspect the recorded file size for that checkout.
3. Choose the next action. Restore nonempty content in the practice branch and run the check for the resulting commit.
4. Reveal the illustrative next run. Confirm it belongs to the new revision and that the check passed. Inspect any separately required review.

The independent case changes the evidence. The job is pending and the command has never started. The correct next action is to check scheduling and runner availability, not to edit the file. The optional hosted version names the actual product, CI file, platform-specific navigation, disposable repository, runner requirements, and any resource allowances. It asks the learner to reproduce and verify the same pass/fail outcome. [GitHub Actions workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows), [Bitbucket Pipelines](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/), [GitLab first pipeline](https://docs.gitlab.com/ci/quick_start/).

## 5. Navigation and visual design

### Learn hub and lesson shell

- Put both pathways near the top of Learn Git. Give each a one-sentence outcome, audience, and a single start action. Make a full lesson outline available. Move illustrations and comparisons into places where they help answer a question or into linked reference pages.
- Give each lesson the same order. Show pathway and lesson, current checkpoint, current provider if useful, task, practice and evidence, then movement. Keep the setup and worked answer disclosures predictable.
- Use a compact expandable checkpoint list on narrow screens and a quiet sidebar if there is room on desktop. The current checkpoint should be readable as text, linked for sharing, and identifiable to assistive technology.
- Use links for navigation and buttons for changing example state. Use one visually prominent action per checkpoint. Place reset and compare near the controls or evidence they affect. Label any reset as applying to the browser example.
- Preserve platform choice across steps and neighboring lessons. Offer Compare only where terminology, policy, or evidence differs meaningfully. Keep shared actions in one place.
- Return from a reference, core lesson, or recovery recipe to the precise originating checkpoint and provider where supported. Clear incompatible return context and give a useful fallback for invalid or retired routes.
- Start with URL-based resumption. Consider a small “Resume lesson” link only if observation shows return visits need it. If implemented, store only an allowlisted location and provide a clear reset. Answers and pasted terminal output stay out of URLs and persistent storage.

### Design standards

| Area | Standard |
| --- | --- |
| Typography | Keep the existing visual identity and local/system fonts. Start body at 16–18 CSS px at default scale, line height around 1.5–1.65, prose at approximately 60–72 characters per line. Use monospace for commands and literal output. |
| Composition | Use a small, documented spacing scale and consistent alignment. Limit surface styles to the reading area, evidence or command blocks, and meaningful callouts. Give the current task enough contrast to anchor the view. |
| Commands and outputs | Distinguish editable file content, commands, and output with text labels. Keep copy feedback by the command and offer text selection if clipboard access fails. Keep long lines scrollable inside the block where necessary. |
| Visual explanations | Show diagrams and tables when the relationship is the lesson, such as comparing file states or tracking refs. Present simplified text beside each diagram. Use shared terms and meaningful labels for before and after. |
| Status | Show a text label plus color where useful. Distinguish blocked, pending, passed, and recommended with plain words. Keep keyboard focus visible and say what changed without repeating an announcement. |
| Accessibility | Target relevant WCAG 2.2 AA criteria. Normal text should meet 4.5:1 contrast, large text 3:1, and applicable controls and meaningful graphics 3:1. Adopt 44 × 44 CSS px as the project target for primary touch controls. Check applicable AA target size criteria separately. Keep focused elements fully visible as a project goal. [WCAG 2.2](https://www.w3.org/TR/2023/REC-WCAG22-20231005/). |

Produce one desktop and one mobile wireframe for the hub and lesson shell before applying the design everywhere. Include the first checkpoint, a middle checkpoint, a reference return, a prediction result, and a provider comparison. Review screenshots of the real rendered pages in both themes once the pilot is implemented. An attractive result should come from clear hierarchy, readable type, useful diagrams, and consistent interactions.

## 6. Improvements beyond learning

| Priority | Improvement | Concrete first increment and measure |
| --- | --- | --- |
| High | Make recovery guidance faster to scan | Standardize the result order across representative cards. Show what the output establishes, the next read-only check, when to stop, the smallest applicable action, and how to verify it. Compare common cases such as a detached HEAD, rejected push, and ambiguous hook rejection. |
| High | Improve task search | Add a maintained synonym list for plain language, command names, and common short errors. Rank exact command and title matches ahead of prose. Apply search and filters together. Today a nonempty query bypasses category and risk filters. Benchmark queries such as “undo last commit keep files”, “inspect incoming changes”, and “fetch without merge”. Preserve valid deep links and improve no-result recovery. [Search implementation](../index.html#L3771). |
| High | Join Learn, Fix, and Reference | Add one relevant cross-link at common handoffs. A rejected-push card can lead to the matching practice checkpoint. A lesson can lead to the exact reference or recovery card and back. |
| Medium | Give learners a safe practice index | Group existing fixtures by skill and show which run in the browser, in Git, or on a hosted account. Pilot one downloadable or copyable setup only if learners repeatedly struggle creating the practice state. Keep it inspectable and shell-specific. |
| Medium | Make provider comparisons easier to find | Add a short task chooser such as “review a change”, “diagnose a failed check”, or “compare branch rules”. Show version, role, configuration, and plan qualifiers where they affect the choice. |
| Medium | Improve printing and offline reading | Pilot a lesson print view containing the task, steps, verification, and notes. Check that controls, answers, and sponsor areas have an appropriate print treatment. Keep the site usable directly from its source and self-contained build. |
| Later | Add targeted review and capstones | Reuse authored material for 5-minute recall tasks and one realistic capstone per track. Expand when sessions show a specific gap, such as trouble checking staged content or identifying the latest CI run. |

Feature additions should have a learner or recovery problem, an observable outcome, and an owner. Keep accounts, points, certificates, and broad analytics out of this improvement release. The current static, local-first model keeps the tool accessible during learning or recovery. If the owner later wants to explore progress or feedback collection, define consent and data boundaries first.

Reference search currently serializes the typed query in the URL. Before expanding contextual links, consider a deliberate Share search control and keep unrestricted pasted text in the active tab. Continue to accept existing search URLs on entry. Verify that the analyzer and recovery paths cannot pass a terminal excerpt to a URL, persistent storage, analytics, or an external report. [Reference URL handling](../index.html#L4712).

## 7. Work sequence and deliverables

The following sequence assumes one active implementation stream. Estimates are rough working days for planning, excluding participant scheduling and waiting for hosted access. Split work by reviewable outcomes rather than delivering a single redesign commit.

| Phase | Approximate effort | Deliverables | Exit condition |
| --- | --- | --- | --- |
| 0. Baseline and decisions | 1–2 days | Inventory routes, lessons, repeated concepts, current content claims, existing test evidence and known gaps. Record reference screenshots and timed baseline tasks where feasible. Agree on the two track names, pilot lessons, and targets. | Each required behavior has a baseline or an explicit pending measurement. |
| 1. Pilot the lesson standard | 3–4 days | Write staging and hosted collaboration examples in the new contract. Add a no-account hosted fixture, one independent variant per pilot, hub and shell wireframes, route mapping, and scoped styles. | Both pilots work end to end on desktop and mobile. A reviewer can perform the first action and verify the result from the documented start. |
| 2. Unify navigation and fundamentals | 3–5 days | Migrate optional setup and the core lessons. Add shared track navigation, reliable deep links and return handling. Consolidate repeated setup and status prose while retaining step-specific guards. | All core outcomes and original routes pass. No lesson depends on remembering a hidden prerequisite. |
| 3. Fill and verify hosted lessons | 4–6 days | Migrate the platform lessons, add evidence fixtures and walkthroughs, review provider-specific instructions, and check the CI pass/fail examples and current product prerequisites. | All platform lessons can be completed in browser mode. Record the live results for each optional walkthrough and CI run, or label restricted material as illustrative and record the gap. |
| 4. Refine and test with learners | 2–4 days plus scheduling | Run moderated tasks, real accessibility checks, and visual review. Fix issues by impact, rerun failed tasks, and confirm the design survives different devices and learning paths. | Fix all critical issues. Record goal results for the tested cohorts and list unresolved noncritical issues explicitly. |
| 5. Land site-wide quick wins | 2–3 days | Improve a small set of recovery and reference journeys, test older links, and record the search benchmark. | Pass G7 and preserve existing recipe behavior, search filters, and local analyzer handling. |
| 6. Release preparation | 1–2 days | Run the validation matrix. Update one current status in README/evidence, prepare release notes, verify the release artifact, and document its prior known-good rollback target. | Evidence identifies the exact tested build and supported claims. Publish through the existing project release workflow when authorized. |

Start with the two pilots. Staging exercises file and index state, terminal commands, and prediction. Hosted collaboration exercises provider switching, reference return, and simulated policy. Together they expose the differences a shared design has to handle.

The first implementation review should be small enough to inspect in one sitting:

1. Document the two pilot starting states, known mistakes, and changed variants. Capture the current routes and screenshots for comparison.
2. Implement the shared shell for those two lessons, reusing the existing copyable command component. Define labeled blocks for a command, editable file, browser action, and evidence.
3. Put the staging prediction before the relevant result and give collaboration a complete no-account request with an actual fixture diff and current review state.
4. Exercise index entry, first action, checkpoint switching, reference return, and independent practice on both pilots. Check that provider switching preserves the task and that independent answers remain hidden until revealed.
5. Review the pilots against G1, G2, and G5. Resolve any issues that would repeat in the remaining lessons before migrating them.

## 8. Engineering and verification

### Implementation approach

Keep the existing dependency-free runtime and production build. Adapt the core and platform data to a small common presentation contract. Keep domain-specific Git state, hosted policy models, and test fixtures where they belong. Avoid a wholesale rewrite of the recovery analyzer, command engine, or existing artwork.

Suggested contract fields are track, lesson and checkpoint IDs, outcome, prerequisites, starting state, task, steps, expected evidence, feedback, independent variant, and source or related links. Model modes explicitly. Validation should catch missing fields, broken internal references, duplicate IDs, invalid provider mappings, and required activities without a browser fixture. Put shared strings in one place when they have the same meaning. Keep the Git test fixture and displayed actions derived from the same authored definitions where feasible.

Record a route compatibility map for existing core, platform, reference, and provider-help links. If lessons are regrouped, map moved checkpoints to the closest corresponding task. Validate both ends of contextual return links. Test invalid IDs, conflicting URL contexts, direct entry, reload, Back/Forward, and opening a new tab. Preserve existing analyzer input privacy and verify that any new persistence remains within its stated scope.

### Verification matrix

| Area | Required evidence |
| --- | --- |
| Git correctness | Run the existing analyzer, recovery, and learning suites. Execute any changed runnable examples in disposable repositories. Verify files, index, refs, and commit relationships as appropriate. Run Bash and PowerShell examples in their claimed shells. Either test any claimed oldest Git runtime or qualify it in the docs. |
| Content review | Follow each browser activity from the documented start. Compare actions with supplied evidence and answers. For every hosted fact, record official source, product, date, and prerequisites. Remove unsupported availability or plan claims. |
| Hosted behavior | Use disposable projects where access permits. Record trigger, revision, log outcome, role and relevant configuration for every platform. Mark the claims supported by real runs separately from example assumptions. Confirm credentials and private repository URLs are excluded from evidence artifacts. |
| Browser behavior | Run the main journeys against source and the built artifact. Use Chromium for the full set and sample focus, navigation and reflow in Firefox or another independent engine. Add a focused built-artifact check to CI when tooling is available. |
| Presentation | Check 320, 390, 768 and 1440 CSS-pixel widths in both themes. Check 200% native zoom and reflow at the 320 CSS-pixel equivalent. Review screenshots, text and non-text contrast, code and table scrolling, and the readability of long provider names and labels. |
| Assistive technology | Walk through the hub, a checkpoint, a reveal, a provider switch and a reference return with keyboard only and a real screen reader such as NVDA. Confirm reading order, named controls, current step, single useful status announcements, and focus that clears the sticky header. |
| Existing journeys | Test existing analyzer ambiguity and safety behavior, recovery deep links, search and filters, command copying with clipboard success/failure, and print output. Include a privacy check for URL, storage, logs, and requests. |
| Build and performance | Keep source and production artifacts aligned with existing checks and fingerprints. Capture compressed size and load behavior on the baseline and candidate. Investigate growth over 10% in the touched build, using the baseline captured for this release. Keep the main paths usable from local files. |

An inability to run a hosted or manual check must remain visible in the release notes or evidence. Automation may establish behavior of the artifact or simulation. Claims about a provider's rule engine or the learning value of the course require the corresponding observation.

### Learner observation protocol

Recruit a small mix of people new to Git and people who know Git on one host. If feasible, run six per track for track-specific gates. Use fresh variants and keep facilitator prompts neutral.

1. Start with “You need to choose which version of a file to commit” or “You know GitHub and need to propose a change on GitLab.” Record the first click and the first correct action.
2. Observe a guided checkpoint and one reference round trip. Note where instructions were missed, where people sought external help, and which labels were unclear.
3. Present an unseen case. For core, ask the learner to show which file content entered the commit while preserving an unstaged edit. For hosted, ask them to identify source and destination, select the current CI run, and explain a blocker.
4. Collect the selected actions and verifying evidence, time, wrong turns, and hint level. Ask what they expected and what changed their mind. Remove identifiers and avoid collecting terminal output from real repositories.
5. Fix serious issues first. Use a second comparable task with fresh participants where possible. Compare results by task and report what still causes difficulty.

## 9. Ownership and release decisions

Use one current checklist grouped by goal, with an owner, status, evidence link, and next action. Keep dated reports for prior releases as history. A practical split is content owner for curriculum and provider facts, implementation owner for the shell and routes, and reviewer for exercises, accessibility, and release claims. One person can hold several roles, but an independent pass is valuable for catching instructions that depend on prior knowledge.

A lesson is ready for review when its title states a task, its prerequisites and environment are explicit, its instructions are executable or interactable as presented, its evidence matches the action, and its independent task really changes the decision. A release is ready when the required journeys pass, the evidence distinguishes verified from illustrative hosted behavior, and there are no unresolved defects that put work at risk or prevent use of a required path.

Review provider claims before each relevant release and on a regular maintenance pass after release. Track the source, product, and last review date near the authored content. Treat changes in authentication, CI defaults, workspace organization, and review policy as reasons to recheck sooner. Revisit test coverage and lesson priorities after learner observations identify a specific gap.
