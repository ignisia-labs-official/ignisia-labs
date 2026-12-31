# Bot check test plan for sign-up

The goal of a bot check is to raise the cost of automated abuse without blocking real people. A successful token in the browser is not proof of anything until your server verifies it. This plan tests both sides: the server gate and the human path.

- App:
- Bot product and widget mode (managed / non-interactive / invisible / other):
- Expected widget action and matching server value (for example `data-action="signup"` and `expectedAction = 'signup'`):
- `EXPECTED_HOST` value and exact deployed hostname:
- Routes protected (for example `POST /signup`, `POST /password/reset`):
- Secret key storage location (never paste the key here):
- Tester and date:

## 1. Server verification: four failure cases

Every failure must stop the action before an account, email or booking is created.

| ID | Case | How to send it | Expected | Actual | Pass? |
|---|---|---|---|---|---|
| SV1 | Token missing | Call the route with no token field. | 400 with a generic message; no record created. | | |
| SV2 | Token forged | Send a random string as the token. | 400 or 403; no record created. | | |
| SV3 | Token expired | Load the form, wait past the provider lifetime, then submit. | Rejected with a clear retry path; no record created. For Turnstile the lifetime is 300 seconds. | | |
| SV4 | Token replayed | Capture one valid token, use it once, then send it again. | Second use rejected or, if provider reuse detection is eventual, another control stops the duplicate effect. | | |
| SV5 | Wrong or missing action, or wrong hostname | First confirm the widget has the expected action (for example `data-action="signup"`) and `EXPECTED_HOST` matches the deployed hostname. Then send a token with no action, a different action, a different widget or a different hostname. | Configured widget passes. Missing action, different action and wrong hostname are rejected. A plain widget with no action is rejected by a fail-closed check. | | |
| SV6 | Client-side bypass | Post directly to the route with a valid body and no browser widget. | Same result as SV1. The server does not trust a hidden field or a client flag. | | |
| SV7 | Verification service down | Simulate a timeout or 5xx from the verification call. | Clear retry message; no record created; failure logged without the token. | | |
| SV8 | Secret key exposure | Search client bundle and repo for the secret key. | Not present. Siteverify is called from the server only. | | |

For Cloudflare Turnstile, the server sends `secret`, `response` and optionally `remoteip` to the Siteverify endpoint and checks `success`, `hostname` and `action`. Fail closed: if the expected action is set, a missing action must be rejected, not allowed. Configure the widget with the action your server expects (for example `data-action="signup"`) and set `EXPECTED_HOST` to the exact deployed hostname before running SV5. A plain widget with no action will be rejected. Cloudflare's test secret keys always pass, return `example.com` as the hostname and include no `action` or `cdata`, so test the hostname and action checks with a real site key and secret, not dummy keys. For reCAPTCHA score keys, verify the token on the server and check the returned action matches the expected action. A score is not a yes or no answer. Run in observe mode first and choose thresholds from real traffic.

## 2. Human path: real users must finish

Test each row on a phone and on a desktop. Use at least one older or slower device if you can.

| ID | Case | How to test | Expected | Actual | Pass? |
|---|---|---|---|---|---|
| HP1 | Default browser | Complete sign-up without special settings. | Account created and verification email arrives. | | |
| HP2 | Keyboard only | Tab through the form; do not use a mouse or touch. | Focus order is clear; every control is reachable; the widget or fallback can be completed; submit works. | | |
| HP3 | Screen reader | Use VoiceOver, NVDA or TalkBack for the whole flow. | Labels and errors are announced; the challenge has an accessible name or an alternative. | | |
| HP4 | Slow connection | Throttle to a slow mobile profile and submit. | A loading state is shown; the button is not stuck disabled without feedback; a timeout gives a retry path. | | |
| HP5 | Script blocker | Block third-party scripts and try to sign up. | A clear message explains what is needed, with a fallback or support contact. No silent failure. | | |
| HP6 | Privacy-hardened browser | Try a browser that blocks trackers or has a strict privacy setting. | Real user is not treated as a bot on the first try, or is offered a step-up and a support path. | | |
| HP7 | Shared network | Try two sign-ups from the same office or school network. | Both real users can finish. The limit allows normal shared use. | | |
| HP8 | Email link | Open the verification email in a fresh browser and verify. | Account becomes usable once; link cannot be reused after success. | | |
| HP9 | Error recovery | Force one failed check, then retry normally. | Error is understandable; the widget resets; retry succeeds. | | |
| HP10 | Multiple tabs | Open two sign-up tabs and submit the older one after the token expires. | Clear message to refresh; the user can finish. | | |

## 3. Abuse and volume checks

| ID | Check | Expected | Actual | Pass? |
|---|---|---|---|---|
| AB1 | Sign-up velocity limit | 10 rapid requests from one IP. | 429 after the chosen threshold; no accounts created. | | |
| AB2 | Sign-up limit per network | Requests from several addresses on one network. | Network-level limit or review applies without blocking unrelated users. | | |
| AB3 | Email verification gate | New account before email verification. | Valuable features are refused on the server. | | |
| AB4 | Disposable email domain | Use a known disposable domain. | Blocked, held or limited per your policy. | | |
| AB5 | Duplicate submit | Submit twice quickly. | One account or one booking; second response is safe. | | |
| AB6 | Logs | Inspect logs after the tests. | Decision and error code recorded; token, email and password are not recorded. | | |

## 4. Fallback design

- What does a real person see if the widget fails to load? ___
- Is there a support email or link on the error screen? ___
- If the verification service is down, do you queue for review or show a retry? ___
- Who reviews held or suspicious sign-ups? ___
- How long are raw anti-bot signals kept? ___

## 5. Launch decision

| Area | Pass count | Fail count | Blocking failures |
|---|---|---|---|
| Server verification | | | |
| Human path | | | |
| Abuse and volume | | | |

- Launch decision (Go / Hold):
- Open failures and owners:
- Re-test date:
