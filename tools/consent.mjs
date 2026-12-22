#!/usr/bin/env node
// Email trial-consent helper. Dependency-free, no network, never sends anything.
//   make:   builds the exact email body for a notice (markers, notice id, SHA-256 of the normalized text)
//   link:   builds a short mailto link and a plain-text body copy
//   verify: checks a reply body against the original notice and the expected sender
// verify proves only that a reply from the expected address quotes the unedited notice and says "I AGREE" above it.
// It cannot prove who really controls the mailbox: check the mail system's own authentication results too.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve, dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {validateConfig} from './config.mjs';

export const BEGIN = '-----BEGIN NOTICE-----', END = '-----END NOTICE-----';
export const AGREE = 'I AGREE';
export const LIMITS = Object.freeze({maxNoticeChars: 6000, maxReplyBytes: 200_000});
export const DEFAULT_CONSENT_TO = 'consent@connect.ampgent.com';
export const DEFAULT_NOTICE_URL = 'https://github.com/digzoman/ampgent-connect-agent/blob/main/docs/trial-notice.md';
const BAD = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u00AD\u200B-\u200F\u2028\u2029\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/;

// Whitespace-only normalisation: line endings, quote prefixes already removed by the caller, runs of space collapsed.
export const normalize = text => String(text ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
export const sha256 = text => createHash('sha256').update(normalize(text), 'utf8').digest('hex');
const stripQuote = line => line.replace(/^(?:\s*>)+\s?/, '');
const quoted = line => /^\s*>/.test(line);
const no = reason => ({ok: false, reason});

function address(from) {
  if (typeof from !== 'string' || from.length > 320 || BAD.test(from)) return null;
  const m = /<([^<>]+)>\s*$/.exec(from.trim()), a = (m ? m[1] : from).trim().toLowerCase();
  return /^[a-z0-9._%+-]{1,64}@[a-z0-9.-]{1,255}\.[a-z]{2,}$/.test(a) ? a : null;
}
// What the hash covers: the notice id line plus the notice text.
const block = (id, notice) => `Notice ID: ${id}\n${String(notice).trim()}`;

/** Build the email. notice: plain text (ASCII recommended). Returns {id, hash, subject, body}. */
export function make({notice, id} = {}) {
  if (typeof notice !== 'string' || !notice.trim() || notice.length > LIMITS.maxNoticeChars || BAD.test(notice.replace(/[\n\r\t]/g, ''))) throw new Error('consent: invalid notice');
  const base = sha256(notice), nid = id ?? 'TN-' + base.slice(0, 12);
  if (!/^[A-Za-z0-9._-]{4,40}$/.test(nid)) throw new Error('consent: invalid id');
  const hash = sha256(block(nid, notice));
  const body = [
    'This is a trial notice for Ampgent Connect. Please read it.',
    '',
    `To agree, reply to this email with ${AGREE} on its own line ABOVE the quoted text. Do not edit the quoted text below. If you do not agree, do not reply.`,
    '',
    BEGIN, `Notice ID: ${nid}`, String(notice).trim(), END,
    '',
    `Notice ID: ${nid}`, `Notice SHA-256: ${hash}`
  ].join('\n');
  return {id: nid, hash, subject: `Trial notice ${nid}: reply ${AGREE} to agree`, body};
}

function validHttps(u) { if (typeof u !== 'string' || /[\u0000-\u0020\u007f-\u009f\u2028\u2029]/.test(u)) return false; try { const x = new URL(u); return x.protocol === 'https:' && /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?\.[a-z]{2,}$/i.test(x.hostname) && !x.username && !x.password; } catch { return false; } }

/** Build a percent-encoded mailto link. Recipient is intentionally operator-configured. */
export function link({notice, id, to, noticeUrl = DEFAULT_NOTICE_URL} = {}) {
  const recipient = address(to);
  if (recipient && /[%?&#]/.test(recipient)) throw new Error('consent: invalid link configuration');
  if (!recipient || typeof noticeUrl !== 'string' || !validHttps(noticeUrl) || BAD.test(noticeUrl)) throw new Error('consent: invalid link configuration');
  const base = make({notice, id});
  const subject = 'I agree to the Ampgent Connect trial notice version 0.9';
  const body = [
    'I agree to the Ampgent Connect trial notice version 0.9.',
    `Notice ID: ${base.id}`,
    `Notice SHA-256: ${base.hash}`,
    `Full notice: ${noticeUrl}`
  ].join('\n');
  const url = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (url.length >= 2000) throw new Error('consent: mailto URL exceeds 1999 characters');
  return {id: base.id, hash: base.hash, subject, body, url};
}

/**
 * Check a reply. reply: {from, body}. expected: {sender, notice, id}. options: {now}.
 * Returns {ok:false, reason} or {ok:true, reason:'agreed', record} where record is one JSON line for the owner's log.
 */
export function verify(reply = {}, expected = {}, options = {}) {
  try {
    const want = address(expected.sender), got = address(reply?.from);
    if (!want || typeof expected.notice !== 'string' || !expected.id) return no('bad_expectation');
    if (!got || got !== want) return no('sender_mismatch');
    const body = reply.body;
    if (typeof body !== 'string' || !body.trim()) return no('empty_reply');
    if (Buffer.byteLength(body, 'utf8') > LIMITS.maxReplyBytes) return no('oversize');
    const lines = body.replace(/\r\n?/g, '\n').split('\n');
    if (lines.some(l => /^\s*>*\s*-{2,}\s*(forwarded message|original message)\s*-{2,}/i.test(l) || /^\s*>*\s*begin forwarded message/i.test(l))) return no('forwarded');
    const stripped = lines.map(stripQuote);
    const begins = stripped.flatMap((l, i) => l.trim() === BEGIN ? [i] : []), ends = stripped.flatMap((l, i) => l.trim() === END ? [i] : []);
    if (begins.length === 0 && ends.length === 0) return no('notice_missing');
    if (begins.length > 1 || ends.length > 1) return no('multiple_notices');
    if (begins.length !== 1 || ends.length !== 1 || ends[0] < begins[0]) return no('notice_truncated');
    const inside = stripped.slice(begins[0] + 1, ends[0]).join('\n');
    if (sha256(inside) !== sha256(block(expected.id, expected.notice))) return no('notice_edited');
    // The agreement must be the person's own words: above the quoted block, not itself quoted.
    const own = lines.slice(0, begins[0]).filter(l => !quoted(l)).map(l => l.trim()).filter(Boolean);
    if (own.some(l => /\b(do not|don't|dont|not)\s+agree|disagree|decline|refuse/i.test(l))) return no('contradiction');
    const agreed = own.filter(l => /^i agree[.!]?$/i.test(l));
    if (agreed.length === 0) return no(lines.slice(begins[0]).some(l => !quoted(l) && /^i agree[.!]?$/i.test(l.trim())) ? 'agreement_not_above_notice' : 'agreement_missing');
    const hash = sha256(block(expected.id, expected.notice));
    const time = options.now instanceof Date ? options.now.toISOString() : (options.now ?? new Date().toISOString());
    const record = JSON.stringify({id: expected.id, hash, sender: got, time});
    return {ok: true, reason: 'agreed', agreements_found: agreed.length, record};
  } catch { return no('error'); }
}

// ---------- optional command line ----------
const HERE = dirname(fileURLToPath(import.meta.url));
export function noticeFromDoc(file = join(HERE, '..', 'docs', 'trial-notice.md')) {
  const parts = readFileSync(file, 'utf8').split(/^-{10}\s*$/m);
  if (parts.length < 3) throw new Error('consent: notice markers not found');
  return parts[1].trim();
}
const HELP = `Usage: node tools/consent.mjs make [--notice <file>] [--id <id>]
       node tools/consent.mjs link --config <file> [--notice <file>] [--id <id>]
       node tools/consent.mjs verify --reply <file> --from <address> --sender <address> [--notice <file>] [--id <id>] [--now <ISO>]
make prints the legacy email subject and body. link prints a mailto URL and plain-text body copy. verify prints one JSON line {ok, reason, record?}. Nothing is sent.`;
export function main(argv, io = {log: console.log, err: console.error}) {
  try {
    const cmd = argv[0], o = {};
    for (let i = 1; i < argv.length; i++) { if (!argv[i].startsWith('--') || i + 1 >= argv.length) { io.err('consent: usage'); return 2; } o[argv[i].slice(2)] = argv[++i]; }
    if (cmd === '--help' || cmd === undefined) { io.log(HELP); return cmd ? 0 : 2; }
    const notice = o.notice ? readFileSync(resolve(o.notice), 'utf8').trim() : noticeFromDoc();
    if (cmd === 'make') { const m = make({notice, id: o.id}); io.log('Subject: ' + m.subject + '\n\n' + m.body); return 0; }
    if (cmd === 'link') {
      if (!o.config) { io.err('consent: missing --config'); return 2; }
      const config = validateConfig(JSON.parse(readFileSync(resolve(o.config), 'utf8')));
      if (sha256(notice) !== config.consent_notice_sha256) { io.err('consent: notice fingerprint mismatch'); return 2; }
      const m = link({notice, id: o.id, to: config.consent_to ?? DEFAULT_CONSENT_TO, noticeUrl: config.consent_notice_url ?? DEFAULT_NOTICE_URL});
      io.log('Mailto: ' + m.url + '\n\nPlain-text body:\n' + m.body);
      return 0;
    }
    if (cmd === 'verify') {
      for (const k of ['reply', 'from', 'sender']) if (!o[k]) { io.err('consent: missing --' + k); return 2; }
      const id = o.id ?? 'TN-' + sha256(notice).slice(0, 12);
      const r = verify({from: o.from, body: readFileSync(resolve(o.reply), 'utf8')}, {sender: o.sender, notice, id}, {now: o.now});
      io.log(JSON.stringify(r)); return r.ok ? 0 : 1;
    }
    io.err('consent: unknown command'); return 2;
  } catch { io.err('consent: unexpected error'); return 2; }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
