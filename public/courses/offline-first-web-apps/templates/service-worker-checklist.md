# Service worker checklist

Use this while you build and test the worker. Tick each line only when you have seen it work.

Product:
Worker file path:
First release date:

## 1. Registration and scope

- [ ] The site is served over HTTPS (Hypertext Transfer Protocol Secure), or from `localhost` during development.
- [ ] The page checks for service worker support before calling `register()`.
- [ ] The worker file is at a path whose default scope covers the pages it must control.
- [ ] A failed registration is logged and the app still works online.
- [ ] I understand that the worker runs in a separate thread and cannot read the page DOM (Document Object Model) or `localStorage`.

## 2. Install and precache

- [ ] Cache names include a version, for example `shell-v4`.
- [ ] Changing the worker source changes the versioned cache.
- [ ] The precache list contains every file needed for the first screen: HTML, script, CSS, font and icons.
- [ ] The precache list does not contain files the offline screen never needs.
- [ ] `install` uses `event.waitUntil()` around the cache work.
- [ ] If one precache URL fails, I know installation fails and can see the error.
- [ ] I have loaded the app once online before testing offline.

## 3. Activate and clean up

- [ ] `activate` deletes cache names that are not in the current keep list.
- [ ] I do not delete caches while old pages may still need them.
- [ ] I have decided whether the worker calls `skipWaiting()`.
- [ ] If `skipWaiting()` is used, the page shows a "new version ready" notice and offers a reload.
- [ ] The first load after an update has been tested with a tab still open.

## 4. Fetch routing

- [ ] Page navigations use network first with a cached page or offline fallback.
- [ ] Versioned scripts, styles, fonts and icons use cache first.
- [ ] API (Application Programming Interface) reads use network first with a cached copy, or a justified alternative.
- [ ] Non-GET requests go to the network only. The outbox handles retries.
- [ ] Requests to other origins are not cached unless CORS (Cross-Origin Resource Sharing) and content type are checked.
- [ ] Responses are cloned before one copy is put in the cache.
- [ ] Error responses such as 404 and 500 are not stored as good assets.
- [ ] The fetch handler does not throw an unhandled error when both cache and network fail.
- [ ] A real offline page or clear fallback message is shown when nothing matches.

## 5. Data and outbox

- [ ] Records and the outbox live in IndexedDB, not localStorage.
- [ ] A local write and its outbox entry are saved in one transaction.
- [ ] Each outbox entry has a random idempotency key created once.
- [ ] One flush function is used by every trigger.
- [ ] A single-flight guard stops two flushes in one page. A cross-tab lock or IndexedDB lease stops two tabs or a worker from flushing at the same time.
- [ ] Permanent 4xx errors stop retrying and mark the item for review.

## 6. Updates and storage

- [ ] A waiting worker triggers a visible "new version ready" message.
- [ ] Old caches are removed after the new worker activates.
- [ ] A quota error is caught and explained to the user.
- [ ] The app does not claim local data is a permanent backup.
- [ ] `navigator.storage.persist()` is requested only when it helps and its result is handled.

## 7. Test evidence

| Test | Date | Device and browser | Result | Notes |
|---|---|---|---|---|
| First online load, then offline reload | | | Pass / Fail | |
| Offline write, app closed, reopened | | | Pass / Fail | |
| Connection returns, outbox drains | | | Pass / Fail | |
| Same write sent twice | | | Pass / Fail | |
| Slow 3G or throttled connection | | | Pass / Fail | |
| Server 500 during flush | | | Pass / Fail | |
| Worker update with a tab open | | | Pass / Fail | |
| Cache cleared by hand | | | Pass / Fail | |
| Real phone in airplane mode | | | Pass / Fail | |

Signed off by:
Date:
