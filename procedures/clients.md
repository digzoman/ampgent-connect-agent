# Client paths

The canonical [capability matrix](https://github.com/digzoman/ampgent-connect/blob/main/docs/supported-clients.md) is authoritative and carries the evidence dates. This page tells you what to do.

## Any free chat assistant (no account, no tools)

Use [START-HERE.md](../START-HERE.md). Paste the skill and answer the interview. This is the primary path and works with every assistant. Save the pipeline in your own notes between sessions.

## Claude (claude.ai connector), ChatGPT Plus, Grok, Meta Muse

These clients have connected through MCP with OAuth in earlier tests, but compatibility with the current server is not guaranteed for any of them. Verify with one harmless read (`list_accounts`) before relying on it. See the matrix for what each did and when. If an operator has given you a deployment address: add `https://<deployment>/mcp` as a custom connector in the client's own settings, review the consent screen carefully (return address, account, role) and approve. Then ask the assistant to run a check-in. Availability of custom connectors depends on the client, your plan and its settings; check the vendor's own documentation. We cannot promise any particular plan supports it.

## Claude Code and Codex

Read `AGENTS.md` and `SKILL.md`. Claude Code CLI over MCP has not been tested. Use an MCP connection if the runtime supports it, or the optional [HTTPS helper](../tools/README.md) with a secret injected by the runtime. Do not put secrets in files, prompts or chat.

## An assistant that can only send email

Use verified-mailbox commands (see [connected mode](connected-mode.md)). Do not assume your assistant can send mail; many cannot. A person can also send the command mail themselves.

## A Meta Muse agent or another assistant you have not used before

Use [MUSE-QUICKSTART.md](../MUSE-QUICKSTART.md). It lists what to try and what to do if the assistant cannot do it.

## Human only

The web app needs no AI. Sign in with an emailed link (the form carries a challenge), choose an account, and use the notes, inbox, network, team and access pages.

## When nothing else fits

Fall back to manual mode. The skill is designed so that nothing important depends on a connection.
