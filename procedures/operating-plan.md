# Operating plan

**Setup is not complete without it.** Onboarding ends with a short written plan that the person has said yes to. A goal, a schedule, a checked account and a few read team documents are not a plan: an agent can have all of those and still never draft a message, see a reply or notice an email.

## Rules

1. **Fill every field below.** Take what you can from the team brief, the person's own words and their tools. Ask for the rest, one question at a time.
2. **Never drop a field.** If it is undecided, write `undecided` and what that means, in plain words. Example: "LinkedIn replies: undecided, so manual. I will not see LinkedIn replies unless you tell me."
3. **Show the whole plan and get a yes** in the live conversation. That yes approves the plan only. It does not approve a message, connect an account, accept a risk notice or terms, or change a setting; each of those still needs its own yes or its own screen.
4. **Finish in this order:** the yes on the plan, then the first three drafts, then the [acceptance checklist](onboarding-acceptance.md). Only then say "Setup is complete", followed by any undecided fields and their consequences. Until then say "Setup is not finished" and what is missing.
5. **The server's progress is not the plan.** `get_onboarding_progress` can show every essential step done once a goal is set and one step is recorded. If it does and there is no operating plan, say so plainly ("the server shows its essential steps done, but your operating plan is missing") and finish the plan first.
6. **Keep it locally** as `operating-plan.md`, outside any Git checkout ([record keeping](record-keeping.md)), with the date, the skill version it was made under and the person's yes. Record the one-time agreement to share approved team lead entries when that feature is offered. Only the exact entries the owner approves adding go to the shared list; keep message text off the server except the documented sending and shared-draft paths.

## Fields

| Field | What to write | If undecided, say |
|---|---|---|
| Goal and deadline | One number and one date | "I cannot tell whether the activity is enough." |
| Ideal contact | Who, and one poor fit | "I will not propose new names." |
| Offer and message template | The offer, and where the template comes from (team brief or written together) | "I cannot draft first messages." |
| Pipeline size | How many people | "I will use the default of 25." |
| Sources, in order | Where names come from | "Only names you type in." |
| Team campaign list, when offered | Team, list, and whether the owner agreed once to share approved entries | "I will keep the pipeline local and add no entries." |
| Replenishment | How many names are added, how often | "The list will run out; I will tell you when it is low." |
| First messages | Target per weekday and per week | "I will prepare the default of 3 a weekday." |
| Follow-ups | Target and timing | "I will use 5 to 7 days, then 14, then pause 90." |
| Channel per contact | The rule below, plus any exception | "I will ask you for each person." |
| [Reply detection](#reply-detection) | WhatsApp, LinkedIn and email, each `automated`, `manual` or `not used` | "Manual. I will not see replies on this channel unless you tell me." |
| Your channel rules | Pacing, marking as read, typing indicator, one message or several, stop on reply | "I will follow [sending safely](sending.md)." |
| Sending mailbox and From | The mailbox, the From address or alias, and whether it is [verified as selectable](sending.md#the-sending-identity) | "I will not send email." |
| [Mailbox notice check](mailbox-notices.md) | On or off, and which accounts | "Off. I may miss system, billing, team and sign-in notices that the server tools do not show." |
| Check-in times | Morning and afternoon for an active campaign | "Nothing runs until you say check in." |
| Weekly review | Day and time | "Targets will not be rechecked." |
| Approval rule | How the person approves, and [what their yes does](sending.md#say-what-their-yes-will-do) on each channel | "I draft only. Nothing is sent or queued." |
| Counts reported | The list in the [report format](../SKILL.md#4-output-format) | "I will report the full list." |

## Who to reach, and in what order

1. People the person already knows (warm).
2. Introductions and referrals from those people.
3. New prospects, **only as a separate campaign** with its own ideal contact, template, sources and legal basis ([finding contacts](finding-contacts.md)).

Before prioritising by warmth or drafting to any of them, check fit against the campaign's ideal contact and exclusions. Then run the [teammate check](record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them). With shared team lead tools, get the owner's explicit yes to send the person's shown identifiers for a lookup that adds nothing, then look up and claim ([shared team lead lists](team-lead-lists.md)).

Names are proposed and picked **in a live conversation only**. The replenishment number is what you and the person aim to add together; a scheduled run reports the shortfall and adds nobody.

## Activity defaults

Defaults for one person running a warm campaign. They can change any of them. They are targets for preparing work, never permission to send.

| Item | Default |
|---|---|
| Pipeline | 25 people |
| First messages to new people | 3 a weekday, while there are names not yet contacted |
| Replenishment | At least 5 new names a week (see the math below) |
| Actions per check-in | At most 3, in this order: replies, follow-ups that are due, new contacts |
| Follow-up | After 5 to 7 days, again 14 days later, then pause 90 days |
| After a meeting | Thank-you within 24 hours |
| "Not a fit" reply | Thank them and ask once for a referral. Not for "not now", and not if they asked you to stop or opted out |

At 3 first messages a weekday, about 15 names are used a week, so 25 people and 5 a week run out during the third week. Say this when it applies, and agree which changes: add more names a week, or send fewer first messages.

**Ceilings are not the plan.** The LinkedIn and WhatsApp [limits](sending.md#daily-linkedin-limits-strongly-suggested) are the most that should ever go out. The targets above are what the person is trying to do, and they stay well inside those limits.

## Goal math

Do this before asking for a yes, and again at each weekly review.

1. **People you can reach in time** = the smaller of (first-message target per weekday × weekdays left) and (people not yet contacted now + names you will add before the deadline).
2. **Share that must say yes** = what is left of the goal ÷ people you can reach in time.
3. **Flag it** when that share is above about 1 in 3 for warm contacts, or 1 in 10 for new prospects. Say so in plain words and offer a bigger pipeline, a later deadline or a smaller goal. Example: 10 booked chats from 10 people means almost everyone has to say yes.

4. **Check the capacity.** Two check-ins of 3 actions is at most 30 actions a week, shared by replies, follow-ups and new contacts. 15 first messages a week plus follow-ups can pass that, and new contacts come last. If so, say so and agree fewer first messages or a later date. When a report has no room for new contacts, it says so.

The two thresholds are planning assumptions, not facts. Label them that way, and use the person's own rates once there are about 20 real outcomes.

## Channel per contact

One main channel per person, chosen from the relationship that already exists:

- **WhatsApp** where there is already a personal thread.
- **LinkedIn** where the relationship is professional.
- **Email** where the context is business or formal.

Do not reach one person on two channels the same day unless the person approved that sequence. Record the channel next to each name in the [pipeline](../worksheets/02-relationship-pipeline.md).

## Reply detection

Ask about **each channel separately** and record the answer: `automated`, `manual` or `not used`.

**WhatsApp and LinkedIn.** `automated` needs both of these:

1. The person accepted the [risk notice](onboarding.md#risk-notice-for-automated-whatsapp-or-linkedin-use) **for that channel**. One channel's acceptance never covers the other. Acceptance does not authorize sending.
2. A route that works now, checked with one harmless read: Ampgent Connect (`get_messaging_status` shows reading on and this assistant allowed to read, then `list_provider_chats` and `read_provider_chat_messages`, which do not mark anything read), or another tool the person authorized. Read only the chats of people in the pipeline.

If the person declines, has not decided, or there is no working route, record `manual` and say the consequence: "I will not see [channel] replies unless you tell me." Then ask for replies at the afternoon check-in, ask again before drafting any follow-up on that channel, and base follow-up dates on what they report. Never suggest you can see replies you cannot.

**Email.** Reply checks have their own scope and their own yes, separate from the [mailbox notice check](mailbox-notices.md): which accounts, which pipeline senders, how far back, and whether previews are enough or messages may be opened. Do not mark mail as read.

## Approval and automatic sending

Before the first message is queued or sent on any channel, say for each channel whether a yes [sends right away, only queues, or sends nothing](sending.md#say-what-their-yes-will-do), and check `automatic_sending` in `get_messaging_status` where the server offers it.

Automatic sending is on by default once the paid terms are accepted. If `get_messaging_status` is refused with `paid_terms_required`, nothing can be queued from that account: the person sends WhatsApp and LinkedIn by hand, and this is not a blocker.

**Blocker:** automatic sending is on, but the person said to draft only, or expects to review on screen before anything goes. Say: "Automatic sending is on, so anything I queue is sent without a review screen. Only you can turn it off, here: [link from `human_link`]." Queue nothing until this is settled, and never queue a draft to save or preview it.

## Examples

[A filled operating plan](../examples/04-operating-plan.md), [a daily report](../examples/05-daily-report.md), [setup failures to catch](../examples/06-setup-failures.md) and the [acceptance checklist](onboarding-acceptance.md).
