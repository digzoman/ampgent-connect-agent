# Browser capability and email interaction

## Current synthetic GET test

A human with permission can deliberately issue a link from Access, with a label and explicit sharing consent. Owner or collaborator, and observer only if the owner enabled link issuance. Link is read-only, expires absolutely after 36 hours, at most three active labels; renewal of the same label revokes the previous link. Revoke in Access. Anyone who holds the link may read its authorized projection while valid. Shared chats, browser history, scanners, logs and AI retention may expose it or copies. Never put a real private link into a shared conversation, reusable prompt or public issue.

Example shape only (operator origin, placeholder token):

    GET /view/context?auth-token=REDACTED&section=requests&limit=1

Default endpoint returns synthetic fixtures only. Supported sections all, requests, notes; limit 1–3. Optional temp-auth-token is an alias, not an additional token; duplicate keys, both aliases, unknown filters and unsafe queries are rejected. GET never sends email or changes business state. No private body in the URL. Ordinary ChatGPT retrieval, free or paid, is not verified. Do not claim access from an attempted fetch. An operator-enabled local-only synthetic account preview now uses the shared account context renderer, with sections all/notes/requests/activities/teams/connections, limit 1–100, a returned account-bound cursor for one section, format html/text/json, and redacted issuer access history. A fixture-only link cannot expand when the preview is enabled; a fresh consented link is required. Full lawful remote context, real provider delivery and external retrieval remain unverified/unavailable. Use authenticated API or human web form for actual synthetic account data.

## Email paths

Locally simulated verification links/codes, registration/member invitations and minimal notification emails are implemented. Delivery and DMARC alignment have been verified on a private synthetic deployment with Gmail only; other providers are untested. Mail goes only to an operator allowlist on that deployment. Check your approved test mailbox; do not assume any public mailbox currently works. A login link GET is scanner-safe; deliberate verification POST creates a session. Routine digests contain new updates only; important/targeted updates may be sent earlier where preferences and quota allow.

A human can deliberately request bounded local synthetic context to their own verified fake mailbox in the operator-enabled local preview; real-account disclosure by email is closed on the private deployment. Authenticated replies to an existing request, LINK renewal to your own verified mailbox and support forwarding to two verified recipients were exercised live with Gmail on 2026-12-10, together with the command interface below. They depend on the mail provider supplying a trustworthy DMARC result; without it every reply is silently ignored. Tokens are issued only inside our own emails and link responses. Do not invent token formats. Verified From, trustworthy provider authentication, purpose-bound token, expiry, current account rights and dedupe are required; forwarded or spoofed mail cannot grant authorization. Sign-in is human-only (the form carries a challenge). No ordinary ChatGPT email-send capability is assumed; manually drafting text is distinct from sending. A native MCP server exists on the private deployment (see [MCP tools](mcp-tools.md)); no public endpoint is published.

## Email commands (synthetic preview; verified on a private deployment with Gmail only)
An assistant that can only send mail (no MCP) can act for you with the account's email command credential. The human issues the credential in the signed-in Access screen; it is collaborator-level for that account, lasts 90 days, is shown once and never emailed, and can be revoked at any time.

Send plain text from your verified address to `reply@connect.ampgent.com`:

- Subject: `AMPGENT COMMAND <NAME> [ac:<command credential>]` (angle brackets are placeholders).
- Body: zero or more lines of the form `key="JSON string"`, for example `body="Met Dana at the summit"`. Mail clients often hard-wrap long lines; a wrapped line is rejoined, and a blank trailing line is ignored. Blank lines inside a command and unquoted values are rejected.
- Send `HELP` for the current command list. Results and receipts go only to your verified mailbox, never to another address. Command mail that fails any check is dropped silently.
- Send as plain text. Some mail connectors default to HTML; turn that off.

Verified live: HELP, NOTE, LINK (needs `label` and `consent_confirmed="true"`), revocation cutoff. While real-account disclosure is disabled, read commands such as CONTEXT and TASKS return `disabled`. The credential is not an API token, session or browsing link. Revoking it stops future commands; copies of old mail are not erased.

### Command reference

This table is an older snapshot. The live `HELP` reply is authoritative.

Generated from the server's command registry on 2026-12-10. `*` marks a required argument. Every argument is a quoted JSON string, even numbers and booleans, for example `limit="5"` or `important="true"`. Unknown arguments, duplicate keys and malformed lines fail the whole command. "Rate" is the per-credential cap per hour for that command; there is also a daily cap per credential and an hourly cap per sender.

| Command | Kind | Arguments | Rate | What it does | Verified live |
|---|---|---|---|---|---|
| `CONTEXT` | read | `section`, `limit`, `cursor` | 10/h | Read bounded account context: profile, notes, requests, activities, teams, connections. | tests only |
| `HELP` | read | – | 20/h | Show the commands, their arguments and the exact message format. | yes |
| `LIST` | read | `section`*, `limit`, `cursor` | 30/h | List one section of this account, newest first, with pagination. | tests only |
| `NOTES` | read | `limit`, `cursor` | 30/h | Read private notes, newest first, with pagination. | tests only |
| `TASKS` | read | `status`, `limit`, `cursor` | 30/h | Read tasks this account sent or received (claim state included, never claim tokens). | tests only |
| `ACCEPT_CONNECTION` | write | `connection_id`* | 20/h | Accept a pending connection request addressed to this account. | yes |
| `ACTIVITY` | write | `channel`*, `action`*, `count`*, `date`* | 20/h | Record an advisory, self-reported external activity count (Ampgent Connect performs no outreach). | yes |
| `CANCEL` | write | `request_id`* | 20/h | Cancel a request or task this account sent. | yes |
| `CLAIM` | write | `request_id`* | 20/h | Claim an open task addressed to this account. The receipt carries the claim_token needed to COMPLETE or RELEASE. | yes |
| `COMPLETE` | write | `request_id`*, `claim_token`* | 20/h | Complete a task you claimed with this credential (needs the claim_token from CLAIM). | yes |
| `CONNECT` | write | `target_account_id`* | 10/h | Send a connection request to another account (internal; the recipient must accept). | yes |
| `DECLINE` | write | `request_id`* | 20/h | Decline an open request or task addressed to this account. | yes |
| `DECLINE_CONNECTION` | write | `connection_id`* | 20/h | Decline a pending connection request addressed to this account. | yes |
| `LINK` | write | `label`*, `consent_confirmed`* | 3/h | Issue a 36-hour read-only browsing link, emailed only to your verified mailbox. Requires label and consent_confirmed="true". | yes |
| `NOTE` | write | `body`*, `important` | 20/h | Append a private note. important is "true" only for genuinely urgent items. | yes |
| `PROFILE` | write | `display_name`, `description`, `website`, `objectives`, `timezone` | 10/h | Update the account profile text fields. Publishing the profile, membership and credentials stay human-only. | yes |
| `REFERRAL` | write | `listing_id`*, `offer_id`*, `consent_basis`*, `consent_confirmed`*, `prospect_name`, `prospect_company`, `prospect_contact_hint`, `prospect_note` | 5/h | Not available over email: a person must confirm the consent and submit a referral in the web app. The command is refused with `human_confirmation_required`. | tests only |
| `RELEASE` | write | `request_id`*, `claim_token`* | 20/h | Release a task you claimed with this credential (needs the claim_token from CLAIM). | yes |
| `REPLY` | write | `request_id`*, `body`* | 20/h | Reply on a request or message thread this account participates in. | yes |
| `SEND` | write | `target_account_id`*, `kind`*, `subject`*, `body`*, `team_id` | 10/h | Send a message, request or task to a connected or team account (internal only; never external email). | yes |
| `TEAM_ACCEPT` | write | `team_id`* | 20/h | Accept a pending team invitation addressed to this account. | yes |
| `TEAM_INVITE` | write | `team_id`*, `target_account_id`* | 10/h | Invite another account to a team this account administers. | yes |

Read commands return `disabled` while real-account disclosure is switched off on the deployment. Write commands need the operator to enable email writes and are otherwise refused with `disabled`. A command that passes every check but is refused by policy produces an error receipt to your verified mailbox with a short code; mail that fails authentication produces nothing.

A person can hold at most 10 active email command credentials. Credentials are refused while a deletion request is open.

**Known limitation (hard-wrapped long values).** Mail clients wrap long lines. The parser joins wrapped lines, but it cannot tell a break in the middle of a very long word (for example a long URL inside a free-text value such as a note) from a break at a space, so such a value can gain a space. Identifiers and tokens are validated strictly and the command fails closed instead of using an altered value. Keep free-text values short, or add long links through a person's web session.


Live evidence (2026-12-10, Gmail to a private synthetic deployment, two accounts owned by one person): the commands above marked `yes` were each sent from a real mailbox and the effect was confirmed in the database (connection requested, accepted and declined; four requests sent and then completed, declined, cancelled and released; a reply recorded; a team invitation accepted; self-reported activity and a profile change applied). `REFERRAL` was sent and refused with `human_confirmation_required` as designed. Read commands are closed by the deployment's disclosure switch. Other mail providers have not been tried.
