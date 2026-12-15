# AZAN communication templates

Single source for customer and practitioner messages. The short versions live
in the admin dashboard (**Message templates** panel, `MESSAGE_TEMPLATES` in
`main.js`); these are the full versions with subject lines and rules. Keep the
two in sync — when a template changes, change both places in the same PR.

## Rules for every message

- An **enquiry is never presented as a confirmed appointment**. Confirmation
  requires practitioner, date/time/timezone, delivery method, price and terms
  agreed in writing first.
- **No outcome promises**: never guarantee love, money, healing, another
  person's feelings or behaviour, or a fixed future. No fear-based urgency.
- **Recording is off by default**; mention it only to reassure, and never
  record without specific written consent.
- **Marketing is separate**: these templates are essential service messages.
  Newsletters/invitations go only to people with marketing opt-in
  (`consents` marketing record / profile preference).
- Personal details stay minimal: no session content in email/WhatsApp beyond
  logistics; summaries live in the customer's account.
- Language: plain English now; community-language versions only after review
  (same gate as site translations).

## Variables

`{customer_name}` `{service}` `{practitioner_name}` `{date}` `{time}`
`{time_zone}` `{delivery_method}` `{price}` `{booking_ref}` `{ticket_ref}`
`{subject}` `{refund_line}` `{outcome_line}`

## Templates

### 1. Booking enquiry received
**Subject:** AZAN enquiry received — not confirmed yet
> Sawubona {customer_name}. Thank you — your enquiry for {service} has been
> received. This is not a confirmed appointment yet. We will reply with a
> verified practitioner option, an available time (with time zone), delivery
> method and the confirmed price before anything is booked or charged.

### 2. Awaiting your confirmation
**Subject:** Please confirm your AZAN consultation
> To confirm your {service}: practitioner {practitioner_name}, {date} at
> {time} ({time_zone}), delivered {delivery_method}. Price: {price}. Reply
> YES to confirm, or suggest another time. Nothing is charged until you
> confirm.

### 3. Booking confirmed
**Subject:** Confirmed — {service} on {date}
> Confirmed — {service} with {practitioner_name} on {date} at {time}
> ({time_zone}), {delivery_method}. Please keep this message; your booking
> reference is {booking_ref}. To reschedule or cancel, reply here or use your
> AZAN account. Sessions are never recorded without your specific written
> consent.

### 4. Reschedule proposal
**Subject:** Moving your {service} booking
> We cannot keep {date} {time} ({time_zone}) for your {service}. The next
> option is {new_date} at {new_time} ({time_zone}) with
> {practitioner_name}. Reply YES to accept or propose another time — your
> original booking stays in place until you agree.

### 5. Cancellation acknowledged
**Subject:** Cancellation confirmed — {booking_ref}
> Your {service} booking ({booking_ref}) is cancelled as requested.
> {refund_line} You are welcome back any time — a new enquiry is all it
> takes. If anything about this booking concerned you, please tell us;
> complaints are read personally.
>
> `{refund_line}` examples: "No payment had been taken, so there is nothing
> to refund." / "Your refund of {amount} will return to your original payment
> method within the provider's timeframe; we will confirm when it is sent."

### 6. Consultation completed
**Subject:** Thank you — your {service} summary
> Thank you for your {service} session. Your written summary is in your AZAN
> account. If you would like to share honest feedback, it helps us improve —
> published only with your permission. Follow-up sessions are always your
> choice, never an obligation.

### 7. Support request received
**Subject:** We received your message — {ticket_ref}
> Thank you for contacting AZAN about "{subject}". Your reference is
> {ticket_ref}. We acknowledge within one business day and keep your message
> private. If your matter is urgent or about safety, please also message
> WhatsApp +27 73 255 2543.

### 8. Review moderation outcome
**Subject:** Your AZAN review
> Thank you for your review of {service}. {outcome_line} Reviews publish only
> when the author permits, and never with private session details.
>
> `{outcome_line}` examples: "It has been published." / "We could not publish
> it as written because it included private details; you are welcome to send
> a revised version."

### 9. Practitioner application received
**Subject:** AZAN practitioner application received
> Thank you for applying to practise with AZAN. Your application is with our
> practitioner manager for verification — identity, qualifications/training,
> experience, tradition and service knowledge, and agreement to the code of
> conduct. We contact every applicant; please keep your documents ready (they
> stay in your private folder).

### 10. Practitioner verification outcome
**Subject:** Your AZAN practitioner verification
> Outcome: {outcome_line} — e.g. "Approved: you are verified for {services}
> and may set availability. Your profile publishes only when you consent."
> / "More information needed: {what_is_needed}." / "Not approved at this
> time: {reason}. You may reapply when {condition}."

### 11. Payment receipt (activates with provider)
**Subject:** AZAN receipt {receipt_number}
> Payment received with thanks — {amount} for {service} on {date}. Receipt
> {receipt_number}. If anything above is wrong, reply to this message and we
> will fix it the same day. Refund terms: agreed before payment; refunds
> return to the original payment method.

### 12. Refund processed (activates with provider)
**Subject:** Refund processed — {booking_ref}
> Your refund of {amount} for {service} has been sent to your original
> payment method. Banks usually take 3–5 business days to show it. Thank you
> for your patience, and you are welcome back any time.

## Sending today vs later

Today staff send these by hand (WhatsApp/email) and log the outcome by moving
the booking/support status in the admin dashboard — the status change is the
record. When a transactional email provider is connected, the same texts move
into provider templates keyed by booking status; do not change the wording
rules above when automating.
