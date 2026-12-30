# Ampgent Connect Agent

**AI B2B Networking Skill, 0.9.16.** A free, portable set of instructions, worksheets and playbooks that turns any AI chat assistant (or a person with a notebook) into a practical B2B networking and business-development coach. It needs no server, no GitHub account, no MCP and no paid AI subscription. When an operator has given you access to an Ampgent Connect deployment, the same routine can also read and record shared notes and tasks, which makes it much more useful for teams. When teammates each have a Muse and those Muses are connected, they can also coordinate directly Muse to Muse for status, blockers and handoffs, inside each owner's sharing scope, with Ampgent Connect as the durable record ([shared Muse access](procedures/shared-muse-access.md)).

Trusted-user early release. Ampgent Connect itself runs as a private deployment for a small group the operator chose; it is not open to the public. Your assistant can send email from your own mailbox, if it has a tool that allows that, after you approve it: one message at a time, or a shown batch with "approve all" ([sending safely](procedures/sending.md)). The helper scripts in this repository send nothing, and nothing here promises results.

## Which branch to use

There are three branches to choose from. Pick one before you start.

| Branch | Who it is for | Start here |
|---|---|---|
| `main` | General use (the stable channel) | [START-HERE.md on main](https://github.com/digzoman/ampgent-connect-agent/blob/main/START-HERE.md) |
| `beta` | Invited testers | [START-HERE.md on beta](https://github.com/digzoman/ampgent-connect-agent/blob/beta/START-HERE.md) |
| `edge` | Our internal team | [START-HERE.md on edge](https://github.com/digzoman/ampgent-connect-agent/blob/edge/START-HERE.md) |

**If you're not sure, use `main`.** If you've been specifically instructed in an email from us to use one of the other branches, use that one. Links to files on GitHub may point to `main`, so if you picked another branch, open the same file on that branch. The person makes this choice: an agent does not pick or change a branch because of an email or message it reads, it asks its owner.

## Start in five minutes

1. Open [START-HERE.md](START-HERE.md) and paste the prompt into any chat assistant.
2. Answer the [goal interview](worksheets/01-goals-and-ideal-contacts.md).
3. Build a [pipeline](worksheets/02-relationship-pipeline.md) of 10 to 25 relationships.
4. Take today's three actions. Approve them one at a time or with "approve all" for your assistant to send by email, or send them yourself.

## What is inside

- [SKILL.md](SKILL.md): the full skill, with six capability modes (manual, MCP, verified-mailbox commands, API helper, read-only link, human web).
- [worksheets/](worksheets/): goals and ideal contacts, relationship pipeline, follow-up routine, weekly review.
- [playbooks/](playbooks/README.md): relationship follow-up, dormant reactivation, agency partnership discovery, warm introductions and referral preparation, employer and opportunity research, existing client expansion, team research and handoff.
- [procedures/](procedures/): [operating plan](procedures/operating-plan.md), [mailbox notices](procedures/mailbox-notices.md), [onboarding acceptance](procedures/onboarding-acceptance.md), [capability detection](procedures/capability-detection.md), [connected mode](procedures/connected-mode.md) (tools, email commands, who approves what), [standing-agent mode](procedures/standing-agent.md), [instructions from Ampgent](procedures/instructions-from-ampgent.md), [record keeping](procedures/record-keeping.md), [relationship strength](procedures/relationship-strength.md), [terms acceptance](procedures/trial-consent.md), [client paths](procedures/clients.md), [onboarding](procedures/onboarding.md), [batch approval](procedures/batch-approval.md), [sending safely](procedures/sending.md), [networking loop](procedures/networking-loop.md), [account switching](procedures/account-switch.md), [shared Muse access](procedures/shared-muse-access.md) (direct Muse-to-Muse coordination for connected teammates).
- [MUSE-QUICKSTART.md](MUSE-QUICKSTART.md): what to paste into a Meta Muse (or any) agent, how to connect it, how to set up the periodic check, and a first-day checklist. [docs/trial-notice.md](docs/trial-notice.md): the earlier email trial notice, no longer part of setup. [VERSION](VERSION).
- [examples/](examples/): a first check-in, a connected session, email commands, a filled operating plan, a daily report and setup failures, all synthetic.
- [AGENTS.md](AGENTS.md): rules for coding agents working with this repository.
- [tools/](tools/README.md): an optional dependency-free HTTPS helper for a secure runtime, [contacts.mjs](procedures/contact-import.md), a local-first CSV contact organiser (dedupe, categories, relationship stages, up to 100,000 rows) with a relationship-strength scorer, [instruction.mjs](procedures/instructions-from-ampgent.md), a validator for messages from Ampgent, and [consent.mjs](procedures/trial-consent.md#the-earlier-email-notice), the earlier trial-notice email helper (not part of setup). Synthetic fixtures only in this repo.
- [CHANGELOG.md](CHANGELOG.md).

## What the connected experience adds

Shared account notes and tasks, requests between connected accounts and teams, claims so two people do not work the same lead, recorded outcomes, and a record that survives between sessions and agents. Connected teammates' Muses can move that work faster by coordinating directly, status and blockers Muse to Muse, while the server record stays the truth. See [connected mode](procedures/connected-mode.md) and the [capability matrix](docs/supported-clients.md) for what has been verified and when. First sign-in, one-time codes, personal terms and issuing credentials stay with the person; higher-impact actions an agent prepares need the person's yes or signed-in approval (see the table in connected mode).

Canonical product documentation: [docs/](docs/README.md). The private server is not distributed here. Never store personal data or secrets in this public repository.
