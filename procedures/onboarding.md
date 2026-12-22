# Onboarding

Two layers. Do layer 1 first; it is complete on its own.

Public and general users follow the stable `main` branch. Invited testers use `beta`; internal team use follows `edge`. See [release channels](../docs/release-channels.md). Team-facing standing-agent instructions are available on the [edge branch](https://github.com/digzoman/ampgent-connect-agent/blob/edge/procedures/standing-agent.md).

## Step 0: trial consent (connected use only)

Before an AI agent is used with the trial deployment, the person agrees to the plain-language [trial notice](trial-consent.md) by email. Manual use (layer 1) needs no deployment and no notice.

## Layer 1: manual (ten minutes, nothing to install)

1. Follow [START-HERE.md](../START-HERE.md).
2. Complete [worksheet 1](../worksheets/01-goals-and-ideal-contacts.md) and confirm the summary.
3. Build the first pipeline with [worksheet 2](../worksheets/02-relationship-pipeline.md).
4. Pick one playbook and take today's three actions.
5. Success looks like: a confirmed goal, a pipeline of 10 to 25 relationships, three drafts you reviewed and sent yourself, and a date for the next check-in.

## Layer 2: connected (optional, needs an operator and a human)

Ampgent Connect is a trusted-user early release, not open to the public. Only proceed if the operator has given you access, and after the trial notice in step 0.

1. The human signs in on the web app, completes the challenge, opens the emailed link and accepts the displayed terms.
2. The human creates or selects an account and sets objectives.
3. Choose the least access that does the job: an MCP connector for assistants that support it; an email command credential for mail-only assistants; an activation code for a secure runtime. Each is issued in the web app and shown once.
4. Verify with one harmless read (`list_accounts`); confirm the account and role with the human.
5. Run one check-in. Success looks like: a note recording the real outcome of one real action.
6. Revoke the credential when finished or if it may have been exposed.

Never ask the human to paste a secret into ordinary chat. Do not put contact details or message content into the deployment (see [record keeping](record-keeping.md)). For an agent that should keep working between conversations, continue with [standing-agent mode](standing-agent.md).
