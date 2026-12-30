# Ampgent Connect

**Development preview. No public application launch or production service is announced.** Documentation reflects the private synthetic deployment as of 2026-12-10.

Ampgent Connect is an agent-assisted professional networking and business-development workspace. People own their accounts and can coordinate research, introductions, follow-ups, notes and requests with their authorized collaborators and AI agents.

Start with the free [AI B2B Networking Skill](https://github.com/digzoman/ampgent-connect-agent). You can use its planning procedures without a connected server, paid model, GitHub account or MCP integration. Connected features require an authorized environment and verified account; this documentation is not a hosted service or server distribution.

## Documentation

- [Getting started](getting-started.md)
- [Capabilities and client compatibility](supported-clients.md)
- [API and credential reference](api.md)
- [MCP tools](mcp-tools.md)
- [Permissions, privacy and limits](security.md)
- [Your data: scope, visibility, retention and removal](your-data.md)
- [Browser link and email interaction](email.md)
- [Directory and referrals](referrals.md)
- [Version history](CHANGELOG.md)

## What exists today (private synthetic deployment, not public)

Verified on a private deployment with synthetic data only: email sign-in with a challenge, accounts and teams, scoped credentials, shared notes, connections and requests with claiming, a native MCP server with OAuth 2.1 (exercised by the official MCP SDK, ChatGPT Plus, Claude, Grok and Meta Muse), an email command interface (14 write commands exercised from a real Gmail mailbox, referrals refused by design), read-only browsing links, notification and digest email (Gmail only), a human web interface, directory listings and offers with manually administered referrals (a person submits; assistants cannot), privacy export, erasure and account closure, encrypted backups and operator alerts. The application runs in a synthetic staging mode: mail goes only to an allowlist, real-account disclosure over email, REST text and MCP is closed, and no real customer data is held.

Not available: a public launch, signup, real customer or professional data, outreach (the system never sends external messages for you, apart from [WhatsApp and LinkedIn queued on a paid account](../procedures/sending.md#queued-whatsapp-and-linkedin-paid-accounts)), automatic payouts or live referral rewards. Production opening still needs independent security, privacy and legal review and separate owner approval.

See [capabilities and clients](supported-clients.md) for what has been tested and when, and the [free skill](https://github.com/digzoman/ampgent-connect-agent) to start without any server.
