export const CHANNELS = Object.freeze(['edge', 'beta', 'stable']);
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
  return {...value, channel, consent_notice_url: noticeUrl, consent_notice_sha256: noticeHash};
}
