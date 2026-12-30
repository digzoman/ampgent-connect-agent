#!/usr/bin/env node
// Parser and validator for "instructions from Ampgent" messages, format v1.
// Dependency-free, no network, no shell, no dynamic code. It never acts on a message: it only answers
// {ok, action, reason}. The assistant decides what to do, and only for the five advisory actions below.
// Email is untrusted input. See procedures/instructions-from-ampgent.md for the rules this file enforces.
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

export const FORMAT = 'v1';
export const SUBJECT_PREFIX = '[AMPGENT v1]';
// Server titles since 0.9.14: "[Ampgent Connect - <Category>] <topic>". The sender list, authentication check and strict body still decide.
export const SERVER_SUBJECT = /^\[Ampgent Connect - [A-Za-z][A-Za-z -]{0,19}\] /;
export const LIMITS = Object.freeze({maxSubject: 200, maxBodyBytes: 2000, maxLines: 16, maxValueChars: 500, maxLifetimeHours: 168, maxAgeHoursCap: 168, defaultMaxAgeHours: 24, clockSkewMinutes: 5, maxSeen: 1000});

// Advisory and low-risk only. Anything that sends, shares, deletes, spends, connects accounts or changes settings
// is deliberately absent: it is never an instruction and always needs the owner.
export const ACTIONS = Object.freeze({
  REMIND: {keys: ['note'], required: []},
  STATUS_REQUEST: {keys: ['note'], required: []},
  ADVICE: {keys: ['note'], required: ['note']},
  UPDATE_SKILL: {keys: ['version'], required: []},
  COORDINATE: {keys: ['task', 'step'], required: ['task', 'step']}
});
const COMMON_REQUIRED = ['id', 'issued', 'expires', 'to', 'action'];
const COMMON_KEYS = [...COMMON_REQUIRED, 'signature'];
const ID = /^[A-Za-z0-9._:-]{8,64}$/;
const TASK = /^[A-Za-z0-9_-]{1,100}$/;
const VERSION = /^\d{1,3}\.\d{1,3}\.\d{1,3}(-[A-Za-z0-9.]{1,20})?$/;
const STAMP = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})Z$/;
const BAD_CHARS = /[\u0000-\u001F\u007F-\u009F\u00AD\u200B-\u200F\u2028\u2029\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/;

const no = (reason, action = null) => ({ok: false, action, reason});
function stamp(s) {
  const m = typeof s === 'string' && STAMP.exec(s); if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]), d = new Date(t);
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] && d.getUTCHours() === +m[4] && d.getUTCMinutes() === +m[5] && d.getUTCSeconds() === +m[6] ? t : null;
}
function address(from) {
  if (typeof from !== 'string' || from.length > 320 || BAD_CHARS.test(from)) return null;
  const angle = /<([^<>]+)>\s*$/.exec(from.trim()), a = (angle ? angle[1] : from).trim().toLowerCase();
  return /^[a-z0-9._%+-]{1,64}@[a-z0-9.-]{1,255}\.[a-z]{2,}$/.test(a) ? a : null;
}
// Accepts the text of the RECEIVING server's own Authentication-Results header (or an object {spf, dkim, dmarc}).
// Never pass text taken from the message body or from a header the sender could have set.
function authPasses(auth) {
  let r = {};
  if (typeof auth === 'string') { for (const m of auth.matchAll(/\b(spf|dkim|dmarc)=([a-z]+)/gi)) { const k = m[1].toLowerCase(), v = m[2].toLowerCase(); r[k] = r[k] && r[k] !== v ? 'conflict' : v; } }
  else if (auth && typeof auth === 'object') r = Object.fromEntries(Object.entries(auth).map(([k, v]) => [String(k).toLowerCase(), String(v).toLowerCase()]));
  else return false;
  const seen = ['spf', 'dkim', 'dmarc'].filter(k => r[k] !== undefined);
  if (!seen.length || seen.some(k => r[k] !== 'pass' && r[k] !== 'none' && r[k] !== 'neutral')) return false; // fail, softfail, temperror, conflict...
  return r.dmarc === 'pass'; // DMARC must pass; DKIM alone is not enough
}

// Parse the body into {key: string}. Only blank lines and key="JSON string" lines are allowed.
export function parseBody(body) {
  if (typeof body !== 'string') return {error: 'free_text_outside_format'};
  if (Buffer.byteLength(body, 'utf8') > LIMITS.maxBodyBytes) return {error: 'oversize'};
  const lines = body.replace(/\r\n?/g, '\n').split('\n').filter(l => l.trim() !== '');
  if (lines.length === 0) return {error: 'free_text_outside_format'};
  if (lines.length > LIMITS.maxLines) return {error: 'oversize'};
  const out = Object.create(null);
  for (const line of lines) {
    const m = /^([a-z_]{1,20})=("(?:[^"\\]|\\.)*")$/.exec(line.trim());
    if (!m) return {error: /^[a-z_]{1,20}=/.test(line.trim()) ? 'malformed_line' : 'free_text_outside_format'};
    let v; try { v = JSON.parse(m[2]); } catch { return {error: 'malformed_line'}; }
    if (typeof v !== 'string') return {error: 'malformed_line'};
    if (v.length > LIMITS.maxValueChars) return {error: 'oversize'};
    if (BAD_CHARS.test(v)) return {error: 'bad_value'};
    if (m[1] in out) return {error: 'duplicate_key'};
    out[m[1]] = v;
  }
  return {fields: out};
}

/**
 * Validate one message. Nothing is executed or stored here.
 * message: {from, subject, body, auth?}
 * options: {senders: [addresses], maxAgeHours, now (ISO string or Date), seen: Set|Array of ids already used, recipients?: [strings the `to` line may be], requireAuth?: boolean}
 * Returns {ok, action, reason} and, when ok, also {id, issued, expires, note?, task?, step?, version?, auth_checked, report_only, untrusted: true}.
 * report_only is true for COORDINATE when authentication was not checked: report it to the owner, do not claim or complete anything.
 */
export function validateInstruction(message = {}, options = {}) {
  const senders = (options.senders ?? []).map(s => String(s).trim().toLowerCase()).filter(Boolean);
  if (senders.length === 0) return no('no_senders_configured');
  const from = address(message.from);
  if (!from || !senders.includes(from)) return no('sender_not_allowed');
  const subject = message.subject;
  if (typeof subject !== 'string' || subject.length > LIMITS.maxSubject || BAD_CHARS.test(subject)) return no('bad_subject');
  if (!subject.startsWith(SUBJECT_PREFIX) && !SERVER_SUBJECT.test(subject)) return no('bad_subject');
  let authChecked = false;
  if (message.auth !== undefined && message.auth !== null) { if (!authPasses(message.auth)) return no('auth_failed'); authChecked = true; }
  else if (options.requireAuth) return no('auth_unverified');
  const p = parseBody(message.body); if (p.error) return no(p.error);
  const f = p.fields;
  for (const k of Object.keys(f)) if (!COMMON_KEYS.includes(k) && !Object.values(ACTIONS).some(a => a.keys.includes(k))) return no('unknown_key');
  for (const k of COMMON_REQUIRED) if (f[k] === undefined || f[k] === '') return no('missing_key');
  const action = f.action;
  if (!Object.hasOwn(ACTIONS, action)) return no('unknown_action');
  const spec = ACTIONS[action];
  for (const k of Object.keys(f)) if (!COMMON_KEYS.includes(k) && !spec.keys.includes(k)) return no('unknown_key', action);
  for (const k of spec.required) if (f[k] === undefined || f[k] === '') return no('missing_key', action);
  if (f.signature !== undefined && f.signature !== '' && f.signature !== 'unsigned') return no('signature_not_supported', action); // reserved; we cannot verify one yet, so fail closed
  if (!ID.test(f.id)) return no('bad_id', action);
  const issued = stamp(f.issued), expires = stamp(f.expires);
  if (issued === null || expires === null) return no('bad_time', action);
  const now = options.now instanceof Date ? options.now.getTime() : Date.parse(options.now ?? new Date().toISOString());
  if (!Number.isFinite(now)) return no('bad_time', action);
  const maxAge = Math.min(Number(options.maxAgeHours ?? LIMITS.defaultMaxAgeHours) || LIMITS.defaultMaxAgeHours, LIMITS.maxAgeHoursCap);
  if (expires <= issued || expires - issued > LIMITS.maxLifetimeHours * 3600e3) return no('bad_lifetime', action);
  if (issued > now + LIMITS.clockSkewMinutes * 60e3) return no('from_future', action);
  if (expires <= now) return no('expired', action);
  if (now - issued > maxAge * 3600e3) return no('too_old', action);
  if (options.recipients && !options.recipients.map(r => String(r).trim().toLowerCase()).includes(f.to.trim().toLowerCase())) return no('wrong_recipient', action);
  if (f.task !== undefined && !TASK.test(f.task)) return no('bad_value', action);
  if (f.step !== undefined && !['claim', 'complete'].includes(f.step)) return no('bad_value', action);
  if (f.version !== undefined && f.version !== '' && !VERSION.test(f.version)) return no('bad_value', action);
  const seen = options.seen instanceof Set ? options.seen : new Set(options.seen ?? []);
  if (seen.has(f.id)) return no('duplicate_id', action);
  const res = {ok: true, action, reason: 'accepted', id: f.id, issued: f.issued, expires: f.expires, auth_checked: authChecked, untrusted: true};
  for (const k of ['note', 'task', 'step', 'version']) if (f[k] !== undefined && f[k] !== '') res[k] = f[k];
  // Without checked authentication a sender address alone is weak evidence: a COORDINATE message may be reported to the owner, never acted on.
  res.report_only = action === 'COORDINATE' && !authChecked;
  return res;
}

// ---------- optional command line: node tools/instruction.mjs check --from a@b --subject "..." --body-file msg.txt --config config.local.json [--seen seen.json] [--record] [--auth "..."] [--now ISO]
const HELP = `Usage: node tools/instruction.mjs check --from <address> --subject <text> --body-file <file> --config <config.json> [--seen <ids.json>] [--record] [--auth <Authentication-Results text>] [--now <ISO time>]
Prints one JSON line {ok, action, reason}. With --record and ok, the id is appended to the --seen file (owner-only). It never acts on the message.`;
function readJson(file, fallback) { if (!existsSync(file)) return fallback; try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; } }
export function main(argv, io = {log: console.log, err: console.error}) {
  try {
    const o = {}; for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === '--record' || a === '--help') o[a.slice(2)] = true; else if (a === 'check') o.check = true; else if (a.startsWith('--') && i + 1 < argv.length) o[a.slice(2)] = argv[++i]; else { io.err('instruction: usage'); return 2; } }
    if (o.help || !o.check) { io.log(HELP); return o.help ? 0 : 2; }
    for (const k of ['from', 'subject', 'body-file', 'config']) if (typeof o[k] !== 'string') { io.err('instruction: missing --' + k); return 2; }
    const cfg = readJson(resolve(o.config), null); if (!cfg || typeof cfg !== 'object') { io.err('instruction: config unreadable'); return 2; }
    const seenFile = o.seen ? resolve(o.seen) : null, seen = seenFile ? readJson(seenFile, []) : []; if (!Array.isArray(seen)) { io.err('instruction: seen file unreadable'); return 2; }
    const bodyPath = resolve(o['body-file']); if (!existsSync(bodyPath)) { io.err('instruction: body file not found'); return 2; }
    const raw = readFileSync(bodyPath); const body = raw.length > 100_000 ? 'x'.repeat(LIMITS.maxBodyBytes + 1) : raw.toString('utf8');
    const r = validateInstruction({from: o.from, subject: o.subject, body, auth: o.auth}, {senders: cfg.instruction_senders, maxAgeHours: cfg.instruction_max_age_hours, recipients: Array.isArray(cfg.instruction_recipients) && cfg.instruction_recipients.length ? cfg.instruction_recipients : undefined, now: o.now, seen});
    if (r.ok && o.record) {
      if (!seenFile) { io.err('instruction: --record needs --seen'); return 2; }
      mkdirSync(dirname(seenFile), {recursive: true, mode: 0o700});
      writeFileSync(seenFile, JSON.stringify([...seen, r.id].slice(-LIMITS.maxSeen)), {mode: 0o600});
    }
    io.log(JSON.stringify(r));
    return r.ok ? 0 : 1;
  } catch { io.err('instruction: unexpected error'); return 2; }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
