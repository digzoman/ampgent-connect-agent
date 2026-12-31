# Shared team lead lists (when available)

Use this procedure only when the live Ampgent Connect tool list offers the team lead tools, or the live email `HELP` offers the matching commands. The server features have not been released or switched on yet. If the tools or commands are absent or return `disabled`, keep the [local pipeline](../worksheets/02-relationship-pipeline.md) and use the existing [teammate check](record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them). Do not claim a shared list exists. Confirm the current account and role before each operation; do not carry lead data across accounts.

## Join or create the campaign list

List the team's active lists with `list_team_lead_lists` (`TEAM_LEAD_LISTS`) and use the campaign list already agreed by the team. If none fits, a writer may create one with `create_team_lead_list` (`TEAM_LEAD_LIST_CREATE`) when the team has an active captain. An observer can read but cannot write. Agree with the owner **once** before adding entries: “The entries you approve adding to this campaign list, including any contact details in them, will be shared with members of this team. Do you agree?” Keep that agreement in the private operating plan. It does not approve any entry or message. Do not add entries until the owner has approved the exact entries for that batch. Default to name, company, role and profile link; add email or phone only when needed. Mark known exclusions `do_not_contact`; never contact them.

## Find, claim, then draft

Apply the [fit gate](finding-contacts.md) first: the person fits the campaign's ideal contact, has a credible reason to hear from the owner, and is not excluded. Before adding or drafting, look up the individual with `find_team_lead` (`TEAM_LEAD_FIND`) across team lists and run `check_team_contact` if offered, plus the [teammate check](record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them). A missing match or `cannot_tell` does not prove nobody contacted them. Hold possible matches for the owner; never merge them silently. If a teammate holds or has contacted the person, stop the new draft and tell the owner. For a new lead, show the exact entry and get the owner's approval before adding it. Then read its current row and `do_not_contact` state, and `claim_team_lead` (`TEAM_LEAD_CLAIM`) before drafting. Do the same read and claim for an existing lead. A claim conflict means re-read and stop that draft. Claims on untouched leads lapse after five days; renew before work. A claim is not permission to send.

Show **two separate approval questions** when proposing a numbered batch:

1. “Do you approve adding these exact numbered entries and fields to the shared team list?” Show what the team will see. A yes here authorizes only adding those entries.
2. “Do you approve sending these exact numbered messages to these recipients from these accounts?” Show each recipient, channel, subject where relevant, exact text and [what the yes will do](sending.md#say-what-their-yes-will-do). A yes here follows [exact-text approval](batch-approval.md) and authorizes only those sends or queues.

An “approve all” answer must clearly identify which question it answers; never treat approval to add entries as approval to send. Keep draft and approval status local. A scheduled run can prepare both batches but cannot supply the owner's agreement or approval.

## Send and record

Immediately before each send or queue, re-read the lead and check `do_not_contact` and replies on that channel using the agreed reply route. The server does **not** block sending to a do-not-contact person; the assistant must stop it. If a reply or opt-out arrived, stop the send and follow-ups, tell the owner, and record the reply or `opt_out` with `record_team_lead_activity` (`TEAM_LEAD_ACTIVITY`) when available. Never schedule another follow-up for either. After a confirmed actual send, record `sent` with its channel and follow-up date through that tool; never record a draft, approval, queue or uncertain delivery as sent. The list activity also updates the team's keyed contact record. For a contact outside a list, use `record_team_outreach` if offered. Do not put message text in lead activity.

## Daily check-in and local spreadsheet import

Triage replies first, then list follow-ups due, then new names. Read `get_team_lead_counts` (`TEAM_LEAD_COUNTS`) for the plan's time zone and report added names, first messages, follow-ups, replies, bookings, opt-outs and follow-ups due. Counts reflect recorded events; say when the tool or a channel's replies were unavailable. Read due rows with `get_team_lead_list` (`TEAM_LEAD_LIST`) and `due_by`, following every page.

For a spreadsheet the owner supplies, read and map columns **locally**. The server receives no file. Apply the fit gate and exclusions, then send at most 25 proposed rows at a time to `add_team_leads` (`TEAM_LEADS_ADD`) with `dry_run=true`. Show row numbers and the preview status (`new`, `already_listed`, `possible_match`, or do-not-contact), fields to be shared, and any warnings. A possible match waits for the person to decide; use `confirmed_new` only after they say it is a different person. Never silently merge. After the owner approves the exact rows, add only those rows, again in batches of at most 25, and inspect each result because state may have changed since the preview. If importing an actual earlier send, record a `sent` event with its real date; do not count it as today's send. Keep the spreadsheet and unapproved rows local.
