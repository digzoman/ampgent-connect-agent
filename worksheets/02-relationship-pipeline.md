# Worksheet 2: relationship pipeline

Keep 10 to 25 relationships. This is a working list, not a database. Use first names or initials and a company or role. Do not store emails, phone numbers, private messages or sensitive personal details here. Keep the real contact details in your own address book.

## Stages

| Stage | Meaning | Typical next step |
|---|---|---|
| New | You know of them but have not made contact | Find a reason to reach out; check for a mutual connection |
| Warm | You have spoken at least once | Follow up with something useful |
| Active | A live conversation or shared work | Move the next concrete step forward |
| Dormant | No real contact for six months or more | Reconnect with a specific, low-pressure note |
| Closed | Declined, not a fit, or finished | Stop; note the reason; respect opt-outs |

## Template (copy as a table or as lines)

| Person | Company or role | How you know them | Channel | Stage | Last real contact | Strength | Why it matters | Next step and date | Draft `approval_status` | `send_status` |
|---|---|---|---|---|---|---|---|---|---|---|
| Alex R. | Operations lead, mid-size logistics firm | Worked together on a project in 2024 | LinkedIn | Dormant | 2025-03 | faint | Their team buys scheduling software | Share a short article on route planning; ask how it is going (by Friday) | draft | not_sent |

## Draft status fields

Every draft you hold for a person carries two fields. The owner decides the first; the second comes from the owner's report or the assistant's own send result. The assistant never sets `approved` on its own or marks something sent without seeing it confirmed.

| Field | Values | Meaning |
|---|---|---|
| `approval_status` | `draft`, `approved`, `rejected` | `draft` = written, not yet reviewed; `approved` = the owner reviewed it and is happy to send it; `rejected` = the owner does not want it (keep a one-line reason) |
| `send_status` | `not_sent`, `sent_by_person`, `sent_by_assistant`, `replied`, `bounced` | `not_sent` = nothing has gone out; `sent_by_person` = the owner says they sent it; `sent_by_assistant` = the assistant sent the approved email and the send result shows it; `replied` = the person answered; `bounced` = it did not arrive |

A draft can only move to `sent_by_person` or `sent_by_assistant` after it is `approved`. `replied` and `bounced` come from what the owner sees. Only these status words go into the server record, not the draft text (except [shared drafts for teams](../procedures/record-keeping.md#shared-drafts-for-teams); queuing an approved message to send is [separate](../procedures/record-keeping.md#messages-queued-to-send)).

## Strength column

Optional. Use the band from [relationship strength](../procedures/relationship-strength.md) (strong, moderate, weak, faint, none), worked out from dates and direction only. It helps choose the kind of next step; it never overrules a "no" or a do-not-contact.

## Rules of thumb

- A "last real contact" is a two-way exchange, not a profile view or a like.
- Every relationship has exactly one next step with a date, or it is moved to Closed.
- No more than three Active relationships per assistant session; more than that and quality falls.
- Record only what you would be comfortable having that person read.

Have a spreadsheet of contacts? [Import and organise it locally](../procedures/contact-import.md) to get a ranked starting list without typing it all in.

## Fields the assistant may add

Priority (1 to 3), evidence (what you actually know), a draft (not sent) and a follow-up date. It must mark anything it assumed.
