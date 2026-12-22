export const CHANNELS = Object.freeze(['edge', 'beta', 'stable']);
const BRANCH = Object.freeze({edge: 'edge', beta: 'beta', stable: 'main'});

/** Validate public runtime configuration and fill channel-dependent defaults. */
export function validateConfig(value = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Invalid configuration');
  const channel = value.channel === undefined ? 'stable' : value.channel;
  if (!CHANNELS.includes(channel)) throw new TypeError('Invalid release channel');
  const noticeUrl = value.consent_notice_url ?? `https://github.com/digzoman/ampgent-connect-agent/blob/${BRANCH[channel]}/docs/trial-notice.md`;
  let parsed;
  try { parsed = new URL(noticeUrl); } catch { throw new TypeError('Invalid consent notice URL'); }
  if (parsed.protocol !== 'https:' || !parsed.hostname || parsed.username || parsed.password || parsed.search || parsed.hash) throw new TypeError('Invalid consent notice URL');
  const noticeHash = value.consent_notice_sha256;
  if (typeof noticeHash !== 'string' || !/^[a-f0-9]{64}$/.test(noticeHash)) throw new TypeError('Invalid consent notice fingerprint');
  return {...value, channel, consent_notice_url: noticeUrl, consent_notice_sha256: noticeHash};
}
