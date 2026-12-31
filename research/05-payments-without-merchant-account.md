# Course 5 research: Payments for small businesses without a merchant account

**Promise:** Booking tools that take money with one-off checkouts, no stored cards and no card needed to start.

**Read date:** 2026-12-31.

## Overview

A small service business wants to take a deposit or full payment when a customer books. It does not want to open a dedicated merchant account, apply for a merchant identification number, buy card terminals or store card numbers. It also does not want the booking flow to fall apart when a payment is delayed, repeated or disputed.

This note is for solo builders and small service businesses. It explains how hosted payment pages let a booking tool take one-off payments through a payment provider, what the provider still requires from the business, and how to design the booking and payment states so they agree. It is not legal, tax or accounting advice. Rules differ by country and by business type, so check with the provider and a qualified local adviser before going live.

The scope is card-not-present payments for bookings: a deposit, a full payment, or a remaining balance paid later. Recurring billing and saved cards are out of scope. The course uses Stripe and PayPal as worked examples because their documentation is public and detailed. The same ideas apply to other providers that offer hosted checkout.

## Key ideas

1. **You can use a provider's payment rails without your own merchant account.** A traditional merchant account is a bank account that holds card funds before they reach your business bank account. A payment facilitator (payfac) lets many businesses process payments under its master merchant account. Stripe describes itself as a payfac and offers this route to businesses that do not have their own merchant account. [S16]

2. **Hosted checkout keeps card data away from your server.** With a Stripe-hosted Checkout page, your app creates a Checkout Session and redirects the customer to a page Stripe controls. The customer enters card details there, not in a form you built. Card data does not touch your server. [S1]

3. **Hosted checkout lowers your payment security burden, but it does not remove it.** The Payment Card Industry Data Security Standard (PCI DSS) still applies to a merchant that outsources all card handling. Under Self-Assessment Questionnaire A (SAQ A), eligibility depends on card data functions being fully outsourced and on your site meeting the current eligibility rules. You still have duties to confirm your provider's compliance, keep a written agreement and validate your own compliance. [S12]

4. **A one-off Checkout Session is the right default for a booking.** Set `mode=payment` for a single payment. Do not save the card or set up future use unless the product really needs it. This keeps the promise simple: the customer pays an amount for a specific booking, and no card is stored. [S1]

5. **Authorisation and capture are different moments.** An authorisation holds funds on the customer's payment method. Capture takes the money. Most bookings should capture at purchase. Use manual capture only when you need to check something before taking funds, because card authorisations expire. [S14]

6. **The payment provider's event is the source of truth, not the browser.** A customer can pay and then lose their connection before your success page loads. Stripe says webhooks are required for fulfillment and that you cannot rely on the success page alone. [S2]

7. **Every payment action must be safe to repeat.** Networks retry. Customers refresh. Webhooks can arrive more than once. Make fulfillment idempotent (safe to run more than once with the same result) and use idempotency keys for your own provider API calls. [S2][S8]

8. **Fees are part of the price.** Published card fees are a percentage plus a fixed amount. Refunds do not usually return the original processing fee. Disputes can remove the payment amount and add a fee. Build these costs into your pricing and your refund policy before the first booking. [S4][S5][S6]

9. **Not every business can use every provider.** Providers publish prohibited and restricted business lists. Restricted categories may need extra checks. Prohibited categories cannot use the service. Check this before you build, and have a second provider or a manual process ready if onboarding stalls. [S9]

10. **Bookings are a state machine, not a button.** A booking moves through held, payment pending, confirmed, cancelled, refunded or disputed. Each payment event changes the booking once. Clear states stop double bookings and confused customers.

## Supporting details

### 1. Merchant account, payfac and payment provider

A merchant account is a bank account used to hold funds from a customer payment before they move to the business's main bank account. Banks and other financial institutions provide these accounts, often with underwriting that looks at the industry, trading history and credit history. [S16]

A payment facilitator is a payment service provider that lets businesses accept card payments without setting up their own merchant account. The payfac holds a master merchant account and processes payments for the businesses in its network. Stripe describes its Payments product as a payfac solution for businesses without their own merchant account. [S16]

This does not mean "no account and no checks". The business still opens an account with the provider, accepts the provider's terms, completes onboarding and passes the checks that apply to its business type. A provider account is not the same thing as a merchant account at a bank. It is a contract that gives the business access to the provider's payment services.

### 2. What Stripe-hosted Checkout does

In the full hosted page flow:

1. The customer is ready to pay.
2. Your application creates a Checkout Session through your server.
3. The response includes a URL to a Stripe-hosted payment page.
4. You redirect the customer to that URL.
5. The customer enters payment details and completes the transaction on Stripe's page.
6. A `checkout.session.completed` webhook event triggers fulfillment. [S1]

The Checkout Session defines what the customer sees: line items, amount, currency, allowed payment methods, success URL and other options. Use `mode=payment` for a one-time purchase. Stripe also supports subscriptions and setup mode, which are out of scope here. [S1]

By default, a Checkout Session expires after 24 hours. You can set `expires_at` to a value between 30 minutes and 24 hours after creation, or expire it directly. Add a small buffer above the 30 minute minimum, such as 35 minutes, because Stripe checks the range when it receives the request. This matters for bookings: a held slot should not stay payable forever. [S1]

Stripe's hosted page handles card validation, mobile layout, digital wallets and Strong Customer Authentication readiness. That is why it is the recommended starting point for most integrations. [S1]

### 3. No-code option: Payment Links

Stripe Payment Links are shareable, Stripe-hosted payment pages. You can create one from the Dashboard, and Stripe describes integration effort as one out of five. They support automatic receipts, no-code refunds and an embeddable buy button. [S3]

Payment Links are a good first step for a single fixed offer, such as "consultation deposit: 50" or "full session: 120". The limits matter for a booking tool. A Payment Link is reusable by anyone who has it, and it is not tied to one slot unless you add your own controls. If you need the price or booking details to change per customer, create a Checkout Session from your server instead.

### 4. PayPal hosted options and guest checkout

PayPal offers Payment Links and Buttons. Customers complete payment on a PayPal-hosted page, and PayPal says it handles PCI compliance requirements. Payment Links are no-code and can be shared by email, text, social media or a website. Buy Buttons are also no-code and are pasted into a site's HTML. [S17]

Guest Checkout lets a buyer pay by debit or credit card without logging in to a PayPal account. It is not guaranteed for every buyer. PayPal says the option is shown based on risk factors that include purchase history, cookies, location and credit assessment. A business must enable the setting and meet PayPal's requirements. [S19]

PayPal's Payment Links support one-time payments only according to its developer overview, and the product comparison shows that partial payments are not supported through Payment Links. A deposit plus a later balance would need a different flow, such as two links or Invoicing. [S17]

### 5. Published fees: record them, do not guess

Prices change and differ by country and account. The figures below are what the official pricing pages showed on 2026-12-31. Check the provider's page for your own country and account before you rely on them.

**Stripe standard pricing (United States page):**

- Card payments online: 2.9% + $0.30 per successful domestic card transaction. [S4]
- Additional 0.5% for manually entered cards, 1.5% for international cards, and 1% if currency conversion is required. [S4]
- No setup fees on standard pricing. [S4]
- Payment Links and Checkout are included with Payments. [S4]
- ACH Direct Debit: 0.8% with a $5.00 cap. [S4]
- Radar paid plans start at $10.00 per month or $0.05 per screened transaction on the pay-as-you-go plan. Radar Lite is included on standard payments pricing. [S4]
- Refund: Stripe does not charge a separate card refund fee, but the original processing and currency conversion costs are not returned. [S4][S5]

**PayPal business fees (United States page):**

- PayPal Checkout and PayPal Guest Checkout: 3.49% + a fixed fee. [S18]
- Standard credit and debit card payments: 2.99% + a fixed fee. [S18]
- For payments received in US dollars, the fixed fee for commercial transactions is $0.49. [S18]
- Payment Links paid through PayPal Checkout, Venmo, Pay Later or Guest Checkout: 3.49% + $0.49 in US dollars. [S18]
- Payment Links paid by standard card, Apple Pay or another third-party wallet: 2.99% + $0.49 in US dollars. [S18]

Do the arithmetic for your own offer. A 5.00 deposit on Stripe's US standard card rate would lose 2.9% of 5.00 (0.145) plus 0.30, which is 0.445. The fixed fee is large compared with a small deposit. A 20.00 deposit would lose 0.58 plus 0.30, which is 0.88. These are our own worked examples from the published rates, not quotes from the providers. Small deposits can be eaten by fixed fees, so set a minimum deposit or price the fee into the service. [S4]

### 6. PCI DSS and hosted checkout

PCI DSS is the card industry's data security standard. The PCI Security Standards Council says PCI DSS applies to any entity that stores, processes or transmits cardholder data, directly or through a third party. [S13]

SAQ A is the self-assessment questionnaire for card-not-present merchants that completely outsource all account data functions to PCI DSS validated and compliant third parties. SAQ A merchants do not electronically store, process or transmit account data on their systems or premises. [S12]

The SAQ A r1 eligibility criteria include that the merchant's site is not susceptible to attacks from scripts that could affect its e-commerce systems. If the payment page is embedded in an iframe, all elements that collect or process card data must come from the compliant provider. A simple redirect from your site to the provider's hosted page is a different case from collecting card numbers in your own form. [S12]

Even when all card handling is outsourced, the PCI Council says the merchant remains responsible for:

- Confirming the provider is PCI DSS compliant for the services used.
- Keeping a written agreement that sets out the provider's responsibilities.
- Monitoring the provider's compliance status at least annually.
- Defining shared responsibilities.
- Validating its own compliance, typically through a Self-Assessment Questionnaire such as SAQ A. [S13]

This is why "hosted checkout" is not a reason to ignore security. If your site is compromised with a script that skips or alters the checkout redirect, customers can be harmed. Keep your site updated, limit third-party scripts, use HTTPS and restrict who can change the payment button.

### 7. One-off payments, authorisation and capture

For a deposit or pay-in-full booking, capture the money when the customer pays. Use `mode=payment`, `capture_method=automatic` (the normal default) and do not ask to save the payment method for future use.

Separate authorisation and capture only when the booking needs a hold before the final amount is known, for example a hotel-style damage hold. With Stripe, set `capture_method=manual` on the PaymentIntent or Checkout Session. The PaymentIntent moves to `requires_capture`, and you capture later. [S14]

Card authorisations do not last long. Stripe says an online card authorisation is typically valid for 7 days and 2 days for in-person Terminal payments, depending on the transaction and card network. If the authorisation expires before capture, the funds are released and the payment becomes `canceled`. [S14]

A deposit is normally a real captured payment, not an authorisation. If the customer later cancels, you refund according to your published policy. Do not call an uncaptured hold a "deposit" in your booking flow, because the money has not been taken.

### 8. Webhooks, fulfillment and retries

After the customer pays, Stripe sends a `checkout.session.completed` event. Some payment methods are not instant. For delayed methods, the session can complete while payment is still processing, and Stripe later sends `checkout.session.async_payment_succeeded` or `checkout.session.async_payment_failed`. [S2]

Your fulfillment function should:

1. Accept a Checkout Session ID.
2. Be safe to call more than once, even at the same time, for the same session.
3. Check whether fulfillment already happened.
4. Retrieve the Checkout Session with line items expanded.
5. Check `payment_status` before fulfilling. Treat `unpaid` as not ready.
6. Fulfill the booking.
7. Record fulfillment status. [S2]

Do not fulfill only from the success page. Stripe says a customer can pay and lose their internet connection before the landing page loads. Webhooks are required to make sure fulfillment happens for every payment. Triggering fulfillment from the landing page as well is a useful speed-up, as long as the same idempotent function runs and webhooks remain the fallback. [S2]

Webhook endpoints must use HTTPS and verify the `Stripe-Signature` header against the raw request body and the endpoint's signing secret. Return a 2xx response quickly, before slow work such as sending email or updating several systems. Stripe retries failed deliveries for up to three days in live mode, with exponential backoff, and three times over a few hours in sandbox mode. [S7]

A signature check that fails should return 400. Never trust a payment amount or booking ID sent in a webhook without checking the event against your own records or retrieving the session from the provider. [S7]

### 9. Idempotency for API calls

Stripe's API supports idempotency for safely retrying requests without doing the same operation twice. Add an `Idempotency-Key` header to a POST request. Stripe stores the status code and body of the first request for a given key and returns the saved response on retries. Stripe recommends a version 4 UUID (a random identifier) and says keys can be up to 255 characters. Do not use personal data such as an email address as the key. [S8]

For a booking tool, derive the key from stable booking data, for example `checkout-session:<booking-id>:<attempt-number>`. A retry of the same attempt returns the same Checkout Session. A new attempt after the customer abandons checkout should use a new key and a new session.

### 10. Refunds

Stripe allows full or partial refunds of a successful payment. You cannot refund more than the original charge. Refunds use your available Stripe balance, and a refund can fail if the customer's bank cannot process it. [S5]

Stripe's processing fee from the original payment is not returned when you refund. Card refunds are submitted to the customer's bank and typically appear about 5 to 10 business days later, depending on the bank. Refund failures are reported through a `refund.failed` event, and you must then arrange another way to repay the customer. [S5]

Write and publish a refund policy before taking money. It should say what counts as a deposit, when a refund is full or partial, how the customer asks for one and how long it takes. The policy must match how you actually handle bookings. A policy that exists only in a checkout footnote is hard to enforce and easy to dispute.

### 11. Disputes and chargebacks

A dispute, also called a chargeback, happens when a cardholder questions a payment with their card issuer. The issuer creates a formal dispute with the card network, which reverses the payment. Stripe then debits the business's balance for the payment amount and dispute fee. [S6]

Businesses can respond with evidence through the provider's dashboard. Evidence usually includes proof that the service was delivered, the customer agreed to the terms, the booking was confirmed, and the customer was told how to cancel. [S6]

The best dispute plan is prevention: a clear descriptor on the customer's statement, a clear refund policy, a confirmation email with the booking details, fast replies to customer questions and a simple way to cancel. Stripe's account checklist recommends reviewing payments, having dispute evidence ready and preventing card testing. [S10]

### 12. Onboarding, business checks and prohibited categories

Before taking live payments, Stripe's account checklist asks businesses to enable two-factor authentication, confirm the statement descriptor and public information, set up payment notifications, review bank details, review fraud and dispute processes, and check industry restrictions. [S10]

The statement descriptor is the short text that appears on a customer's card statement, between 5 and 22 characters on Stripe. A missing or confusing descriptor can make customers raise disputes. Tell customers what descriptor they will see. [S10]

Stripe publishes a prohibited and restricted business list. Restricted industries and products need additional due diligence. Prohibited businesses cannot use Stripe. The list includes examples such as adult content, some regulated financial products, firearms, online pharmacies, telemedicine and tobacco, with extra jurisdiction-specific rules. [S9]

A provider can also ask for business documents, identity documents and bank details. Approval is not instant for every business. Build your launch plan so a payment provider delay does not block a customer's booking: allow the booking to be held unpaid for a short window, and have a manual invoice or bank transfer option for edge cases.

### 13. Receipts and records

Stripe creates receipts for successful payments and refunds. Receipts can be viewed in a browser and optionally downloaded as PDFs. They are not emailed automatically unless you turn on automatic receipts in the Dashboard. [S15]

Automatic receipts are sent only after a successful payment, not after a failed or declined one. For delayed payment methods, they are sent after the payment is confirmed. The receipt shows the amount, public business information and a description. Checkout lets you set a description such as the service and booking reference. [S15]

Keep your own record too: booking ID, provider session ID, provider payment or event ID, amount, currency, time, status and refund history. The provider's dashboard is not a substitute for your booking ledger. You need both to answer "did this customer pay for this slot?" months later.

### 14. A booking payment flow that works

The following is the recommended end-to-end flow. It uses one-off hosted Checkout and no saved cards.

1. Customer picks a service and a slot.
2. Your server creates a booking with a unique ID and a short hold on the slot, for example 15 minutes.
3. Your server creates a Checkout Session for the deposit or full amount, with a line item, the booking ID in metadata, the customer's email if known, and a success URL that includes the Checkout Session ID placeholder.
4. You store the Checkout Session ID on the booking before redirecting the customer.
5. The customer pays on the hosted page.
6. Stripe sends `checkout.session.completed` to your webhook. You verify the signature, check `payment_status`, confirm the amount and booking ID, and run your idempotent confirm-booking function.
7. If a payment method is delayed, wait for `checkout.session.async_payment_succeeded` before confirming. Mark the booking pending in the meantime.
8. Your success page reads the session ID from the URL and asks your server for the booking status. It shows "confirmed" only when your server says so.
9. When the session expires or the hold ends, release the slot if payment is still unpaid. Listen to `checkout.session.expired` where available.
10. If the customer cancels or asks for a refund, apply your policy and record the refund in both the provider dashboard and your booking log.

The customer can see a confirmation page, an email and a calendar invite. The booking is confirmed in your database only when the payment event is processed. No card number ever reaches your server, and nothing is stored for later charges.

### 15. Testing before real money

Before taking a live payment, test the full flow in the provider's sandbox or test mode. Stripe documents test cards and a test mode that use fake card numbers. Never ask a customer to send card details by email, chat or a support form. [S1][S2]

Test at least: a successful payment, a declined card, a customer who pays but never returns to your site, a duplicate webhook delivery, a delayed payment method, an expired Checkout Session, a full refund, a partial refund, a refund failure and a dispute event. Each test should show the correct booking state and send the correct customer email.

### 16. If the provider says no

If onboarding is refused or delayed, do not route around the provider's rules. Check whether your business category is prohibited, whether you described the business accurately, and what documents the provider is asking for. If the category is restricted, provide the extra information. If it is prohibited, use a provider that accepts your category, or change the offer so it fits the rules.

A local bank transfer with manual reconciliation is a valid fallback for high-value bookings. It is slower and needs a human to match the payment to the booking, but it keeps the business running while a payment provider decision is pending. Do not claim card checkout is available until a live test payment has succeeded.

## Steps

1. **Check eligibility first.** Read the provider's prohibited and restricted business list. Write down your business category, country and what you sell. Decide whether you need a second provider. [S9]
2. **Choose the offer and amount.** Decide whether the customer pays a deposit or the full amount. Set a minimum that covers fixed fees. Write the cancellation and refund terms in plain English. [S4][S5]
3. **Pick the checkout method.** Use Payment Links for one fixed offer with no slot logic. Use Checkout Sessions from your server when the amount, booking or slot must be tied to one record. [S1][S3]
4. **Open and verify the provider account.** Complete business and identity checks. Enable two-factor authentication. Set the statement descriptor and public business details. Turn on payment notifications. [S10]
5. **Model the booking states.** Write down held, pending payment, confirmed, cancelled, refunded and disputed. For each state, list what can move the booking to the next state.
6. **Build the hosted checkout step.** Create a one-off Checkout Session on the server. Store the session ID on the booking. Redirect the customer to the provider's URL. Do not build your own card form. [S1]
7. **Build the webhook handler.** Verify the signature on the raw body. Return 2xx quickly. Check the session's payment status. Run an idempotent fulfillment function. Record the event ID and fulfillment result. [S2][S7]
8. **Build the success page as a status check.** Read the session ID from the URL. Ask your own server for the booking status. Never confirm a booking just because the browser reached the page. [S2]
9. **Handle timeouts and expiry.** Release unpaid holds. Allow a new checkout attempt with a new idempotency key. Send one reminder email before the hold ends.
10. **Set up receipts.** Turn on automatic receipts for successful payments. Add a description or booking reference. Keep a booking ledger with provider IDs and amounts. [S15]
11. **Write the refund and dispute runbook.** Say who approves refunds, how partial refunds are calculated, how to respond to a dispute and what evidence to collect. [S5][S6]
12. **Test in sandbox.** Run every case in the test plan, including duplicate webhooks, delayed payments, refund failures and disputes. Then make one small live test payment and refund it. [S2]
13. **Publish the policy and go live.** Put the refund, cancellation and statement descriptor text on the booking page before the customer pays. Keep the policy short and specific.

## Field experience and case studies

**Docket (our field experience).** Docket is our booking and payment tool for small businesses. The product lesson we take from building it is simple: a booking is not paid until the payment provider confirms it. The customer's return to the success page is a hint. The provider's signed webhook is the proof. We label this as our field experience, not as a measured result. No private user data, customer names or competitor names are included here.

**Field experience: the smallest workable payment flow.** In our experience with small booking products, most launch problems come from adding too many payment options at once. A single one-off hosted checkout for one clear amount is easier to test, explain and support than a custom card form or a saved-card flow. Add complexity only when a real customer need forces it. This is our field experience, not a research finding.

**Field experience: fees on small deposits.** A small deposit can lose a large share of its value to a fixed per-transaction fee. Set a minimum deposit or state that the fee is included in the price. Our worked examples above use the published rates from 2026-12-31; recalculate with current rates for your own country and provider. [S4][S18]

**What we did not verify.** We did not run a live payment through every provider, country or business category. We did not test Stripe Identity, Stripe Tax, PayPal Invoicing or bank transfer reconciliation. We did not review legal requirements for refunds, consumer rights, receipts or tax in any particular country. Read the provider's current terms and ask a local professional before you rely on a policy for a live business.

## Templates

All templates live in `public/courses/payments-without-merchant-account/templates/` and can be downloaded from the course page.

| File | What it is | How to use it |
|------|------------|---------------|
| `offer-checkout-worksheet.md` | A one-page worksheet for the offer, amount, deposit rule and fee maths | Fill it before you touch a payment provider. It tells you whether your price survives the fixed fee. |
| `checkout-flow-checklist.md` | A step-by-step build and launch checklist from slot hold to webhook and refunds | Copy it into your project tracker. Tick each item only when you have tested it. |
| `payment-provider-comparison.csv` | A spreadsheet for comparing Stripe, PayPal and other providers on the features that matter for bookings | Add your shortlisted providers as rows. Fill each cell from the provider's official page on the day you check it. |
| `refund-policy-template.md` | A plain-English refund and cancellation policy with fill-in fields | Replace every bracket. Make sure the final text matches what you actually do. Not legal advice. |
| `booking-confirmation-email.md` | A confirmation email template for a paid or deposit-paid booking | Send it only after your server confirms payment. Include the statement descriptor and cancellation link. |
| `checkout-test-plan.md` | A test matrix with expected booking states, customer messages and admin actions | Run it in sandbox before launch and again after any checkout or webhook change. |
| `pricing-and-deposit-worksheet.csv` | A spreadsheet for comparing full-price and deposit options against provider fees | Use one row per service. Put current fees in the input cells and compare net receipts. |

## Sources

All sources were read on 2026-12-31. Prices, fees and policies can change. Open the primary page again before you use a number in a live product.

- **[S1]** Stripe. *How Checkout works: Full hosted page.* <https://docs.stripe.com/payments/checkout/how-checkout-works?payment-ui=stripe-hosted> Supports the hosted Checkout lifecycle, `mode=payment`, one-time payments, session expiration (24 hours by default, 30 minutes to 24 hours when set), built-in features and test mode. Read 2026-12-31.
- **[S2]** Stripe. *Fulfill orders: Full page.* <https://docs.stripe.com/checkout/fulfillment?ui=full-page> Supports webhooks being required, the idempotent fulfillment steps, `payment_status`, delayed payment methods and `checkout.session.async_payment_succeeded`. Read 2026-12-31.
- **[S3]** Stripe. *Accept payments online without writing code (Payment Links).* <https://docs.stripe.com/payment-links> Supports hosted Payment Links, complexity rating, automatic receipts, no-code refunds, reusable links and buy buttons. Read 2026-12-31.
- **[S4]** Stripe. *Pricing and fees.* <https://stripe.com/pricing> Supports the published US standard card rate of 2.9% + $0.30, international and manual-entry surcharges, currency conversion fee, no setup fees, ACH cap, Radar pricing and the card refund fee position. Read 2026-12-31.
- **[S5]** Stripe. *Refund and cancel payments.* <https://docs.stripe.com/refunds> Supports full and partial refunds, the original charge limit, balance requirements, processing fees not being returned, the 5 to 10 business day card refund window and failed refunds. Read 2026-12-31.
- **[S6]** Stripe. *Disputes.* <https://docs.stripe.com/disputes> Supports what a dispute (chargeback) is, the issuer and card network process, debit of the payment and dispute fee, and evidence submission. Read 2026-12-31.
- **[S7]** Stripe. *Receive Stripe events in your webhook endpoint.* <https://docs.stripe.com/webhooks> Supports HTTPS endpoints, raw-body signature verification with `Stripe-Signature`, fast 2xx responses, retry windows and webhook signing secrets. Read 2026-12-31.
- **[S8]** Stripe. *Idempotent requests.* <https://docs.stripe.com/api/idempotent_requests> Supports the `Idempotency-Key` header on POST requests, saved responses, version 4 UUIDs, the 255-character limit, the 24-hour retention for API v1 and avoiding personal data in keys. Read 2026-12-31.
- **[S9]** Stripe. *Prohibited and Restricted Businesses.* <https://stripe.com/legal/restricted-businesses> Supports restricted versus prohibited categories, examples of restricted industries, jurisdiction-specific rules and prohibited uses. Read 2026-12-31.
- **[S10]** Stripe. *Account checklist.* <https://docs.stripe.com/get-started/account/checklist> Supports two-factor authentication, statement descriptor rules (5 to 22 characters), notification settings, bank details, fraud and dispute preparation, and checking industry restrictions. Read 2026-12-31.
- **[S11]** PCI Security Standards Council. *PCI DSS v4.0.1 SAQ A r1.* <https://docs-prv.pcisecuritystandards.org/SAQ%20(Assessment)/SAQ/PCI-DSS-v4_0_1-SAQ-A-r1.pdf> Supports SAQ A eligibility: card-not-present, all account data functions outsourced, no electronic storage, processing or transmission of account data by the merchant, and the script-attack eligibility criterion. Read 2026-12-31.
- **[S12]** PCI Security Standards Council. *FAQ 1092: Does PCI DSS apply to merchants who outsource all payment processing operations and never store, process or transmit cardholder data?* <https://www.pcisecuritystandards.org/faqs/1092> Supports the merchant's continuing responsibilities: confirm provider compliance, keep a written agreement, monitor compliance annually, define shared responsibilities and validate, typically through an SAQ such as SAQ A. Read 2026-12-31.
- **[S13]** PCI Security Standards Council. *Important Updates Announced for Merchants Validating to Self-Assessment Questionnaire A.* <https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a> Supports the January 2025 SAQ A update, removal of Requirements 6.4.3 and 11.6.1 and addition of the script-attack eligibility criterion. Read 2026-12-31.
- **[S14]** Stripe. *Place a hold on a payment method.* <https://docs.stripe.com/payments/place-a-hold-on-a-payment-method> Supports separate authorisation and capture, `capture_method=manual`, the `requires_capture` status, typical 7-day online card authorisation window and release on expiry. Read 2026-12-31.
- **[S15]** Stripe. *Receipts and paid invoices: Hosted page.* <https://docs.stripe.com/payments/checkout/receipts?payment-ui=stripe-hosted> Supports receipts for successful payments and refunds, automatic versus manual email receipts, no receipt for failed or declined payments, receipt contents and custom descriptions. Read 2026-12-31.
- **[S16]** Stripe. *How to accept payments online without a merchant account.* <https://stripe.com/resources/more/accept-payments-online-without-a-merchant-account> Supports the definition of a merchant account, how merchant accounts work, underwriting, what a payment facilitator is and Stripe's description of its Payments product as a payfac solution. Read 2026-12-31.
- **[S17]** PayPal Developer. *Payment Links and Buttons.* <https://developer.paypal.com/payment-links-buttons/overview> Supports hosted PayPal payment pages, no-code Payment Links and Buy Buttons, the PayPal-handled PCI statement, one-time payments only for Payment Links and no partial payments through Payment Links. Read 2026-12-31.
- **[S18]** PayPal. *Fees: Merchant and Business (United States, full view).* <https://www.paypal.com/us/business/paypal-business-fees?view=full> Supports US domestic rates for PayPal Checkout and Guest Checkout (3.49% plus fixed fee), card payments (2.99% plus fixed fee), the USD fixed fee of $0.49 and the Payment Links rates. Read 2026-12-31.
- **[S19]** PayPal. *How do I accept cards with Checkout using the Guest Checkout option?* <https://www.paypal.com/us/cshelp/article/how-do-i-accept-cards-with-checkout-using-the-guest-checkout-option--help307> Supports Guest Checkout for buyers without a PayPal login, the risk factors that decide whether it is offered, and the account settings needed. Read 2026-12-31.

**Source note:** We kept the source list to 19 entries, with three of them from the PCI Security Standards Council. All are primary or official pages. Third-party fee calculators and blogs were read only to cross-check that the official pages load; they are not cited as evidence.
