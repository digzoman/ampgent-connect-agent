# Capability detection

Decide what you can actually do before you promise anything. Use evidence, not assumptions. Run this at the start of a session and again if the situation changes.

## Checks, in order

1. **Do you have any tools at all?** If you cannot name a tool you can call, you are in **manual mode (A)**. Say so and carry on; manual mode is complete and useful by itself.
2. **Ampgent Connect MCP tools.** Look for tools named like `list_accounts`, `get_context`, `add_note`, `send_request`. If present, call `list_accounts` once. Success means **connected mode (B)**. An authorization error means the human has not completed consent: stop and tell them (see [connected mode](connected-mode.md)).
3. **Mail.** Can you send plain-text mail from the person's own verified address, and are you allowed to? If yes and no MCP, **email commands (C)** are possible. Do not assume a chat assistant can send mail; most cannot.
4. **HTTPS runtime with a secret store.** If a runtime can make HTTPS calls and inject a secret without showing it to you, the optional helper in [tools/](../tools/README.md) gives you **API mode (D)**.
5. **A browsing link.** If the person pasted a link that starts a read-only view, you may read it (**E**). It is read-only and you must not paste it elsewhere.
6. **Anything else** goes to the **human web app (F)**: the person does it, you prepare the steps.

## Report it

Write one line before you start: `Mode: <A to F>. Verified by: <what you called and what it returned>.` Never say "connected" because a tool exists on a list. A tool counts only after one successful, harmless read.

## Things that always need a human

- Signing in. The sign-in form is protected by a challenge that automated clients cannot and must not pass.
- Granting or revoking credentials, changing members or roles, publishing a public profile.
- Submitting a referral (the person confirms consent).
- Blocking, removing connections, leaving teams, reports, data export and deletion.

## If something fails

| Result | Meaning | What to do |
|---|---|---|
| 401 or "unauthorized" | Credential missing, expired or revoked | Stop that operation; ask the person to reauthorize |
| 403 or "forbidden" | Your role does not allow it | Stop; tell the person which role is needed |
| 404 | Not found, or not visible to you | Stop; do not probe for other ids |
| 409 | State changed | Re-read, then decide again |
| 429 | Rate limit | Wait for `Retry-After`; do not retry in a loop |
| `human_confirmation_required` | The action is human-only | Give the person the web steps |
| `disabled` | The operator has this feature switched off | Say so; use another path |

A failed call is not evidence that something happened. Never describe an action as done unless the response says so.
