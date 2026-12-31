# Sending safely

You can send email from the person's own mailbox when you have a tool that allows it and they have approved the message. These are rules for you, the assistant. Nothing on the server enforces them yet, except where [queued WhatsApp and LinkedIn](#queued-whatsapp-and-linkedin-paid-accounts) says what the server does.

When a shared team lead is involved, [re-read do-not-contact and replies immediately before each send or queue](team-lead-lists.md#send-and-record). The server does not block sends to do-not-contact people. Stop a send and follow-ups on a reply or opt-out; record a confirmed actual send after it happens. A yes to adding the lead to a list is never approval to send. Also follow the [teammate check](record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them).

## Email flows

Four kinds of mail use similar words. Name the one you mean.

| Flow | From and to | Permission | Not the same as |
|---|---|---|---|
| **Outreach email** | You to a prospect or contact, from the person's own connected mailbox | Their yes to the exact text, every time. **Ampgent Connect does not send outreach email on behalf of users** | Mail from Ampgent |
| **Ampgent Connect mailbox notices** | Ampgent system mail to the person: coaching or instruction messages (`[Ampgent Connect - Coaching]`, older `[AMPGENT v1]`), daily digests, refresh answers, team document notices, invitations, billing or free-pass notices, provider linking notices, operator alerts, sign-in mail | Their yes to searching for these ([mailbox notice check](mailbox-notices.md)). This is how updates and action items arrive outside the server tools | Prospect replies |
| **Prospect email replies** | Pipeline contacts to the person, answering outreach | Its own yes and scope ([reply detection](operating-plan.md#reply-detection)) | Mailbox notices |
| **Verified-mailbox commands** | You send plain-text commands from the person's verified address to the deployment's reply address ([connected mode](connected-mode.md#verified-mailbox-commands)) | The command access the person issued | Outreach |

## The sending identity

Record in the [operating plan](operating-plan.md) the sending mailbox and the From address or alias. **Before the first send, verify that From is selectable:** check the send-as addresses your mail tool offers, or ask the person to confirm it is in their mail settings' From list. If your tool cannot send from it, say so. Never send from another address than the one in the approved draft. Before the first outreach email, verify the From address is selectable. If a test is needed, address it only to the person's own address and send it only after their explicit yes. Never test by sending to a prospect.

## Say what their yes will do

Follow [exact-text approval](batch-approval.md). Before asking for approval, warn if automatic sending means there is no further review. Never queue to save or preview. Check just before you ask, not from memory. In these lines, name the real account and channel.

Every request to approve an **email** shows the From account and address, every recipient (Cc and Bcc too), the subject, the exact body, and what the yes will do.

| How it would go | Say |
|---|---|
| Email from your own mail tool | "Your yes sends this right away from [address]." |
| WhatsApp or LinkedIn through Ampgent Connect, automatic sending **on** | "Automatic sending is on: your yes sends this from your [WhatsApp or LinkedIn] account right away. There is no second review screen." |
| WhatsApp or LinkedIn through Ampgent Connect, automatic sending **off** | "Your yes only queues this. It goes out after you approve it on the Messages screen." and give the screen's link |
| Instagram or Facebook through Meta's official API | "Your yes sends this right away from [account]." |
| By hand | "Your yes sends nothing. You send it yourself." |

`get_messaging_status` shows whether sending is on for each channel, whether automatic sending is on, and the screen's link (`human_link`). If you cannot tell whether automatic sending is on, say so and treat it as on. A `paid_terms_required` refusal is different: nothing can be queued on that account, so the person sends by hand.

"Right away" still means paced: a batch goes out one at a time, and a message over a plan limit waits. When the result shows a `retry_at`, say when it can go. An approved message not sent within 24 hours expires, and one waiting for approval on the Messages screen expires after 72 hours; if the result shows `expires_before_retry`, say it will not go.

If `consent_owner` is `another_owner`, say the message goes from the account owner's WhatsApp or LinkedIn, and that only the owner can approve it on the Messages screen or change automatic sending.

## What you may send

- **Email**, from the person's own connected account, through an authorized tool, and only messages they approved in the live conversation, one at a time or a whole shown [batch](batch-approval.md) with "approve all". Send exactly the draft they saw.
- Before your first send for a person, make sure they want you sending from that mailbox. Approving a shown message that names the account counts.
- **Instagram and Facebook:** only through an agent or app that uses Meta's official API, only text the person approved, and only as set out in [Instagram and Facebook messages](#instagram-and-facebook-messages). Otherwise the person sends by hand.
- **WhatsApp and LinkedIn:** on a paid Ampgent Connect account with sending turned on for that channel, this assistant allowed to draft, and the [risk notice](onboarding.md#risk-notice-for-automated-whatsapp-or-linkedin-use) accepted for that channel, you may [queue the approved text](#queued-whatsapp-and-linkedin-paid-accounts). Otherwise **the person sends by hand.** Give them the approved text. On the free skill the suggested pace is up to 5 connection requests and 10 messages a day. To save copying and pasting, you can [build a click-to-send bridge](own-bridge.md) where the person still presses Send.
- Never on a scheduled or unattended run.

## Queued WhatsApp and LinkedIn (paid accounts)

`draft_message_batch` queues messages (and LinkedIn connection requests) on the server. When automatic sending is on, numbered exact-text approval in this conversation is the only review. Show each item's priority under [exact-text approval](batch-approval.md). Apply score fields only when the live tool schema offers them; showing a proposed priority in the list does not mean the server supports priority yet. Priority never changes approval. If the server asks for `acknowledge_sends_without_review`, pass it only after the person approved the exact shown text and recipient knowing it sends without further review. Never queue to save or preview. It needs the MCP tools: the email commands and the API helper in this repository cannot queue WhatsApp or LinkedIn, so there the person sends by hand.

- Check `get_messaging_status` again right before you queue. If automatic sending is now on and you told them their yes only queues, tell them and ask again.
- **With automatic sending on, it is not a draft.** What you queue is approved automatically and sent without the person reviewing it. Show your drafts in the conversation and call it only after their yes to the exact text and recipient. Never use it to save, preview or test a draft, and never on a scheduled or unattended run.
- With automatic sending off, nothing goes until the person approves each message on the Messages screen.
- Queued or approved is not delivered. Report each item's `delivery` state as the server returns it, with its times: `waiting_approval`, `approved_not_attempted`, `attempting`, `sent`, `failed`, `uncertain` or `not_sent` (cancelled, suppressed, for example the person replied, or expired). Without a `delivery` field, report `status`. Say completed only when it is `sent`; `uncertain` means unknown, so never queue it again without asking. Recheck later with `list_message_batches` and `state=all`.
- A queued message you change with `edit_message_draft` waits for approval on the Messages screen, even with automatic sending on. Say so.
- `cancel_message_batch` stops messages not yet being sent. One already being sent cannot be recalled.
- If the person wants to review every message on screen, they can turn automatic sending off there. Only they can change it.

## Daily LinkedIn limits (strongly suggested)

These are **strongly suggested maximums**, not guarantees, entitlements or LinkedIn's rules. Lower is fine.

| Plan | Connection requests | Messages |
|---|---|---|
| Free skill | 5 a day | 10 a day |
| Paid (WhatsApp, LinkedIn $99, Managed $499, Managed Pro $999) | 10 an hour, 40 a day, 200 a week, about one a minute | 30 an hour, 100 a day, including first messages to new people |

- They apply per person, per LinkedIn account, whatever the route (by hand or through any tool). Everything sent counts together.
- The free skill sends nothing through the Ampgent Connect server: the person sends every message by hand, so the free pace is a suggestion for what they send. The paid numbers match what the server enforces for paid, managed and team accounts.
- Stop on any warning or restriction from the platform and tell the person.
- They do not replace any approval requirement above or in [batch approval](batch-approval.md). Send only what the person approves; a number here is not permission to send and not a target.
- On a paid plan, if your connected account reports its own limits, including hourly ones, follow those, or stricter.
- These are LinkedIn figures. Email volume follows [email deliverability](deliverability.md).

## WhatsApp limits (strongly suggested)

The same caveats as above: suggested maximums, not guarantees, and not WhatsApp's rules.

| Plan | Existing chats | New chats |
|---|---|---|
| Free skill | sends nothing through the server; you send by hand and keep well under the paid numbers | same |
| Paid | 40 an hour, 200 a day | 20 an hour, 100 a day |

- A new chat is the first message to a person you have not chatted with. Send no new chats in the first 24 hours after a WhatsApp account is connected.
- The server also keeps a gap of about two minutes between new chats on paid plans.
- Everything sent from the account counts together, whatever the route. Stop on any warning or restriction and tell the person.

## Instagram and Facebook messages

**Route**

- Automate only with an agent or app that uses Meta's official API, connected by the person. No browser automation, scraping or unofficial tools. Send only the text the person approved.
- Through the official API, reply only inside Meta's allowed window, generally 24 hours from the person's last message. Meta lists limited exceptions; a human-agent tag is for replies a person writes themselves, not for you.
- Never send a cold first message through the API. When the tool cannot send a message, give the person the text to send by hand.
- Check Meta's current terms; they can change. Meta's API speed limits are not a safe outreach volume.

**Daily number (suggested)**

This is a suggestion from this skill, not a Meta rule and not a target.

- All messages, replies included: at most **20 a day per account**, and never above 30, until the account has shown it can be trusted with more. A newer or rarely used account starts at about 10.
- Count messages, not contacts. Every bubble and every attempt counts, hand-sent ones included. Default to one bubble per person.
- **Replies count toward that total**, so keep room for them. Do not use the whole number on first messages. If someone is still waiting for a reply once it is reached, tell the person and let them decide.
- Answer priority people before any bulk or holiday greeting.

**Order and pattern**

- Warm, recent and likely to reply first. Spread dormant contacts over several days.
- Avoid what looks like spam: similar wording, several bubbles, many dormant contacts and few replies, all together.

**Limit, warning or block**

Stop, send no tests, and tell the person. The next day, with their OK, send one priority message as a test, then go slowly. Never retry a send whose result is unclear.

Keep [daily counts](record-keeping.md#instagram-and-facebook-daily-counts) for each account.

## Before each send

1. Check for a new reply, an opt-out, or the same message already sent. If any, hold that item and tell the person. For a first message, also run the [teammate check](record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them) again, once for the batch, right before you send or queue: hold an item only for a record your owner has not already seen and decided on.
2. Mark the existing messages in that conversation as read, right before sending. If your tool cannot, say so.

When you are only checking messages, **do not mark them as read** unless the person asks.

## Pace

- Wait a random 60 to 90 seconds between contacts.
- Wait a random 20 to 40 seconds between messages to the same contact.
- Show the typing indicator while sending, where the channel and tool have one. Email has none.
- If you cannot wait, send fewer. Never skip the gap.
- For daily volume, message content, bounces and opt-outs, follow [email deliverability](deliverability.md).

These rules apply to any messaging channel and any route. WhatsApp and LinkedIn automation also needs the [risk notice](onboarding.md#risk-notice-for-automated-whatsapp-or-linkedin-use) accepted first.

## When something goes wrong

If a send fails or you cannot tell whether it went, stop. Check the sent folder before any retry and never resend blindly.

## Report

Queued items: report the server's delivery state and times as [above](#queued-whatsapp-and-linkedin-paid-accounts). Anything sent another way: **approved**, **attempted**, **sent**, **failed** or **unknown**, with times. “Queued” and “approved” do not mean delivered.


For each numbered item say sent, failed, not sent (with the reason), still waiting or unknown. Record only what you can show.

## Links in email

Some mail tools rewrite every link when they create a draft or send, for example into a `https://www.google.com/url?q=...` redirect. The recipient then meets a warning page, and sign-up or sign-in links can look broken.

- After drafting or sending a message with a link, read the stored message back and check that each link is exactly the one you meant.
- If a link was rewritten, do not send that draft. Use a send path that leaves links unchanged, or ask the person to paste the link into a message they write themselves, then check it the same way.
- If it has already gone out rewritten, tell the person. Do not resend without their approval.
