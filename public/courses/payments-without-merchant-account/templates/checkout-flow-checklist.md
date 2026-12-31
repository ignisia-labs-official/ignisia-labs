# Checkout flow checklist for a booking tool

Use this checklist while you build and before you go live. Tick an item only when you have tested it in sandbox or seen it work in live mode. The flow assumes one-off payments through a provider-hosted checkout page. No card numbers touch your server. No card is stored for later.

## 1. Before you take money

- [ ] I checked the provider's prohibited and restricted business list for my category and country.
- [ ] I completed the provider's onboarding and business verification.
- [ ] I turned on two-factor authentication on the provider account.
- [ ] My statement descriptor is set and is easy for a customer to recognise.
- [ ] Public business details on the provider account are correct: name, support email, phone, website.
- [ ] Automatic receipts are turned on for successful payments.
- [ ] Email or push notifications are on for successful payments, refunds and disputes.
- [ ] My bank account for payouts is correct and tested.
- [ ] I wrote and published the refund and cancellation terms before the first booking.

## 2. The booking and checkout step

- [ ] Each booking has a unique ID created by my server, not by the browser.
- [ ] A slot is held for a short, visible time, for example 15 minutes.
- [ ] The server creates a one-off Checkout Session with `mode=payment`.
- [ ] The session expiry has at least a 5 minute buffer above the 30 minute minimum, for example 35 minutes, and still fits my slot hold rule.
- [ ] The price comes from my server, never from a hidden field in the browser.
- [ ] The booking ID is stored in the session's metadata.
- [ ] I store the Checkout Session ID on the booking before redirecting the customer.
- [ ] The success URL includes the `{CHECKOUT_SESSION_ID}` placeholder.
- [ ] The customer is redirected to the provider's hosted page. My site has no card number field.
- [ ] A retry of the same checkout attempt uses the same idempotency key.
- [ ] A new attempt after an abandoned checkout creates a new session with a new key.

## 3. Payment confirmation

- [ ] The webhook endpoint uses HTTPS and accepts POST requests.
- [ ] The webhook handler verifies the `Stripe-Signature` (or the provider's equivalent) against the raw body before trusting any field.
- [ ] The handler returns a 2xx response quickly, before slow work such as sending email.
- [ ] The handler checks the session's `payment_status` and does not fulfill an `unpaid` session.
- [ ] The handler confirms the amount, currency and booking ID against my database.
- [ ] Fulfillment is idempotent: calling it twice for the same session confirms the booking once and sends one email.
- [ ] I store the provider event ID and the session ID, and I ignore an event I have already processed.
- [ ] I listen for `checkout.session.completed` and, where the provider supports it, the delayed-payment success and failure events.
- [ ] A delayed payment leaves the booking pending until the payment is confirmed.
- [ ] The success page asks my server for the booking status. It never shows "confirmed" based only on the URL.
- [ ] Opening the success page directly for an unpaid session does not confirm the booking.
- [ ] Webhook retries and manual event resends do not create a second confirmation email or a second calendar invite.

## 4. Failure and expiry paths

- [ ] An expired Checkout Session releases the slot if the booking is still unpaid.
- [ ] A failed or abandoned payment lets the customer try again with a new session.
- [ ] A hold that expires with no payment cancels the pending booking and tells the customer.
- [ ] If my webhook endpoint is down, I know how to find undelivered events and replay them.
- [ ] If a payment succeeds after the hold expired but before the slot was released, the booking is confirmed and the slot is not double-booked.
- [ ] If the slot was already taken, the booking is flagged for a refund or a new time, and the customer is told quickly.

## 5. Refunds, disputes and records

- [ ] I can issue a full refund from the provider dashboard or API.
- [ ] I can issue a partial refund and record the amount and reason on the booking.
- [ ] My refund policy matches what I actually do in the dashboard.
- [ ] I keep a booking ledger with booking ID, session ID, payment ID, amount, currency, status and refund history.
- [ ] I know the provider's dispute evidence checklist and where to find booking confirmations, emails and policy acceptance.
- [ ] I know that the original processing fee is usually not returned on a refund.
- [ ] I know how to contact the provider if a payout or refund fails.

## 6. Customer messages

- [ ] The customer sees the amount and what it covers before they pay.
- [ ] The customer sees the cancellation and refund terms before they pay.
- [ ] The confirmation email is sent only after my server confirms payment.
- [ ] The confirmation email includes the booking time, place or link, amount paid, balance due if any, statement descriptor, and how to cancel.
- [ ] A reminder is sent before the unpaid hold expires.
- [ ] A customer who pays but does not return to my site still gets the confirmation email from the webhook path.

## 7. Go-live test

- [ ] I ran every case in `checkout-test-plan.md` in the provider's sandbox.
- [ ] I made one small live payment, saw the webhook arrive, saw the booking confirm and then refunded it.
- [ ] I checked the refund appeared in the provider dashboard and the customer received the refund receipt.
- [ ] I removed or disabled test keys from anything public.
- [ ] I checked that no secret key appears in my website's source, browser bundle or public repository.
- [ ] I added a note to my calendar to recheck provider fees and restricted-business rules in three months.

## Sign-off

- Tested by:
- Date:
- Provider and account mode used:
- Anything not tested yet:
