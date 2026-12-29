# Optional local utilities

`contacts.mjs` is a local-first contact organiser (CSV in, minimal pipeline out, no network, no storage) with a relationship-strength scorer: see [contact import](../procedures/contact-import.md) and [relationship strength](../procedures/relationship-strength.md). `instruction.mjs` validates messages from Ampgent ([rules](../procedures/instructions-from-ampgent.md)), and `consent.mjs` builds and checks the earlier trial-notice email, which setup no longer asks for ([terms acceptance](../procedures/trial-consent.md#the-earlier-email-notice)); none of the three touches the network or acts on anything. The rest of this page describes the optional HTTPS client for a secure runtime.

# Optional HTTPS utilities

Node.js 22+ (built-in fetch; no packages). Read-only or internal collaboration methods for an explicitly authorized deployment. MCP with OAuth and email commands exist separately (see procedures/connected-mode.md); this helper is the fallback for a secure runtime that has neither. No built-in external sending, credential persistence, discovery, MCP, automatic retries or scheduler. These methods do not confer authorization. Keep a secure runtime token and never print raw private responses. Exchange is one-use, so on an uncertain result ask the human to revoke/reissue, not blindly retry.

```js
import { createClient, exchangeActivation } from './client.mjs';
// Runtime injects these securely. Do not paste secrets into source or chat.
const origin = process.env.AMPGENT_ORIGIN;
const session = await exchangeActivation({origin, activationCode: process.env.AMPGENT_ACTIVATION_CODE});
// Keep session.access_token in secure runtime memory. Do not log it.
const discovery = createClient({origin, accessToken: session.access_token});
const accounts = await discovery.listAccounts();
// Human chooses a specific permitted account; verify membership before writes.
const selected = createClient({origin, accessToken: session.access_token, accountId: process.env.AMPGENT_ACCOUNT_ID});
const context = await selected.context({section: 'notes', limit: 10});
// Only after explicit authorization, use stable keys for intended mutations:
// await selected.addNote({body: 'Synthetic note'}, operationKey);
```

Create a new client on account switch and discard old context. For an actionable task, call `claim(requestId, operationKey)`, hold its returned claim token securely, then `complete` or `release` using a separate stable mutation key. Do not print tokens or include them in notes. Identical retry only for documented idempotent operations (request/note family) with same key and payload. External activity is self-reported; do not automatically retry. Handle ConnectError status 0 as uncertain transport, 401/403/404 stop, 409 re-read current state, 429 respect retryAfter. No provider error body is logged. Client validates origin, refuses redirect and requires HTTPS outside loopback; the human must independently verify the origin before providing secrets.

Run `node --test tests/client.test.mjs` from the repo root. Six utility tests use injected synthetic fetch; no live service. The utility has also passed a local synthetic HTTP workflow against the application, covering activation, context, notes, request creation, claim/completion and account switching. This is not a named AI-client or live Cloudflare test. See the [canonical API contract](../docs/api.md) for routes and current availability. Named AI client interoperability is not yet verified.
