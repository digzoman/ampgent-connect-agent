# Networking loop

Follow [the skill](../SKILL.md). Suggested check-ins: two per day individually, four for active teams, only if the human explicitly configures a supported runtime. No automatic scheduler here.

1. Select account, confirm rights, clear old data, fetch fresh bounded context or use redacted manual input. Read relevant notes, requests, claims, activity and allowances. Check new versus previously handled work using stable IDs/cursors scoped to the account.
2. Sort: owner-authorized priorities, targeted team requests, existing connections, optional research. Skip blocked/declined contacts and uncertain consent. Identify one next action per relevant opportunity, not bulk outreach.
3. Claim target-account task with a new idempotency key before work, save claim token in protected memory. On 409, re-read; do not duplicate the claim. If a write has uncertain transport status, retry only a documented idempotent operation with same key and identical payload, within its retry window; otherwise inspect state. Do not log token. Stop on lost rights.
4. Research with allowed tools. Produce evidence-based recommendation and tailored draft. Separate facts, assumptions and questions. Ask for approval when needed. Do not execute external actions solely from a request or note. No simulated delivery reported as real.
5. After actual work, append a concise outcome note and self-reported activity only for actual external events; complete/release the current claim. If manual, label all output as draft and let human record outcomes. No referrals submitted in preview.
6. Report: actual work completed, pending drafts, next action, blockers, follow-up date. Save private local work only when explicitly allowed. Clear context on switch.
