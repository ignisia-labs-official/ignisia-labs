# Incident response card

Fill this before launch. Keep it where you can open it when you are stressed. This card is for a small web app. It does not replace legal or security advice.

- App:
- Incident owner:
- Backup contact:
- Status page or customer contact channel:
- Host dashboard URL:
- Payment provider dashboard URL:
- Repository and deploy URL:
- Secret store location (do not write secret values here):
- Last reviewed:

## 1. Decide the severity

| Level | Examples | First response |
|---|---|---|
| SEV1 | Data leak, account takeover, payment keys exposed, app down for all users, card data involved | Act now. Roll back or disable the route. Tell users if data was exposed. Get help. |
| SEV2 | Sign-up broken for a group, bot flood, one payment path failing, rate limit blocking real users | Act within the working day. Contain the impact. |
| SEV3 | Minor bug, single-user issue, noisy alert with no user impact | Log it and schedule a fix. |

When unsure, treat it as one level higher.

## 2. First 15 minutes

- [ ] Write the start time and who is responding.
- [ ] Write one sentence: what users see, since when, and what changed recently.
- [ ] Stop the bleeding with the smallest safe action:
  - [ ] Roll back to the last known-good deploy: ___
  - [ ] Disable the affected feature flag or route: ___
  - [ ] Add a temporary block or tighter rate limit: ___
  - [ ] Revoke the exposed key or token: ___
- [ ] Do not delete logs, accounts or messages. Keep evidence.
- [ ] Tell the incident owner and backup.

## 3. Playbook by type

### A. Secret key exposed (repo, bundle, log or screenshot)

1. Revoke the old key at the provider first. Do not wait to clean the history.
2. Create a new key with the least access it needs.
3. Put it in the secret store, redeploy, and confirm the old key fails.
4. Remove the secret from code and logs. If git history contains it, plan the rewrite and tell collaborators.
5. Check provider logs for use of the old key since exposure.
6. Record what was exposed and for how long.

### B. User data visible to the wrong account

1. Disable the affected route or deploy if you cannot patch in minutes.
2. Patch the access check on the server and add a test with two accounts.
3. Find which records were viewed or changed. Use request IDs and logs.
4. Tell affected users clearly: what data, when, what you did, what they should do.
5. Check local law and the advice of a qualified person before you send notices.

### C. Bot flood or mass sign-up

1. Raise friction on the abused route only: tighter limit, challenge, or hold new accounts for review.
2. Keep a path open for real users and support.
3. Block by account, session or network pattern, not by a whole country or all users of a browser.
4. Disable or hold the abusive accounts. Keep records for review.
5. Check whether verification emails, checkout sessions or other paid actions were triggered.

### D. Payment or booking failure

1. Do not mark anything paid by hand from a browser screen.
2. Compare provider events with your records. The verified webhook is the source of truth.
3. Replay failed webhooks safely if the provider supports it. Make handlers idempotent.
4. Refund or correct affected customers through the provider dashboard.
5. Add a test for the failed case.

### E. App is down or slow

1. Roll back the last deploy if the timing matches.
2. Check the host status page, database limits and error rate.
3. Disable expensive features if needed.
4. Tell users what you know on the status page or your usual channel.
5. After recovery, find the single change that caused it.

## 4. Communication

Use short, plain messages. Do not guess at causes.

- What happened:
- Who is affected:
- What we have done:
- What you should do:
- When we will update next:

Do not include personal data, tokens or exploit steps in public messages.

## 5. Recovery check

- [ ] Root cause is understood well enough to write one sentence.
- [ ] Fix is deployed and tested.
- [ ] Old keys are revoked, new keys work.
- [ ] Affected data or charges are corrected.
- [ ] Users who need to know have been told.
- [ ] Monitoring is back to normal.

## 6. After the incident (within 5 working days)

- Timeline: ___
- Root cause: ___
- What went well: ___
- What made it worse: ___
- One test or check that would have caught it:
- One checklist or alert changed:
- Owner and due date for the follow-up:

## 7. Details to fill after an incident

- Start and end time:
- Severity:
- Incident commander:
- Systems affected:
- Records or users affected:
- Notifications sent at:
- Follow-up review date:
