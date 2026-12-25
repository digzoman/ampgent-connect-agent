# Trial consent by mailto link (do this first)

Before anyone uses an AI agent with this skill on the trial deployment, the person agrees to a short, plain trial notice by email. It says this is a trial, what the operator is not responsible for, and that the person stays responsible for reviewing what their agent does. The notice text is [docs/trial-notice.md](../docs/trial-notice.md). It is not lawyer-reviewed.

This is a record that the person saw and agreed to the exact text. It is not a signature, it does not replace the operator's terms, and it never gives an agent permission to do anything the ground rules forbid.

## Steps (the operator, or the owner for their own team)

1. **Give a plain overview and ask whether to continue.** Explain that this is an early trial, the operator's limits, and the person's responsibility for reviewing the agent. Do not start consent until the person wants to continue.
2. **Show the notice.** Show the full [0.9 trial notice](../docs/trial-notice.md) and answer questions. If they still want to continue, create a link using a private operator config based on [config.example.json](../config.example.json). `consent_to` defaults to the Ampgent consent inbox (consent@connect.ampgent.com); set it only to use a different inbox. `channel` defaults to `stable` and selects the notice page on `main`, `beta` or `edge`. The copied config sets `consent_notice_url` to `null`, so it follows the selected channel. Keep `consent_notice_sha256` equal to the normalized text fingerprint in the example; the helper refuses to make a link if its local notice text does not match that fingerprint. If an operator changes the notice text, update and review the fingerprint with it.

```bash
node tools/consent.mjs link --config config.local.json
```

Give the teammate the printed mailto link. It opens a draft to the consent inbox with subject `I agree to the Ampgent Connect trial notice version 0.9` and a short agreement, notice id, SHA-256 fingerprint, and full-notice link. The SHA-256 fingerprint covers the notice ID line plus the notice text, as in 0.9.0, so changing either changes the fingerprint. The person presses **Send** from their own mailbox. This one message is their own consent, so the agent does not send it for them. Share the printed plain-text body if their mail app ignores mailto links.

3. **Wait for receipt.** The agent asks the teammate to confirm they pressed Send. The operator checks the consent inbox and confirms receipt to the agent. The agent does no Ampgent Connect work until both confirmations are present. A teammate's statement alone is not receipt, and an operator's receipt alone does not confirm the teammate chose to send.
4. **Keep the record.** The operator records the notice id, fingerprint, sender and receipt time in a private log outside the Git checkout. The link does not send or verify mail. The operator checks the actual inbox message and confirms that its notice id and fingerprint match the values printed by the tool.

The helper's `make` and `verify` commands remain available for existing workflows. `make` prints the full quoted-notice email; `verify` checks that legacy reply format and is not part of the new mailto flow:

```bash
node tools/consent.mjs verify --reply reply.txt --from "<sender address as shown in the mail app>" --sender "<the person's address>"
```

5. **Only then** set the person up: [MUSE-QUICKSTART.md](../MUSE-QUICKSTART.md), [standing-agent mode](standing-agent.md), [onboarding](onboarding.md).

If the notice text changes, the id and fingerprint change, and earlier agreements stay valid only for the earlier text. Ask again for the new one.

## What this does not prove

- That the person really controls the mailbox. Check that the mail system's own sender checks (SPF, DKIM, DMARC) passed, as for [instructions from Ampgent](instructions-from-ampgent.md), and for anything important ask the person to confirm by another route.
- That the person understood it. Keep the notice short and in plain words, and answer questions honestly.

## Stopping

The person can stop at any time and ask for their data to be removed. Revoke their credentials, stop the agent's schedule and follow the operator's removal process. Record when you did.
