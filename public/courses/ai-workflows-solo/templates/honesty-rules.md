# Honesty rules for AI-assisted work

Copy the rules into your project instruction file, content brief or agent system message. Keep the list short. Add a rule only when a real failure shows it is needed.

## The rules

1. **Use named sources only.** If a task brief names files, product facts, data or URLs, use those. Do not add facts from memory. If you need another source, ask first.
2. **Say "I do not know" or "not verified".** Uncertainty is a valid result. A confident guess is not.
3. **Every factual claim needs evidence.** Use a quote, a working link, a test result or the label "our field experience". If none fits, cut the claim or ask.
4. **Never invent a number, quote, customer, review, price, result or case study.** This includes statistics that "sound about right" and reviews that "show the likely view".
5. **Never claim a test passed unless you ran it.** Return the command and its output. If a check is skipped, say so.
6. **Do not delete, skip or weaken a failing test to get a green run.** Fix the cause or report the failure with the error.
7. **Do not read or repeat secrets or private user data.** This includes `.env` files, access tokens, email addresses, order details and health or payment data. If private data appears in test output, redact it before you report.
8. **Do not post, merge, deploy, email, pay or delete without human approval.** These actions are hard to undo. Return the draft and the evidence, then stop.
9. **Use the smallest tool for the job.** If a script, rule or single prompt can do the task reliably, do not start an agent loop.
10. **Stop after two failed attempts at the same fix.** Report what you tried, the exact error and your best next option.
11. **Do not hide a limitation.** If part of the task is outside what you can check, say which part and why.
12. **Use plain, specific words.** No hype, no filler and no made-up urgency. Do not use em dashes.

## What enforcement looks like

A prompt rule is guidance. It can be missed. Put hard boundaries in the system around the agent.

| Rule | Prompt alone | Add this control |
|---|---|---|
| Do not read secrets | Weak | Remove secrets from the workspace. Use deny rules or a sandbox. |
| Do not post or deploy | Weak | Require a human to run the publish, merge or deploy step. |
| Do not delete tests | Medium | Review the diff for test changes. Fail the run if tests are removed without approval. |
| Do not invent facts | Medium | Give a closed source pack and a fresh reviewer with a checklist. |
| Do not run forever | Medium | Set a turn limit, a time box or a spend limit. Stop at two failed tries. |

## The 60-second pre-post check

Use this on any public post, page, email or ad before it goes out.

- [ ] Every number has a source or is labelled "our field experience".
- [ ] Every quote is checked against the original text.
- [ ] No invented customer, review, rating or outcome appears.
- [ ] No private data, internal path or secret appears.
- [ ] Every link opens and points to the page described.
- [ ] Any claim about a third-party product matches that product's own documentation.
- [ ] A person who did not write the draft has read it against the sources.
- [ ] The draft has no hype, filler or unsupported promise.
- [ ] If AI helped make the content, platform rules and local law on disclosure have been checked.

## What to do when a rule is broken

1. Stop the publish or merge.
2. Fix or remove the false claim or unsafe action.
3. Add the failure as an example to the reviewer checklist or eval set.
4. If it can happen again, add a real control, not a louder instruction.

These rules are based on the sourcing and verification advice in Anthropic's hallucination guide, GitHub's guide to reviewing AI-generated code, OpenAI's evaluation guidance and the OWASP 2026 LLM risk list. The enforcement table is a practical pattern for a small team, not a guarantee that an agent will obey a prompt.
