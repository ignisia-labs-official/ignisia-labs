# Conflict policy canvas

A conflict happens when the same record changes in two places before both changes reach the server. Pick one policy per record type. Write it down before launch so the code, the help page and support replies agree.

Product:
Date:
Owner:

## 1. Record types

| Record type | Can two devices edit it? | Edited as a whole record or by field? | Additive only? |
|---|---|---|---|
| Example: booking | Rarely | Whole record | No |
| Example: note | Yes | Whole record | No |
| | | | |
| | | | |

Additive records are creates only. If every change is a new record with its own key, conflicts are usually limited to duplicate sends, which idempotency keys solve.

## 2. Choose a policy

Tick one row for each record type.

| Policy | How it works | Best for | User message |
|---|---|---|---|
| Server wins | Reject or overwrite the stale local copy with the server version. | Low-value preferences and records where one editor is normal. | "This changed on another device. We kept the newer copy." |
| Client wins with review | Save the local copy as a draft. Show both versions. Let the user choose. | Notes, plans and anything a person wrote. | "This changed elsewhere. Your copy is saved. Choose which one to keep." |
| Version check | Send the last seen version or ETag (entity tag). The server returns a conflict if it changed. | Whole-record edits such as a profile or booking details. | "Someone changed this first. Reload to see the latest before you save." |
| Field merge | Merge fields that changed on different devices. Only ask when the same field changed twice. | Records with separate fields, such as contact details and delivery notes. | "We merged your changes. Check the phone number field." |
| Append only | Add the new item. Never overwrite old items. | Comments, events, log entries and line items. | "Added." |

## 3. Policy card

Complete one card per record type.

Record type:
Chosen policy:
Why this policy fits:
Version field or key:
What the server compares or stores:
What the client sends:
What the server returns on a conflict:
What the UI shows:
Can the user recover both copies? How?
Does this need an idempotency key as well? Why?

## 4. Worked example

Record type: shared shopping list item
Chosen policy: field merge for the "bought" flag, append only for new items
Version field: `updatedAt` per item plus `version` integer
Conflict case: one person renames the item while another marks it bought
Result: keep the new name and the bought flag, then tell both users
Idempotency: yes, each new item and each update carries a random action key

Write your own worked example:

## 5. Test cases

| Case | Device A does | Device B does (offline) | Expected final state | Message shown |
|---|---|---|---|---|
| Same field, both edit | | | | |
| Different fields, both edit | | | | |
| A deletes, B edits | | | | |
| Same create sent twice | | | | |
| | | | | |

## 6. Rule check

- We never silently throw away the only copy of something a user typed. Yes / No
- The policy is written in the help page in plain words. Yes / No
- A conflict has a test case in the sync test plan. Yes / No
