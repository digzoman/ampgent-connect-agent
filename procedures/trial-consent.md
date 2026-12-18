# Trial consent by email (do this first)

Before anyone uses an AI agent with this skill on the trial deployment, the person agrees to a short, plain trial notice by email. It says this is a trial, what the operator is not responsible for, and that the person stays responsible for reviewing what their agent does. The notice text is [docs/trial-notice.md](../docs/trial-notice.md). It is not lawyer-reviewed.

This is a record that the person saw and agreed to the exact text. It is not a signature, it does not replace the operator's terms, and it never gives an agent permission to do anything the ground rules forbid.

## Steps (the operator, or the owner for their own team)

1. **Make the email.** `node tools/consent.mjs make` prints a subject and a body. The body holds the notice between `-----BEGIN NOTICE-----` and `-----END NOTICE-----`, a notice id (`TN-` and 12 characters) and a SHA-256 fingerprint of the text, and tells the person to reply with `I AGREE` on its own line above the quoted text, without editing it.
2. **Send it yourself** from the operator's mailbox to the person's address. An agent does not send this mail.
3. **The person replies** with `I AGREE` above the quoted notice. If they have a question or do not agree, they say so in words and nothing is recorded.
4. **Check the reply.** Save the reply body to a file and run:

```bash
node tools/consent.mjs verify --reply reply.txt --from "<sender address as shown in the mail app>" --sender "<the person's address>"
```

It prints one JSON line. `ok: true` only if all of these hold: the sender matches the expected address; the quoted notice is exactly the original (same id, same words, nothing added, removed or reworded; line wrapping and quote marks do not matter); and `I AGREE` appears on its own line, in the person's own words, above the quoted block. It refuses edited, missing, truncated, doubled or extra-clause notices, forwarded mail, other senders, empty replies, and a phrase that only appears inside the quoted text. A refusal gives a short reason such as `notice_edited` or `agreement_missing`.
5. **Keep the record.** On success the line includes `record`: one line of JSON with the notice id, the fingerprint, the sender and the time. Append it to the operator's own log. Keep that log private, outside any Git checkout.
6. **Only then** set the person up: [MUSE-QUICKSTART.md](../MUSE-QUICKSTART.md), [standing-agent mode](standing-agent.md), [onboarding](onboarding.md).

If the notice text changes, the id and fingerprint change, and earlier agreements stay valid only for the earlier text. Ask again for the new one.

## What this does not prove

- That the person really controls the mailbox. Check that the mail system's own sender checks (SPF, DKIM, DMARC) passed, as for [instructions from Ampgent](instructions-from-ampgent.md), and for anything important ask the person to confirm by another route.
- That the person understood it. Keep the notice short and in plain words, and answer questions honestly.

## Stopping

The person can stop at any time and ask for their data to be removed. Revoke their credentials, stop the agent's schedule and follow the operator's removal process. Record when you did.
