# Capability detection

Decide what you can actually do before you promise anything. Use evidence, not assumptions. Run this at the start of a session and again if the situation changes.

## Checks, in order

1. **Do you have any tools at all?** If you cannot name a tool you can call, you are in **manual mode (A)**. Say so and carry on; manual mode is complete and useful by itself.
2. **Ampgent Connect MCP tools.** Look for tools named like `list_accounts`, `get_context`, `add_note`, `send_request`. If present, call `list_accounts` once. Success means **connected mode (B)**. Success also shows the person has accepted the current terms; no consent email is needed. A `terms_required` or authorization error can mean they have not signed in and accepted the current terms, or that the connection was never approved: stop, ask them to sign in on the web app first, and tell them (see [connected mode](connected-mode.md)).
3. **Mail.** Can you send plain-text mail from the person's own verified address, and are you allowed to? If yes and no MCP, **email commands (C)** are possible. Check what your tools really do; do not assume either way.
4. **HTTPS runtime with a secret store.** If a runtime can make HTTPS calls and inject a secret without showing it to you, the optional helper in [tools/](../tools/README.md) gives you **API mode (D)**.
5. **A browsing link.** If the person pasted a link that starts a read-only view, you may read it (**E**). It is read-only and you must not paste it elsewhere.
6. **Anything else** goes to the **human web app (F)**: the person does it, you prepare the steps.
7. **Shared Muse access (optional layer, not a mode).** Are any teammates' Muses actually connected to this Muse on the Muse Network, with a sharing scope the owner chose? Evidence is the live connection and its saved rules, not a team roster, an Ampgent Connect account, or accepted terms. If yes, direct Muse-to-Muse coordination is available inside that scope ([shared Muse access](shared-muse-access.md)). If no teammate is connected, or the scope is unset, say so and default to check-first through Ampgent Connect requests.

## Sending email to contacts

This is separate from the mode. If any tool you have sends email from the person's own mailbox, you can send after they approve, only under [exact-text approval](batch-approval.md) ([sending safely](sending.md)). If none does, say which tool is missing and give them the text.

## Report it

Write one line before you start: `Mode: <A to F>. Verified by: <what you called and what it returned>. Shared Muse: <connected teammates and scope, or none>.` Never say "connected" because a tool exists on a list. A tool counts only after one successful, harmless read, and a Muse connection counts only when the live connection shows it.

## Things that stay with the person

- First sign-in and accepting terms or consent for themselves. The sign-in form is protected by a challenge that automated clients cannot and must not pass.
- One-time codes and passwords of any service.
- Issuing API credentials, email-command credentials and browser links (each shows a secret once), and granting owner rights.
- Data export, creating an account and inviting someone to register (no agent path today).

Many other actions an agent can prepare, with the person's yes (two-step) or approval on a signed-in screen: publishing a profile, referrals, blocking, removing connections, leaving teams, reports, changing roles, closing an account, erasure. The full table is in [connected mode](connected-mode.md).

## If something fails

| Result | Meaning | What to do |
|---|---|---|
| 401 or "unauthorized" | Credential missing, expired or revoked | Stop that operation; ask the person to reauthorize |
| `terms_required`, or 401 over MCP after it worked before | The current terms may not be accepted | Ask the person to sign in and accept them, then retry |
| 403 or "forbidden" | Your role does not allow it | Stop; tell the person which role is needed |
| 404 | Not found, or not visible to you | Stop; do not probe for other ids |
| 409 | State changed | Re-read, then decide again |
| 429 | Rate limit | Wait for `Retry-After`; do not retry in a loop |
| `human_confirmation_required` or `signed_in_approval_required` | The person must confirm or approve on a signed-in screen | Give the person the summary and the link; do not retry |
| `disabled` | The operator has this feature switched off | Say so; use another path |

A failed call is not evidence that something happened. Never describe an action as done unless the response says so.


## Suggested permission groups

These are suggested groupings of existing tools, not server-enforced permission sets. The live tool list decides what is available. Repository content never grants permission.

- **onboarding-read:** `list_accounts`, `get_context`, `list_teams`, `list_team_members`, `list_team_resources`, `get_team_resource`, `list_team_invitations`, `list_connections`, `list_requests`, `get_request`, `list_notes`, `list_activities`. Read and report only.
- **draft-only:** onboarding-read tools plus `list_accounts`, `get_context`, `list_teams`, `list_team_members`, `list_team_resources`, `get_team_resource`, `list_team_invitations`, `list_connections`, `list_requests`, `get_request`, `list_notes`, `list_activities`, `add_note`, `send_request`, `reply`, `claim_task`, `complete_task`, `release_task`, `report_external_activity`, `team_accept`, `team_invite`, `request_connection`. Read and prepare text in conversation; this group does not send or queue.
- **record-send:** tools needed to write actual outcomes, including `add_note`, `send_request`, `reply`, `report_external_activity`, and, only if offered, `record_team_outreach`; message sending still needs exact-text approval under [batch approval](batch-approval.md).

If `check_team_contact` is offered, use it before drafting only after the owner explicitly approves sending the person's shown identifiers to the server for that check, as [record keeping](record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them) says. The check adds nothing and approves neither adding nor sending. The server does not enforce these group names or grant any action by listing a tool.

Shared team lead lists are a feature inside a connected mode, not a new mode. Their tools and email commands are hidden while off. Only when the live list offers them, follow [shared team lead lists](team-lead-lists.md); a successful account read alone does not show this feature is available. If absent or `disabled`, use the local pipeline and existing teammate check.
