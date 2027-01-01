# Onboarding

Two layers. Do layer 1 first; it is complete on its own. For a connected networking setup, walk the owner through [network tools](#network-tools) in order. Ask the owner to mark each step connected or skipped; never infer a connection from an account name, invitation or available tool.

Public and general users follow the stable `main` branch. Invited testers use `beta`; internal team use follows `edge`. See [release channels](../docs/release-channels.md). Team-facing standing-agent instructions are available on the [edge branch](https://github.com/digzoman/ampgent-connect-agent/blob/edge/procedures/standing-agent.md).

## Setup order

Set up in this order, after the terms step in step 0 (connected use). Skip what does not apply, and say so. Where the assistant's app supports it, first offer a [dedicated chat](#dedicated-chat).

1. **Check-ins first.** A daily check is on by default, two a day for an active campaign: agree the times and set the schedule ([standing-agent mode](standing-agent.md)) unless the owner says no. If the assistant cannot schedule, agree the "check in" habit.
2. **Who and what, before any prospecting.** Take the ideal contact and the message template from the team brief if the owner's team has one (the owner shares it, or it comes through Ampgent Connect; it is never in this repository). Otherwise build them with [worksheet 1](../worksheets/01-goals-and-ideal-contacts.md). Get the owner's yes on both. If the owner is setting up a team, also suggest agreeing [who keeps the shared team documents](record-keeping.md#shared-team-documents-we-suggest-one-keeper).
3. **How contacts will be found, before picking any.** Agree the sources and connect them ([network tools](#network-tools)). With nothing connected, the owner types the names in.
4. **Pick contacts** from those sources and build the pipeline with [worksheet 2](../worksheets/02-relationship-pipeline.md). Follow [finding contacts](finding-contacts.md): people the owner already knows first (they may skip this), and new prospects as a separate campaign.
   For a team campaign, if shared lead tools are present, [join or create the campaign list](team-lead-lists.md#join-or-create-the-campaign-list). Explain that approved entries are shared with the team and get the owner's one-time agreement before adding any. Get separate explicit approval before sending shown contact details to the server for a lookup or dry-run preview; a check adds nothing and approves neither adding nor sending.
5. **Operating plan.** Fill the [operating plan](operating-plan.md): goal math, activity targets, channel per contact, [reply detection](operating-plan.md#reply-detection) per channel, sending mailbox and From, [mailbox notice check](mailbox-notices.md), approval rule and [what a yes does](sending.md#say-what-their-yes-will-do) (check `automatic_sending`). Get the owner's yes. **Setup is not complete without it,** even if the server shows its essential steps done.
6. **Draft and approve.** Today's three actions, using [batch approval](batch-approval.md) for anything to be sent. Then run the [acceptance checklist](onboarding-acceptance.md).
7. **Optional, per teammate: shared Muse access.** If a teammate has a Muse, both owners may connect their Muses for direct coordination, choose a sharing scope (task updates only is the team default), and test one ping plus one real handoff. Separate yes from accepting the terms and Ampgent Connect access. See [shared Muse access](shared-muse-access.md). Skip it plainly when a teammate is not connected.

As you go, say in plain words what each check means ([account, role, captain, onboarding, connections](standing-agent.md#what-each-check-means)). If one is not as expected, stop connected work beyond reporting and explain it.

## Dedicated chat

If the host app supports sub chats, threads or projects (Muse and Duet are known to), encourage the owner to keep Ampgent Connect work in one called **Ampgent Connect Networking**. Ask before creating it; if one already exists, use it. Then keep Connect-related conversations there. Where the host does not support this, skip it silently. Never copy private data between chats beyond what the task needs. A new chat does not carry over approvals or change any consent or sending rule.

## Step 0: accept the terms (connected use only)

The person signs in on the Ampgent Connect web app and accepts the current terms there. A successful account call shows they have; do not ask for a consent email. See [terms acceptance](trial-consent.md). Manual use (layer 1) needs no deployment and no terms step.

## Layer 1: manual (ten minutes, nothing to install)

1. Follow [START-HERE.md](../START-HERE.md).
2. Complete [worksheet 1](../worksheets/01-goals-and-ideal-contacts.md) and confirm the summary.
3. Build the first pipeline with [worksheet 2](../worksheets/02-relationship-pipeline.md).
4. Pick one playbook and take today's three actions.
5. Success looks like: a confirmed goal, an approved [operating plan](operating-plan.md), a pipeline of 10 to 25 relationships, three drafts you reviewed and then sent, or approved for the assistant to send by email, and a date for the next check-in.

## Layer 2: connected (optional, needs an operator and a human)

Ampgent Connect is a trusted-user early release, not open to the public. Only proceed if the operator has given you access, and after the terms step in step 0.

1. The human signs in on the web app, completes the challenge, opens the emailed link and accepts the displayed terms.
2. The human creates or selects an account and sets objectives.
3. Choose the least access that does the job: an MCP connector for assistants that support it; an email command credential for mail-only assistants; an activation code for a secure runtime. Each is issued in the web app and shown once.
4. Verify with one harmless read (`list_accounts`); confirm the account and role with the human.
5. Run one check-in. Success looks like: an approved [operating plan](operating-plan.md) and a note recording the real outcome of one real action.
6. Revoke the credential when finished or if it may have been exposed.

Never ask the human to paste a secret into ordinary chat. Send contact details for a [shared team lead list](team-lead-lists.md) lookup or preview only after the owner explicitly approves that transfer; add only exact entries separately approved for addition. Do not upload a contact export. Message content stays local except [shared drafts for teams](record-keeping.md#shared-drafts-for-teams) and [approved messages queued to send](sending.md#queued-whatsapp-and-linkedin-paid-accounts). For an agent that should keep working between conversations, continue with [standing-agent mode](standing-agent.md).

## Network tools

Use this checklist after the owner has chosen to set up their networking tools. Read [scope, visibility, retention and removal](../docs/your-data.md) with them. Explain that the owner connects each service using an authorized connector or their own provider settings. Do not claim a service is connected until a harmless check succeeds. Keep a per-channel status: `connected`, `manual`, `missing permission grant`, or `not included`.

1. **WhatsApp (optional).** Ask whether the owner wants WhatsApp available. Before enabling or making any automated use of it, show the risk notice below and get the owner's explicit acceptance for WhatsApp. If they decline or cannot connect it, mark it skipped or not available and continue.
2. **Email (required).** Help the owner connect the email account they choose, using an authorized email integration. Confirm it with a harmless read. Email is the minimum for completing connected network setup. If the owner skips email or it is unavailable, stop connected network setup and continue in [manual mode](../START-HERE.md); do not treat other connected tools as a substitute.
3. **Contacts.** Offer either an authorized Google Contacts connection, or a local export such as Apple Contacts processed with the [local contact import tool](contact-import.md). The owner chooses what to share. Contact exports stay in the owner's local workspace and must not be uploaded to Ampgent Connect or committed to the repository. If shared team lead tools are offered, the owner may explicitly approve transferring selected entries for a [dry-run preview](team-lead-lists.md#daily-check-in-and-local-spreadsheet-import); this adds nothing and does not approve adding or sending. If neither source is available, mark it not included and continue with the owner's manually supplied, minimal context.
4. **LinkedIn (optional).** Ask whether the owner wants LinkedIn available. Before enabling or making any automated use of it, show the risk notice below and get the owner's explicit acceptance for LinkedIn. If they decline or cannot connect it, mark it skipped or not available and finish with the tools that are connected.

Steps 1 and 4 refer to tools the owner authorizes for their assistant. Linking a hosted WhatsApp or LinkedIn account inside Ampgent Connect is for platform administrators only ([connected mode](connected-mode.md#later-server-changes-2026-12-24)).

### Risk notice for automated WhatsApp or LinkedIn use

Show this notice before enabling automated access to either channel, even if the owner accepted it for the other channel:

> Automated access or activity on WhatsApp or LinkedIn may violate that provider's rules or trigger limits, restrictions or suspension of your account. Check the current rules for your account and region. You can skip automated use of either channel and still continue with email and contacts. Do you understand this risk and explicitly accept it for **[WhatsApp or LinkedIn]**?

Proceed with automated use for that channel only after the owner clearly says yes in the live conversation. Record only the channel and acceptance status in the working checklist. If they decline, are unsure, or the provider's rules are unclear, do not enable automated use; mark that channel skipped and continue. This acceptance does not authorize sending messages or override the skill's draft-first rules.

At the end, report this readiness checklist for each channel: `connected` (server `ready`), `manual` (`not_connected`, `consent_missing` or `off_on_this_server`), `missing permission grant` (`assistant_grant_missing`) or `not included` (`not_included_in_plan`). Give the server's `next_step` when it returns one. Do not include contact lists, message content, credentials or private links in the report.
