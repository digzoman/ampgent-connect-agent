export const CHANNELS = Object.freeze(['edge', 'beta', 'stable']);
export const SHARED_MUSE_SCOPES = Object.freeze(['work_context', 'task_updates_only', 'check_first']);
const BRANCH = Object.freeze({edge: 'edge', beta: 'beta', stable: 'main'});

/** Validate public runtime configuration and fill channel-dependent defaults. */
export function validateConfig(value = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Invalid configuration');
  const channel = value.channel === undefined ? 'stable' : value.channel;
  if (!CHANNELS.includes(channel)) throw new TypeError('Invalid release channel');
  // The selected channel owns the notice URL, including for configs copied
  // from another channel that still contain its older explicit URL.
  const noticeUrl = `https://github.com/digzoman/ampgent-connect-agent/blob/${BRANCH[channel]}/docs/trial-notice.md`;
  const noticeHash = value.consent_notice_sha256;
  if (typeof noticeHash !== 'string' || !/^[a-f0-9]{64}$/.test(noticeHash)) throw new TypeError('Invalid consent notice fingerprint');
  const shared = value.shared_muse_access;
  if (shared !== undefined) {
    if (!shared || typeof shared !== 'object' || Array.isArray(shared)) throw new TypeError('Invalid shared Muse access configuration');
    const allowed = new Set(['enabled', 'default_scope', 'record_durable_outcomes']);
    for (const key of Object.keys(shared)) {
      if (!allowed.has(key)) throw new TypeError('Invalid shared Muse access configuration');
    }
    if (shared.enabled !== undefined && typeof shared.enabled !== 'boolean') throw new TypeError('Invalid shared Muse access configuration');
    if (shared.enabled === true && shared.default_scope === undefined) throw new TypeError('Shared Muse access requires a sharing scope');
    if (shared.default_scope !== undefined && !SHARED_MUSE_SCOPES.includes(shared.default_scope)) throw new TypeError('Invalid shared Muse sharing scope');
    if (shared.record_durable_outcomes !== undefined && typeof shared.record_durable_outcomes !== 'boolean') throw new TypeError('Invalid shared Muse access configuration');
    // Durable outcomes always go to the Ampgent Connect record. A config
    // cannot turn that off and leave direct chat as the only record.
    if (shared.enabled === true && shared.record_durable_outcomes === false) throw new TypeError('Shared Muse access requires recording durable outcomes');
  }
  return {...value, channel, consent_notice_url: noticeUrl, consent_notice_sha256: noticeHash};
}
