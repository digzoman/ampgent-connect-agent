# Changelog

## Unreleased

Documentation only (2026-12-10, reconciliation): README, getting-started, capability matrix, email, referrals and security pages now describe what is implemented and verified on the private synthetic deployment (MCP with OAuth, the 22-command email interface with 14 write commands exercised from Gmail, human-only referrals and sign-in challenge). Claude Code CLI over MCP remains untested. No public deployment, no real data, no external outreach.

Documentation only (2026-12-10, later): referrals can only be submitted by a signed-in person in the web app; the MCP `submit_referral` tool and the email `REFERRAL` command remain listed but are refused with `human_confirmation_required`. Also changed on the private deployment: connection block/remove, team leave and reports need a signed-in person; the consent screen shows the return address first and warns about unrecognised apps. Tested on synthetic data only.

Documentation only (2026-12-10): complete MCP tool reference (31 tools, `docs/mcp-tools.md`) and email command reference (22 commands) generated from the running server; behaviour after an independent security review of the private implementation (OAuth consent and replay handling, email authentication and Message-ID handling, rate limiting, deletion requests). Only HELP, NOTE and LINK of the email commands have been exercised from a real mailbox; the rest are covered by automated tests. No public endpoint, no real data.

Documentation only: MCP now 31 tools with OAuth, verified with ChatGPT Plus, Claude, Grok and Meta Muse on a private synthetic deployment; email command interface (HELP, NOTE, LINK) verified live with Gmail; Cloudflare user-agent note. No public endpoint, no real data.

Documentation only: MCP OAuth 2.1 (PKCE, dynamic registration, consent with role ceilings) exercised by the official MCP SDK and a ChatGPT Plus custom MCP server against a private synthetic deployment. No public endpoint, no real data.

## 0.1.0-preview.2 — 2026-12-09

Documentation update, not an application release. Locally tested on synthetic data: referrals and directory with manual administration, authenticated inbound reply and support-forwarding logic (not enabled, provider authentication unverified), privacy export and deletion request, minimal MCP adapter, and Chromium checks of the human screens. No live service, real data, client interoperability or external delivery is claimed.

## 0.1.0-preview.1 — 2026-12-09

Initial public documentation snapshot. Synthetic local identity, scoped API, collaboration, request claiming, notifications and partial human forms described. Browser GET is fixture-only; live compatibility and provider delivery are unverified. Full GET context, inbound email, verified-mailbox context, business offers/referrals, commercial administration and native MCP are planned. No public application launch. This is a documentation version, not a server release tag.


## Integration evidence update (2026-12-09)

Documentation correction, not an application release. Opt-in local synthetic account-context GET, access history and human-requested fake-mailbox fallback tested. Default fixture behavior retained; remote disclosure, real email and named AI-client/browser acceptance remain unavailable or unverified. Commercial and inbound services and MCP remain unimplemented. No new public service.
