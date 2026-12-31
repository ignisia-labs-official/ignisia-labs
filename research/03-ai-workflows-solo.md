# Research note: AI workflows for one-person teams

Read date: 2026-12-31

Course 3 of Ignisia Courses. Promise: use AI agents to plan, build, test, score and post, with rules that keep output honest. This note is the evidence base for the course. It is written for one-person teams and small studios that use artificial intelligence (AI) coding or writing assistants and want a repeatable way to get useful work without giving up control.

## Overview

An AI agent is not a better autocomplete. In the useful sense, it is a large language model (LLM) that uses tools in a loop to reach a goal. It reads context, chooses an action, looks at the result and decides what to do next [S4]. That makes an agent good at open-ended work, such as fixing a bug that touches several files. It also makes an agent harder to predict than a script. It can take a wrong turn, repeat a failed action or produce a confident answer that is not true [S4][S16].

For a one-person team, the value is clear: an agent can carry a task through planning, drafting, coding, testing and polishing while one person keeps the judgment and the final say. The risk is also clear: there is no manager, no separate quality team and no second developer to notice a broken assumption. The workflow must supply those missing checks.

This course treats the agent as a capable junior teammate with tools, not as an autopilot. The pattern has four parts:

1. A clear brief that states the outcome, the limits and what "done" means.
2. A small step of work with a way to undo it.
3. A check the agent can run that returns pass or fail.
4. A human review before anything is posted, merged, paid for or deleted.

The sources support each part. OpenAI's agent guide recommends clear instructions, defined actions, edge cases and human intervention for high-risk steps [S3]. Anthropic recommends starting with the simplest solution and adding agent complexity only when it proves useful [S4]. Anthropic's Claude Code guidance puts the point sharply: a model stops when the work looks done, so give it a check to run and ask for evidence [S5]. OWASP's 2026 list of the top 10 risks for LLM applications puts prompt injection first and excessive agency third, which is why permissions and approvals belong in the workflow from day one [S14][S15].

The goal is not to remove the human. The goal is to spend human attention on the few decisions that matter and let repeatable checks cover the rest.

## Key ideas

### 1. Choose a workflow for known work and an agent for open-ended work

Anthropic separates workflows from agents. A workflow follows code paths that the developer sets in advance. An agent directs its own process and chooses tools as it goes [S4]. Most repeatable tasks, such as formatting a file or sending a weekly report, are cheaper and safer as a script or a short workflow. Agents fit open-ended tasks where the number of steps is hard to predict, such as a multi-file code change or a research question that needs several searches [S3][S4].

The practical rule for a solo builder: if you can write the steps as a checklist, write the checklist. Use an agent only where judgment is needed, and keep a human checkpoint on any action that is hard to undo.

### 2. A brief is a small specification, not a wish

A prompt that says "make the app better" gives the model no target. A useful brief says what the result is, who it serves, what must not change, what sources or files to use and how the result will be checked. OpenAI recommends clear instructions, smaller steps, defined actions and branches for edge cases [S3]. Its prompt engineering guide shows the same shape: identity, instructions and examples, with reusable rules kept separate from the changing request [S1].

Repository instruction files are a way to keep the stable rules in one place. GitHub Copilot reads custom instructions from `.github/copilot-instructions.md` for repository-wide guidance and from path-specific instruction files for narrower rules [S6]. Anthropic's guidance for Claude Code is to keep the instruction file short and write down only what the agent cannot learn from the repository itself [S5]. A long file of wishes gets ignored. A short file of project facts and check commands gets used.

### 3. Give the agent a check it can run

An agent can only tell whether work is done if it has a signal. Anthropic's Claude Code guidance says a model stops when the work looks done, and that "looks done" is all it has to go on when no test, build, linter or script can return pass or fail [S5]. The same page says to ask for evidence: the command that ran and its output [S5].

This is why tests and evaluations belong in the agent loop. An evaluation, or eval, is a structured test for a system whose output varies. OpenAI describes evals as a way to compare a prompt or model version against examples and to catch changes in quality [S2]. For a one-person team, an eval can be a small spreadsheet of ten real tasks with expected outcomes. It does not need a platform. It needs cases that look like real work, a clear pass rule and a habit of running it after every prompt change.

### 4. Work in small steps, with an undo button

A large agent run that changes twenty files is hard to review and hard to reverse. A short run with one goal is easier to check. Version control gives each step a known state to return to. GitHub's guide to reviewing AI-generated code starts with functional checks and asks the reviewer to verify that the code fits the project's intent [S7]. GitHub's own Copilot best practices say the tool can make mistakes, so people should understand, review and test its suggestions [S8]. That review is simple when the change is small.

Anthropic recommends testing agents in sandboxed environments and using stopping conditions such as a maximum number of iterations [S4]. For a solo builder, the simple version is a branch, a time limit and one task per session. Commit or save a patch before the next task. If the agent goes in circles, stop it and read the log instead of adding more instructions.

### 5. Know the difference between a preference and a rule

Some instructions are preferences: "prefer short paragraphs", "use early returns". Others are rules that must never bend: "never read `.env`", "never push to production without review". Anthropic's Claude Code guidance draws a clear line between non-deterministic instructions that the model decides how to follow and deterministic controls that the tool applies every time, such as hooks and deny rules [S5].

GitHub's Copilot documentation makes a related point: custom instructions are natural language guidance, and because AI is non-deterministic, Copilot may not follow them in exactly the same way every time [S6]. Neither source says prompts are useless. Both say prompts are the wrong tool for a hard boundary. Put secrets behind access controls, put irreversible actions behind human approval and keep prompts for judgment and style.

### 6. Truth needs a rule, a source and a second pass

Language models can generate text that is fluent but false. Anthropic's guidance on hallucinations lists practical controls: let the model say "I do not know", extract direct quotes from source documents, ask for citations and make the model retract any claim it cannot support with a quote [S16]. It also warns that these methods reduce hallucinations but do not remove them, so critical facts still need human checks [S16].

For a one-person team, the honesty rule has three parts. First, the agent may use only named sources or supplied product facts. Second, every factual claim in a public draft needs a link, a quote or a label such as "our field experience". Third, a fresh reviewer checks the draft against those sources before it is posted. That reviewer can be a second agent session or the person, but it must not be the same session that wrote the draft. Anthropic describes an evaluator-optimizer pattern where one call generates and another evaluates against clear criteria [S4]. Its Claude Code guidance also recommends a reviewer that has not seen the work being reviewed [S5].

### 7. Score the work before you ship it

A pass or fail check is enough for a test suite. For writing, design and ad quality, a scorecard is more useful. OpenAI's evaluation guidance recommends clear rubrics, examples of what different score levels look like, human review to calibrate automated scoring and a pass threshold in addition to a number [S2]. It also warns that model judges can prefer longer answers or be swayed by the order of options, so their scores must be checked against human judgment [S2].

A simple scorecard has six criteria, each scored from 1 to 5, with a short description of what a 5 looks like: correctness, evidence, scope, safety, honesty and clarity. The pass rule used in this course is 24 of 30 with no criterion below 3. A score below the threshold sends the work back with specific fixes. The score is a gate, not a decoration.

### 8. Limit what the agent can reach

OWASP ranks prompt injection as the top risk for LLM applications in its 2026 list [S14]. The risk is not only a user typing "ignore your instructions". Instructions can arrive inside a web page, a document, an email, a tool result or saved memory. The model sees all of it in one context and has no reliable way to tell instructions from data [S14]. OWASP also ranks excessive agency third, with three root causes: too much functionality, too many permissions and too much autonomy [S15].

The workflow answer is least privilege. Give the agent the smallest set of tools and files it needs for the task. Keep secrets out of its reach with real access controls, not only a sentence in a prompt [S5]. Treat untrusted content as data and do not let it trigger tool calls or payments on its own [S14]. OWASP advises extra care when an agent combines untrusted input, sensitive data and a state change or external message [S14]. Those three together are the high-risk case that needs per-action human approval.

### 9. Plan governance for a team of one

NIST's AI Risk Management Framework (AI RMF 1.0) organizes risk work into four functions: govern, map, measure and manage. Govern runs across the other three. Map sets context, measure tests performance, and manage allocates resources to the risks that remain [S12]. The framework is voluntary. NIST also publishes a Generative AI Profile, a companion resource with suggested actions for generative AI risks [S13].

A solo builder does not need a compliance department to use the idea. "Govern" can be one page that states which tasks an agent may do alone, which need approval and which are off limits. "Map" can be a short list of where the agent touches real users, money or private data. "Measure" can be the scorecard and test results. "Manage" can be a fix-by date and a named owner, which is simply you. NIST's functions are a useful checklist for deciding where to spend care [S12].

### 10. Design the human handover

The agent will fail. Google's People + AI Guidebook recommends assuming that errors cannot be wholly prevented and designing a path forward: clear messages, honest acknowledgement, practical next steps and a manual option when the agent cannot finish [S10]. Microsoft's Guidelines for Human-AI Interaction include support for efficient correction when the system is wrong, clear explanations of why it acted, and notification of the consequences of user actions [S11]. The same design thinking applies when the "user" is you and the "system" is your agent.

For the human handover to work, the agent must leave a trail: what it changed, what it ran, what passed, what failed and what it could not verify [S5]. Then the person can approve, correct or roll back in a few minutes. Feedback from that review should change the brief, the checks or the rule set for the next run [S9][S11]. That is how a solo workflow gets better without adding staff.

## Supporting details

### What the sources say behind each idea

| Idea | Facts and examples from the sources | Sources |
|---|---|---|
| 1. Fit the tool to the task | Anthropic defines workflows as LLM calls and tools on predefined code paths, and agents as systems where the model directs its own process and tool use. It recommends the simplest solution first and notes that a single LLM call with retrieval and examples is often enough. Agents can handle open-ended problems, but they bring higher cost and the chance of compounding errors. | [S4] |
| 1. Fit the tool to the task | OpenAI says agents are suited to complex decision-making, difficult-to-maintain rules and heavy use of unstructured data. Agent instructions should break tasks into smaller steps, define a clear action or output for each step and cover common edge cases. | [S3] |
| 2. Brief as specification | OpenAI's prompt guide uses three sections for a developer message: identity, instructions and examples. It advises putting reusable guidance in the first developer message, keeping prompts in code near the feature and adding fixtures and tests before changing a production prompt. | [S1] |
| 2. Brief as specification | GitHub Copilot custom instructions can be personal, repository-wide, path-specific or organization-level. Repository-wide instructions live in `.github/copilot-instructions.md`. Copilot may not follow custom instructions in exactly the same way every time. | [S6] |
| 2. Brief as specification | Claude Code guidance says to tell the model what it cannot see, keep `CLAUDE.md` short and use a written `SPEC.md` as the definition of done. It advises against filling the instruction file with architecture that the agent can read from the repository itself. | [S5] |
| 3. Give it a check | Claude Code guidance recommends a check that returns pass or fail: a test file, a build exit code, a linter, a fixture diff or a screenshot next to a mockup. It says to ask for evidence, meaning the command and output, because "all tests pass" on its own says little. | [S5] |
| 3. Give it a check | OpenAI defines evals as structured tests for variable AI output. It recommends defining the objective, collecting a dataset, defining metrics, running and comparing evals, then evaluating continuously. It lists "vibe-based evals" and ignoring human feedback as anti-patterns. | [S2] |
| 4. Small steps | Anthropic advises giving agents enough ground truth from the environment at each step, pausing at checkpoints, and using stopping conditions such as a maximum number of iterations. It recommends testing in sandboxed environments with guardrails. | [S4] |
| 4. Small steps | GitHub's AI code review guide starts with running tests and static analysis, then checking that the code fits the purpose and architecture. It warns to look for hallucinated APIs, ignored constraints, incorrect logic, and tests that were deleted or skipped instead of fixed. | [S7] |
| 5. Preference versus rule | Claude Code guidance separates what the model decides from what the tool itself enforces. Hooks, deny rules, sandbox settings and permissions are deterministic controls. The guidance suggests rules such as denying reads of `.env` and secret folders, and using a stop hook to send failing type checks back to the agent. | [S5] |
| 5. Preference versus rule | GitHub says custom instructions are most effective when they are short, self-contained statements and do not guarantee compliance. Instructions about testing, commits or review are useful context, but the features that use them vary by client. | [S6] |
| 6. Truth controls | Anthropic's hallucination guide recommends giving explicit permission to say "I don't know", asking for word-for-word quotes from long documents, requiring citations for claims and retracting claims that have no supporting quote. It states that these techniques do not eliminate hallucinations. | [S16] |
| 6. Truth controls | The OpenAI Model Spec lists honesty and transparency as one of five values and says models should represent facts, evidence, uncertainty, capabilities and actions truthfully. It also defines a chain of command for resolving conflicting instructions. | [S17] |
| 7. Score before shipping | OpenAI's evaluation guidance recommends human review of model outputs, examples for each score level, pass or fail thresholds and calibration of model judges against human labels. It names position bias and verbosity bias as known problems for model judges. | [S2] |
| 7. Score before shipping | Anthropic's evaluator-optimizer pattern pairs one call that generates with another that evaluates against clear criteria. It fits tasks where the criteria are clear and iteration produces measurable improvement. | [S4] |
| 7. Score before shipping | Claude Code guidance recommends a fresh reviewer that has not seen the conversation or the code being written, and gives an example prompt to review a diff against `SPEC.md` for gaps that affect correctness. | [S5] |
| 8. Least privilege | OWASP's 2026 prompt injection entry covers direct input and indirect injection through retrieved content, tool output, images, audio, video, memory and reasoning. It says there is no reliable prevention today and recommends architectural controls, including strict output schemas, least privilege and human approval when untrusted input, sensitive data and a state change meet. | [S14] |
| 8. Least privilege | OWASP's 2026 excessive agency entry names excessive functionality, excessive permissions and excessive autonomy as root causes. It describes damaging actions taken in response to unexpected, ambiguous or manipulated model output. | [S15] |
| 9. Governance for one | NIST AI RMF 1.0 defines four core functions: govern, map, measure and manage. Govern is cross-cutting. NIST says actions in the framework are not a checklist and are not necessarily an ordered set of steps. | [S12] |
| 9. Governance for one | NIST AI 600-1 is a cross-sectoral Generative AI Profile and companion resource to the AI RMF. Its tables pair suggested actions with generative AI risks and AI actor tasks. | [S13] |
| 10. Human handover | Google's People + AI Guidebook says errors are inevitable, error messages should acknowledge mistakes and explain limits, and users should get clear next steps or a manual path. It recommends stronger safety and recovery in high-stakes settings such as health or finance. | [S10] |
| 10. Human handover | Google's feedback chapter describes user feedback and system feedback, and says inline citations and links to sources help users verify content before using it. | [S9] |
| 10. Human handover | Microsoft's 18 Guidelines for Human-AI Interaction cover initial interaction, interaction during use, what to do when the AI is wrong and behavior over time. They include support for efficient correction, scoping services when uncertain, explaining why the system acted and encouraging granular feedback. | [S11] |

### Worked example: a brief that fails and a brief that works

The example task is set on Prepd, the free meal-planning web app from Ignisia Labs. Prepd works offline, syncs data and runs on a Cloudflare Worker with D1, with a Vercel deployment. No account is needed to try it. The brief below is an example for teaching, not a record of a real change.

**Brief that fails**

> Improve the offline mode in Prepd. Make it better and fix any bugs.

Why it fails:

- There is no single outcome. "Better" could mean faster sync, clearer status text, fewer conflicts or a new feature.
- There is no boundary. The agent may rewrite storage, touch the sync endpoint or change the interface.
- There is no check. Nothing can pass or fail.
- There is no rule about facts. An agent could invent a sync guarantee or a device limit.
- There is no review step. It invites a large change that is hard to verify.

**Brief that works**

> **Outcome:** When a user edits a meal plan while offline, show a clear "Saved on this device" status and keep the change in the local queue until sync finishes.
>
> **Context:** Prepd is a static meal-planning app with offline support and sync. Local data lives in the browser. Server sync runs through a Cloudflare Worker with D1. The app needs no account to try.
>
> **In scope:** The offline status message, the queued-change indicator for one meal-plan edit and one end-to-end test for the offline-to-online path.
>
> **Out of scope:** Account sign-in, schema changes, new sync conflict rules and changes to the Worker routes.
>
> **Constraints:** Do not change stored data formats. Do not add a dependency unless the repo already uses it. Keep the current visual style and the light theme. Do not claim sync happens until a request succeeds.
>
> **Method:** Read the existing offline code and tests first. Post a short plan and the files you expect to touch. Stop for approval before editing. Make one change at a time. Run the existing test command after each change.
>
> **Done when:** (1) The existing test suite passes. (2) A new test shows an offline edit, a saved-on-device status and a successful sync after the connection returns. (3) A failure during sync leaves the queued change in place and shows a retry message. (4) No out-of-scope file is changed.
>
> **Evidence to return:** The exact commands run, their exit status and the relevant test output. List any requirement you could not verify. Do not mark the task done without that evidence.
>
> **Stop and ask if:** A data format change looks necessary, a test fails twice for the same reason, or the work needs a file outside the agreed list.

The second brief takes two minutes to write and saves a long review. It turns the agent's freedom into a small, testable box.

### A rule set that keeps output honest

These rules can be copied into a project file and into the review checklist. Each one has a reason behind it.

1. **Use named sources only.** If the brief names a repository file, a product fact sheet or a set of URLs, do not add facts from memory. This follows the grounding advice in Anthropic's hallucination guide [S16].
2. **Say "I do not know" or "not verified".** Uncertainty is a valid result. A guess is not [S16].
3. **Attach evidence to every factual claim.** Use a quote, a link, a test result or the label "our field experience". A claim with none of these gets cut or fixed [S9][S16].
4. **Never invent a number, quote, customer, review, price or result.** This includes rounded numbers that "look about right".
5. **Do not claim a test passed unless you ran it.** Return the command and the output [S5].
6. **Do not delete or skip a failing test to finish.** Fix the cause or report the failure [S7].
7. **Do not read secrets, private user data or production credentials.** Keep these out of reach with access controls, not only a prompt rule [S5][S14].
8. **Do not post, merge, deploy, pay, email or delete without human approval.** These are state changes that are hard to undo [S14][S15].
9. **Use the smallest tool for the job.** If a script can check it, use a script. If one prompt can do it, skip the agent [S4].
10. **Stop after two failed attempts at the same fix.** Return the log, the error and your current best guess. This is a practical stopping rule, based on the idea of iteration limits and human intervention [S3][S4].

### Where the workflow can fail

| Failure | What it looks like | Control in this workflow | Source |
|---|---|---|---|
| Prompt injection | A web page, issue or document tells the agent to ignore its brief or send data elsewhere. | Treat fetched content as data. Keep tools narrow. Require approval before the agent combines untrusted input with sensitive data or an external action. | [S14] |
| Excessive agency | The agent edits production, sends a message or spends money because it can. | Least-privilege tools, read-only review agents, human approval for irreversible steps. | [S15] |
| Hallucinated facts | A fluent paragraph with an invented statistic, quote or case study. | Source-only drafting, quote checks, retract claims without support, human review. | [S16] |
| Hallucinated packages | The agent suggests a library that does not exist or is abandoned. | Check the registry, license and maintainer before installing. | [S7] |
| Test tampering | A failing test is deleted, skipped or weakened to get a green run. | Review the diff for test changes. Run the check yourself or read its output. | [S5][S7] |
| Silly automation | An agent is used for a task that a fixed rule could handle. | Choose a workflow or script first. Use an agent only for open-ended judgment. | [S4] |
| Runaway cost or time | The agent loops, re-reads the whole conversation or keeps retrying. | Short sessions, one task per session, a time limit and a stop rule. | [S4][S5] |
| Poor handover | The person cannot tell what changed or why. | Ask for a build log, changed files, checks and open questions. | [S5][S10] |

### Field experience and case studies

**What we built.** Prepd is a free meal-planning web app from Ignisia Labs. It works offline, syncs, runs on a Cloudflare Worker with D1 and deploys on Vercel. A person can try it without an account. Docket is Ignisia Labs' booking and payment tool for small businesses. These are product facts supplied by the studio for this course. We do not attach usage numbers, revenue, conversion rates or user quotes to them.

**Our field experience.** A small studio has no separate reviewer bench. The practical approach is to make the agent produce the evidence a reviewer would need: the brief, the plan, the diff, the check output and a list of open risks. The templates in this course follow that approach. The worked example above is a proposed task pattern for Prepd, not a claim that a particular change was made or that a result was measured. Where this note describes benefits of small steps or human review, those are reasoned recommendations from the cited guidance plus our own working judgment, not measured outcomes.

**What we do not claim.** We do not claim that an agent is always faster, that it removes the need for tests, or that a prompt rule can stop a determined attacker. The sources do not support those claims. OWASP is explicit that there is no reliable prevention for prompt injection today and that defense must be architectural [S14]. Anthropic is explicit that hallucination techniques do not remove hallucinations [S16].

## Steps

A practical procedure for one task, from brief to post. It fits a feature, an article, an ad or a data cleanup.

1. **Pick one task and rate its risk.** Write the task in one sentence. Mark it low risk (a draft, a local change, a read-only search) or high risk (anything that touches users, money, private data, production or public posting). High-risk tasks need a named human approval step before any external action.
2. **Write the brief before you open the agent.** Use the six parts: outcome, context, in scope, out of scope, constraints, done when. Add the evidence you want back and the stop conditions. The `agent-brief-template.md` has the fields.
3. **Gather the sources the agent may use.** Link the repository files, product facts and allowed URLs. For writing tasks, paste the source text or links. For coding tasks, name the test command. Do not tell the agent to "research it" when a small set of trusted sources will do.
4. **Set the boundaries outside the prompt.** Work on a branch or a copy. Remove secrets from the workspace if they are not needed. Give the agent only the tools and files it needs. For review work, use a read-only session. Keep irreversible actions behind a manual approval.
5. **Ask for a plan first.** Request the steps, the files or sections to change, the check to run and the main risk. Read the plan. Correct it before any edits. This is cheap to change and expensive to skip.
6. **Approve one small step.** Let the agent make one change or produce one section. Keep the diff small enough to read. Stop after a fixed time box, such as 20 to 30 minutes of wall-clock work, even if the task is not finished.
7. **Run the check and demand evidence.** Run the test, build, linter, eval set or source check. Read the actual output. If a check fails twice for the same reason, stop and review the assumptions instead of asking for a third try.
8. **Send the result to a fresh reviewer.** Use another agent session or a colleague who has not seen the work. Give the reviewer the brief, the sources and the diff or draft only. Ask for specific gaps against the brief, not general praise. Score with the six criteria: correctness, evidence, scope, safety, honesty and clarity. The pass rule used in this course is 24 of 30 with no criterion below 3.
9. **Fix and recheck.** Send specific fixes back to the worker. Re-run the same check. A second reviewer pass follows any change that touches facts, money, private data or public wording.
10. **Get human approval before any external action.** A person reads the final wording, the test evidence and the list of open risks. Then the person posts, merges, deploys, sends or pays. Save the approval and the evidence in the build log.
11. **Record what happened.** Fill in the build log and the scorecard. Note the prompt version, the model or tool, the check result and the reviewer. Keep one or two examples that failed so they can become new eval cases.
12. **Update the brief, rules or checks.** If the same correction appears twice, move it out of the chat and into the brief template, the repository instructions, a test or a deny rule. If it must never happen, use a deterministic control rather than stronger wording [S5].

### A time-boxed weekly loop

A one-person team can run the same loop each week without a heavy process:

- **Monday, plan:** choose three tasks, rate their risk and write the briefs.
- **Tuesday to Thursday, build and check:** one task per session, evidence saved, fresh review before approval.
- **Friday, improve the system:** review the scorecard, add one eval case, shorten one instruction file and remove one rule that belongs in a script.

This rhythm is our recommendation, not a finding from a study. Test it for two weeks and keep it only if the evidence shows it helps.

## Templates

All templates are plain text or CSV. They live in `public/courses/ai-workflows-solo/templates/` and are linked from the course page. Every template works on its own.

1. **`agent-brief-template.md`** gives the six-part brief, a done-check section, an evidence request and stop conditions. Use it before every agent task. The worked example in this note can be pasted into it.
2. **`honesty-rules.md`** is a short rule set for facts, sources, tests, privacy and approvals. Copy the relevant version into the project instruction file or the content brief. It works as a pre-post check for any public writing, and it shows which rules need a real access control instead of a prompt line.
3. **`agent-scorecard.csv`** scores each run from 1 to 5 on correctness, evidence, scope, safety, honesty and clarity. Use it to compare runs and to decide whether a result passes, needs fixes or should be rejected. Keep a row for failed runs too.
4. **`agent-scorecard-guide.md`** explains what a 1, 3 and 5 look like on each criterion, gives the accept, revise and reject rules and walks through a scored example. Read it once before you use the CSV.
5. **`build-log-template.md`** records the task, the brief, the plan, the files or sections changed, the checks run with their output, the reviewer's findings, the human decision and the rollback plan. Use one log per task.
6. **`content-review-checklist.md`** is a ten-minute review for anything that will be posted. It checks claims, quotes, numbers, links, images, privacy, disclosure, tone and sign-off. It can be used by a person or by a fresh reviewer agent with the source pack.
7. **`prompt-library.md`** has eight reusable prompts: planner, maker, checker, sourced researcher, independent reviewer, scorer, plain-English editor and post-publish reviewer. Each prompt has inputs, rules and an output format. Replace the placeholders instead of rewriting from scratch.
8. **`weekly-agent-plan.csv`** is a simple weekly board: day, task, agent role, risk, done check, approval needed, time box and status. Use it to keep one person from starting five agent tasks at once.

## Sources

[S1] OpenAI. "Prompt engineering." <https://developers.openai.com/api/docs/guides/prompt-engineering>. Supports message roles, identity, instructions and examples, few-shot prompting, prompt versioning in code, pinning snapshots and using tests and evals with prompts. Read 2026-12-31.

[S2] OpenAI. "Evaluation best practices." <https://developers.openai.com/api/docs/guides/evaluation-best-practices>. Supports the definition of evals, eval-driven development, eval design steps, anti-patterns, human evaluation, LLM judges and their biases, and edge cases. Read 2026-12-31.

[S3] OpenAI. "A practical guide to building agents." <https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents>. Supports when to use agents, model, tools and instructions, breaking tasks into clear actions, edge cases, layered guardrails, human intervention and starting small. Read 2026-12-31.

[S4] Anthropic. "Building effective AI agents." <https://www.anthropic.com/engineering/building-effective-agents>. Supports workflows versus agents, starting with the simplest solution, prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer, ground truth from the environment, stopping conditions, sandboxed testing and human review of coding agents. Read 2026-12-31.

[S5] Anthropic. "Best practices for Claude Code." <https://code.claude.com/docs/en/best-practices>. Supports telling the agent what it cannot see, keeping instruction files short, giving the agent a check to run, asking for evidence, fresh reviewers, deterministic controls, permission deny rules, secret protection, stop rules and cost-aware context use. Read 2026-12-31.

[S6] GitHub. "Custom instructions for GitHub Copilot." <https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions>. Supports repository, path, personal and organization instructions, `.github/copilot-instructions.md`, short self-contained instructions, and the limit that Copilot may not follow custom instructions consistently. Read 2026-12-31.

[S7] GitHub. "Review AI-generated code." <https://docs.github.com/en/copilot/tutorials/review-ai-generated-code>. Supports functional checks first, verifying context and intent, assessing quality, scrutinizing dependencies and hallucinated packages, spotting deleted or skipped tests, collaborative review and automation. Read 2026-12-31.

[S8] GitHub. "Best practices for using GitHub Copilot." <https://docs.github.com/en/copilot/get-started/best-practices>. Supports the rule that Copilot is a tool that can make mistakes, and that people should understand, review and test its suggestions with automated tooling. Read 2026-12-31.

[S9] Google People + AI Research. "People + AI Guidebook: Design AI feedback loops." <https://pair.withgoogle.com/guidebook/chapters/feedback-and-controls/design-ai-feedback-loops>. Supports user feedback, system feedback, explicit and implicit signals, clarification of intent, and inline citations that help people verify content. Read 2026-12-31.

[S10] Google People + AI Research. "People + AI Guidebook: Provide paths forward from failure." <https://pair.withgoogle.com/guidebook/chapters/errors-and-graceful-failures/provide-paths-forward-from-failure>. Supports assuming errors are inevitable, clear error messages that acknowledge mistakes, manual fallback, actionable next steps, verification and stronger safeguards in high-stakes settings. Read 2026-12-31.

[S11] Microsoft. "Guidelines for Human-AI Interaction." HAX Toolkit. <https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines>. Supports 18 evidence-based guidelines across initial interaction, during interaction, when the AI is wrong and over time, including efficient correction, scoping when uncertain, explaining actions, granular feedback and conveying consequences. Read 2026-12-31.

[S12] National Institute of Standards and Technology. "Artificial Intelligence Risk Management Framework (AI RMF 1.0)." NIST AI 100-1. <https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.PDF>. Supports the four core functions, govern, map, measure and manage, with govern as a cross-cutting function, and the point that the framework is voluntary and not a step-by-step checklist. Read 2026-12-31.

[S13] National Institute of Standards and Technology. "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile." NIST AI 600-1. <https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence>. Supports the profile as a cross-sectoral companion resource to the AI RMF, with suggested actions tied to generative AI risks. Read 2026-12-31.

[S14] OWASP GenAI Security Project. "LLM01:2026 Prompt Injection." <https://genai.owasp.org/llm2026/llm012026-prompt-injection>. Supports direct and indirect prompt injection through retrieved content, tool output, memory, images and other inputs, the lack of reliable prevention, architectural defenses, strict output validation, separate handling of untrusted content and human approval for risky agent combinations. Read 2026-12-31.

[S15] OWASP GenAI Security Project. "LLM03:2026 Excessive Agency." <https://genai.owasp.org/llm2026/llm032026-excessive-agency>. Supports the definition of excessive agency and its three root causes: excessive functionality, excessive permissions and excessive autonomy. Read 2026-12-31.

[S16] Anthropic. "Reduce hallucinations." Claude Platform Docs. <https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations>. Supports allowing uncertainty, extracting direct quotes, verifying claims with citations, retracting unsupported claims, iterative refinement and the warning that these methods do not remove hallucinations. Read 2026-12-31.

[S17] OpenAI. "Model Spec (2026/10/29)." <https://model-spec.openai.com/2026-10-29.html>. Supports the five values, including honesty and transparency and human agency, and the chain of command for resolving conflicting instructions. Read 2026-12-31.
