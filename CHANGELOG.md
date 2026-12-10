# Changelog

## 0.2.0-preview.3 — 2026-12-10

Outcome-based playbooks: every playbook now states its outcome, real-count measures, stop or pause rules and a minimum sample before reading the numbers; new [worksheet 5](worksheets/05-playbook-run-log.md) run log. Instructions only.

## 0.2.0-preview.2 — 2026-12-10

Adds [tools/contacts.mjs](procedures/contact-import.md): a dependency-free, network-free, local-first CSV organiser (bounded parsing, formula-injection neutralisation, deterministic duplicate merging with a separate "check by hand" list, rule-based categories, relationship stages, minimal pipeline output). Synthetic fixtures and 11 tests. Contacts are not Ampgent Connect accounts and nothing is uploaded or stored. No change to the HTTPS helper.

## 0.2.0-preview.1 — 2026-12-10

Documentation and instructions only; the HTTPS helper is unchanged. Substantial rewrite of the free AI B2B Networking Skill:

- New [START-HERE.md](START-HERE.md): a five-minute path for any chat assistant, with no server, MCP, GitHub access or paid AI subscription.
- Rewritten [SKILL.md](SKILL.md): ground rules, six capability modes (manual, MCP with OAuth, verified-mailbox commands, API helper, read-only link, human web), first-session procedure, check-in format, cadence and human-only actions.
- New worksheets (goals and ideal contacts, pipeline, follow-up routine, weekly review), capability detection and connected-mode procedures, and a refreshed client-path guide that reflects the MCP and email interfaces now available on the private synthetic deployment.
- Seven playbooks (relationship follow-up, dormant reactivation, agency partnership discovery, warm introductions and referral preparation, employer and opportunity research, existing client expansion, team research and handoff) and three synthetic examples.
- Corrects outdated statements: native MCP with OAuth, a 22-command email interface, referrals (human-only submission) and the connected experience now exist on the private synthetic deployment. There is still no public deployment, no real data and no external outreach.

Evidence: MCP with OAuth and the email commands were exercised on a private synthetic deployment (see the capability matrix in the product documentation for dates). This release contains instructions only; no named-client retest was run for it.

## 0.1.0-preview.2 — 2026-12-09

Documentation only; the client utility is unchanged. Clarifies that inbound email replies, referrals and a minimal MCP adapter exist in the private preview server for synthetic local testing but are not enabled or publicly reachable.

## 0.1.0-preview.1 — 2026-12-09

Initial portable skill, manual procedures, optional workspace, four draft-first playbooks and dependency-free HTTPS utility. API examples target authorized synthetic preview only. GET fixture, live client compatibility, email fallback, directory/referrals and MCP limitations documented. No application release, automatic scheduler or external sending.


## Integration evidence update (2026-12-09)

The unchanged client utility passes its six unit tests and synthetic local HTTP integration. Canonical docs now describe the optional local-only GET/account-context and fake-mailbox test; no live client compatibility, production service, inbound email, commercial services or MCP is implied.
