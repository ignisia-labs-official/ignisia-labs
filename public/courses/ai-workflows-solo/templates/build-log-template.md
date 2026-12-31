# Build log template

Use one log per agent task. It gives you evidence for the review, a record for next time and a rollback plan if something goes wrong. Write it as you go, not from memory at the end.

---

# Build log: [task name]

- **Date:** [YYYY-MM-DD]
- **Owner:** [your name]
- **Risk level:** [low / medium / high]
- **Brief version:** [v1 or link to the brief]
- **Agent and tool:** [model and tool name, if known]
- **Branch, folder or draft:** [where the work lives]
- **Time box:** [planned minutes]
- **Status:** [planned / in progress / waiting for review / needs fixes / done / stopped]

## 1. Goal in one sentence

[Copy the outcome from the brief.]

## 2. Sources allowed

- [File, product fact sheet or URL 1]
- [File, product fact sheet or URL 2]

No other factual sources were allowed. [Yes / No]

## 3. Plan the agent proposed

1. [Step]
2. [Step]
3. [Step]

Plan review: [approved as is / changed before work / rejected]. Changes: [what you changed and why].

## 4. What changed

| File or section | What changed | In scope? | Undo method |
|---|---|---|---|
| [path or section] | [short description] | [yes / no, approved] | [git revert, restore copy, edit back] |

## 5. Checks and evidence

| Check | Command or method | Result | Output or link | Notes |
|---|---|---|---|---|
| [tests] | [exact command] | [pass / fail / not run] | [short output or link] | [exit status] |
| [build or lint] | [exact command] | [pass / fail / not run] | [short output or link] | |
| [source check] | [who checked which claims] | [pass / fail] | [notes] | |

If a check was not run, say why.

## 6. Independent review

- **Reviewer:** [fresh agent session or person, not the worker]
- **Brief given to the reviewer:** [yes / no; include source pack]
- **Findings:**
  - [Finding 1, with location]
  - [Finding 2, with location]
- **Scorecard row:** Correctness [ ] Evidence [ ] Scope [ ] Safety [ ] Honesty [ ] Clarity [ ] Total [ ]/30
- **Decision:** [accept / revise / reject]

## 7. Fixes made after review

| Finding | Fix | Recheck result |
|---|---|---|
| [short finding] | [what changed] | [pass / fail] |

## 8. Human approval

- [ ] I read the final wording or diff.
- [ ] I checked the evidence, not only the summary.
- [ ] No secrets or private data are present.
- [ ] The approval covers only the action listed here.
- **Approved action:** [post / merge / deploy / send / pay / delete / none]
- **Approved by:** [name] on [YYYY-MM-DD HH:MM]

## 9. Open risks and unverified items

- [Item that is not verified and who should check it]
- [Known limitation or follow-up]

## 10. Rollback plan

If this causes a problem, do this:

1. [Revert the commit, restore the backup or unpublish the post.]
2. [Tell the affected person or channel, if any.]
3. [Add the failure to the checklist or eval set.]

## 11. Lesson for next time

- **What worked:** [one line]
- **What failed:** [one line]
- **Change to make:** [update the brief, add a check, add a deny rule, shorten an instruction file or do nothing]
