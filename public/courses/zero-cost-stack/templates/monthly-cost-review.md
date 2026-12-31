# Monthly zero-cost review

Run this on the same day each month. It should take 20 to 30 minutes. The goal is simple: find a bill cliff before it finds you.

- Product: [name]
- Review month: [YYYY-MM]
- Reviewer: [name]
- Date: YYYY-MM-DD

## 1. Open the bill and the dashboards

| Service | Plan | Amount billed last month | Amount expected | Difference | Notes |
|---|---|---:|---:|---:|---|
| Cloudflare Workers | Free / Paid | | | | |
| Cloudflare D1 | Workers Free / Paid | | | | |
| Cloudflare Pages | Free / Pro | | | | |
| Cloudflare R2 | Free / paid usage | | | | |
| Vercel | Hobby / Pro | | | | |
| GitHub Actions | GitHub Free | | | | |
| Other: | | | | | |
| **Total** | | | | | |

If a line is not 0 USD and you expected 0 USD, stop and find out why before the next section.

## 2. Usage against limits

Copy the current use into `free-tier-limits-tracker.csv`, then answer:

- Which meter has the highest percent of its allowance used? [name and percent]
- Which meter grew fastest since last month? [name and percent change]
- Which two meters could take the site offline if they hit 100 percent? Write what users would see.
  1.
  2.

## 3. Keep, reduce or upgrade

For each meter above 60 percent, choose one action. Do not write "monitor" unless you also write the threshold and the next step.

| Meter | Percent used | Action: reduce, cache, move, upgrade, or accept | Owner | Do by |
|---|---:|---|---|---|
| | | | | |
| | | | | |

## 4. Check the quiet bill risks

- [ ] I re-read the pricing pages for the two most expensive services. Prices change. R2 Standard storage is an example: the official changelog says it moves from 0.015 to 0.0185 USD per GB-month on 2027-01-01 for new pay-as-you-go subscriptions and on 2027-03-15 for existing ones.
- [ ] I checked the included storage, builds, requests and CPU figures against my own usage.
- [ ] I checked for new projects, databases, buckets or functions that I forgot about.
- [ ] I checked that no test data or duplicate database is still running.
- [ ] I checked backups. A backup I have not restored is only a hope.
- [ ] I know the upgrade price and what triggers it.

## 5. Forecast next month

| Meter | This month | Expected next month | Allowance | Will it cross? | First action if it does |
|---|---:|---:|---:|---|---|
| | | | | | |
| | | | | | |

## 6. One change to make this month

Write one concrete change that lowers cost, lowers risk or improves reliability. Give it an owner and a date.

> Change:
> Owner:
> Date:
> How I will check it worked:

## 7. Notes for next time

- Surprise found this month:
- Question for the next review:
- Next review date: YYYY-MM-DD
