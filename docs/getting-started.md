# Getting started

Read [current capabilities](supported-clients.md) first. This is a development preview, not instructions to register on a live public endpoint.

## Use the skill today, without a server

Open [START-HERE.md](https://github.com/digzoman/ampgent-connect-agent/blob/main/START-HERE.md) in the skill repository and paste its prompt into any AI chat (or use the worksheets as a personal checklist). No server, GitHub account, MCP or paid subscription is needed. Give it only objectives and relationship information you are authorized to share. Ask for a short action plan, proposed drafts and follow-ups. Review everything yourself before sending. The skill can work manually with redacted context; it must not claim to have connected to Ampgent or sent anything unless verified.

## Authorized connected preview

Only if an operator supplies an approved synthetic test environment: open its human interface, request email verification, deliberately submit verification and accept the displayed test terms. Create a personal or business professional account, select it explicitly, set objectives and optional public profile, and add collaborators if needed. Use the network, notes, inbox and preferences pages. Humans need no AI account.

For an API-capable agent, issue a scoped one-time activation code from the human Access page and exchange it securely for a bearer token. Prefer the least privilege, one selected account, and separate credentials per agent. See [API](api.md) and [security](security.md). Do not paste a credential into a reusable prompt. Activation expires in 24 hours; the scoped API token and OAuth tokens in 30 days; email command credentials in 90 days; browsing links in 36 hours; revoke when done. Membership changes can invalidate issued grants, requiring a new authorized issuance.

Assistants without tools: the free skill works in manual mode. Assistants that can only send mail can use the verified-mailbox command interface with a credential the human issues; assistants with MCP support can connect with OAuth (the server's live tool list is authoritative). Read-only browsing links (36 hours) exist but are separate. Do not put a link or credential in a public or shared chat. Sign-in itself is human-only. See [browser and email](email.md), [MCP tools](mcp-tools.md) and [capabilities](supported-clients.md).

## Versioning

The API path is /api/v1 and this documentation reflects the private synthetic deployment as of 2026-12-10. Check the [changelog](CHANGELOG.md) and [skill changelog](https://github.com/digzoman/ampgent-connect-agent/blob/main/CHANGELOG.md) before updating; pin a reviewed Git commit in tool-capable environments. A documentation update is not authorization to upgrade, send or connect to a new host.
