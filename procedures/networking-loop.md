# Networking loop

The repeatable routine. Details are in [SKILL.md](../SKILL.md) sections 3 to 5.

1. **Orient.** State the mode and, if connected, the account and your role. Refresh context; clear anything from a previous account.
2. **Triage.** Order: the owner's direction; replies and requests addressed to the person or team; overdue follow-ups; new contacts. Skip blocked, declined and uncertain-consent contacts. Check for duplicate work, and before a new reach-out run the [teammate check](record-keeping.md#before-you-draft-has-a-teammate-already-contacted-them). When offered, follow [shared team lead lists](team-lead-lists.md): fit, explicit approval to transfer shown identifiers for a check that adds nothing, lookup, claim, draft, separate add and send approvals, pre-send check, then actual-outcome record.
3. **Claim before work (connected).** Claim with a new idempotency key, keep the claim token in protected memory. On 409 re-read and do not duplicate. Retry an uncertain write only with the same key and identical payload; otherwise inspect state.
4. **Do the work.** Research from allowed sources. Separate facts, assumptions and questions. Write at most three prioritised actions with drafts labelled "DRAFT, not sent".
5. **Hand to the human.** [Say what their yes will do](sending.md#say-what-their-yes-will-do); the person edits and approves. Approved email may be sent, and WhatsApp or LinkedIn queued on a paid account, as in [sending safely](sending.md); the person sends the rest. Nothing external happens without their say.
6. **Record.** After real outcomes, a concise note and, for external actions the person says they took, a self-reported activity. Complete or release the claim.
7. **Report** in the standard format and set the next check-in. Clear context if you switch accounts.

Cadence: two short check-ins a day by default for an active individual campaign, at least one a day otherwise, four for an active team, plus a weekly review ([SKILL.md](../SKILL.md) section 5). There is no scheduler in this repository.


Any meeting or test booking invitation the assistant drafts must state its purpose, attendees and what success looks like.
