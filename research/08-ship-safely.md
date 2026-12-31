# Course 8: Shipping a real product safely

**Read date:** 2026-12-31
**Promise:** Add tests, a security audit, rate limits, headers and a bot check that does not break sign-up.
**Audience:** Solo builders and small teams who are about to open a web app to real users.

## Overview

Shipping safely means you can open the door to real users without guessing what will break, what will be abused and how you will recover. This course covers five layers that work together: tests, a security audit, rate limits, security headers and a bot check. It also covers the work around them: logging, rollback, an incident card and a go-live decision.

This is a practical baseline for a small product, not a promise of perfect security. No checklist guarantees safety. A determined attacker can find a gap that no list predicted. Your goal is to remove the common, expensive mistakes, make abuse slower and more visible, and keep a rollback path ready.

> **Field experience:** At Ignisia Labs we apply this baseline to Prepd and Docket. Prepd is a free meal-planning web app that works offline, syncs, runs on a Cloudflare Worker and D1, and uses Vercel. People can try it without an account. Docket is a booking and payment tool for small businesses. Its sign-up flow must stay open to real people while it turns away automated abuse. The examples in this note come from that work and are labelled as our field experience. They are not measurements.

## Key ideas

### 1. Safety is a gate, not a feature

A safe launch has a decision point. Before you open sign-up or share the link, someone checks a short list and writes down the result. The gate is not a 200-item audit. It is the smallest set of checks that would make you stop the launch: can a stranger read another person's data, can a script create accounts for free, can a duplicate request charge twice, and can you roll back in minutes?

NIST's Secure Software Development Framework (SSDF) makes the same point at a larger scale. Security practices belong inside the whole software lifecycle, from preparing the organization and protecting the software to producing well-secured software and responding to vulnerabilities [S18]. For a one-person team, that means a small routine you repeat every release, not a security project you do once.

### 2. Start with a 30-minute threat model

A threat model is a short list of what you protect, who might attack it and where the doors are. For a small app, answer four questions:

1. What data would hurt us or our users if it leaked or changed? (For example: account access, booking details, payment status.)
2. Who can reach each door? (Anonymous visitor, signed-in user, admin, payment provider webhook.)
3. What can each door do today without a check?
4. Which abuse cases fit this door? OWASP catalogs automated threats from OAT-001 to OAT-021. Account creation abuse is OAT-019, credential stuffing is OAT-008, and card testing is OAT-001 [S6][S7].

OWASP's 2025 Top 10 is a useful prompt list, not a test plan. It ranks broken access control first, then security misconfiguration, software supply chain failures, cryptographic failures, injection, insecure design, authentication failures, software or data integrity failures, security logging and alerting failures, and mishandling of exceptional conditions [S1]. Use those names to ask "could this happen to us?" and write one sentence for each door.

### 3. Test what would hurt, at the right level

The test pyramid is a budgeting rule. Many fast tests at the bottom, fewer broad tests at the top, and a manual pass for what code cannot judge.

- **Unit tests** check one function: a price calculation, a date rule, a validation helper.
- **Integration tests** check a route with a real database, a real session and a real webhook signature.
- **End-to-end (E2E) tests** drive the app through a browser like a user. Keep only the journeys that would stop the launch if they broke: sign up, sign in, book or create the core object, pay, and see the result.
- **A manual pass** checks what automation misses: keyboard order, screen-reader labels, confusing error text, a slow phone, a real email inbox.

Playwright's test runner is one free option. It performs actions, asserts the result, and waits for elements to become actionable instead of sleeping for a fixed time. Tests use user-facing locators such as roles and labels, and each test gets an isolated browser context [S16]. Isolation matters because a test that depends on another test's cookie will fail at the worst time.

### 4. Audit trust boundaries, not lines of code

You do not need to read every line to find the common holes. Trace the lines where data crosses from one trust level to another: browser to server, server to database, server to payment provider, provider webhook back to server, and one user's account to another user's record.

At each boundary, check four things:

- **Authentication:** do we know who is calling? Sessions need care: mark cookies `Secure`, `HttpOnly` and an explicit `SameSite` value; do not store login tokens in `localStorage`; enforce idle and absolute timeouts on the server [S4].
- **Authorization:** is this caller allowed to do this to this exact object? Authenticated is not the same as authorized. Check on the server, on every request, for the specific object, and deny by default [S3].
- **Input:** does the value have the right type, length, format and meaning? Validate on the server even if the browser already checked. Validate both syntax such as "is this a date?" and semantics such as "is the end date after the start date?" [S2].
- **Secrets:** does any key, token or password appear in client code, logs or git history? Keep secrets in a managed store, limit who can read them, and rotate and revoke them when exposed [S5].

The most common expensive bug in small apps is not a clever injection. It is a route like `/api/bookings/123` that returns booking 123 to anyone who asks. Test that with two accounts and a different identifier.

### 5. Rate limits protect capacity and slow abuse

A rate limit caps how often someone can repeat an action in a time window. It protects two things: your bill and capacity, and your users' accounts. OWASP's Denial of Service guidance treats rate limiting as one control among several, including request size limits, timeouts, caching and graceful degradation. It also warns that CAPTCHAs do not stop denial of service and that account lockout can be abused to lock real users out [S8].

Use more than one key. A limit on internet protocol (IP) address alone is a rough floor; shared networks such as offices, schools and mobile carriers can put many real users behind one address. Add limits per account or session, and per endpoint. Login deserves two separate buckets: one per username and one per source IP, both checked on every attempt [S7]. If you combine them into one bucket keyed on IP plus username, one IP can try the threshold against unlimited usernames.

When a limit is hit, return HTTP `429 Too Many Requests`. The standard status code means the client sent too many requests in a given time, and it may include a `Retry-After` header that says how long to wait [S9]. For public APIs, give a clear `Retry-After` so honest clients can back off. For hostile traffic, OWASP's bot guidance says to keep the response generic and avoid values precise enough to schedule retries, or details about which bucket fired [S7]. Those two goals can coexist: a coarse wait for normal users, plus a generic body and no diagnostic detail.

A rate limit is not a substitute for a bot check, and a bot check is not a substitute for a rate limit. Keep the limit after a challenge is passed.

### 6. Security headers are cheap defaults with sharp edges

Security headers are HTTP response headers that tell the browser to behave more safely. They do not fix a broken app, but they make several attacks harder and they are easy to add at the edge.

- `Strict-Transport-Security` (HSTS) tells the browser to use HTTPS for future requests to the host. Once a browser has seen it, it will refuse HTTP for the `max-age` period and will not let the user click through certificate errors [S10].
- `Content-Security-Policy` (CSP) restricts where scripts, styles, images and other resources may load from, which reduces the damage of cross-site scripting. Prefer a strict policy based on nonces or hashes. Set it on all responses, not only the main page, and test it in report-only mode before enforcing it [S10][S11].
- `X-Content-Type-Options: nosniff` stops the browser from guessing a file's type, which can turn an uploaded image that contains markup into an executed script. Send it on all resources with the correct `Content-Type` [S10].
- `X-Frame-Options: DENY` and the CSP `frame-ancestors 'none'` directive stop other sites from embedding your pages in a frame and tricking users into clicking hidden controls. `frame-ancestors` is the more flexible modern control; send both where it helps older browsers [S10][S12]. These must be real HTTP headers, not meta tags [S12].
- `Referrer-Policy` controls how much of your URL is sent to other sites in the `Referer` header. With `strict-origin-when-cross-origin`, a same-origin request sends the origin, path and query string, a cross-origin HTTPS request sends only the origin, and a request to a less secure destination sends nothing [S19]. Do not put secrets in URLs.

- `Permissions-Policy` allows or denies browser features for a document and its iframes. Values such as `camera=(), microphone=(), geolocation=()` disable those features [S20].

Two sharp edges matter. HSTS is hard to undo in a browser once a long `max-age` is cached, so roll it out only when every subdomain you include really works over HTTPS, starting with a short duration. CSP can break third-party scripts, inline styles or payment widgets, so deploy it in report-only mode, read the violations, fix them, then enforce. web.dev recommends nonce-based strict CSP for server-rendered pages and hash-based strict CSP for static or cached pages [S10].

### 7. Bot checks should raise the cost of abuse, not block real people

A bot check is a gate that asks "is this request likely to come from a person or a legitimate client?" The goal is not to block all bots. Search crawlers, monitoring tools and accessibility software are legitimate. The goal is to raise the cost of abusive automation while keeping real users and good bots working [S7].

Visible puzzles such as image grids are a last-resort step-up. OWASP calls them accessibility-hostile and notes that they can be solved by machine learning or human solver farms [S7]. Better options include managed challenges, invisible risk scoring, email verification before an account becomes usable, and velocity limits per IP, network and device [S6][S7].

Managed challenge example: Cloudflare Turnstile offers managed, non-interactive and invisible widgets. It says its widget is compliant with WCAG 2.2 AA [S13]. A visitor's browser receives a token. You must send that token to Cloudflare's Siteverify endpoint from your server and proceed only when `success` is true. Tokens can be forged by calling your endpoint directly, expire after 300 seconds, and are intended for single use. Check the returned hostname and action as well [S14].

Score example: Google's reCAPTCHA returns a score from 0.0 to 1.0. A higher score means lower risk; 1.0 is very likely legitimate and 0.0 is high risk. You must verify the returned action matches the expected action. Staging scores and scores in the first 7 days may differ from long-term production scores, so Google suggests first running without taking action, then choosing thresholds from real traffic. For low scores it recommends actions in the background, such as requiring email verification or sending a comment to moderation, rather than hard blocking by default [S15].

Design the sign-up flow so a failed or slow bot check never traps a real person. If the challenge script fails to load, show a clear message and a fallback path. Do not disable the submit button forever. Do not ask a keyboard or screen-reader user to complete an unlabeled image task. Log the failure without storing the token.

### 8. Log decisions, not private data

If you cannot see an attack, you cannot tune your defenses. OWASP's bot guidance recommends logging a timestamp, request identifier, route, status, network and autonomous system number (ASN) where available, a decision such as allow, challenge or block, and the rule that fired. Mask credentials and personal data [S7]. For a small app, a structured log line with those fields is enough. Add alerts for spikes in 5xx errors, 429 responses, failed sign-ins, failed bot checks and payment webhook failures. Keep raw signals for hours or days, not indefinitely.

### 9. Rollback and incident response are part of the release

A safe launch assumes something will go wrong. Name a release owner, keep the previous deploy ready, and write an incident card before you need it. The first 15 minutes are for stopping the bleeding: roll back, disable the affected route, revoke exposed credentials, block the abusive source. Then confirm what data was touched, tell the people who need to know, and write down what changed. OWASP's secrets guidance is direct: exposed keys must be revoked first, then replaced, then removed from the exposed system, including code and logs [S5]. Deleting a message or hiding a post does not fix a leaked key.

## Supporting details

The table below ties the main claims to sources. Where a figure comes from a live vendor page, it reflects what that page said on 2026-12-31.

| Claim | What the source says | Source |
|---|---|---|
| The current OWASP awareness list is the 2025 edition. | OWASP publishes the Top 10:2025 with ten categories, from A01 Broken Access Control to A10 Mishandling of Exceptional Conditions. | [S1] |
| Broken access control is the top risk. | OWASP ranks broken access control first in the 2025 list. The authorization cheat sheet repeats this and says access checks must happen server-side, never only in the client. | [S1][S3] |
| Authenticated is not authorized. | Authorization checks must cover every request and the specific object. A user with access to one booking does not automatically have access to every booking. Deny by default, and use least privilege. | [S3] |
| Input validation has two layers. | Validate syntax (type and format) and semantics (whether the value makes sense for the operation). Validate on the server; client checks are for feedback only. Apply size limits before parsing. | [S2] |
| Denylists are weak. | Define what the app accepts and reject the rest. Blocking apostrophes rejects real names and does not make a query safe. Use parameterized queries and output encoding as separate controls. | [S2] |
| Session cookies need explicit flags. | OWASP says session cookies must set `Secure`, `HttpOnly` and `SameSite=Strict` (preferred) or `Lax`. Never store login tokens in `localStorage`. Use server-enforced idle and absolute timeouts. | [S4] |
| Secrets need a lifecycle. | Centralize storage, limit access, rotate and revoke. Exposed keys must be revoked first, then replaced, then removed from code or logs. Never log a secret. | [S5] |
| Account creation abuse is a named threat. | OWASP calls bulk account creation OAT-019. For sign-up it recommends verifying email before the account is usable and applying velocity limits per IP, network and device. | [S6][S7] |
| Rate limits need several keys. | OWASP recommends limits per IP, session, authenticated identity, endpoint and network. Use token-bucket or sliding-window algorithms. Run separate per-username and per-IP buckets on login. | [S7] |
| CAPTCHAs are not a denial-of-service fix. | OWASP's Denial of Service cheat sheet says puzzles serve a purpose against functionality abuse but do not help defend against DoS. User lockout can also be abused to deny access to real accounts. | [S8] |
| HTTP 429 has a standard meaning. | MDN defines 429 as too many requests in a given time and says a `Retry-After` header may be included to say how long to wait. | [S9] |
| Bot defenses should be layered. | OWASP recommends edge, application and business layers, a graduated response from logging to step-up to soft block, and an accessible alternative to any challenge. Do not block a user only because their browser looks hardened. | [S7] |
| Security headers are recommended for all sites. | web.dev lists `X-Content-Type-Options`, `X-Frame-Options`, Cross-Origin Resource Policy and HSTS for all websites, with CSP for sites handling sensitive data. It recommends strict nonce-based CSP for server-rendered pages and hash-based CSP for static pages. | [S10] |
| CSP belongs on every response. | MDN says to send CSP on all responses to all requests, not only the main document. Report-only mode enforces nothing but sends violation reports, so you can test a policy first. | [S11] |
| `frame-ancestors` is the modern anti-framing control. | OWASP says `Content-Security-Policy: frame-ancestors 'none'` is recommended unless framing is needed. `X-Frame-Options` is a legacy fallback. Meta tags do not work for either. `SameSite` cookies do not stop framing. | [S12] |
| HSTS tells browsers to use HTTPS only. | MDN says HSTS tells the host to use HTTPS only, and future connections will upgrade HTTP and refuse certificate bypasses. web.dev gives `max-age=31536000` as an example once HTTPS works. | [S10] |
| Turnstile has three widget modes. | Cloudflare lists managed (recommended), non-interactive and invisible widgets, and states Turnstile is WCAG 2.2 AA compliant. | [S13] |
| Turnstile tokens are short-lived and single-use. | Tokens last 300 seconds, can be forged if you skip Siteverify, and are intended for one validation. Validate on the server only, check `success`, hostname and action, and never expose the secret key in client code. | [S14] |
| reCAPTCHA is a risk score, not a verdict. | Google says scores run from 0.0 (high risk) to 1.0 (very likely legitimate), the action must match, staging scores can differ, and sites should observe scores before setting thresholds. It recommends background actions such as extra verification over hard blocking for low scores. | [S15] |
| Playwright tests act and assert. | Playwright automatically waits for actionability, uses auto-retrying assertions, recommends user-facing locators such as roles and labels, and isolates each test in a fresh browser context. | [S16] |
| Playwright joins relative paths to `baseURL`. | Playwright's configuration sets `use.baseURL` as the base for actions such as `page.goto('/')`. A relative `page.goto('/signup')` needs that value, or the test must use a full URL. | [S21] |
| Turnstile test keys have limits. | Cloudflare's test secret keys always pass validation, return `example.com` as the hostname, and include no `action` or `cdata`. Test hostname and action checks with a real site key and secret. | [S22] |
| Dependabot has limits. | GitHub scans the default branch, alerts when a new vulnerability is added or dependencies change, and reports the affected file, severity and fixed version. It does not catch every issue, and only reviewed advisories trigger alerts. | [S17] |
| Secure development spans the lifecycle. | NIST SP 800-218 describes the SSDF, a core set of high-level secure development practices that can be integrated into each software development lifecycle. | [S18] |
| Permissions-Policy controls browser features. | MDN describes the `Permissions-Policy` response header as a way to allow or deny browser features in a document and in its iframes. An empty allowlist such as `()` disables a feature. | [S20] |

## Steps

Follow these steps in order. Each one produces a file or a test you can show someone else.

### Step 1: Write the one-page scope (30 minutes)

List the app's URLs and routes. Mark each as public, signed-in or admin. List every stored field that is sensitive: email, phone, address, booking notes, payment identifiers. List the outside services you call and the webhooks you receive. Stop when the list fits on one page.

### Step 2: Pick the five journeys that must not break

For a booking and payment tool like Docket, a useful list is: sign up and verify email, sign in and sign out, create a booking, pay a deposit, and cancel or refund. For an app with no account like Prepd, use: open the app cold, use the main feature offline, sync changes, recover from a conflict, and delete local data. Write each journey as one sentence.

### Step 3: Build the test matrix

For each journey, list at least one unit test, one integration test and one end-to-end or manual check. Mark the priority as P0 (launch blocker) or P1 (fix soon). The template `pre-launch-test-matrix.csv` gives a starting set of rows.

### Step 4: Add three to five E2E tests

Do not try to automate the whole app. Automate the P0 journeys. Use role and label locators so the test fails when the accessible name changes. A sign-up test can look like this:

```js
import { test, expect } from '@playwright/test';

test('a new user can sign up and reach the dashboard', async ({ page }) => {
  // With use.baseURL set in playwright.config.js, /signup resolves to your local server.
  await page.goto('/signup');
  await page.getByLabel('Email').fill(`test+${Date.now()}@example.com`);
  await page.getByLabel('Password').fill('a-long-test-password-123');
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page.getByRole('heading', { name: 'Check your email' })).toBeVisible();
});
```

The course lesson shows the same test with a full local URL so it runs without extra setup. In a real project, set `use.baseURL` in `playwright.config.js` and write `page.goto('/signup')` as above [S21].

Run the suite on every pull request with a free continuous integration (CI) service. A test that only runs on your laptop will be skipped under deadline pressure.

### Step 5: Run the security audit

Use trust boundaries, not a line count. For every signed-in route, call it with (a) no session, (b) another user's session, and (c) a guessed identifier. Expect 401 or 403, never the record. For every form, send the request directly with the browser checks removed and with values that are too long, the wrong type, negative numbers, and dates out of order. Expect a clear 400 error and no partial write. Check cookies and secrets in the browser developer tools. Check repository history and client bundles for keys. Turn on Dependabot alerts or an equivalent dependency alerting tool, and read the open alerts before launch [S17].

### Step 6: Add rate limits

Start with the expensive and abusable routes: sign-up, sign-in, password reset, email send, search, file upload, checkout creation and webhook. For each, write the key (IP, account, session), the limit, the window and the response. Example starting points for a small app, tuned from your own logs: sign-up 5 per IP per hour and 3 per network per hour; sign-in 10 per username per 15 minutes and 30 per IP per 15 minutes; password reset 3 per account per hour; checkout creation 10 per account per hour. Return a generic 429 with a short, coarse `Retry-After` in seconds for normal clients. Do not lock an account permanently after failed sign-ins.

### Step 7: Add headers in two passes

Pass one: send the low-risk headers on every response: `X-Content-Type-Options: nosniff`, `Strict-Transport-Security: max-age=31536000; includeSubDomains` only once every subdomain works over HTTPS, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` with unused features turned off, and `X-Frame-Options: DENY` plus `Content-Security-Policy: frame-ancestors 'none'` if you do not need to be framed. Pass two: add the CSP in `Content-Security-Policy-Report-Only` mode, fix what breaks, then enforce it. Check headers on the live URL with browser developer tools or `curl -I`.

### Step 8: Add the bot check last

Put the bot check on the one or two routes that create value for an abuser: sign-up, and maybe password reset or checkout. Start with a managed or invisible mode. Verify on the server and fail closed: require `success`, the expected hostname and the expected action. Configure the widget with the matching action (for example `data-action="signup"`, or pass your own action as the expected value) and set `EXPECTED_HOST` to your deployed hostname. A plain widget with no action is rejected by a fail-closed check, so test a missing-action token and a wrong-action token as well as the four failure modes below. Test the four failure modes: missing token, forged token, expired token, replayed token. Cloudflare's test secret keys always pass, return `example.com` as the hostname and include no action, so test hostname and action checks with real keys [S22]. Then test the real-user modes: keyboard only, screen reader, slow connection, privacy browser, and a script blocker. If a real person cannot finish, loosen the check or add a fallback.

### Step 9: Add logging and one alert channel

Log structured events for sign-up, sign-in failure, rate-limit hits, bot-check failures and webhook verification failures. Include a request ID, route, status and decision. Exclude passwords, tokens, full card data and unnecessary personal data. Set an alert to a channel you actually read: for example, more than 20 bot-check failures in 10 minutes, any 5xx spike, or a failed payment webhook. These thresholds are starting points from our field experience, not industry benchmarks.

### Step 10: Run the manual pre-launch pass

Use a phone on a slow connection. Use the keyboard only from the first field to the confirmation screen. Turn on a screen reader for the sign-up and checkout steps. Submit a form twice quickly to check duplicate protection. Let a bot token expire before submitting to see the error. Hit a rate limit and read the message as a user would. Open the confirmation email in a fresh browser.

### Step 11: Fill the rollback card and decide

Write the previous known-good deploy, the feature flags or routes you can disable, the person who decides, and the first three actions for a leak, an outage and a payment failure. Hold the launch if any P0 test is red, any secret is exposed, or no one can roll back. Record the decision in the launch checklist.

## Field experience and case studies

**Our field experience: Prepd.** Prepd is a free meal-planning web app. It works offline, syncs when the connection returns, runs on a Cloudflare Worker with D1, and uses Vercel. People can try it without an account. The no-account entry lowers the account-abuse surface, but it does not remove the need for safety work. The write and sync routes still need server-side validation, limits per session and per address, an authorization check that a client only changes its own records, idempotency so a retried sync does not create a duplicate, and a way to clear local data. Because the app is offline-first, a request may arrive hours late. A rate limit must not treat a normal sync burst after a flight as an attack. We raise limits for authenticated sync batches and keep the lower limits on sign-up and email routes. This is our field experience, not a measured result.

**Our field experience: Docket.** Docket is a booking and payment tool for small businesses. Its sign-up flow must work for real owners on old phones, shared office networks and privacy browsers. The design rule we apply is simple: the bot check is a gate on the server, not a trick on the client. A person sees a clear state, a retry option and a support path if the check cannot load. A checkout is never marked paid by the browser; the payment provider's verified webhook is the source of truth, and a duplicate webhook is safe. When we add a new check, we test it first on one route, watch false failures, and only then widen it. We do not publish internal metrics. These observations are our field experience, not claims about a vendor or a competitor.

**What we do not claim.** We have not run a formal penetration test for this note, and we do not claim that Prepd or Docket are certified secure. The sources above describe what the standards and vendors say. Your app has its own data, routes and users, so your audit must look at your own trust boundaries.

## Templates

All seven templates are in `public/courses/ship-safely/templates/`. Each works alone. Copy it, fill it in for your own product and keep it with the release notes.

| Template | What it is | How to use it |
|---|---|---|
| `launch-security-checklist.md` | A go-live gate with owners, evidence and a stop rule for each area. | Fill one row per check before launch. Mark pass, fail or not applicable. Any fail on a P0 item stops the launch. |
| `auth-abuse-test-plan.md` | A test plan for sign-up, sign-in, reset, sessions and object access. | Run each case with two test accounts. Record the evidence. A 200 response that returns another user's data is a stop. |
| `rate-limit-worksheet.md` | A table for routes, keys, limits, windows, responses and tests. | Choose starting limits from your logs, fill the table, then test with a small script. Keep the limits in code, not only in this sheet. |
| `security-headers.md` | Suggested header values, risk notes and a two-pass rollout. | Paste the header values for your host, test on a preview URL, then enforce CSP after report-only shows no breakage. |
| `bot-check-test-plan.md` | A plan for testing a bot check without breaking sign-up. | Test missing, forged, expired and replayed tokens on the server. Then test keyboard, screen reader, slow network and script blocker paths. |
| `pre-launch-test-matrix.csv` | A spreadsheet of priority tests across unit, integration, end-to-end and manual checks. | Delete rows that do not apply, add rows for your routes, and mark each pass with evidence. |
| `incident-response-card.md` | A one-page card for the first 15 minutes of a leak, outage or payment failure. | Fill in names, links and rollback commands before launch. Print it or pin it. |

## Research limits

- No checklist guarantees safety. The OWASP Top 10 is an awareness document, not a complete test standard [S1].
- Security headers, bot products and scoring behave differently in different browsers, regions and plans. Recheck the vendor page before you depend on a setting.
- Vendor documentation changes. The facts here were read on 2026-12-31. Google's reCAPTCHA pages and Cloudflare's Turnstile pages may change plans or fields.
- This note covers web apps. It does not cover mobile app store rules, hardware, legal advice, privacy law or payment scheme rules. Ask a qualified person for those.
- The example limits and alert thresholds are starting points from our field experience. Tune them with your own traffic. They are not industry benchmarks.

## Sources

All sources were read on 2026-12-31.

- **[S1]** OWASP Foundation. *OWASP Top 10:2025*. <https://owasp.org/Top10/2025>. Supports: the current edition, the ten 2025 categories and the role of the Top 10 as an awareness document. Read 2026-12-31.
- **[S2]** OWASP Cheat Sheet Series. *Input Validation Cheat Sheet*. <https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html>. Supports: syntax and semantic validation, allowlists, parse limits, server-side checks, parameterized queries and output encoding. Read 2026-12-31.
- **[S3]** OWASP Cheat Sheet Series. *Authorization Cheat Sheet*. <https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html>. Supports: least privilege, deny by default, per-request and per-object checks, server-side enforcement and broken access control ranking. Read 2026-12-31.
- **[S4]** OWASP Cheat Sheet Series. *Session Management Cheat Sheet*. <https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html>. Supports: `Secure`, `HttpOnly` and `SameSite` cookie settings, `__Host-` prefix, no tokens in `localStorage`, server-enforced idle and absolute timeouts. Read 2026-12-31.
- **[S5]** OWASP Cheat Sheet Series. *Secrets Management Cheat Sheet*. <https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html>. Supports: centralized storage, least privilege, rotation, revocation, removal from code and logs, and incident steps for exposed secrets. Read 2026-12-31.
- **[S6]** OWASP Automated Threats to Web Applications. *OAT-019 Account Creation*. <https://owasp.github.io/www-project-automated-threats-to-web-applications/assets/oats/EN/OAT-019_Account_Creation>. Supports: definition and misuse of bulk account creation. Read 2026-12-31.
- **[S7]** OWASP Cheat Sheet Series. *Bot Management and Anti-Automation Cheat Sheet*. <https://cheatsheetseries.owasp.org/cheatsheets/Bot_Management_and_Anti-Automation_Cheat_Sheet.html>. Supports: layered defenses, rate-limit keys and buckets, CAPTCHA as a last resort, account-creation controls, graduated responses, logging and privacy. Read 2026-12-31.
- **[S8]** OWASP Cheat Sheet Series. *Denial of Service Cheat Sheet*. <https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html>. Supports: rate limiting, request size limits, timeouts, graceful degradation, and the limits of CAPTCHAs and account lockout. Read 2026-12-31.
- **[S9]** MDN Web Docs. *429 Too Many Requests*. <https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429>. Supports: meaning of HTTP 429 and optional `Retry-After` header. Read 2026-12-31.
- **[S10]** web.dev. *Security headers*. <https://web.dev/articles/security-headers>. Supports: recommended headers, strict nonce-based and hash-based CSP, `nosniff`, `X-Frame-Options`, CORP, COOP, CORS and HSTS. Read 2026-12-31.
- **[S11]** MDN Web Docs. *Content Security Policy (CSP)*. <https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP>. Supports: sending CSP on all responses, nonces, hashes, strict CSP, `frame-ancestors`, report-only mode and violation reporting. Read 2026-12-31.
- **[S12]** OWASP Cheat Sheet Series. *Clickjacking Defense Cheat Sheet*. <https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html>. Supports: `frame-ancestors`, `X-Frame-Options`, meta-tag limitation, `SameSite` limitation and DoubleClickjacking. Read 2026-12-31.
- **[S13]** Cloudflare. *Cloudflare Turnstile*. <https://developers.cloudflare.com/turnstile/>. Supports: how Turnstile works, managed, non-interactive and invisible widget types, and the WCAG 2.2 AA statement. Read 2026-12-31.
- **[S14]** Cloudflare. *Validate the token*. <https://developers.cloudflare.com/turnstile/get-started/server-side-validation>. Supports: mandatory server-side Siteverify call, token validity of 300 seconds, single-use intent, forged token risk, action and hostname checks, error codes and key handling. Read 2026-12-31.
- **[S15]** Google Cloud. *Interpret assessments for websites*. <https://docs.cloud.google.com/recaptcha/docs/interpret-assessment-website>. Supports: score range and direction, action verification, staging and first-week score differences, observing before setting thresholds, and background actions. Read 2026-12-31.
- **[S16]** Playwright. *Writing tests*. <https://playwright.dev/docs/writing-tests>. Supports: actions, auto-waiting, assertions, user-facing locators and test isolation with browser contexts. Read 2026-12-31.
- **[S17]** GitHub Docs. *Dependabot alerts*. <https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-alerts>. Supports: what Dependabot alerts do, when they are sent, what each alert shows and their limitations. Read 2026-12-31.
- **[S18]** NIST Computer Security Resource Center. *SP 800-218, Secure Software Development Framework (SSDF) Version 1.1*. <https://csrc.nist.gov/pubs/sp/800/218/final>. Supports: secure development as a set of practices integrated across the software lifecycle. Read 2026-12-31.
- **[S19]** MDN Web Docs. *Referrer-Policy header*. <https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy>. Supports: how `strict-origin-when-cross-origin` treats same-origin, cross-origin and downgrade requests. Read 2026-12-31.
- **[S20]** MDN Web Docs. *Permissions-Policy header*. <https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy>. Supports: the Permissions-Policy response header, directive allowlists, disabling features with `()` and how the header applies to iframes. Read 2026-12-31.
- **[S21]** Playwright. *Configuration*. <https://playwright.dev/docs/test-configuration>. Supports: `use.baseURL` as the base for actions such as `page.goto('/')` and where to set it in the Playwright config. Read 2026-12-31.
- **[S22]** Cloudflare. *Test your Turnstile implementation*. <https://developers.cloudflare.com/turnstile/troubleshooting/testing/>. Supports: test sitekeys and secret keys, the dummy token, and the rule that a test secret returns `example.com` with no `action` or `cdata`. Read 2026-12-31.






