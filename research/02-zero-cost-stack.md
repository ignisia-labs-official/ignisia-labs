# Course 2 research: The zero-cost stack for a solo builder

**Promise:** Ship a real app on free tiers (Cloudflare Workers and D1, Pages, Vercel) with no server bill.

**Audience:** Solo builders who have a small web app idea and little or no budget.

**Estimated course time:** about 3 hours, including reading, exercises and the final project.

**Read date:** 2026-12-31. Every price, allowance and limit below was read from the linked primary source on that date. Free tiers change. Recheck the source before you rely on a figure for a live product.

## Overview

A zero-cost stack is not a stack with no limits. It is a stack whose limits you know before your users find them. Free tiers from Cloudflare and Vercel can host a small product for 0 USD per month for a long time. They can also stop serving requests, pause a feature, or move you to a paid plan when one meter crosses a line.

This course teaches a repeatable process. First, list what your app needs to do. Second, map each need to a service and a metered limit. Third, keep as much traffic as possible on static files because static requests do not invoke your Worker or Function. Fourth, write down what you will do when each limit is reached. Fifth, review usage every month.

The course uses three kinds of hosting:

- **Cloudflare Workers:** small JavaScript programs that run on Cloudflare's network. Workers can serve an API, talk to a database and serve static assets. The free plan allows 100,000 requests per day and 10 milliseconds of CPU time per invocation [S1][S2].
- **Cloudflare Pages:** a static site host with a build pipeline. Static asset requests are free and unlimited on both free and paid plans [S9][S10]. Pages Functions count toward the Workers plan request quota and CPU limits [S8][S9].
- **Vercel:** a host for frontend projects and Functions. The Hobby plan is free and includes 100 GB of Fast Data Transfer, 1,000,000 Function invocations, 4 hours of Active CPU and 360 GB-hours of provisioned memory per month [S13].

The course also covers two supporting services. **Cloudflare D1** is a managed SQLite database. It bills on rows read, rows written and storage [S3]. **Cloudflare R2** is object storage for files. It has no egress charge and a free monthly allowance of 10 GB-month of storage, 1 million Class A operations and 10 million Class B operations [S11].

The goal is not to stay on free plans forever. The goal is to avoid a server bill while the product is small, and to make the first paid month a choice rather than a surprise.

## Key ideas

### 1. A free tier is a set of meters, not a price

"Free" describes the price at your current use. It does not describe a resource. Each service has meters: requests per day, CPU time per request, rows read per day, storage in GB, builds per month, deployments per day, data transfer per month and so on [S1][S3][S8][S13].

Write each meter on one line and attach three numbers: the allowance, your expected use and your action if you cross it. The [free-tier-limits-tracker.csv](/courses/zero-cost-stack/templates/zero-cost-stack/free-tier-limits-tracker.csv) template is built for this.

### 2. Daily limits and monthly limits fail in different ways

Workers Free gives 100,000 requests per day [S1]. Workers Paid includes 10 million requests per month [S1]. A small app can sit under 10 million requests in a month and still cross the free daily limit on one busy day. D1 Free also resets daily at 00:00 UTC for reads and writes [S3]. Pages build limits are monthly [S8]. Vercel Hobby included usage is monthly [S13].

Read the reset period. A monthly average can hide a daily spike.

### 3. The bill cliff matters more than the price list

The price list shows the cost of normal paid use. The bill cliff is what happens at the boundary between free and paid, or between included and overage. There are five common shapes:

1. **Hard stop with an error.** When D1 Free reaches its daily read or write limit, queries fail and the API returns errors. Once storage is full, you must delete data or move to a paid plan before you can write more [S3].
2. **Feature pause.** Vercel can pause a Hobby team that exceeds its included usage limits. In most cases the team must wait until 30 days have passed before it can use that feature again, and a paused Hobby team does not resume on its own when the period ends [S14].
3. **Minimum monthly charge.** Workers Paid has a minimum charge of 5 USD per month for an account, with included usage and overage rates above that [S1].
4. **Plan jump.** Pages Pro is listed at 20 USD per month billed annually or 25 USD per month billed monthly [S10]. Vercel Pro is 20 USD per user per month [S13].
5. **Blocked when the meter runs out.** On GitHub Free, if there is no valid payment method, Actions usage is blocked after the included compute amount is used [S17].

A solo builder should know which of these five applies to each meter.

### 4. Static-first is the cheapest architecture

A request to a static file is not a request to your Worker or Function. Cloudflare says static asset requests are free and unlimited on both free and paid Pages plans [S9][S10]. Workers pricing also states that requests to static assets are free and unlimited, subject to limits on the number of files [S1][S2].

There is one exception. When Workers Caching is enabled, requests served from the Worker's cache are billed at the same per-request rate as requests that invoke the Worker. That includes requests to static assets. CPU time is billed only when the Worker runs on a cache miss or bypass [S1, footnote 4]. The free static-asset rule applies when that cache is not used.

So the cheapest request is one your code never handles. Build pages at deploy time when the content does not depend on the user. Put images, fonts and scripts on the static host or R2. Call the API only when the user reads or changes private data.

### 5. CPU time is not wall-clock time

Workers Free allows 10 milliseconds of CPU time per invocation [S1][S2]. CPU time is the time your code spends using the processor. It does not count time spent waiting for a network response. Workers Paid raises the maximum to 5 minutes per invocation, with a default limit of 30 seconds [S1]. On Vercel, Hobby includes 4 CPU-hours and 360 GB-hours of provisioned memory per month, separate from Function invocations [S13].

A Worker that waits on a slow API can run for a long time without using much CPU. A Worker that parses a large JSON file, runs heavy regular expressions or hashes passwords in a loop can exceed 10 milliseconds quickly. Measure CPU time, not only response time.

### 6. D1 bills the rows it scans

D1 charges by rows read, not by rows returned [S3]. A query that scans a 5,000-row table counts 5,000 rows read, even if the filter returns two rows. An index on the filtered column lets D1 read a smaller set of rows [S3]. The trade-off is that an index adds writes when its columns change. D1's pricing page gives the example that writing an indexed column produces an extra written row for the index [S3].

This changes how you write SQL. Select only the columns the page uses. Add indexes for the columns you filter and sort by. Avoid full scans on tables that grow.

### 7. Storage has several separate caps

D1 Free includes 5 GB total storage and a 500 MB maximum size for one database, and 10 databases per account [S3][S4]. Time Travel, D1's point-in-time recovery feature, keeps 7 days on Free and 30 days on Paid [S4][S7]. R2 Free includes 10 GB-month of storage, 1 million Class A operations and 10 million Class B operations per month [S11]. Large files belong in object storage, not in a database or a static build.

### 8. Free tiers still have fair-use rules

Vercel's fair use guidelines list static sites, hybrid apps, frontend apps, blogs, ecommerce and marketing sites as examples of fair use. Proxies, VPNs, media hosting for hot-linking, scrapers and unauthorized load or penetration testing are listed as never fair use [S14]. Vercel calls the Hobby usage figures guidelines, not an entitlement [S14].

Free does not mean unlimited in every direction. Read the acceptable use rules too.

### 9. Backups and exit plans are part of the cost

A zero-cost stack still holds data you cannot recreate. D1 Time Travel gives automatic point-in-time recovery, but only for 7 days on the free plan [S4][S7]. You can export a D1 database to a SQL file with Wrangler [S6]. An export that has never been restored is not a tested backup.

The exit plan should also cover hosting. Static files built to a folder can move to another static host. Standard SQLite SQL is easier to move than a proprietary data format. Keep the build command and data export command in the architecture decision record.

### 10. Local development protects the production bill

Wrangler runs a local D1 database for `wrangler dev` by default, separate from production data [S5]. Running schema changes and tests locally costs nothing and avoids accidental writes to remote rows, which count as billable usage on D1 [S3]. Use `--remote` only when you mean to touch production.

### 11. Free traffic is not the same as free work

A static site with no backend can run for 0 USD on Pages or Vercel for a long time [S10][S13]. The moment you add a database, file uploads or per-user server rendering, new meters start. Add features one at a time and update the cost model after each one.

### 12. Pick boring interfaces so you can leave

A product that is mostly static files, HTTP endpoints and standard SQL is easier to move than one tied to a host's private runtime features. That does not mean you can never use a host-specific tool. It means you should know which part of your app depends on the host and write down how you would replace it.

## Supporting details

### Workers: requests, CPU and limits

| Item | Workers Free | Workers Paid | Source |
|---|---|---|---|
| Price | 0 USD | 5 USD minimum per month per account | [S1] |
| Requests | 100,000 per day | 10 million per month included, then 0.30 USD per additional million | [S1] |
| CPU time | 10 ms per invocation | 30 million CPU-ms per month included, then 0.02 USD per additional million CPU-ms; default 30 seconds and maximum 5 minutes per invocation | [S1] |
| Duration | No charge for duration | No charge or limit for duration | [S1] |
| Data transfer | No additional egress or bandwidth charge | No additional egress or bandwidth charge | [S1] |
| Memory | 128 MB | 128 MB | [S2] |
| Subrequests | 50 per request | 10,000 per request | [S2] |
| Worker size | 64 MiB | 64 MiB | [S2] |
| Workers per account | 100 | 500 | [S2] |
| Cron Triggers per account | 5 | 1,000 | [S2] |
| Static asset files per Worker version | 20,000 | 100,000 | [S2] |
| Individual static asset size | 25 MiB | 25 MiB | [S2] |

Cloudflare's own pricing example: a Worker serving 15 million requests per month with an average of 7 ms of CPU time would cost 5.00 USD subscription, 1.50 USD for requests and 1.50 USD for CPU, for 8.00 USD total per month [S1]. That example is useful because it shows the minimum charge is part of the total even when one meter is under its allowance.

Another official example: a Worker that serves 100 million requests with 7 ms average CPU costs 45.40 USD per month. With an 80 percent cache hit rate, the same traffic costs 34.20 USD per month because cache hits count as requests but consume no CPU time [S1]. Caching changes the CPU meter, not the request meter.

The pricing page footnote adds the exception that matters for a static-first plan: when Workers Caching is enabled, requests served from the Worker's cache are billed at the same per-request rate as requests that invoke the Worker, including requests to static assets. CPU time is billed only when the Worker runs on a cache miss or bypass [S1, footnote 4].

### D1: rows read, rows written and storage

| Item | Workers Free | Workers Paid | Source |
|---|---|---|---|
| Rows read | 5 million per day | First 25 billion per month included, then 0.001 USD per million rows | [S3] |
| Rows written | 100,000 per day | First 50 million per month included, then 1.00 USD per million rows | [S3] |
| Storage | 5 GB total | First 5 GB included, then 0.75 USD per GB-month | [S3] |
| Databases | 10 | First 100,000 included, then 0.10 USD per additional database per month | [S3] |
| Maximum database size | 500 MB | 10 GB | [S4] |
| Maximum account storage | 5 GB | 1 TB | [S4] |
| Time Travel recovery | 7 days | 30 days | [S4][S7] |
| Queries per Worker invocation | 50 | 1,000 | [S4] |
| Maximum SQL query duration | 30 seconds | 30 seconds | [S4] |
| Maximum query result size | 50 MB, effective 2026-11-04 | 50 MB, effective 2026-11-04 | [S4] |

Rows read are counted on scanned rows, regardless of row size. A 1 KB row and a 100 KB row each count as one row [S3]. A full scan of a 5,000-row table counts 5,000 rows read [S3]. With a 5 million row-read daily allowance, 1,000 such full scans in one day would use the full day's allowance. This is a worked example from the official rule and the official limit, not a measured user workload.

Writes also have a hidden multiplier. D1 says an indexed column adds at least one extra row written when the indexed column changes, because the table and the index both change [S3]. Indexes usually reduce rows read more than they add writes, especially on read-heavy apps, but the cost is real [S3].

Every query returns a `meta` object with `rows_read` and `rows_written`, and the D1 dashboard reports row metrics under Metrics > Row Metrics [S3]. `EXPLAIN QUERY PLAN` shows whether a query uses an index or scans a table, but it does not report how many rows were read. Use `meta.rows_read` or the dashboard for that number [S3].

When the free daily limit is hit, queries fail with errors. When storage is full, you must delete data or upgrade before you can insert, alter a table or create an index [S3]. Running queries from the dashboard or Wrangler against the remote database counts as usage too [S3]. Local queries in `wrangler dev` do not touch the remote database by default [S5].

D1 is single-threaded per database. Cloudflare's limits page explains that an individual D1 database processes queries one at a time. If the average query takes 1 ms, the database can run at most about 1,000 queries per second; if it takes 100 ms, at most about 10 per second [S4]. Batching several statements with `batch()` reduces per-request overhead [S4].

### Pages: cheap static delivery, separate build limits

| Item | Free | Pro | Source |
|---|---|---|---|
| Price | 0 USD | 20 USD per month billed annually or 25 USD per month billed monthly | [S10] |
| Sites, static requests, bandwidth | Unlimited | Unlimited | [S10] |
| Builds per month | 500 | 5,000 | [S8][S10] |
| Concurrent builds | 1 | 5 | [S8] |
| Build timeout | 20 minutes | 20 minutes | [S8] |
| Custom domains per project | 100 | 250 | [S8][S10] |
| Files per site | 20,000 | 100,000 on paid plans with a setting | [S8] |
| Maximum single asset | 25 MiB | 25 MiB | [S8] |
| Projects per account | 100 | 100 | [S8] |

Pages Functions are not a separate free tier. They share the Workers Free quota of 100,000 requests per day, and static asset requests are free and unlimited [S9]. For example, 50,000 Function requests plus 50,000 Worker requests use the full 100,000 daily request quota [S9]. The Workers Caching exception above still applies when that cache is enabled: cache hits are billed per request, including static assets [S1].

Cloudflare's Pages overview now says that for new static sites and full-stack apps, people should start with Workers Static Assets [S15]. That is a product-direction signal. Pages still works and still has the limits above. If you are starting today, compare both and record the reason for your choice in the architecture decision record.

### R2: storage without egress charges

R2 has no charge for data transfer to the internet. The free tier covers 10 GB-month of storage, 1 million Class A operations and 10 million Class B operations per month [S11]. Standard storage is listed at 0.0185 USD per GB-month, Class A at 4.50 USD per million requests and Class B at 0.36 USD per million requests [S11].

One price change matters for anyone reading this at the end of 2026. Cloudflare's changelog says Standard storage moves from 0.015 USD to 0.0185 USD per GB-month on 2027-01-01 for new pay-as-you-go subscriptions, and on 2027-03-15 for existing pay-as-you-go subscriptions [S12]. Other R2 rates stay the same and egress stays free [S12]. A cost model built on the old 0.015 figure will be slightly wrong in 2027.

Infrequent Access storage costs 0.01 USD per GB-month, with retrieval at 0.01 USD per GB and higher operation prices [S11]. It has a 30-day minimum storage duration [S11]. For a small app, the free Standard allowance is usually the right starting point.

### Vercel Hobby: a free plan with fair-use guidelines

| Hobby item | Included per month | Source |
|---|---|---|
| Price | 0 USD | [S13] |
| Fast Data Transfer | 100 GB | [S13][S14] |
| Fast Origin Transfer | 10 GB | [S13][S14] |
| CDN Requests | 1,000,000 | [S13] |
| Function Invocations | 1,000,000 | [S13][S14] |
| Active CPU | 4 CPU-hours | [S13][S14] |
| Provisioned Memory | 360 GB-hours | [S13][S14] |
| Image Transformations | 5,000 | [S13][S14] |
| Projects | 200 | [S13] |
| Deployments per day | 100 | [S13] |
| Function maximum duration | 300 seconds | [S13][S16] |
| Domains per project | 50 | [S13] |
| Web Analytics events | 50,000, with 1 month of data | [S13] |
| Runtime logs | 1 hour | [S13] |

Vercel describes Hobby as free and aimed at developers with personal projects and small-scale applications [S13]. Check the current terms before you run a commercial product on it.

Hobby has no spend management option in the plan comparison; Pro does [S13]. Vercel can pause a Hobby team that exceeds included limits, and a paused team often waits 30 days before it can use that feature again. A paused team does not resume on its own when the period ends [S14]. That makes Hobby a poor fit for an app that must stay up through a traffic spike unless you have headroom and a clear upgrade path.

Vercel Functions on Hobby can use up to 2 GB of memory and run for up to 300 seconds [S16]. A worked example: at 1 MB per page view, 100 GB of Fast Data Transfer would cover roughly 100,000 page views before counting cache savings or other assets. This is simple arithmetic on the included allowance, not a guarantee of capacity.

### GitHub Actions: a small included compute budget

GitHub Free includes 12 USD of Actions compute usage per month, 500 MB of artifact storage and 10 GB of cache storage per repository [S17][S18]. Included compute usage is tracked in dollars, not minutes. Standard GitHub-hosted runners in public repositories are free and do not draw from the included amount [S17][S18].

Paid runner rates depend on the operating system. A standard Linux 2-core runner costs 0.006 USD per minute, so 12 USD covers about 2,000 Linux minutes per month [S17]. A 10-minute Linux workflow uses 0.06 USD of the included compute amount [S17]. Actions cache storage has a separate 10 GB per-repository allowance, and artifacts over 500 MB are billed at 0.25 USD per GB-month [S17].

If there is no valid payment method on file, private-repo Actions usage is blocked after the included compute amount is consumed [S17]. That is a useful default for a solo builder who wants a hard ceiling.

### Worked cost example: a small app on Cloudflare

Assume a small app has 20,000 monthly visitors, 80,000 page views, 50,000 API requests and 300,000 D1 rows read. Use 30 days for simplicity.

- Pages or Workers static assets: 80,000 static page and asset requests. Static asset requests are free and unlimited, subject to file limits [S1][S9][S10].
- Workers: 50,000 API requests in a month, under 10,000,000 paid included requests. On Free, the daily cap of 100,000 is also not crossed if traffic is spread out [S1].
- D1: 300,000 rows read in a month, under 5,000,000 per day on Free if spread across the month. 300,000 rows written would exceed the 100,000 per day free write cap if done in one day, but not if spread over three or more days [S3].
- R2: no files assumed, so 0 use.
- Estimated monthly bill on free plans: 0 USD.
- Estimated monthly bill if Workers Paid is needed for CPU or headroom: 5 USD minimum, as long as requests and CPU stay within included amounts [S1].

This is a model, not a promise. Replace the assumptions with your own numbers. The value is in seeing which meter crosses first.

## Steps

Follow these steps in order. Each step has a template in the Templates section.

1. **Describe the app in one sentence.** Write what a user can do and whether the app stores private data, accepts uploads or needs per-user server rendering. Example: "A shared meal list that works offline and syncs between two phones." Markdown, JSON or database use should be visible from this sentence.

2. **List every feature that creates a meter.** A static page creates a static request. A login creates API requests and database reads. An upload creates storage, writes and downloads. A nightly report creates scheduled invocations and CPU time. Put each feature on its own row.

3. **Pick a default architecture.** For most small apps, start with static pages at build time, a small Worker API only for private data and one D1 database. Add R2, Cloudflare's object storage for files, only when users upload files. Add Vercel when its preview workflow or framework support helps you more than a second host adds complexity.

4. **Read the current pricing and limits pages.** Open the official pages listed in Sources. Record the figures you use in the [free-tier-cost-model.csv](/courses/zero-cost-stack/templates/zero-cost-stack/free-tier-cost-model.csv) with the URL and the read date. Do not use a blog's price table as your primary source.

5. **Fill in the limits tracker.** For each meter, write the free allowance, the reset period, where to check usage and your action at 70 percent. The [free-tier-limits-tracker.csv](/courses/zero-cost-stack/templates/zero-cost-stack/free-tier-limits-tracker.csv) already lists the main meters with figures read on 2026-12-31.

6. **Build a month 1, month 6 and month 12 forecast.** Use ranges, not single numbers. Show the number of requests, rows scanned, rows written and gigabytes stored. Estimate the bill for each period. If the estimate is 0 USD, write which meter is closest to its limit.

7. **Write the architecture decision record.** State the chosen host, the rejected options, the free limits that could bite, the ceiling you will pay and the exit plan. Copy [architecture-decision-record.md](/courses/zero-cost-stack/templates/zero-cost-stack/architecture-decision-record.md).

8. **Design for static first, then add the API.** Build pages as static files. Keep health checks and public assets away from the database. Cache responses that never change. Use the smallest SQL result you need.

9. **Create and test the database locally.** Model your tables after [d1-schema-example.sql](/courses/zero-cost-stack/templates/zero-cost-stack/d1-schema-example.sql). Add indexes for columns you filter or sort by. Run `wrangler dev`, apply the schema locally and inspect query plans with `EXPLAIN QUERY PLAN` to confirm index use. Then run the real query and read `meta.rows_read` to measure rows actually read [S3]. Local D1 data is separate from production [S5].

10. **Ship to Cloudflare.** Create a free Cloudflare account and run `npx wrangler login`. Create the database with `npx wrangler d1 create <database-name>`, copy the printed `database_id` into your Wrangler config, apply the schema with `npx wrangler d1 execute <database-name> --remote --file=./schema.sql`, then run `npx wrangler deploy` [S20]. Replace every placeholder. The config file name (TOML or JSONC) depends on your setup. For a static-first site, follow the Workers Static Assets get started guide [S19]. For command details, see the Wrangler commands page [S20]. Set secrets in the host dashboard, not in code. Run the [worker-api-example.js](/courses/zero-cost-stack/templates/zero-cost-stack/worker-api-example.js) pattern or your own API and check response sizes.

11. **Export and restore before launch.** Export the remote D1 database with `npx wrangler d1 export <database-name> --remote --output=./backup.sql` [S6]. Import it into a local or preview database and check row counts. Remember that Time Travel on Free keeps only 7 days [S4][S7].

12. **Launch with a review date.** Run [deploy-checklist.md](/courses/zero-cost-stack/templates/zero-cost-stack/deploy-checklist.md) before the first public link. Put a monthly reminder in your calendar and run [monthly-cost-review.md](/courses/zero-cost-stack/templates/zero-cost-stack/monthly-cost-review.md). When a meter passes 70 percent, take the action you wrote down before the limit becomes an outage.

## Field experience and case studies

These notes come from our own work at Ignisia Labs. They are not third-party research and they contain no private user data or invented numbers.

**Prepd.** Prepd is our free meal-planning web app. It works offline, syncs when a connection returns, runs its backend on a Cloudflare Worker with D1 and also uses Vercel. People can try it without creating an account. Our field experience from running this shape of product is simple: keep the public, read-only pages static, let the Worker handle only the data that must be private or shared, and treat every database query as a cost decision. Static delivery is the part that scales without touching the request meter. The sync and account-free entry flow keep the API surface small. We do not publish internal traffic, cost or performance numbers in this course, so none are given here.

**Docket.** Docket is our booking and payment tool for small businesses. The lesson we carry into this course is to separate public booking pages, which can be served as static pages, from the smaller number of requests that read availability or create a booking. When a page can be generated at build time or cached, it should not wake up a Function.

**What we check before adding a free-tier dependency.** We ask four questions. Does the free plan require a card? What happens when the main meter hits its limit: error, pause, or bill? Can we export the data in a standard format? Can we move the static build to another host in a day? If the answer to the last two is no, the dependency is not really free.

**Where we were wrong.** It is easy to assume a monthly request total below the paid included amount means the free plan is enough. Workers Free limits requests per day, so one launch spike can cross the cap even when the month looks small [S1]. It is also easy to add an index for every column. Each index adds writes, and D1 counts them [S3]. Add an index because a real query needs it, then check the plan again.

## Templates

All templates are in `public/templates/zero-cost-stack/` and are linked on the course page. Each works on its own.

1. **[free-tier-cost-model.csv](/courses/zero-cost-stack/templates/zero-cost-stack/free-tier-cost-model.csv):** a spreadsheet-ready cost model with the main meters, free allowances, official source links and columns for month 1, month 6 and month 12 use. Replace the example rows with your own service list and forecast.

2. **[free-tier-limits-tracker.csv](/courses/zero-cost-stack/templates/zero-cost-stack/free-tier-limits-tracker.csv):** a monthly tracker for allowances, current use, percent used, where to check and the action at 70 percent. Fill in the usage columns and set a review date.

3. **[architecture-decision-record.md](/courses/zero-cost-stack/templates/zero-cost-stack/architecture-decision-record.md):** a one-page record of the problem, options, decision, consequences, cost ceiling and exit plan. Fill it in before you create accounts, not after.

4. **[d1-schema-example.sql](/courses/zero-cost-stack/templates/zero-cost-stack/d1-schema-example.sql):** a small D1 schema with lists, items, indexes, a seed row and query-plan checks. Use `EXPLAIN QUERY PLAN` to confirm index use, then read `meta.rows_read` from the real query or the D1 dashboard to measure rows read. Copy it as a starting point and rename the tables for your product.

5. **[worker-api-example.js](/courses/zero-cost-stack/templates/zero-cost-stack/worker-api-example.js):** a Cloudflare Worker API with a D1 binding, health check, owner-key header, validation, parameterised queries and JSON responses. Read the comments before deploying; it has no login and needs authentication and rate limits for real use.

6. **[deploy-checklist.md](/courses/zero-cost-stack/templates/zero-cost-stack/deploy-checklist.md):** a pre-launch checklist for cost, build, Worker, database, files, pipeline and monitoring. Tick every row or write why it does not apply.

7. **[monthly-cost-review.md](/courses/zero-cost-stack/templates/zero-cost-stack/monthly-cost-review.md):** a 20 to 30 minute monthly review with a bill table, usage questions, actions and a one-change commitment. Run it on the same day each month.

## Sources

All sources were read on **2026-12-31**. Prices, limits and policies can change after this date.

- **[S1]** Cloudflare. "Pricing." Cloudflare Workers docs. <https://developers.cloudflare.com/workers/platform/pricing/>. Supports Workers Free and Paid request and CPU pricing, the 5 USD minimum charge, no egress charge, static asset requests, the Workers Caching billing exception in footnote 4, and the official cost examples. Read 2026-12-31.
- **[S2]** Cloudflare. "Limits." Cloudflare Workers docs. <https://developers.cloudflare.com/workers/platform/limits/>. Supports Workers Free and Paid account limits: requests, CPU, memory, subrequests, worker size, number of Workers, Cron Triggers and static asset limits. Read 2026-12-31.
- **[S3]** Cloudflare. "Pricing." Cloudflare D1 docs. <https://developers.cloudflare.com/d1/platform/pricing/>. Supports D1 billing metrics, free and paid rows read, rows written, storage and database counts, row-read definitions, index write effects, limit behaviour and remote CLI queries. Read 2026-12-31.
- **[S4]** Cloudflare. "Limits." Cloudflare D1 docs. <https://developers.cloudflare.com/d1/platform/limits/>. Supports database size, account storage, databases, Time Travel duration, queries per invocation, query duration, result size and single-threaded throughput guidance. Read 2026-12-31.
- **[S5]** Cloudflare. "Local development." Cloudflare D1 docs. <https://developers.cloudflare.com/d1/best-practices/local-development/>. Supports `wrangler dev` local mode and the separation between local and remote D1 data. Read 2026-12-31.
- **[S6]** Cloudflare. "Import and export data." Cloudflare D1 docs. <https://developers.cloudflare.com/d1/best-practices/import-export-data/>. Supports `wrangler d1 export --remote --output` and import with `wrangler d1 execute --remote --file`. Read 2026-12-31.
- **[S7]** Cloudflare. "Time Travel and backups." Cloudflare D1 docs. <https://developers.cloudflare.com/d1/reference/time-travel/>. Supports automatic point-in-time recovery for 7 days on Free and 30 days on Paid at no extra cost. Read 2026-12-31.
- **[S8]** Cloudflare. "Limits." Cloudflare Pages docs. <https://developers.cloudflare.com/pages/platform/limits/>. Supports Pages build limits and timeout, custom domains, files, asset size, projects and the rule that Pages Functions share Workers quotas. Read 2026-12-31.
- **[S9]** Cloudflare. "Pricing." Cloudflare Pages docs, Functions. <https://developers.cloudflare.com/pages/functions/pricing/>. Supports that Pages Functions count toward Workers quota and that static asset requests are free and unlimited on free and paid plans. Read 2026-12-31.
- **[S10]** Cloudflare. "Pages." Cloudflare product page. <https://www.cloudflare.com/developer-platform/products/pages/>. Supports Pages Free and Pro prices, unlimited sites, seats, static requests and bandwidth, build counts and custom domain counts. Read 2026-12-31.
- **[S11]** Cloudflare. "R2 pricing." Cloudflare R2 docs. <https://developers.cloudflare.com/r2/pricing/>. Supports the R2 free tier, Standard and Infrequent Access rates, no egress charge and free tier operation allowances. Read 2026-12-31.
- **[S12]** Cloudflare. "Updates to R2 pricing in 2027." Cloudflare changelog, 2026-12-08. <https://developers.cloudflare.com/changelog/post/2026-12-08-r2-pricing-update/>. Supports the Standard storage change from 0.015 to 0.0185 USD per GB-month and its effective dates. Read 2026-12-31.
- **[S13]** Vercel. "Vercel Hobby Plan." Vercel docs. <https://vercel.com/docs/plans/hobby>. Supports the Hobby price, included monthly usage, plan comparison, pause behaviour reference, Pro seat price and Hobby plan positioning. Read 2026-12-31.
- **[S14]** Vercel. "Fair Use Guidelines." Vercel docs. <https://vercel.com/docs/limits/fair-use-guidelines/>. Supports fair-use examples, Hobby usage guidelines, Hobby pause behaviour, and the 30-day wait in most cases. Read 2026-12-31.
- **[S15]** Cloudflare. "Overview." Cloudflare Pages docs. <https://developers.cloudflare.com/pages/>. Supports the note that new static and full-stack projects should start with Workers Static Assets. Read 2026-12-31.
- **[S16]** Vercel. "Vercel Functions Limits." Vercel docs. <https://vercel.com/docs/functions/limitations/>. Supports Hobby Function memory and maximum duration limits. Read 2026-12-31.
- **[S17]** GitHub. "GitHub Actions billing." GitHub Docs. <https://docs.github.com/en/billing/concepts/product-billing/github-actions/>. Supports GitHub Free included compute usage of 12 USD per month, artifact and cache allowances, public repository runner rules, runner rates, overage rates and blocked usage without a payment method. Read 2026-12-31.
- **[S18]** GitHub. "Product usage included with each plan." GitHub Docs. <https://docs.github.com/en/billing/reference/product-usage-included/>. Supports the GitHub Free Actions storage allowance of 500 MB, 12 USD included compute usage per month and the 90 percent and 100 percent usage alert note. Read 2026-12-31.
- **[S19]** Cloudflare. "Get started." Workers Static Assets docs. <https://developers.cloudflare.com/workers/static-assets/get-started/>. Supports the static-site workflow with `npm create cloudflare@latest`, `npx wrangler dev` and `npx wrangler deploy`, and the static-first route for new projects. Read 2026-12-31.
- **[S20]** Cloudflare. "Commands." Wrangler docs. <https://developers.cloudflare.com/workers/wrangler/commands/>. Supports how Wrangler commands are run locally with `npx wrangler`, including deployment commands, and links to the Workers and D1 command reference. Read 2026-12-31.
