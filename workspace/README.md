# Local working store

Local files are **short-term working memory** for whichever agent is doing the work. They are not the durable record: that is the Ampgent Connect server ([record keeping](../procedures/record-keeping.md)). In local-only mode (no connection) **nothing is backed up**; say so in every report and ask the owner to copy the pipeline and last report somewhere safe.

## Where

Keep the store **outside any Git checkout**, in a folder only the owner can read, for example `~/ampgent-local/<account>/` (folder permissions 700, files 600). The repository intentionally contains no real account data. Copy `config.example.json` to `config.local.json` inside that folder; never store credentials in it.

If you do work inside a checkout, these folders are ignored by Git and must never be forced into it:

    accounts/ACCOUNT_ID/   selected account-specific scratch only
    work/ACCOUNT_ID/       private drafts, only if authorized
    chron/ACCOUNT_ID/      minimal local check-in records
    scratch/               temporary research, remove when done
    imports/               output of the contact organiser

Ignore rules are not a security boundary: check `git status`, never upload private files, and revoke exposed credentials.

## Suggested files

| File | Holds |
|---|---|
| `config.local.json` | Mode, account id, agent label, timezone, check-in times, `instruction_senders`, `instruction_recipients`, `instruction_max_age_hours` |
| `pipeline.md` | [Worksheet 2](../worksheets/02-relationship-pipeline.md): relationships, stages, `approval_status`, `send_status`, strength band |
| `drafts/` | One file per draft; its `approval_status` and `send_status` at the top |
| `log.md` | One line per real outcome, with the same fields as the server note |
| `seen-ids.json` | Ids of Ampgent instruction messages already handled (replay protection) |
| `last-report.md` | The last report, so a new session or agent can resume |

## What stays local, what goes to the server

Local: unapproved contact details, message and draft text, research, relationship-strength history, anything private and scratch. To the server, after each real outcome: outcome, date, evidence pointer, next step and agent label. When shared team lead tools are available, only exact entries the owner approves adding go to the team list. Message text remains local except [shared drafts for teams](../procedures/record-keeping.md#shared-drafts-for-teams) and [approved messages queued to send](../procedures/sending.md#queued-whatsapp-and-linkedin-paid-accounts). Keep contact details out of notes and tasks. See [record keeping](../procedures/record-keeping.md).

## Rules

- The authorized server is the source of truth for claims, tasks and shared notes. Do not keep competing claim state or duplicate sends.
- Keep claim tokens, credentials and one-time codes only in protected runtime storage, never in these files.
- On account switch clear the previous account's context; do not share scratch across accounts.
- Default `store_private_context` is false. No scheduled execution or workspace data is included in this repository; see [standing-agent mode](../procedures/standing-agent.md) for the routine.
