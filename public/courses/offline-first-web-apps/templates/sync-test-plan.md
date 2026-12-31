# Sync test plan

Copy this table into your project issue tracker or test notes. A row passes only when the expected result was seen on the named device and browser. Keep failed rows open until fixed.

Product:
Build or commit:
Tester:
Date:

## Test environment

| Item | Value |
|---|---|
| Desktop browser and version | |
| Phone model, operating system and browser | |
| Test account or profile | |
| Server environment | |
| How offline was simulated | DevTools offline / airplane mode / router off |

## Core test matrix

| ID | Scenario | Steps | Expected result | Actual result | Pass / Fail | Evidence |
|---|---|---|---|---|---|---|
| T01 | First online load | Open the app online. Wait for the worker to activate. | App loads. Shell assets are in a versioned cache. | | | |
| T02 | Offline relaunch | Go offline. Reload the app. | App shell opens from cache. Saved data is shown. No browser error page. | | | |
| T03 | Offline write | Stay offline. Create or edit one record. | Record appears at once with a pending label. It is stored in IndexedDB. | | | |
| T04 | Restart with pending work | Close the tab or app while still offline. Reopen offline. | The pending record and waiting count are still there. | | | |
| T05 | Return online | Reconnect. Wait for the flush trigger. | Record is sent once. Pending label becomes synced. Outbox is empty. | | | |
| T06 | Duplicate send | Send the same action twice, or force a retry after the server saved it. | Server has one record. The repeated key returns the saved result. | | | |
| T07 | Slow network | Throttle to slow 3G. Save a record. | UI stays usable. Pending state is visible. Send completes or retries cleanly. | | | |
| T08 | Server 500 | Make the write endpoint return 500 twice, then succeed. | Entry retries with backoff. Nothing is lost. It syncs after the server recovers. | | | |
| T09 | Validation error | Submit data the server rejects with 400 or 422. | No endless retry. Item is marked for review and the user can edit it. | | | |
| T10 | Conflict | Change the same record on a second device, then sync the first device. | Chosen conflict policy runs. User sees the planned message. No silent data loss. | | | |
| T11 | Worker update | Deploy a new worker version. Keep an old tab open, then close it and reopen. | New version activates. Old cache is deleted. User is warned if a reload is needed. | | | |
| T12 | Storage cleared | Clear site data in the browser. Reload offline. | App explains that local data is gone. No broken screen or false "all synced" state. | | | |
| T13 | Quota failure | Simulate a storage write failure in a test build. | App catches the error and tells the user the change was not saved on the device. | | | |
| T14 | Two tabs | Open two tabs. Save in both while offline, then reconnect. | One flush runs at a time, or both runs are safe. No duplicates or lost records. | | | |
| T15 | Real phone airplane mode | Repeat T02, T03, T04 and T05 on a phone. | Same results as desktop, with no hidden desktop-only behavior. | | | |

## Large outbox test

Create at least 20 pending actions. Mix creates and updates. Reconnect on a slow connection. Check order, duplicates and final state.

| Check | Expected | Actual | Pass / Fail |
|---|---|---|---|
| All actions eventually reach the server | 20 unique changes | | |
| No action is sent with a new idempotency key | Every retry uses the first key | | |
| Failed item does not block valid items | Valid items sync; bad item goes to review | | |
| UI waiting count reaches zero | Zero, or a clear list of items needing attention | | |

## Sign-off

Open failures:
Accepted limitations for this release:
Tester signature:
Date:
