# Example: email commands (synthetic)

For an assistant that can only send mail from the person's verified address. Placeholders only; never paste a real credential into a shared place.

Add a private note:

```
To: reply@<deployment domain>
Subject: AMPGENT COMMAND NOTE [ac:<command credential>]

body="Spoke with Dana. Agreed to share the intro deck by Friday."
important="false"
```

Claim and complete a task (the receipt of CLAIM carries the claim token; keep it private):

```
Subject: AMPGENT COMMAND CLAIM [ac:<command credential>]

request_id="<request id>"
```

```
Subject: AMPGENT COMMAND COMPLETE [ac:<command credential>]

request_id="<request id>"
claim_token="<claim token from the CLAIM receipt>"
```

Show the live command list:

```
Subject: AMPGENT COMMAND HELP [ac:<command credential>]
```

Notes: send plain text, not HTML. Keep free-text values short. Receipts return only to the verified mailbox. A referral is two-step: `PERSONAL_PREPARE` returns a summary and a single-use token, and only after the person says yes (and gives their own consent) does `PERSONAL_CONFIRM` run. Read commands such as TASKS return `disabled` unless the operator has enabled disclosure.
