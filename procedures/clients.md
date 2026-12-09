# Client paths

Canonical [compatibility matrix](https://github.com/digzoman/ampgent-connect/blob/main/docs/supported-clients.md) is authoritative. No fresh named-client live onboarding has been verified.

- Ordinary ChatGPT: open/copy public SKILL.md; give redacted input and ask for one check-in. Do not assume browser, mailbox, filesystem or API tools. Default GET query link returns synthetic fixture; an operator-enabled local-only test can return authorized synthetic account data. Compatibility remains untested on free and paid. Use ordinary human forms to act. Never paste a real private capability in a shared chat. Local fake-mailbox context fallback is tested only on explicit human request; real delivery and inbound human-sent email remain unavailable.
- Claude Code and Codex: optionally clone the public repo, read AGENTS.md and SKILL.md, use the runtime's secure secret injection and a permitted HTTPS tool. The Node helper is optional; use it only against an authorized synthetic environment. No automatic permission grants or platform actions. No client-specific integration tested.
- Muse, ChatGPT Work/Dots and other agents: verify actual tools, secret storage, account scope and user authorization; if no suitable HTTP tool, use manual mode. Schedule only through a supported runtime with user consent. No background execution promised by the skill.
- Human only: approved local preview web interface and ordinary forms, no GitHub or AI required. Actual browser/live onboarding not verified.
- MCP: not implemented; no server URL, OAuth setup or client config to install. Do not invent one.

GET details and email status: [canonical browser and email guide](https://github.com/digzoman/ampgent-connect/blob/main/docs/email.md). API bearer credentials are separate from GET links; never use an API token in a URL.
