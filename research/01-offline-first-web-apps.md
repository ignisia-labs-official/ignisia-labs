# Course 1 research: Offline-first web apps

Read date: 2026-12-31.

Promise: build a web app that still works with no signal, then syncs when the phone returns.

## Overview

An offline-first web app treats the network as an enhancement, not a requirement. The app opens from local files, shows saved data, accepts new input and keeps that input safe. When a connection returns, it sends the waiting changes to the server.

This is harder than adding a service worker. A service worker can make the app shell load offline. That only solves the read path. The write path needs a local database, a queue, retry rules, duplicate protection and a clear conflict policy. This course separates those parts so a builder can ship each one in order.

The learner is a solo builder or a small product team member who knows basic JavaScript. The final project is a small offline-capable app: one screen that reads saved data, one form that writes while offline, a visible pending state, a reliable flush when the connection returns and a documented conflict policy.

## Key ideas

### 1. Offline-first has two paths: read and write

The read path serves the page and its data without the network. The write path accepts changes while offline and sends them later. Most failed offline attempts fix only the read path. The app opens, then loses the user's work on the first form submit.

Keep the two paths separate in your design. For every screen, write down what it reads and where that data lives. For every action, write down what it writes, where the write waits and how the server recognises a repeat.

### 2. A service worker is a programmable network proxy

A service worker is a JavaScript file that runs in its own thread, between the page and the network. It has no access to the page DOM. It can intercept requests and return a cached response, a network response or a custom response. It can also receive events while the page is closed, such as a background sync event. [S1][S2][S3]

The browser can stop a service worker when it is idle. Do not keep important state only in service worker memory. Store the outbox and data in IndexedDB. The worker can start again later and read from there. [S1][S2]

### 3. The service worker lifecycle controls when code and caches change

The first install fires `install`, then `activate`. On an update, the new worker installs while the old worker still controls open pages. It waits until those pages close, unless the page asks it to skip waiting. The `activate` step is the safe place to delete old caches. [S2]

Version cache names, for example `shell-v3`. Put the cache version in the worker source so changing the worker also creates a fresh cache. Keep the old cache while old pages still need it. Delete caches that are not in the current keep list during `activate`. [S2][S4][S10]

### 4. Match the caching strategy to the request

There is no single best strategy. Choose by how fresh the response must be and whether the request works offline. [S1][S10][S11]

| Strategy | How it works | Good for | Main cost |
|---|---|---|---|
| Cache first | Return cache if present. Otherwise fetch, cache and return. | Versioned static assets: scripts, styles, fonts, icons. | Can serve a stale copy. |
| Network first | Fetch and cache. Fall back to cache if the network fails. | HTML pages and API reads where freshness matters. | Slow on poor connections until the network fails. |
| Stale-while-revalidate | Return cache now, fetch an update in the background for the next request. | Avatars and other content where slight staleness is fine. | Always makes a network request when a cache hit exists. |
| Network only | Do not use the cache. | Non-GET requests and analytics pings. | Fails when offline. |
| Cache only | Only read from the cache. | Assets that were surely precached for this version. | Missing entries fail. |

The Cache API is separate from the browser's HTTP cache. HTTP `Cache-Control` headers do not control what the Cache API stores. Your code decides what goes in, when it is updated and when it is removed. [S11][S4]

### 5. Use the right local store for each job

The Cache API stores request and response pairs. It is for files and HTTP responses, not for a list of to-do items. IndexedDB is a transactional object database for structured records and files. It can be read from the page and from a service worker. [S4][S5]

`localStorage` is small, synchronous and not available in service workers. It is a poor fit for an outbox. [S2][S8]

A practical split is:

- Cache API: the app shell and versioned static assets.
- IndexedDB: domain records, drafts, the outbox and sync metadata.
- `localStorage`: small UI preferences only, if used at all.

### 6. Save the write locally first, then send it

When a user submits a form, write the change to IndexedDB before you call the network. Show the record immediately with a state such as "Saved on this device" or "Waiting to sync". This is optimistic user interface: the screen reflects the intended result before the server confirms it. [S10][S20]

The local write and the queue entry should commit in one IndexedDB transaction. If the app closes after the UI updates but before the queue entry is stored, the change is lost. [S5]

### 7. Sync is a loop, not a single event

A flush can start when the app opens, when the browser fires `online`, when the page becomes visible and when a background sync event arrives. Each trigger calls the same flush function. That function reads the outbox in order, sends entries, removes confirmed entries and records failures.

Background Sync is useful but not universal. It is a secure-context API, it is not Baseline, and SyncManager registration can be unavailable on some major browsers. Use it as an enhancement and always keep a page-level flush path. [S7][S17][S19][S20]

The sync event can fire after the user leaves the page. A failed send is retried with backoff, and the browser limits how many retries and how long a task may run. [S1][S20]

### 8. Plan for at-least-once delivery and use idempotency keys

A retry can happen after the server saved the request but before the client saw the response. The client cannot tell whether the write succeeded. If it retries a plain `POST`, it can create a duplicate booking, order or note. [S13]

HTTP calls `GET`, `HEAD`, `OPTIONS`, `TRACE`, `PUT` and `DELETE` idempotent: repeating them has the same intended effect as one request. `POST` is not idempotent. The HTTP specification says a client should not automatically retry a non-idempotent request unless it can know the retry is safe. [S13]

The common fix is a client-generated idempotency key. Generate a random key once per user action, store it with the outbox entry and send it on every retry. The server stores the key with a unique constraint and returns the saved result for a repeated key. Payment APIs use this pattern: Stripe recommends a version 4 UUID or another random string with enough entropy, limits keys to 255 characters and says API v1 keys are removed after at least 24 hours. [S15]

### 9. Choose a conflict policy before you need it

A conflict happens when the same record changes on two devices or in two tabs. "Last write wins" is easy, but a late sync from an old device can overwrite newer data. Other options are version checks, field-level merges and manual review.

For records edited as a whole, send the version or ETag the client last saw. The server can compare it with the current version. HTTP `If-Match` does this with ETags and returns `412 Precondition Failed` when the resource changed. [S14] For additive data, such as a new booking or a new note, conflicts are rare and an idempotency key is often enough. For shared documents, show the user both versions or merge field by field.

### 10. Treat connectivity and storage as unreliable

`navigator.onLine` is a hint. A device can be connected to a local network with no internet access. Browsers also use different rules to decide the value. Do not disable features based only on this flag. Use it to change a status message, and let real requests decide what works. [S16]

Browser storage is best-effort by default. A browser can evict all data for an origin when the device is low on space, and Safari can remove script-written data for sites without user interaction in the last seven days. [S8] The `navigator.storage.persist()` request can reduce eviction risk, but the browser decides whether to grant it. [S8][S9]

Never promise users that local data is permanent. Sync pending changes as early as you can, show sync state and handle `QuotaExceededError` with a clear message. [S8]

## Supporting details

### Service worker setup and limits

- A service worker needs a secure context. HTTPS works in production, and `localhost` is treated as secure for local development. [S2]
- Registration is relative to the origin, not the app's route. The default scope is the directory of the worker file. A worker at `/js/sw.js` controls `/js/` by default. [S2]
- A worker has no DOM access. It cannot read `localStorage`, but it can use IndexedDB and the Cache API. [S2]
- During `install`, `event.waitUntil(promise)` delays installation until the promise settles. If it rejects, the install fails and the worker does not activate. This matters for precaching: `cache.addAll()` rejects if any listed resource fails to fetch. [S2][S10]
- A `fetch` listener can call `event.respondWith()` to supply a custom response. Responses can be consumed once, so clone a response before storing it in the cache while also returning it to the page. [S1][S4]
- When caching fetched responses, check the status and content type first. Do not store a `404` page or an error response as if it were a good asset. MDN's Cache example checks `response.status < 400` and a matching content type before calling `put()`. [S4]
- The Cache API has named caches. Entries do not update unless your code updates them and do not expire unless your code deletes them. [S4]

### Background Sync details

- The page asks the service worker to do a task with `registration.sync.register(tag)`. The worker listens for the `sync` event and checks `event.tag`. [S7][S20]
- A sync tag that is already pending coalesces with the new registration. If you register one tag after five offline actions, you get one event, not five. The handler should drain the whole outbox. [S20]
- A sync can be registered only while a page is open to the site. Background Sync does not prompt for permission, but browsers cap execution time and retries. [S1][S20]
- In Chrome, MDN lists three practical limits: a worker may close after 30 seconds idle, after 30 seconds of synchronous JavaScript, or when the `waitUntil()` promise runs longer than 5 minutes. If the worker is stopped, the next sync handler starts again from the beginning, not from where it stopped. [S1]
- Workbox wraps background sync with `BackgroundSyncPlugin`. Its docs show a `maxRetentionTime` option, with an example of 24 hours, and a fallback for browsers without Background Sync. [S12]
- `SyncManager.register()` can throw `InvalidStateError` when the worker is not active and `NotAllowedError` when background sync is disabled by the user. Catch these errors and fall back to an immediate page-level send. [S17]

### Storage details

- `localStorage` and `sessionStorage` are limited to about 5 MiB each per origin. Going over the limit throws `QuotaExceededError`. [S8]
- Firefox allows best-effort origins the smaller of 10% of disk or a 10 GiB group limit. Chromium browsers allow an origin up to 60% of total disk. Safari allows browser-app origins around 60% of disk and imposes different limits in embedded web views. These numbers are browser policy, not a promise to your app. [S8]
- Storage eviction usually removes all of an origin's data together, including IndexedDB and Cache storage. Partial deletion would create inconsistent state. [S8]
- Safari's proactive eviction applies to script-written data when there has been no user interaction with the site in the last seven days of browser use. [S8]
- Use `navigator.storage.estimate()` to read estimated usage and quota. The values are estimates, not exact totals. [S8]
- Private browsing can have different quotas, and stored data is usually removed when the session ends. [S8]

### Retry and conflict details

- RFC 9110 defines a method as idempotent when several identical requests have the same intended effect as one. `PUT`, `DELETE` and safe methods are idempotent; `POST` is not. [S13]
- RFC 9110 says a client should not automatically retry a non-idempotent request unless it knows the request is safe to repeat or can detect that the first request was never applied. For a client queue, the simplest way to know is a server-side idempotency key. [S13][S15]
- Stripe's idempotency guide says a retry with the same key returns the saved response for API v1. It also says the key must not contain sensitive data such as an email address or personal identifier. Use a random identifier instead. [S15]
- `If-Match` uses strong ETag comparison. A weak ETag never matches in this header. A mismatch returns `412 Precondition Failed`. [S14]
- A conflict policy is a product decision. Examples: keep the server copy and show the local draft; keep the newest by a server clock; merge non-overlapping fields; send the record to a review list. Write the chosen policy in the app's help page so support questions have one answer.

### Testing details

- Test with the browser's network panel set to offline and with the network throttled to slow. Then test on a real phone in airplane mode. DevTools offline mode does not reproduce every mobile browser behavior. [S10]
- Check the cache contents and delete them by hand to simulate eviction. Reload after an update, then close all tabs and open the app again to check the waiting worker. [S2]
- A good test records the outbox before the request, the UI state during the request, and the final server state after a retry is forced. See the sync test plan template.

## Steps

1. **List offline jobs.** Pick one core job, such as "add a note" or "mark a task done". Write the read path and the write path for it. Keep the first version small.
2. **Define the local data model.** Decide which records live in IndexedDB, their keys, their version field and which fields the outbox must carry. Add an outbox store with a unique key and a unique idempotency key.
3. **Build the app shell.** Make the page render from local data first, then refresh from the network. Register a service worker with a versioned cache name.
4. **Precache the shell.** Cache the HTML, script, style, font and icon URLs needed for the first screen. Put the cache list in one file. Do not add files you do not need offline.
5. **Route requests by type.** Use cache-first for versioned assets, network-first for page navigations and API reads, and network-only for non-GET requests. Add an offline fallback page for navigations.
6. **Write locally first.** On submit, save the record and an outbox entry in one IndexedDB transaction. Render the record with a pending state. Show a count of waiting changes.
7. **Implement one flush function.** Read the outbox in order. Send each entry with its idempotency key. On success, remove it and update the record's sync state. On a network error, keep it and stop the run. On a permanent client error, mark it "needs attention" and do not retry forever.
8. **Add safe triggers.** Call flush on app start, on the `online` event, when the page becomes visible and after a new local write. Register a background sync tag when available, and catch registration errors. Guard against two flushes running at once in a page, and add a cross-tab lock or lease plus idempotency keys for other tabs and workers.
9. **Add retries with limits.** Retry network failures with growing delays and a maximum age. Never retry a validation failure without changing the data. When a retry limit is reached, show a clear action so the user can review or resend.
10. **Make the server idempotent.** Add a unique idempotency key to the write endpoint. If the key exists, return the saved result. Test a duplicate request on purpose.
11. **Choose and implement a conflict policy.** For whole-record edits, send the last known version and reject stale writes. For additive records, document that the server copy wins. Record the choice in the conflict policy canvas.
12. **Handle updates and storage limits.** Delete old caches in `activate`. Show a "new version ready" notice when a waiting worker exists. Catch quota errors and estimate usage before large downloads.
13. **Run the test matrix.** On desktop, run T01 first online load, T02 offline relaunch, T03 offline write, T04 restart with pending work, T05 return online, T06 duplicate send, T08 server 500 and T11 worker update with a tab open. Then repeat T02, T03, T04 and T05 on a real phone in airplane mode. Keep failed rows open until fixed.

## Field experience and case studies

**Prepd case study.** Prepd is a free meal-planning web app built by Ignisia Labs. It works offline, syncs, runs on a Cloudflare Worker with a D1 database, is deployed with Vercel, and needs no account to try. We built it, so these details are our field experience, not an independent case study. No user data or usage numbers are included here.

What Prepd shows, in our experience:

- Offline reading and offline writing are two separate product promises. A user who can open a meal plan offline but cannot tick off a meal has not had an offline-first experience.
- A visible pending state reduces support questions. A small label such as "Saved here, not synced yet" tells the user what will happen next.
- Sync is easier to trust when the server endpoint is safe to call twice. An idempotent write removes the worst question in a retry: did my first request already work?
- The phone is the real test. Desktop developer tools help, but airplane mode on a phone shows the delays and refreshes people actually meet.
- Local data is a working copy, not a backup. Users can clear browser storage, switch devices or lose a phone. Sync early, and tell the user when changes are still waiting.

**Patterns from our field experience.** These are practical lessons, not sourced claims:

- Queue user actions, not the whole database. A tiny outbox with one action per record is easier to debug than copying all state after every click.
- Give each queued action a stable client ID and an idempotency key at the moment the user acts. Do not generate a new key on every retry.
- Keep one flush loop. Multiple triggers should ask the same function to run, not start competing senders.
- Put a single-flight guard around the flush. A page-level boolean guards one tab only. Use a cross-tab lock or a short IndexedDB lease, plus idempotency keys, so two tabs or a worker cannot create duplicates.
- A network failure is retryable. A `400` or `422` validation failure is not. Mark those records for review so one bad item does not block the whole queue.
- Test with a large outbox, not only one item. Ordering bugs and duplicate sends appear when several pending rows meet a flaky connection.

## Templates

All seven templates are in `public/courses/offline-first-web-apps/templates/`. Each one works alone. Copy it, fill it in for your product and keep it beside the code.

| Template | What it is | How to use it |
|---|---|---|
| `offline-audit.md` | A screen-by-screen audit of reads, writes and network needs. | Fill it in before you write code. Circle the one job for your first offline release. |
| `sync-decision-worksheet.md` | Questions that lead to a caching strategy, a write path and a retry rule. | Answer every question for each screen and action. |
| `conflict-policy-canvas.md` | A one-page record of how each record type handles conflicting edits. | Pick a policy for every shared record and write the user message. |
| `service-worker-checklist.md` | A build and test checklist for install, activate, fetch routing and updates. | Tick it as you implement the worker. |
| `queue-schema.json` | A fillable schema for an IndexedDB outbox and idempotency fields. | Copy it into your design notes or adapt it as a starting object shape. |
| `sync-test-plan.md` | A test matrix for offline, slow, failing and repeated syncs. | Fill in expected and actual results. Keep failed rows open until fixed. |
| `offline-test-script.js` | Browser-console helpers for inspecting caches, storage and connectivity. | Paste small parts into DevTools on a test build. Do not ship it to production. |

## Sources

All sources were opened on 2026-12-31. Check primary sources again before relying on a browser limit or API behavior for a live product.

**[S1]** Mozilla Developer Network. *Offline and background operation (Progressive web apps).* https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation Supports: service worker as a separate thread and network proxy, cache-first example, background sync flow, `waitUntil()` limits in Chrome, Background Fetch and periodic sync differences. Read 2026-12-31.

**[S2]** Mozilla Developer Network. *Using Service Workers.* https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers Supports: HTTPS and localhost, worker scope, install and activate sequence, update and waiting behavior, `skipWaiting()`, cache cleanup, IndexedDB use in workers and `cache.addAll` behavior. Read 2026-12-31.

**[S3]** Mozilla Developer Network. *Service Worker API.* https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API Supports: service worker as a proxy between app, browser and network, and its role in offline experiences. Read 2026-12-31.

**[S4]** Mozilla Developer Network. *Cache.* https://developer.mozilla.org/en-US/docs/Web/API/Cache Supports: named caches, manual updates and purging, browser limits, versioned cache names, cloning responses and checking status and content type before caching. Read 2026-12-31.

**[S5]** Mozilla Developer Network. *IndexedDB API.* https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API Supports: IndexedDB as a transactional object database for structured data, keys, indexes, transactions and asynchronous operation. Read 2026-12-31.

**[S6]** Mozilla Developer Network. *Using IndexedDB.* https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB Supports: persistent structured data in the browser and the request and transaction style of the API. Read 2026-12-31.

**[S7]** Mozilla Developer Network. *Background Synchronization API.* https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API Supports: deferring work until connectivity, secure-context requirement, limited availability and the `sync` event pattern. Read 2026-12-31.

**[S8]** Mozilla Developer Network. *Storage quotas and eviction criteria.* https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria Supports: best-effort and persistent storage, `localStorage` limits, browser quota examples, LRU eviction, Safari seven-day eviction, all-origin deletion, `QuotaExceededError` and `estimate()`. Read 2026-12-31.

**[S9]** Mozilla Developer Network. *StorageManager: persist() method.* https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist Supports: requesting persistent storage, browser discretion and the boolean result. Read 2026-12-31.

**[S10]** Jake Archibald, web.dev. *The Offline Cookbook.* https://web.dev/articles/offline-cookbook Supports: when to cache, install as a dependency, stale-while-revalidate, cache-first, network-first, cache-then-network, fallback responses, IndexedDB outbox idea and combining strategies. Read 2026-12-31.

**[S11]** Chrome for Developers. *Strategies for service worker caching (Workbox).* https://developer.chrome.com/docs/workbox/caching-strategies-overview Supports: Cache API versus HTTP cache, fetch interception, cache only, network only, cache first, network first and stale-while-revalidate definitions and examples. Read 2026-12-31.

**[S12]** Chrome for Developers. *workbox-background-sync.* https://developer.chrome.com/docs/workbox/modules/workbox-background-sync Supports: retrying failed requests after connectivity returns, `BackgroundSyncPlugin`, `maxRetentionTime` example and fallback for browsers without Background Sync. Read 2026-12-31.

**[S13]** IETF, R. Fielding et al. *RFC 9110: HTTP Semantics.* https://www.rfc-editor.org/rfc/rfc9110.html Supports: safe and idempotent methods, the idempotency definition, the rule against automatically retrying non-idempotent requests and the method property table. Read 2026-12-31.

**[S14]** Mozilla Developer Network. *If-Match header.* https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match Supports: ETag comparison, `412 Precondition Failed` and prevention of lost updates with `PUT`. Read 2026-12-31.

**[S15]** Stripe. *Idempotent requests.* https://docs.stripe.com/api/idempotent_requests Supports: client-generated idempotency keys, version 4 UUID suggestion, 255-character limit, 24-hour key retention for API v1 and avoiding sensitive data in keys. Read 2026-12-31.

**[S16]** Mozilla Developer Network. *Navigator: onLine property.* https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine Supports: the unreliability of `navigator.onLine` and the advice to use it as a hint, not to disable features. Read 2026-12-31.

**[S17]** Mozilla Developer Network. *SyncManager: register() method.* https://developer.mozilla.org/en-US/docs/Web/API/SyncManager/register Supports: `register(tag)`, `InvalidStateError` when the worker is not active and `NotAllowedError` when background sync is disabled. Read 2026-12-31.

**[S18]** Can I Use. *Service Workers.* https://caniuse.com/serviceworkers Supports: current browser support for service workers across major desktop and mobile browsers. Read 2026-12-31.

**[S19]** Can I Use. *Background Sync API.* https://caniuse.com/background-sync Supports: uneven browser support for Background Sync, including lack of support in Safari and Firefox at the time of reading. Read 2026-12-31.

**[S20]** Jake Archibald, Chrome for Developers. *Introducing Background Sync.* https://developer.chrome.com/blog/background-sync Supports: background sync flow, retry with exponential backoff, tag coalescing, registration only while a window is open, execution caps and progressive enhancement code. Read 2026-12-31.

**[S21]** W3C. *Service Workers Nightly.* https://www.w3.org/TR/service-workers/ Supports: service worker lifetime tied to events and the ability of the user agent to terminate an idle worker. Read 2026-12-31.

**[S22]** Mozilla Developer Network. *Storage API.* https://developer.mozilla.org/en-US/docs/Web/API/Storage_API Supports: storage buckets, best-effort versus persistent modes and which browser storage technologies are managed together. Read 2026-12-31.
