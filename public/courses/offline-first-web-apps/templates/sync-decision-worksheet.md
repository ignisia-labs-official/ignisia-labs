# Sync decision worksheet

Answer these questions for one screen or action at a time. The answers point to a caching strategy, a write path and a retry rule. Copy the block for each action.

Action name:
Screen:
Record type:
Date:

## 1. Read path

What does the screen read?

Does a stale copy cause harm? Choose one.

- No harm if it is a few minutes old: stale-while-revalidate or cache first for versioned assets.
- Some harm, freshness matters: network first with a cached fallback.
- Never show stale data: network only, and show an honest offline message.

Chosen read strategy:

Why:

What is the fallback if both cache and network fail?

## 2. Write path

Is this a create, update or delete?

What is the smallest record the server needs?

Can two devices edit the same record?

- Yes: you need a version check or merge rule.
- No: an idempotency key and an append-only outbox may be enough.

What does the user see before the server answers?

What does the user see if the server never answers?

## 3. Idempotency

What random key will you generate once per action?

Where is that key stored before the first send?

What does the server do when it sees the same key again?

Unique store for keys:
Saved response to return:
How long keys are kept:
What happens to sensitive fields in the key? They must not be in it.

## 4. Retry rule

Which failures should retry?

- Network error or timeout: retry with backoff.
- Server 5xx: retry a limited number of times with backoff.
- Validation 4xx: do not retry. Ask the user to fix the data.
- Auth 401 or 403: pause and ask the user to sign in again.

First retry delay:
Maximum delay:
Maximum age of a queued item:
Maximum attempts:
What happens after the last attempt:

## 5. Flush triggers

Tick every trigger that will call the same flush function.

- App start
- `online` event
- Page becomes visible
- After a new local write
- Background sync event, if supported
- Manual "Sync now" button

How do you stop two flushes from running at once?

## 6. Conflict rule

What is the version field called?

What does the server do when a version is old?

What does the user see?

## 7. One-sentence summary

Write the whole behaviour in one sentence a user could understand.

Example: "A note is saved on this phone first. It sends when you have signal, retries safely, and never creates two copies."
