# Sending safely

You can send email from the person's own mailbox when you have a tool that allows it and they have approved the message. These are rules for you, the assistant. Nothing on the server enforces them yet.

## What you may send

- **Email only**, from the person's own connected account, through an authorized tool, and only messages they approved in the live conversation, one at a time or a whole shown [batch](batch-approval.md) with "approve all". Send exactly the draft they saw.
- Before your first send for a person, make sure they want you sending from that mailbox. Approving a shown message that names the account counts.
- **WhatsApp and LinkedIn: the person sends by hand.** Give them the approved text.
- Never on a scheduled or unattended run.

## Daily LinkedIn limits (strongly suggested)

These are **strongly suggested maximums**, not guarantees, entitlements or LinkedIn's rules. Lower is fine.

| Plan | Connection requests a day | Messages a day |
|---|---|---|
| Free skill | 5 | 10 |
| LinkedIn MCP & API ($99 a month) | 15 | 20 |
| Managed Agent ($499 a month) | 15 | 20 |
| Managed Agent Pro ($999 a month) | 30 | 40 |

- They apply per person, per LinkedIn account, per day, whatever the route (by hand or through any tool). Everything sent that day counts together.
- Stop on any warning or restriction from the platform and tell the person.
- They do not replace any approval requirement above or in [batch approval](batch-approval.md). Send only what the person approves; a number here is not permission to send and not a target.
- These are LinkedIn figures. Email volume follows [email deliverability](deliverability.md).

## Before each send

1. Check for a new reply, an opt-out, or the same message already sent. If any, hold that item and tell the person.
2. Mark the existing messages in that conversation as read, right before sending. If your tool cannot, say so.

When you are only checking messages, **do not mark them as read** unless the person asks.

## Pace

- Wait a random 60 to 90 seconds between contacts.
- Wait a random 20 to 40 seconds between messages to the same contact.
- Show the typing indicator while sending, where the channel and tool have one. Email has none.
- If you cannot wait, send fewer. Never skip the gap.
- For daily volume, message content, bounces and opt-outs, follow [email deliverability](deliverability.md).

These rules apply to any messaging channel and any route. WhatsApp and LinkedIn automation would also need the [risk notice](onboarding.md#risk-notice-for-automated-whatsapp-or-linkedin-use) accepted first.

## When something goes wrong

If a send fails or you cannot tell whether it went, stop. Check the sent folder before any retry and never resend blindly.

## Report

For each numbered item say sent, not sent (with the reason) or unknown. Record only what you can show.

## Links in email

Some mail tools rewrite every link when they create a draft or send, for example into a `https://www.google.com/url?q=...` redirect. The recipient then meets a warning page, and sign-up or sign-in links can look broken.

- After drafting or sending a message with a link, read the stored message back and check that each link is exactly the one you meant.
- If a link was rewritten, do not send that draft. Use a send path that leaves links unchanged, or ask the person to paste the link into a message they write themselves, then check it the same way.
- If it has already gone out rewritten, tell the person. Do not resend without their approval.
