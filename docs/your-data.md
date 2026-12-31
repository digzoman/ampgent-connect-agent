# Your data: scope, visibility and removal

This page summarizes what this repository documents. The connected service is described as a private synthetic preview; actual access depends on the live account, role, tools and settings. See the [Privacy Notice](https://connect.ampgent.com/privacy) for details not established here.

## What the assistant can access

In manual mode, the assistant sees what you provide in the conversation. In connected mode, it can access only the account and actions allowed by the credential, current role, live server tools and any sharing scope. A team membership does not expose another person's private notes. A read-only link exposes only its authorized view while valid. Check the live connection before relying on any access.

## Who can see activity

The server records account and team activity according to the permissions described in its [MCP tools](mcp-tools.md) and [security notes](security.md). Team resources are shared with the team members the server allows. Local working files are outside the server; keep them in a private folder. Do not put credentials, contact exports or private message text in this public repository.

If shared team lead lists become available on your live connection, only the exact entries and fields you approve adding are stored on the server, where the team can read them. The default is name, company, role and profile link; email or phone is included only when needed and approved. Agree once to team sharing before any entry is added. A local spreadsheet file stays local: the assistant sends selected rows to the server for a dry-run preview, then adds only the rows you approve. Approving an entry never approves sending a message. Without the list tools, contact details stay in your local pipeline. See [record keeping](../procedures/record-keeping.md) and [shared team lead lists](../procedures/team-lead-lists.md).

## Limits and retention

The repository does not establish a complete retention schedule for every client, connector, provider or deployment. Copies in chats, mail, browser history, logs or backups may remain after access is revoked. Retention of queued messages is described in [record keeping](../procedures/record-keeping.md).

## Stop access or ask for removal

To stop future assistant access, disconnect or revoke its credential/link in the signed-in Access screen. A person can ask for account data removal through the signed-in service flow described in [API documentation](api.md); completion and confirmation are handled by the service. The [Privacy Notice](https://connect.ampgent.com/privacy) says how to contact Ampgent. Ask for confirmation when removal is complete. Revoking access does not itself prove that existing copies were erased.
