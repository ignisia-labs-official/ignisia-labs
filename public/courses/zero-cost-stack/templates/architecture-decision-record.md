# Architecture decision record: free-tier hosting for [product]

- Status: draft / accepted / replaced
- Date: YYYY-MM-DD
- Owner: [name]
- Review date: YYYY-MM-DD (put this in the calendar before launch)

## 1. The problem

What does the product do for a user in one sentence?

> Example: A free meal planner that works offline and syncs when the phone returns.

Who uses it, how many people do you expect in month 1, month 6 and month 12? Write a range, not a wish.

| Period | Monthly visitors | Signed-in or writing users | Peak requests per day | Rows stored | File storage |
|---|---:|---:|---:|---:|---:|
| Month 1 | | | | | |
| Month 6 | | | | | |
| Month 12 | | | | | |

## 2. What must stay free

List the meters you refuse to pay for at launch. Example: no monthly minimum, no charge for static traffic, no charge for egress.

1.
2.
3.

Set the monthly ceiling you are willing to pay after launch: [amount]. Write it here so a surprise invoice cannot decide for you.

## 3. Options considered

| Option | Static host | API or compute | Database | File storage | Known free limits that could bite | Monthly cost at month 6 |
|---|---|---|---|---|---|---:|
| A: Cloudflare-first | Pages or Workers static assets | Workers or Pages Functions | D1 | R2 | | |
| B: Vercel plus Cloudflare | Vercel Hobby | Vercel Functions | [database] | [storage] | | |
| C: Single host, static only | [host] | none | none | none | | |
| D: [other] | | | | | | |

## 4. Decision

We choose option [A/B/C/D] because:

1.
2.
3.

We reject the other options because:

1.
2.

## 5. Consequences

What becomes easy?

What becomes harder?

What will we need to change when we cross a free limit? Name the meter and the first action.

| Meter | Limit | First response | Cost after upgrade |
|---|---|---|---|
| | | | |

## 6. Exit plan

How do we leave this host if prices change or limits tighten?

- Source code lives at: [repository]
- Data export command or process: [for example, a D1 export command]
- Static build command: [for example, npm run build]
- Build output folder: [for example, dist]
- DNS and custom domain owner: [name or registrar]
- Maximum time we accept for a move: [hours or days]

## 7. Evidence checked

| Claim | Source URL | Date read |
|---|---|---|
| Workers free request limit | https://developers.cloudflare.com/workers/platform/pricing/ | |
| D1 free row limits | https://developers.cloudflare.com/d1/platform/pricing/ | |
| Pages build limit | https://developers.cloudflare.com/pages/platform/limits/ | |
| Vercel Hobby included usage | https://vercel.com/docs/plans/hobby | |
| R2 free tier | https://developers.cloudflare.com/r2/pricing/ | |

Recheck every price and limit before launch. Free tiers change.
