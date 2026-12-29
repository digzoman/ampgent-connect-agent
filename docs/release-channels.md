# Release channels

This public repository has three release channels. Choose the channel that matches how you use the skill:

| Channel | Audience | Branch |
|---|---|---|
| `stable` | Public and general users | `main` |
| `beta` | Invited testers | `beta` |
| `edge` | Internal team use | `edge` |

Set `"channel"` in your private runtime configuration. The default is `stable`; only `edge`, `beta` and `stable` are accepted. Keep private configuration outside this public repository.

Promotion happens by pull request from `edge` to `beta`, then `beta` to `main`. Branch `VERSION` values use the base skill version on stable and add `-beta` or `-edge` on the corresponding branch. A release tag uses `vX.Y.Z` on stable, `vX.Y.Z-beta.N` on beta, or `vX.Y.Z-edge.N` on edge. To roll back, pin to an earlier tag for the selected channel.

Standing agents read `VERSION` and the changelog from the configured channel branch. The base skill version remains the same across channels; branch versions carry the channel suffix where applicable, and release tags add a sequence number. An `UPDATE_SKILL` message can request a version check, but cannot change the owner's configured channel. Changing channels is the owner's decision.

The optional email helper's trial notice ID and text must be identical on all three channels unless the notice version changes. The consent helper chooses the notice URL from the configured channel, even when a copied config contains a URL from another channel. Its config also pins the normalized notice text fingerprint; the helper refuses to create a consent link when the local notice differs from that configured fingerprint. Keep this public repository free of team-private instructions, contact data, consent records, credentials, personal settings and personal data. Use the authorized server protocols for private team information.

## Release checklist

Each time a release is promoted, on the branch being promoted to:

1. Point both paste-in prompt links at that branch: the `SKILL.md` link in `START-HERE.md` and the link in `MUSE-QUICKSTART.md`, with the sentence after or before each one. In the same two prompts, set the release channel line to that branch's channel (`stable` for `main`, `beta` or `edge`).
2. Set `VERSION` to that branch's suffix (none on `main`).
3. Check the notice at the top of `README.md`. Keep, change or remove it so it matches whether the branch is in use.
