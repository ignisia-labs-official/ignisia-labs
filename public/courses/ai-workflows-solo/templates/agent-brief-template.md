# Agent brief template

Use this before you open an agent or start a long chat. Fill every field. If you cannot fill "Done when", you are not ready to delegate the task. Keep the brief short enough to read in two minutes.

Copy the block below into your task file or the first message.

---

## Agent brief: [short task name]

**Date:** [YYYY-MM-DD]
**Owner:** [your name]
**Risk level:** [low / medium / high]
Low means a draft or local change you can undo. High means users, money, private data, production, public posting or anything hard to reverse.

### 1. Outcome

[One or two sentences. What will exist or be true when this is finished? Use a verb and a noun. "Add an offline status message for a saved meal-plan edit" is better than "improve offline mode".]

### 2. Context

- Product or project: [name and one-line description]
- Who it is for: [user or audience]
- Relevant stack or format: [language, framework, file type, publishing channel]
- Starting state: [what exists now, with file paths or links]
- Sources the agent may use: [list files, product fact sheet, URLs or pasted text]
- Facts the agent must not change: [pricing, product claims, legal text, user data]

### 3. In scope

- [Deliverable 1]
- [Deliverable 2]
- [Deliverable 3]

### 4. Out of scope

- [Thing the agent must not touch]
- [Feature or section to leave alone]
- [Dependency, schema or design change that is not allowed]

### 5. Constraints and rules

- [Technical constraint, for example: do not change the stored data format]
- [Dependency rule, for example: do not add a package the repo does not already use]
- [Style rule, for example: plain English, short sentences, active voice, no hype]
- [Privacy rule, for example: do not open `.env`, private user data or secrets]
- [Truth rule: use only the named sources. Say "not verified" when evidence is missing. Never invent a number, quote, review or test result.]

### 6. Done when

These are checks, not wishes. Each line should be something a person or a command can verify.

- [ ] [Check 1: for example, the existing test command exits with status 0]
- [ ] [Check 2: for example, a new test covers the offline edit, the saved status and a later sync]
- [ ] [Check 3: for example, no file outside this list changed: ...]
- [ ] [Check 4: for example, every factual claim has a source or the label "our field experience"]

### 7. Evidence to return

Return all of these in your final message:

1. The commands you ran and their exit status.
2. The relevant output, including failures.
3. A list of files or sections changed.
4. A list of requirements you could not verify.
5. Any assumption you made that was not in this brief.

Do not write "done" or "all tests pass" without the command and output.

### 8. Stop and ask if

- A change to [protected data, schema, price or legal text] looks necessary.
- A check fails twice for the same reason.
- The work needs a file, tool or permission outside the agreed scope.
- A source conflicts with another source or with the product fact sheet.
- The next step would post, merge, deploy, send, pay or delete anything.

When you stop, return: what you tried, the exact error or conflict, and your best next option.

---

## How to use it well

1. Fill the brief before the chat grows long. A fresh session with a complete brief beats a long session with a vague start.
2. Ask for a plan first. Approve the plan, then allow one small step of work.
3. Put checks in the brief, not only in your head. If a command can check it, include the command.
4. Move repeated corrections into this template or the project instruction file. If a rule must never bend, move it to a real access control or hook instead of adding emphasis.
5. Keep one brief per task. Start a new brief for the next task so old context does not leak in.

## Quick self-check before you send

- [ ] A reader who knows nothing else would know what result you want.
- [ ] The agent knows what it must not change.
- [ ] The done checks can pass or fail.
- [ ] The evidence request would let you review without rerunning everything.
- [ ] A high-risk task has a named human approval step before any external action.
