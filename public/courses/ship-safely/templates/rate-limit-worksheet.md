# Rate limit worksheet

Fill this for every route that can cost money, send a message, create an account or be repeated by a script. The starting limits below are **our field experience**. They are not industry benchmarks. Adjust them with your real traffic.

- App:
- Date:
- Person tuning limits:
- Where limits live (edge rules, app middleware, both):

## 1. Route inventory

| Route | What it does | Cost if abused | Key 1 | Key 2 | Limit | Window | Response | Notes |
|---|---|---|---|---|---|---|---|---|
| `POST /signup` | Creates account and sends email | Fake accounts, email cost | IP | Network or session | 5 per IP | 1 hour | 429 + generic message | Hold for email verification |
| `POST /signin` | Starts a session | Password guessing | Username | IP | 10 per username | 15 min | 429 + generic message | Keep buckets separate |
| `POST /signin` | Starts a session | Credential stuffing | Username | IP | 30 per IP | 15 min | 429 + generic message | Shared networks need headroom |
| `POST /password/reset` | Sends reset email | Email flood | Account | IP | 3 per account | 1 hour | 429 + generic message | Same response for all emails |
| `POST /checkout` | Creates payment session | Card testing, fake bookings | Account or session | IP | 10 per account | 1 hour | 429 + generic message | Payment provider also limits |
| `POST /webhook/payment` | Confirms payment | Replay or fake paid status | Provider signature | Event ID | Verify signature | n/a | 2xx only after check | Idempotent by event ID |
| `GET /api/search` | Expensive query | Scraping, CPU cost | Account or IP | Route | 60 per IP | 1 min | 429 + Retry-After | Add query time or result caps |
| `POST /api/sync` | Offline sync batch | Duplicate writes, storage cost | Account or session | IP | 30 batches per account | 5 min | 429 + Retry-After | Allow a normal post-flight burst |

Add rows for your own routes. Mark public routes, signed-in routes and webhooks in the notes.

## 2. Rules for every limit

- [ ] The limit is enforced on the server or at the edge, not in client code.
- [ ] Limits use at least two keys for sign-up and sign-in. An IP address alone is not enough.
- [ ] Per-username and per-IP limits are separate buckets on sign-in.
- [ ] A successful sign-in or a passed bot check does not remove all limits.
- [ ] Shared networks (office, school, mobile carrier) are not blocked as a group at a low threshold.
- [ ] The limiter returns `429 Too Many Requests` with a clear, short user message.
- [ ] The response does not list the bucket name, remaining attempts or internal rule.
- [ ] Public API clients get a coarse `Retry-After` in seconds. Hostile traffic does not get a precise schedule.
- [ ] The response is the same whether the account exists or not, so limits do not leak account status.
- [ ] A burst after being offline is handled deliberately for sync routes.
- [ ] Limits survive a server restart or run at the edge. An in-memory counter on one instance is not enough if you run more than one.
- [ ] The limiter does not trust client-supplied IP headers. Use the platform's verified client IP.

## 3. Storage and algorithm

Pick one and write it down:

- Algorithm: token bucket / sliding window / fixed window (fixed windows allow bursts at the boundary)
- Store: edge rules / database / cache service
- Key format: `route:key:window`
- Window length:
- What happens when the store is down: fail open with logging / fail closed for sign-in only (choose and justify)
- Cleanup of old counters:

## 4. Test plan

| Test | How to run it | Expected | Actual | Pass? |
|---|---|---|---|---|
| Below limit | Send 3 requests under the limit. | All succeed. | | |
| At limit | Send requests until the threshold. | Ones after the threshold return 429. | | |
| Above limit from a second IP | Repeat with another network for the same username. | Username bucket still blocks. | | |
| Many usernames from one IP | Try many usernames once each. | IP bucket blocks. | | |
| After window | Wait for the window to pass. | Requests succeed again. | | |
| Retry-After | Inspect the 429 response headers and body. | Coarse `Retry-After` (if used), generic body, no internal details. | | |
| Store restart | Restart the app. | Limits still apply or the gap is documented and accepted. | | |

## 5. User experience check

- What does a real person see when limited? ___
- Can they recover without contacting support? ___
- Is the message translated into every language the app supports? ___
- Does the limit hurt a shared office or a family on one Wi-Fi? How did you check? ___

## 6. Review

- Limits are in code or configuration at: ___
- Dashboard or log query for 429s: ___
- Alert threshold for a 429 spike: ___
- Review date (recheck after two weeks of real traffic):
- Owner:
