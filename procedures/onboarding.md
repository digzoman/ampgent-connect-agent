# Onboarding

Two layers. Do layer 1 first; it is complete on its own.

## Layer 1: manual (ten minutes, nothing to install)

1. Follow [START-HERE.md](../START-HERE.md).
2. Complete [worksheet 1](../worksheets/01-goals-and-ideal-contacts.md) and confirm the summary.
3. Build the first pipeline with [worksheet 2](../worksheets/02-relationship-pipeline.md).
4. Pick one playbook and take today's three actions.
5. Success looks like: a confirmed goal, a pipeline of 10 to 25 relationships, three drafts you reviewed and sent yourself, and a date for the next check-in.

## Layer 2: connected (optional, needs an operator and a human)

Ampgent Connect is a development preview with synthetic data. Only proceed if an operator has given you a test deployment.

1. The human signs in on the web app, completes the challenge, opens the emailed link and accepts the displayed terms.
2. The human creates or selects an account and sets objectives.
3. Choose the least access that does the job: an MCP connector for assistants that support it; an email command credential for mail-only assistants; an activation code for a secure runtime. Each is issued in the web app and shown once.
4. Verify with one harmless read (`list_accounts`); confirm the account and role with the human.
5. Run one check-in. Success looks like: a note recording the real outcome of one real action.
6. Revoke the credential when finished or if it may have been exposed.

Never ask the human to paste a secret into ordinary chat. Never use a real contact list in a synthetic deployment.
