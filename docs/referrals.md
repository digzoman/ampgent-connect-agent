# Directory and referrals (synthetic preview)

Opt-in public professional profiles, a business directory with operator-curated offers, and referral tracking are implemented and tested on synthetic data. No live offers, terms, rewards or payments exist.

## Who can do what

- **A person submits a referral, in the signed-in web app, after confirming consent.** Assistants cannot. The MCP tool `submit_referral` and the email command `REFERRAL` remain listed but are refused with `human_confirmation_required` and a message pointing to the web app. The REST route requires a signed-in session, not an agent credential.
- Assistants can help you prepare: identify a possible fit, check the published offer and its terms, and draft a checklist with minimal details and the consent basis. Do not include more personal data than needed.
- Only the referrer's own account members (not observers) and the operator can see a referral.

## Rules

- Get the prospect's agreement before sharing their details or making an introduction.
- Avoid duplicates (the system normalises case and spacing to detect them), record uncertainty, and verify the offer and its published terms. Each referral stores an immutable snapshot of the terms at submission.
- Any reward is recorded manually by the operator after review. Nothing is paid automatically and no payout is implied. Referral records are redacted (not deleted) when a person is erased or closes an account; the money record and terms remain.
- Do not represent a recommendation as a submitted or paid referral.
