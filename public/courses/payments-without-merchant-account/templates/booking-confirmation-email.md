# Booking confirmation email template

Send this email only after your server has confirmed the payment. Do not send it just because the customer reached your success page. Replace every field in brackets.

---

**Subject:** Your [service name] booking is confirmed for [date and time]

Hi [first name],

Your booking is confirmed and your payment has gone through. Here are the details.

**Booking**
- Service: [service name]
- Date and time: [day, date, start time, time zone]
- Duration: [duration]
- Where: [address, room, or video link]
- Booking reference: [reference]

**What you paid**
- [Deposit / Full payment]: [amount] [currency]
- [Balance due: amount, currency, due date, and how to pay it]
- Payment method: [card ending in 1234 / PayPal], processed by [provider name]
- The charge on your statement will show as: [statement descriptor]

**What happens next**
- [What the customer should bring or prepare.]
- [When they will receive a reminder or joining link.]
- [How to reschedule or cancel, with a link to the policy: [policy URL].]

**Need help?**
Reply to this email or contact us at [support email] or [phone]. Include your booking reference so we can find your booking quickly.

Thanks,
[Your name]
[Business name]
[Website]

---

## Before you send this template

- [ ] The email is triggered by the confirmed booking state, not by the success page alone.
- [ ] The amount and currency match the provider's payment record.
- [ ] The statement descriptor matches what the customer will see on their card statement.
- [ ] The cancellation and refund terms match the published policy.
- [ ] If a balance is still due, the email says how and when to pay it.
- [ ] There is a plain text version or the email is readable without images.
- [ ] No card number, CVV or full payment credential appears in the email.
- [ ] A duplicate webhook does not send a second copy of this email.
