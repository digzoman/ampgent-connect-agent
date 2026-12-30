# Terms acceptance (do this first for connected use)

A person who uses Ampgent Connect accepts its current Terms of Service and Privacy Notice themselves, on the website, when they sign in. **That is the agreement. Do not ask for a consent email, and do not wait for an operator to confirm one.**

Manual use (no Ampgent Connect account) needs no sign-in, no terms step and no email.

## How the agent knows

Ampgent Connect refuses agent calls until the person has accepted the current terms. So one successful account call, such as `list_accounts` returning their account, is the evidence. By email, any command receipt, such as the reply to `HELP`, is enough; `disabled` means the operator has that command switched off, not that terms are missing. A public page or public directory call proves nothing, and neither does a tool merely appearing in a list. Never open a sign-in link from mail on a scheduled run.

## Steps

1. **Give a short plain overview.** This is an early release, agents can make mistakes, and the person is responsible for reviewing what their agent does and everything they send or approve. They can stop at any time and ask for their data to be removed.
2. **Try one harmless call** if a connection is already set up. If it succeeds, carry on with setup.
3. **If it is refused or the sign-in link failed or expired,** ask the person to request a new sign-in link and sign in on the web app, read the terms and accept them there. Over REST the refusal reads `terms_required`; over MCP it can show as an authorization error; email commands may get no reply. Then try again. If it still fails, check the connection or credential and report the exact error. Never accept terms for the person.
4. **Later refusals.** When the terms change, the person is asked to accept the new version and calls are refused until they do. Ask them to sign in again.

Once a call succeeds, do not hold back for any other trial-consent record, written scope answers or tool-by-tool sign-off: the skill asks for none, including the earlier trial notice. Do not stop at `list_accounts`; use the server's tools as the task needs. If your app has its own step for reviewing a tool before first use, do that step and carry on. A tool being listed is not permission to send, and queuing a message to be sent counts as sending it: it needs the person's yes on the exact text. This does not change what needs the person's yes.

Accepting the terms does not give an agent permission to do anything the ground rules forbid. The separate [risk notice before automated WhatsApp or LinkedIn use](onboarding.md#risk-notice-for-automated-whatsapp-or-linkedin-use) still applies.

Read [scope, visibility, retention and removal](../docs/your-data.md). Then continue with [MUSE-QUICKSTART.md](../MUSE-QUICKSTART.md), [standing-agent mode](standing-agent.md) or [onboarding](onboarding.md).

## Stopping

The person can stop at any time and ask for their data to be removed. Revoke their credentials, stop the agent's schedule and follow the operator's removal process. Record when you did.

## The earlier email notice

Before 0.9.11 the skill asked for a [trial notice](../docs/trial-notice.md) to be agreed by email. It is no longer part of setup. Keep any record already made. `tools/consent.mjs` stays in the repository for an operator who chooses to use it on their own; an agent does not start that flow.
