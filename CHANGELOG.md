# Changelog

## 0.10.0-edge (2026-12-31): shared team lead lists when offered

- Agents score every draft and rate every contact; a person’s rating always wins and an agent’s change becomes a suggestion. With score-based sending turned on, queued messages can be sent without further approval, so approval comes before queuing. The new tools appear only once the server release offers them.
- Numbered message and connection-request approvals now show priority with bucket number, score, colour name, text label and provenance. Proposed scores use the documented defaults where appropriate; missing or failed assessments hold, and priority does not replace exact-text approval. Score fields are used only when the live tool schema offers them.
- Added [team list guidance](procedures/team-lead-lists.md): agree once to team sharing, get an explicit yes before sending a person's details for lookup or dry-run preview (a check that adds nothing), approve exact entries with required `source` separately from exact message texts, check fit and duplicates, claim before drafting, check do-not-contact and replies before sending, record actual outcomes, and use daily counts. Local spreadsheet imports preview up to 25 approved-for-preview rows at a time; possible matches wait for the person.
- Use it only when the server offers the list tools or commands. When they are absent, keep the local pipeline and existing teammate check.
- **Setup impact:** refresh the skill and reload tools; some clients may need a reconnect. Connections that can already write get the list tools when enabled, with no new grant. Each person agrees once before approved entries are shared with the team and explicitly approves each transfer for lookup or preview.
- **Permission change:** approved entries may be shared with the team when the tools are offered. No connection grant changes. Lookup or preview approval only authorizes the shown details to be sent for a check; approval to add and approval to send each remain separate. Re-approve changed details, entries or messages before their respective actions.

## 0.9.21-edge (2027-01-01): give a web link for what you made

- After creating or changing something, the agent gives the id, [web link](procedures/web-links.md), version and status, or says plainly that there is none. New page lists the web addresses that exist and forbids guessing one.
- **Setup impact:** none. Nothing to set up again.
- **Permission change:** none. A link grants no access, and nothing new needs approval or must be re-approved.

## 0.9.20-edge (2026-12-30): exact approval, truthful records and setup checks

- Teammate dedupe now uses native check/record tools only if offered; `cannot_tell` is reported honestly and contact lists are never shared.
- Exact-text approval now limits “approve all” to numbered text shown in that conversation. Automatic sending warns before approval, forbids queueing for preview, and reports/rechecks delivery states.
- Added plain role descriptions, suggested tool groupings, source-count verification, sender identity testing, per-channel readiness, sparse-source guidance, booking invitation requirements and setup reporting. Added [scope, visibility, retention and removal](docs/your-data.md).
- Standing checks compare version changes as setup impact and permission change, including what needs re-approval.
- **Setup impact:** review onboarding, sender identity, channel readiness, source counts, approval behavior and reporting; record time zone and goal/objectives as set or unset.
- **Permission change:** exact-text approval remains required; automatic sending needs a warning and the exact shown recipient/text approval before any `acknowledge_sends_without_review`. No new permission is granted. Re-approve every changed message; “approve all” covers only the numbered exact texts shown in that conversation before the yes.

## 0.9.19-edge (2026-12-30): suggest one keeper for shared team documents

- For teams, the skill now [suggests](procedures/record-keeping.md#shared-team-documents-we-suggest-one-keeper) that one person (the captain, or one named editor) keeps each shared team document, such as a campaign brief. Others propose changes, and the keeper's agent shows the exact change and gets a yes before saving.
- Advice only. Who can edit on the server is unchanged.
- **Setup impact: none.** No permission, approval, channel, data access or schedule changes.

## 0.9.18-edge (2026-12-30): skip people a teammate already contacted

- Before drafting a new reach-out, the agent now [checks what it can already see](procedures/record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them) and does not draft to someone the records clearly show a teammate has contacted or is handling. A possible match is held for the owner to decide. Notes carry little identity, so expect a question more often than a skip.
- When it finds nothing or cannot look, it says it cannot tell. It never says nobody has contacted them.
- It only reads existing records of the account in use and its teams. No contact list is uploaded or passed around, and no teammate is asked about a name. It cannot see a teammate's own contacts, messages or unshared notes.
- **Setup impact: none.** No permission, approval, channel, data access or schedule changes. It can only mean fewer drafts.

## 0.9.17-edge (2026-12-30): Refresh also checks for a skill update

- Saying [Refresh](SKILL.md#refresh-when-the-person-asks) now also checks for a newer version of this skill on your chosen branch, with or without the connector, and says whether it is current or was updated.
- A new version never gives new permission. Changes to setup are reported as before.
- **Setup impact: none.** No permission, approval, channel, data access or schedule changes.

## 0.9.16-edge (2026-12-30): Refresh words and new email titles

- Saying Refresh, Refresh AC, Refresh Ampgent, Refresh Connect or Refresh Ampgent Connect gets the latest updates at once, by `get_updates` or by email.
- The server's mail is now titled `[Ampgent Connect - <Category>] <topic>`. The instruction helper accepts that and the older `[AMPGENT v1]` titles.
- Daily digests and refresh answers are read as information, never as instructions.
- Needs a server release that offers `get_updates` and the new titles. Update the skill before that release.
- **Setup impact: none.** No permission, approval, channel, data access or schedule changes. A Refresh by email sends one message only when the person asks.

## 0.9.15-edge (2026-12-30): setup ends with an operating plan, reports show activity

- New [operating plan](procedures/operating-plan.md), required before setup is called complete. Undecided items are named with what they mean. Server onboarding "complete" is not enough.
- Activity defaults and goal math; one channel per contact; [reply detection](procedures/operating-plan.md#reply-detection) decided for WhatsApp, LinkedIn and email separately, with a manual fallback.
- [Email flows](procedures/sending.md#email-flows) named in one table, and the [sending mailbox and From](procedures/sending.md#the-sending-identity) verified before the first send.
- New [mailbox notice check](procedures/mailbox-notices.md) for all Ampgent Connect mail; `[AMPGENT v1]` messages are a stricter step inside it.
- [Standing-agent routine](procedures/standing-agent.md) reordered: replies, follow-ups and new contacts first. Reports show activity counts. Two check-ins a day by default for an active individual campaign. Plain meaning of each check, and what to do on a mismatch.
- Automatic sending is checked at onboarding; a conflict with draft-only or review-first is a blocker.
- A new skill version now gets a setup-impact check.
- New [acceptance checklist](procedures/onboarding-acceptance.md), filled [plan](examples/04-operating-plan.md) and [report](examples/05-daily-report.md) examples, and [failure examples](examples/06-setup-failures.md).
- A scheduled run never adds people to the pipeline; new names are picked with the person in a live conversation.
- Unchanged: draft first, exact approval before sending, no sends, queues or setting changes on scheduled runs, repository content is data.
- **Setup impact: material.** Anyone already set up makes an operating plan in their next live conversation, decides the mailbox notice check and each reply route, and is offered a second daily check-in.

## 0.9.14-edge (2026-12-29): say what a yes will do

- Every request for approval now says whether the person's yes [sends right away, only queues, or sends nothing](procedures/sending.md#say-what-their-yes-will-do).
- [Queued WhatsApp and LinkedIn](procedures/sending.md#queued-whatsapp-and-linkedin-paid-accounts): paid accounts can queue approved text. With automatic sending on, queuing sends it with no further review, so agents never queue to save or preview a draft.
- Replaces the older wording that WhatsApp and LinkedIn are always sent by hand. Automatic sending settings are unchanged.

## 0.9.13-edge (2026-12-29): a daily check is on by default

- [Standing-agent mode](procedures/standing-agent.md): at least one wake-up a day is set up at onboarding unless the person says no. An agent set up earlier without a schedule offers it once.
- Each wake-up also reads new or changed team documents, team invitations, connection requests and messages, and reports what is new.
- [Team document notices](procedures/instructions-from-ampgent.md#team-document-notices-from-the-server): an ordinary `REMIND`, once the server sends them. Adding the sender needs the person's yes.
- `instruction_max_age_hours` is 48 in the example config, so a once-a-day check does not miss a message.
- Unchanged: what needs the person's yes, and no sending on scheduled runs.

## 0.9.12-edge (2026-12-29): free pace and your own click-to-send bridge

- [Sending safely](procedures/sending.md) states the free pace beside the by-hand rule: up to 5 connection requests and 10 messages a day.
- New [click-to-send bridge](procedures/own-bridge.md): how an agent can build one for its person, who still presses Send.
- Paid limits match the server: LinkedIn messages 30 an hour and 100 a day; connection requests 10 an hour, 40 a day and 200 a week. WhatsApp existing chats 40 an hour and 200 a day; new chats 20 an hour and 100 a day, none in the first 24 hours after connecting. A paid account's own reported limits, or stricter, come first.
- The free skill sends nothing through the server; the person sends by hand. The bridge rules point at both the LinkedIn and WhatsApp limits.

## 0.9.11-edge (2026-12-29): terms accepted on the website, no consent email

- The trial consent email is gone from setup. A person with an Ampgent Connect account accepts the current terms on the website, and a successful account call shows the agent they have ([terms acceptance](procedures/trial-consent.md)). The agent no longer waits for an operator to confirm a receipt.
- Once connected, the agent does not hold back for a written consent record, scope answers or a tool-by-tool sign-off; saying what it may do on its own is optional. What needs the person's yes is unchanged.
- Unchanged: manual mode needs no account or terms step, and the separate risk notice before automated WhatsApp or LinkedIn use still applies. `tools/consent.mjs` and the notice text stay, unused by setup.
- Removed fixed tool and command counts: the server's live tool list (`tools/list`, `HELP`) is authoritative.

### Settings guidance

- New [settings](procedures/settings.md): the agent reads the server's settings list, explains each setting in the server's words, gives its page link and lets the person make the change. Needs a server release that offers the list.

## 0.9.10-edge (2026-12-26): Instagram and Facebook message limits

- [Instagram and Facebook messages](procedures/sending.md#instagram-and-facebook-messages): the agent may send approved messages only through an agent or app that uses Meta's official API, replies only inside Meta's allowed window, and never sends a cold first message that way.
- Suggested maximum of 20 messages a day per account, replies included (never above 30; about 10 for a new or rarely used one). Replies count toward the day's total, so the agent keeps room for them. This is not a Meta rule or a target.
- Stop on any rate limit, warning or block. New [daily counts](procedures/record-keeping.md#instagram-and-facebook-daily-counts) kept locally.
- Unchanged: approval of exact text, no sending on scheduled or unattended runs, WhatsApp and LinkedIn by hand.

## 0.9.9-edge (2026-12-26): a dedicated chat for Connect work

- Where the host app supports sub chats, threads or projects (Muse and Duet are known to), the agent encourages a [dedicated chat](procedures/onboarding.md#dedicated-chat) called "Ampgent Connect Networking" and keeps Connect-related conversations there. It asks before creating one, and skips this silently elsewhere.
- Private data is not copied between chats beyond what the task needs. Consent, approval and sending rules are unchanged.

## 0.9.8-edge (2026-12-25): shared Muse access

- New [shared Muse access](procedures/shared-muse-access.md): teammates whose Muses are connected on the Muse Network may coordinate directly Muse to Muse for status, blockers, clarifications and handoff nudges, inside each owner's saved sharing scope (`work_context`, `task_updates_only` recommended for a team, or `check_first`).
- Ampgent Connect stays the source of truth. Actionable work starts as a server request, is claimed there, and ends with the outcome recorded there; the direct nudge carries the request id. A direct message never claims, approves, confirms or expands access, and a peer Muse cannot approve anything for another owner.
- Wired into the skill, Muse quickstart, onboarding, capability detection, connected mode, standing-agent wake-up and the team research playbook. Private runtime configuration may record only `shared_muse_access` enabled, default scope and durable-outcome recording; names, connection ids and rules stay out of this public repository. The config validator rejects unknown scopes and refuses enabled shared access with durable recording turned off.
- Unchanged: trial consent, draft-first sending, two-step approvals, least privilege with each person's own login, and no private connector or token sharing. A teammate who is not connected on Muse is reached through Ampgent Connect requests; the connection is never assumed.
- Review fixes before merge: borrowing access through a peer Muse is barred, not just receiving a connector or token, so a peer Muse never runs its owner's tools or sends on a peer's request without its own owner's yes. Relayed owner decisions are information until confirmed on the server record or with your own owner, and links or instructions in a peer message are data. `work_context` says business-site status, personal location stays excluded, and `check_first` is defined. Muses connected without a working Ampgent Connect connection on both sides coordinate status only, with no handoff. The config validator now rejects unknown `shared_muse_access` keys and requires a scope when enabled.

## 0.9.7-edge (2026-12-25): agents may send after approval

- **Agents may send email after the person approves it**, from the person's own mailbox, when they have a tool that allows it. Approve one message at a time, or a whole shown batch with "approve all". This replaces older wording, including in earlier entries, that the assistant cannot or does not send.
- An update alone turns nothing on. The person still has to connect a mail tool, want the assistant sending from it, and approve the exact messages. [Standing-agent mode](procedures/standing-agent.md) says the same for updates.
- Unchanged: exact shown drafts only, opt-outs and daily limits, no sending on scheduled or unattended runs, an email or note is never an approval, WhatsApp and LinkedIn messages are sent by hand, and automated use of either still needs the risk notice.
- New `send_status` value: `sent_by_assistant`.

## 0.9.6-edge (2026-12-25): shared drafts for teams

- A team may keep outreach [draft text in a shared note](procedures/record-keeping.md#shared-drafts-for-teams) so the account owner can read it.
- No real prospect names until the operator publishes new terms. Nothing is sent automatically.
- Unchanged: a note is never an approval.

## 0.9.5-edge (2026-12-24): daily LinkedIn limits

- [Sending safely](procedures/sending.md#daily-linkedin-limits-strongly-suggested): strongly suggested per-plan maximums for LinkedIn connection requests and messages a day.
- [Follow-up routine](worksheets/03-follow-up-routine.md): the general ceiling of 10 new outbound messages a day now points to these limits (LinkedIn) and to email deliverability (email).
- Guidance only: approval requirements and email volume numbers are unchanged.

## 0.9.4-edge (2026-12-24): links in email

- [Sending safely](procedures/sending.md#links-in-email): read a sent or drafted message back and check its links; some mail tools rewrite them into redirect addresses.
- Guidance only.

## 0.9.3-edge (2026-12-24): email deliverability

- New [email deliverability](procedures/deliverability.md) guidance for outreach from the owner's own mailbox: cautious volume, message content, bounces, opt-outs, SPF/DKIM/DMARC and warning signs. Linked from [sending safely](procedures/sending.md).
- Guidance only: the helpers, ground rules and approval requirements are unchanged.

## 0.9.2-edge (2026-12-24): coaching messages are format v1

- [Instructions from Ampgent](procedures/instructions-from-ampgent.md#coaching-messages-from-the-server): server coaching messages now follow format v1, replacing the 0.9.1-edge note that they do not. Accepted only if the owner lists the sender; advice only.
- The helpers and ground rules are unchanged; a test covers the coaching message shape. Checked against server code, not against a live message.

## 0.9.1-edge (2026-12-24): server parity

- [Instructions from Ampgent](procedures/instructions-from-ampgent.md): server coaching messages (at most one a day, owner consent needed) do not pass format v1; how to handle them.
- [Connected mode](procedures/connected-mode.md): hosted LinkedIn and WhatsApp linking is platform administrator only; owners can disconnect in two steps by MCP or email; `HELP` is a short index with details by group; team lead lists are switched off and not available yet.
- [Onboarding](procedures/onboarding.md): note on who can link hosted accounts.
- The helpers and ground rules are unchanged. Checked against server code, not against a live deployment.

## Unreleased: release channels

- Added the `edge`, `beta` and `stable` channel setting (default `stable`), channel-specific standing-agent update checks and onboarding guidance, plus the public release-channel reference. Branch `VERSION` values carry the `-edge` and `-beta` suffixes; release tags add the channel sequence number.
- The consent helper now chooses the notice URL from the configured channel and checks the normalized local notice text against the configured SHA-256 fingerprint before creating a link. The notice text and ID remain the same across channels unless the notice version changes.
- No release was cut; no private team or personal data was added.

## Unreleased: network onboarding

- Added an ordered owner setup for WhatsApp, required email, contacts and LinkedIn, with skippable optional channels and local-first contact handling.
- Added explicit per-channel risk acceptance before automated WhatsApp or LinkedIn use and linked the procedure from both getting-started guides.

## Unreleased: which branch to use

- The entry files now name the `main`, `beta` and `edge` branches. Use `main` if unsure, or another branch if an email from us specifically tells you to. The person chooses; an agent asks its owner.

## Unreleased: consent link

- Replaced the operator-sent long notice email and quoted-reply path with a short mailto consent link. Added `consent_to` (defaults to the Ampgent consent inbox consent@connect.ampgent.com; the operator may override it) and `consent_notice_url` (stable public notice URL default), plus `node tools/consent.mjs link`. The legacy `make` and `verify` commands remain available.
- The agent waits for the teammate to say they pressed Send and for the operator to confirm receipt before doing any Ampgent Connect work.

## 0.9.0 — 2026-12-17

First release for use on the trusted-user team deployment. Not a public release; Ampgent Connect itself stays closed to the public.

- **Truth update.** Replaced outdated claims with what the server code offers as counted at server revision de1e951 on 2026-12-17: 63 MCP tools (28 reads) and 61 email commands (28 reads, 33 writes), including the new sign-in tools and commands (`start_sign_in`, `get_sign_in_status`, `SIGNIN_START`, `SIGNIN_STATUS`), named in [connected mode](procedures/connected-mode.md). New "who does what" table from the server's screen-action parity audit: what an agent does alone, what is two-step with the person's yes, what also needs the person's signed-in approval, and what stays with the person (first sign-in, personal terms, one-time codes, passwords, issuing credentials and links, owner grants, data export). Referrals, publishing a profile, blocking, reports and similar are no longer "human-only"; they are two-step and a scheduled run never confirms. Removed "synthetic only" and "development preview" wording and kept the honest caveat: trusted-user early release, not public, not independently reviewed, client compatibility not guaranteed.
- **Standing-agent mode.** New [procedures/standing-agent.md](procedures/standing-agent.md): set up once; on each wake check for a newer skill version, read Ampgent instructions, refresh context, check in, record, report; with a degraded path for agents that cannot schedule or read mail. New [VERSION](VERSION) file.
- **Instructions from Ampgent.** New [format v1](procedures/instructions-from-ampgent.md) (subject `[AMPGENT v1]`, `key="value"` lines, five advisory actions) and the validator [tools/instruction.mjs](tools/instruction.mjs) with tests. New config keys `instruction_senders`, `instruction_recipients`, `instruction_max_age_hours`.
- **Record keeping.** New [procedures/record-keeping.md](procedures/record-keeping.md): local files as working memory, the server as the durable record, what is written after each real outcome (no contact details, no message content), how a second agent resumes, conflict rules, MCP and email equivalents. Local-only mode is stated to have no backup. [workspace/README.md](workspace/README.md) rewritten.
- **Gaps from issue 3.** `approval_status` and `send_status` fields on worksheets 2 and 5. [tools/contacts.mjs](tools/contacts.mjs) now accepts up to 100,000 rows and 25 MB (was 5,000 and 2 MB), with duplicate grouping made linear so a hostile file cannot stall it; new tests including a large file generated in memory. New relationship-strength rubric ([procedure](procedures/relationship-strength.md)) and `contacts.mjs strength`, using only dates and direction.
- **Trial consent.** New [procedures/trial-consent.md](procedures/trial-consent.md), [docs/trial-notice.md](docs/trial-notice.md) (plain language, not lawyer-reviewed) and [tools/consent.mjs](tools/consent.mjs): builds the notice email with a SHA-256 fingerprint and checks that a reply quotes the unedited notice, says `I AGREE` above it and comes from the expected sender.
- **Muse quickstart.** New [MUSE-QUICKSTART.md](MUSE-QUICKSTART.md).
- Version strings updated to 0.9.0. Ground rules in SKILL.md section 0 are unchanged except for one added rule: a scheduled run never confirms two-step actions.

Evidence: unit tests only (`node --test tests/*.test.mjs`). No live call to any deployment, provider or mailbox was made for this release, and no named assistant (including Muse) was tested against the current server.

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
