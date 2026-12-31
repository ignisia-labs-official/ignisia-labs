# Zero-cost deploy checklist

Use this before the first public launch and before any change that adds traffic, a database or a file upload. Tick every row or write why it does not apply.

## 1. Cost and limits

- [ ] I wrote down the monthly amount I am willing to pay. It is: [amount].
- [ ] I know which plan each service is on: Free, Hobby or paid.
- [ ] I read the current pricing page for every metered service today. Date: YYYY-MM-DD.
- [ ] I added each meter to `free-tier-limits-tracker.csv`.
- [ ] I calculated expected month 6 use and checked it against each free allowance.
- [ ] I know what happens when a limit is hit. For D1 Free, queries fail with errors. For Vercel Hobby, a feature can pause. In most cases, the team waits 30 days before it can use that feature again, and the pause does not end by itself.
- [ ] No service needs a card or a minimum monthly fee at launch. If one does, I wrote down the amount and who approved it.

## 2. Build and host

- [ ] The site builds locally with one command: [command].
- [ ] The build writes static files to: [folder, for example dist].
- [ ] The host serves static files without calling a Function where it can.
- [ ] Assets have long cache headers and a content hash in the file name.
- [ ] The largest page and the largest image are small enough for a phone on a weak connection. Measured size: [KB].
- [ ] 404 and trailing-slash behaviour work on the host.
- [ ] The custom domain works with HTTPS (Hypertext Transfer Protocol Secure). Apex and `www` both resolve.
- [ ] The custom domain is not locked to a vendor-only DNS setup if I want to move later.

## 3. Worker and API

- [ ] Secrets are set in the host dashboard, not in the repository.
- [ ] The health check route does not query the database.
- [ ] A typical API request does less than 10 ms of CPU work, or I know the paid plan is required.
- [ ] Every database query filters on an indexed column where the table can grow.
- [ ] No endpoint returns `SELECT *` over a table that can hold thousands of rows.
- [ ] Writes are batched where possible.
- [ ] Requests and request bodies have size limits.
- [ ] Responses that never change are cached at the edge.

## 4. Database

- [ ] Schema migrations are kept in version control.
- [ ] The production schema was applied with `--remote`, or through the dashboard migration flow.
- [ ] The local and remote database names are not confused in scripts.
- [ ] I exported a backup and opened the file to check it is not empty. Date: YYYY-MM-DD.
- [ ] Free D1 Time Travel keeps 7 days. I know that a longer history needs a paid plan or my own exports.
- [ ] I removed demo rows and test keys from production.

## 5. Files and media

- [ ] Files go to object storage, not into the static build or the database, when they are large.
- [ ] R2 has no egress charge, but storage and operations still count. I added them to the tracker.
- [ ] Uploads have a size cap and an allowed type list.
- [ ] Old exports and unused objects have a deletion date.

## 6. Pipeline

- [ ] GitHub Actions runs on a public repo or stays inside the included compute usage. I checked the billing page.
- [ ] Artifacts have a 1 to 3 day retention period.
- [ ] Dependency caching is on.
- [ ] A docs-only commit does not trigger a full Pages or Vercel build if the host charges builds.
- [ ] The deploy workflow has a manual stop or rollback step.

## 7. Watch and review

- [ ] I know where to see usage for each service.
- [ ] I set a calendar reminder every month to run `monthly-cost-review.md`.
- [ ] I know the first action for the two meters closest to their limits.
- [ ] The rollback is one command or one dashboard click. Steps: [write them here].
- [ ] I exported the data and tested a restore in a local or preview environment. Date: YYYY-MM-DD.

## Sign-off

- Product: [name]
- Deployed by: [name]
- Date: YYYY-MM-DD
- Next cost review: YYYY-MM-DD
- Open risk I accept for launch: [write it down]
