# Offline audit

Use this before you write offline code. Fill one row per screen or action. Circle the one job you will make work offline in your first release.

Product:
Date:
Person filling this in:

## 1. Core job

The one job a user must finish with no signal:

Example: "Add a note to a shopping list while in a basement shop."

Why this job matters more than the others:

What "done" looks like for the user:

## 2. Screen and action audit

| Screen or action | What the user reads | Where that data lives now | What the user writes | Where the write must be saved | Can it wait for sync? | Risk if lost |
|---|---|---|---|---|---|---|
| Home | | | | | Yes / No | |
| | | | | | Yes / No | |
| | | | | | Yes / No | |
| | | | | | Yes / No | |
| | | | | | Yes / No | |

Storage choices: Cache API (Application Programming Interface) for files; IndexedDB (the browser's transactional record database) for records and the outbox; localStorage (small key-value storage) for small preferences only.

## 3. Network dependencies

List every third-party or first-party request the core screen makes.

| Request | Needed for first paint? | Needed for the core job? | Can it fail silently? | Offline replacement |
|---|---|---|---|---|
| HTML page | Yes | | | App shell from cache |
| Script and CSS | Yes | | | Precache |
| Font | | | | System font fallback |
| App data | | | | IndexedDB copy |
| Analytics or logging | No | No | Yes | Drop while offline |
| | | | | |

## 4. First release boundary

In scope for the first offline release:

1.
2.
3.

Out of scope for now, with a reason:

1.
2.
3.

## 5. User-facing states

Write the exact words the user will see.

| State | What the user sees | What action they can take |
|---|---|---|
| Offline and ready | | |
| Saved on this device, waiting to sync | | |
| Syncing | | |
| Synced | | |
| Sync failed, will retry | | |
| Sync failed, needs attention | | |
| Storage is full | | |

## 6. Sign-off

The core job works in airplane mode on a phone without developer tools. Yes / No

A second person has read the states above and can explain what happens to a waiting change. Yes / No
