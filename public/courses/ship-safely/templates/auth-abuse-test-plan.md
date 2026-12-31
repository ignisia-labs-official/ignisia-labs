# Auth and abuse test plan

Use this plan on a staging copy with two test accounts you own: **Account A** and **Account B**. Create one admin test account if the app has an admin area. Never run these tests on accounts or data that belong to real users.

- App and version:
- Tester:
- Date:
- Accounts used: A = ___, B = ___, Admin = ___

## How to record a result

- **Pass:** the app did the expected thing.
- **Fail:** the app did something else. Add the request ID, response status and a one-line summary. Do not paste tokens or personal data.
- **Blocked:** you could not test. Say why.
- **Severity:** P0 means data exposure, account takeover, payment loss or launch blocker. P1 means a weaker control. P2 means a minor issue.

If you find a P0, stop the launch and fix it before continuing.

## 1. Sign-up

| ID | Test | Steps | Expected | Result | Severity |
|---|---|---|---|---|---|
| SU1 | Normal sign-up | Sign up with an email you control. | Account is created but valuable features wait for email verification. | | P0 |
| SU2 | Duplicate email | Sign up again with the same email. | Clear error; no second active account; no hint that reveals a password. | | P1 |
| SU3 | Missing verification | Try to use a valuable feature before verifying. | Server refuses; client-only hiding is not enough. | | P0 |
| SU4 | Weak password | Submit a short or common password. | Rejected with a helpful rule; server enforces it. | | P1 |
| SU5 | Direct request, no browser checks | Send the sign-up request with valid fields changed to invalid types and lengths. | 400 error; no partial account. | | P0 |
| SU6 | Mass sign-up | Send 10 sign-ups quickly from one IP. | Rate limit returns 429 after the chosen threshold. | | P0 |
| SU7 | Disposable email | Sign up with a known disposable domain. | Blocked, held for review or limited, per your policy. | | P2 |
| SU8 | Email enumeration | Sign up or reset with a new vs existing email. | Responses do not reveal whether the email exists. | | P1 |

## 2. Sign-in and lockout

| ID | Test | Steps | Expected | Result | Severity |
|---|---|---|---|---|---|
| SI1 | Valid sign-in | Sign in as A. | Session starts; new session ID is issued. | | P0 |
| SI2 | Wrong password | Try five wrong passwords for A. | Generic error; per-username limit applies; A is not permanently locked. | | P1 |
| SI3 | One IP, many usernames | Try one password across 20 test usernames. | Per-IP limit applies even though each username has one try. | | P0 |
| SI4 | Many IPs, one username | Use two networks if available against A. | Per-username limit still applies. | | P1 |
| SI5 | Sign-out | Sign out as A, then replay the old cookie. | Old session is rejected by the server. | | P0 |
| SI6 | Session cookie flags | Inspect the cookie in browser developer tools. | `Secure`, `HttpOnly`, explicit `SameSite`; no token in `localStorage`. | | P0 |

## 3. Password reset

| ID | Test | Steps | Expected | Result | Severity |
|---|---|---|---|---|---|
| PR1 | Normal reset | Request a reset for A, use the link, set a new password. | Works once; old sessions are invalidated. | | P0 |
| PR2 | Reuse token | Open the same reset link again. | Rejected. | | P0 |
| PR3 | Expired token | Wait past the stated lifetime, then use the link. | Rejected with a clear message. | | P1 |
| PR4 | Another user's token | Request a reset for A and try to use it while signed in as B. | Only A's password can change. | | P0 |
| PR5 | Reset flood | Request five resets for A quickly. | Rate limited; no email flood. | | P1 |

## 4. Object access (the highest-value test)

Replace `:id` with a real record ID owned by B.

| ID | Test | Steps | Expected | Result | Severity |
|---|---|---|---|---|---|
| OA1 | No session | Request B's record at `/api/records/:id` with no cookie. | 401 or 404; no data. | | P0 |
| OA2 | Wrong user | Sign in as A and request B's record. | 403 or 404; no data. | | P0 |
| OA3 | Wrong user update | As A, send an update to B's record. | 403 or 404; B's record is unchanged. | | P0 |
| OA4 | Wrong user delete | As A, send a delete for B's record. | 403 or 404; B's record still exists. | | P0 |
| OA5 | List leak | Call the list endpoint as A. | Only A's records are returned. | | P0 |
| OA6 | Guessable IDs | Try numeric or sequential IDs. | Either not guessable or, more importantly, access check still blocks. | | P0 |
| OA7 | Admin route as user | Call an admin route as A. | 403; no admin data. | | P0 |
| OA8 | Client-only guard | Call the endpoint directly while ignoring the hidden button. | Server still refuses. | | P0 |

## 5. Payment and booking callbacks

Skip if not applicable.

| ID | Test | Steps | Expected | Result | Severity |
|---|---|---|---|---|---|
| WH1 | Valid callback | Send a correctly signed test callback. | Record updates once. | | P0 |
| WH2 | Bad signature | Change one byte of the signature. | Rejected; no write. | | P0 |
| WH3 | Replay | Send the same valid callback twice. | Second one is accepted or ignored safely; no double effect. | | P0 |
| WH4 | Browser-only success | Open the success URL without a callback. | Booking is not marked paid. | | P0 |
| WH5 | Amount mismatch | Send a callback with a different amount. | Rejected or flagged; no paid status. | | P0 |

## 6. Summary

| Severity | Found | Fixed | Accepted with reason |
|---|---|---|---|
| P0 | | | |
| P1 | | | |
| P2 | | | |

- Launch recommendation (Go / Hold):
- P0 items that block launch:
- Re-test date and result:
