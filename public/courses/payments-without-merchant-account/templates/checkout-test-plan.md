# Checkout test plan

Run these tests in the provider's sandbox or test mode before you take live money. Run them again after you change the checkout, webhook or confirmation code. Use only test card numbers from the provider's official testing docs. Do not use a real card for sandbox tests.

Record the result as Pass, Fail or Not tested. A test passes only when the booking status, the customer message and the provider record all agree.

## Before you start

- [ ] My site is pointing at test keys, not live keys.
- [ ] The webhook endpoint is receiving test events.
- [ ] I can see the booking record, the provider event log and the customer email inbox side by side.
- [ ] I have a test booking I am allowed to cancel or refund.

## Test matrix

| ID | What to do | What the booking should show | Customer should see | Provider record should show | Result |
|----|------------|------------------------------|---------------------|-----------------------------|--------|
| T01 | Pay in full with a valid test card. | Confirmed, paid. Exactly one confirmation. | Success page says confirmed. One confirmation email. | One successful payment and one completed event. | |
| T02 | Pay a deposit with a valid test card. | Confirmed for the slot, with a balance due. | Email states the amount paid and the balance due date. | Payment equals the deposit amount only. | |
| T03 | Use a test card that the provider says will be declined. | Still awaiting payment or cancelled after the hold. Slot is released when the hold ends. | Clear failure message and a way to try again. | Failed payment. No confirmed booking. | |
| T04 | Pay successfully, then close the browser before the success page loads. | Confirmed by the webhook anyway. | Confirmation email still arrives. | Completed event delivered to the webhook. | |
| T05 | Open the success page URL with a session ID for an unpaid session. | Not confirmed. | Page says payment is not complete. | Session is still unpaid. | |
| T06 | Send the same completed webhook event twice. | Confirmed once. | One confirmation email, not two. | One fulfillment record for the session. | |
| T07 | Send two copies of the completed event at the same moment. | Confirmed once. No duplicate calendar invite or stock change. | One confirmation email. | One fulfillment record. | |
| T08 | Send a webhook with an invalid signature. | Nothing changes. | No message. | Endpoint returns 400 and logs the rejected request. | |
| T09 | Let a Checkout Session expire without paying. Wait for the hold to end. | Cancelled or expired. Slot is released. | Expiry or reminder email if you send one. | Session is expired. No payment. | |
| T10 | Start checkout, abandon it, then start a new attempt for the same slot. | The old session does not block the new one. At most one confirmed booking. | The new attempt opens a new hosted checkout. | A new session. The old one expires or is expired. | |
| T11 | Use a payment method with delayed confirmation, if enabled. | Pending until the payment is confirmed, then confirmed. | Pending message, then confirmation email after success. | Completed event, then async success event. | |
| T12 | Use a delayed payment method that later fails, if available in test mode. | Cancelled or returned to unpaid. Slot is handled by the hold rule. | Clear message with a way to pay again. | Async failure event. No confirmed booking. | |
| T13 | Issue a full refund from the dashboard. | Cancelled or refunded, with the refund recorded. | Refund confirmation if you send one. | Refund succeeded, original fee not returned. | |
| T14 | Issue a partial refund. | Refund amount and reason recorded. Booking stays in the right state for the service. | Message states the amount refunded. | Refund succeeded for the partial amount. | |
| T15 | Trigger a refund failure with a provider test case, if one exists. | Booking shows refund needs attention. | Customer is contacted by the fallback route. | Failed refund event received. | |
| T16 | Trigger a test dispute event, if test mode supports it. | Booking shows disputed. Evidence task created. | No automatic customer email unless you write one. | Dispute event received and logged. | |
| T17 | Change the price in the browser or tamper with a hidden field. | Server still charges the real price from the database. | Hosted checkout shows the real price. | Payment equals the server price. | |
| T18 | Replay an old webhook after a refund. | Booking stays refunded. No second confirmation. | No new confirmation email. | Old event is ignored as already processed. | |
| T19 | Make one small live payment, then refund it. | Confirmed, then refunded correctly in live mode. | Real receipt and real refund email arrive. | Live payment and refund both succeed. | |
| T20 | Check the page source and browser network tab for secret keys. | No secret key is visible. | No difference. | No live secret key appears in public code. | |
| T21 | Create a Checkout Session with the sample buffer (35 minutes) at least twice against the same booking attempt. | One session is stored, not two. | The same hosted checkout opens on a retry. | One Checkout Session exists for the idempotency key. | |

## Notes for the person testing

- Provider used and test mode:
- Test card references used (link to the provider's official testing page):
- Anything that failed and the fix:
- Date and signature:
