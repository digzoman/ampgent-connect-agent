# Optional local workspace

Clone is optional. The repository intentionally contains no real account data. Copy config.example.json to ignored config.local.json if useful; never store credentials there. Keep private files outside any shared checkout when possible. The following directories are ignored and should never be forced into Git:

    accounts/ACCOUNT_ID/   selected account-specific scratch only
    work/ACCOUNT_ID/       private drafts, only if authorized
    chron/ACCOUNT_ID/      minimal local check-in records
    scratch/               temporary research, remove when done

The authorized server is the source of truth for shared records; do not maintain competing claim state or duplicate sends. Keep claim tokens and credentials only in protected runtime storage. On account switch clear previous context; do not share scratch across accounts. Default store_private_context=false. Ignore rules are not a security boundary: check git status, never upload private files, and revoke exposed credentials. No scheduled execution or workspace data is included.
