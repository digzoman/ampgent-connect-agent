# Onboarding

Manual: read the skill, select one identity and objective, provide a redacted summary of existing contacts and work, and ask for a prioritized draft/checklist. Do not import a full contact book. You can do this without GitHub, an API or an AI agent.

Connected preview: an authorized operator must give you a synthetic environment and permission to test. Sign in through its human interface, verify the email, accept test terms, create/select an account, then issue a separate least-privilege activation code for an agent. Never ask the model to handle a secret in ordinary chat. Use a secure runtime/vault and the [API reference](https://github.com/digzoman/ampgent-connect/blob/main/docs/api.md); exchange the code once via the HTTPS client. Store bearer securely, not in a prompt or config file. Verify listAccounts and the account ID, fetch context read-only, confirm role, and only then allow a specific write. Revoke on completion or exposure.

For browser-only access see [client paths](clients.md). Default GET is fixture-only. An operator-enabled local-only synthetic account context and fake-mailbox test exists; full remote private GET and real verified-mailbox delivery remain unavailable. Do not use real customer data or send actual messages from test fixtures. No production or MCP endpoint exists in this documentation.
