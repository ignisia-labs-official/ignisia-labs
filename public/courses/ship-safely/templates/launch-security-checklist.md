# Launch security checklist

Use this before you open sign-up or share a public link. Fill one row per check. Mark **Pass**, **Fail** or **N/A**. Add a link or a short note as evidence. Any **Fail** on a P0 item stops the launch. P0 means the item can expose data, take money twice or let a script abuse the app.

This is a small-app baseline. It does not guarantee safety. It does not replace a professional penetration test.

- Product:
- Release or commit:
- Release owner:
- Decision (Go / Hold):
- Date:

## Stop rules

Stop the launch if any answer is yes:

1. Can a signed-in user read or change another user's record by changing an identifier?
2. Is a secret key, password or private token in client code, git history or a log?
3. Can one request create unlimited accounts, emails or charges?
4. Can a payment be confirmed without a verified server callback?
5. Is there no known-good deploy or rollback command?

## 1. Scope and data

| ID | Check | Priority | Result | Evidence or owner |
|---|---|---|---|---|
| S1 | Route list is complete and each route is marked public, signed-in or admin. | P0 | | |
| S2 | Sensitive fields are listed: email, phone, address, notes, payment IDs. | P0 | | |
| S3 | Third-party services and inbound webhooks are listed. | P0 | | |
| S4 | We know which fields we do not need and can avoid storing. | P1 | | |

## 2. Authentication and sessions

| ID | Check | Priority | Result | Evidence or owner |
|---|---|---|---|---|
| A1 | Sign-up verifies email ownership before the account can use valuable features. | P0 | | |
| A2 | Passwords are hashed with a current password hashing function; we never store or log plain passwords. | P0 | | |
| A3 | Session cookies set `Secure`, `HttpOnly` and `SameSite=Lax` or `Strict`. | P0 | | |
| A4 | Session token is not stored in `localStorage` or `sessionStorage`. | P0 | | |
| A5 | Session ID is renewed after sign-in and after a role or password change. | P1 | | |
| A6 | Idle and absolute session timeouts are enforced on the server. | P1 | | |
| A7 | Sign-out invalidates the session on the server, not just in the browser. | P1 | | |
| A8 | Password reset tokens are random, single-use, short-lived and invalidated after use. | P0 | | |

## 3. Access control

| ID | Check | Priority | Result | Evidence or owner |
|---|---|---|---|---|
| B1 | Every signed-in route checks the session and the permission on the server. | P0 | | |
| B2 | Every object lookup checks that the caller owns or may access that object. | P0 | | |
| B3 | Admin routes check an admin role on the server, not with hidden buttons. | P0 | | |
| B4 | Access is denied by default for new routes. | P1 | | |
| B5 | Tests use two accounts and show that account A cannot read or change account B's record. | P0 | | |
| B6 | Error messages do not reveal whether an email exists or which permission failed. | P1 | | |

## 4. Input, output and uploads

| ID | Check | Priority | Result | Evidence or owner |
|---|---|---|---|---|
| C1 | Every endpoint validates type, length, format and allowed values on the server. | P0 | | |
| C2 | Business rules are checked too, such as end date after start date and amount above zero. | P0 | | |
| C3 | Request body and upload size limits are set before parsing. | P0 | | |
| C4 | Database queries use parameters or a query builder, not string concatenation. | P0 | | |
| C5 | Output is encoded for its context; user HTML is sanitized with a maintained library or not accepted. | P0 | | |
| C6 | Redirect targets and links in emails use an allowlist or configured base URL. | P1 | | |
| C7 | Uploaded files are type-checked by content, size-limited and served from a separate origin or path. | P1 | | |

## 5. Secrets and dependencies

| ID | Check | Priority | Result | Evidence or owner |
|---|---|---|---|---|
| D1 | No keys, tokens or passwords are in the repository, client bundle or logs. | P0 | | |
| D2 | Secrets live in the host's secret store or environment settings, with access limited to the app. | P0 | | |
| D3 | A leaked key has a written rotate and revoke step. | P0 | | |
| D4 | Dependency alerts are on and every open P0 alert is fixed or accepted in writing. | P1 | | |
| D5 | Lockfile is committed and production installs use it. | P1 | | |
| D6 | Unused packages and admin panels are removed or disabled in production. | P1 | | |

## 6. Payments and webhooks

Skip if the app takes no money.

| ID | Check | Priority | Result | Evidence or owner |
|---|---|---|---|---|
| E1 | Checkout uses the provider's hosted page; card data never reaches our server. | P0 | | |
| E2 | The browser redirect does not mark an order paid; only a verified server callback does. | P0 | | |
| E3 | Webhook signatures and timestamps are verified before any write. | P0 | | |
| E4 | A repeated webhook or repeated form submit does not double-charge or double-book. | P0 | | |
| E5 | Refund and cancellation paths are tested in the provider's test mode. | P1 | | |

## 7. Abuse controls, headers and logging

| ID | Check | Priority | Result | Evidence or owner |
|---|---|---|---|---|
| F1 | Rate limits cover sign-up, sign-in, reset, email, expensive reads and checkout creation. | P0 | | |
| F2 | Limits use more than one key; shared office and mobile networks are not blocked wholesale. | P1 | | |
| F3 | Security headers are present on the live URL and checked with browser tools or `curl -I`. | P1 | | |
| F4 | Bot check, if used, is verified on the server and has an accessible fallback. | P0 | | |
| F5 | Logs exclude passwords, full tokens, full card data and unnecessary personal data. | P0 | | |
| F6 | One alert channel is set for 5xx spikes, rate-limit spikes, bot-check failures and payment callback failures. | P1 | | |
| F7 | Rollback command and previous deploy are written in the incident card. | P0 | | |

## Sign-off

- P0 failures open: ___
- P1 failures accepted with reason: ___
- Known-good previous deploy: ___
- Rollback tested? Yes / No
- Final decision: Go / Hold
- Signed by: ___
- Date: ___
