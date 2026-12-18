#!/usr/bin/env node
// Local-first contact organiser for the AI B2B Networking Skill.
// No network, no dependencies, no storage of its own. It reads one CSV file you point it at and, only if you
// pass --out, writes four files into a folder that is not part of this repository. Contacts are not Ampgent
// Connect accounts: nothing here creates, syncs or uploads anything. Never put real contact data in a git repo.
import {readFileSync, writeFileSync, existsSync, mkdirSync, statSync} from 'node:fs';
import {resolve, relative, sep, dirname, join, isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';

export class ContactError extends Error {
  constructor(code, detail = '') { super(`contacts: ${code}${detail ? ' (' + detail + ')' : ''}`); this.name = 'ContactError'; this.code = code; }
}
export const LIMITS = Object.freeze({maxBytes: 25_000_000, maxRows: 100_000, maxColumns: 40, maxFieldChars: 2000, maxTags: 10});

// ---------- text hygiene ----------
const INVISIBLE = /[\u00AD\u200B-\u200F\u2028\u2029\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;
export function clean(value) {
  return String(value ?? '').normalize('NFC').replace(INVISIBLE, '').replace(/[\t\r\n]+/g, ' ').replace(CONTROL, '').replace(/\s+/g, ' ').trim();
}
const cut = (s, max) => { const a = [...s]; return a.length > max ? [a.slice(0, max).join(''), true] : [s, false]; };
// A spreadsheet treats a cell that starts with one of these as a formula (CSV/formula injection).
export const isFormulaLike = raw => /^[=+\-@\t\r]/.test(raw) || /^\s+[=+\-@]/.test(raw);
// Used on every CSV we write: the apostrophe makes spreadsheets read the cell as text.
export const safeCell = v => { const s = String(v ?? ''); return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; };
export const csvCell = v => { const s = safeCell(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };

// ---------- CSV parsing (bounded) ----------
function detectDelimiter(text) {
  let line = '', q = false;
  for (const ch of text.slice(0, 4000)) { if (ch === '"') q = !q; if (!q && (ch === '\n' || ch === '\r')) { if (line) break; else continue; } line += ch; }
  let best = ',', bestN = 0;
  for (const d of [',', ';', '\t']) { let n = 0, inq = false; for (const ch of line) { if (ch === '"') inq = !inq; else if (!inq && ch === d) n++; } if (n > bestN) { best = d; bestN = n; } }
  return best;
}
export function parseCsv(text, options = {}) {
  const lim = {...LIMITS, ...options};
  if (typeof text !== 'string') throw new ContactError('invalid_input');
  if (Buffer.byteLength(text, 'utf8') > lim.maxBytes) throw new ContactError('too_large');
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  const delim = options.delimiter ?? detectDelimiter(text);
  const rows = []; let row = [], field = '', inQ = false, i = 0;
  const endField = () => { row.push(field); field = ''; if (row.length > lim.maxColumns) throw new ContactError('too_many_columns'); };
  const endRow = () => { endField(); if (!(row.length === 1 && row[0] === '')) rows.push(row); row = []; if (rows.length > lim.maxRows + 1) throw new ContactError('too_many_rows'); };
  while (i < text.length) {
    const ch = text[i];
    if (inQ) { if (ch === '"') { if (text[i + 1] === '"') { field += '"'; i += 2; continue; } inQ = false; i++; continue; } field += ch; i++; continue; }
    if (ch === '"' && field === '') { inQ = true; i++; continue; }
    if (ch === delim) { endField(); i++; continue; }
    if (ch === '\r') { if (text[i + 1] === '\n') i++; endRow(); i++; continue; }
    if (ch === '\n') { endRow(); i++; continue; }
    field += ch; i++;
  }
  if (inQ) throw new ContactError('malformed_csv', 'unterminated quote');
  if (field !== '' || row.length > 0) endRow();
  return rows;
}

// ---------- columns ----------
const SYNONYMS = {
  first_name: ['firstname', 'first', 'givenname'], last_name: ['lastname', 'last', 'surname', 'familyname'],
  name: ['name', 'fullname', 'contactname', 'displayname'], email: ['email', 'emailaddress', 'mail', 'email1', 'workemail'],
  phone: ['phone', 'phonenumber', 'mobile', 'cell', 'tel', 'telephone'], company: ['company', 'organization', 'organisation', 'employer', 'companyname'],
  title: ['title', 'jobtitle', 'role', 'position'], notes: ['notes', 'note', 'comments', 'comment', 'description'],
  last_contact: ['lastcontact', 'lastcontacted', 'lastcontactdate', 'lastinteraction', 'lastspoke', 'lastmet'],
  tags: ['tags', 'tag', 'labels', 'category', 'categories', 'group', 'groups', 'type']
};
export function mapColumns(headers, mapping = {}) {
  const keys = headers.map(h => clean(h).toLowerCase().replace(/[^a-z0-9]/g, ''));
  const out = {};
  for (const [field, names] of Object.entries(SYNONYMS)) {
    const explicit = mapping[field];
    if (explicit !== undefined) {
      const idx = Number.isInteger(explicit) ? explicit : headers.findIndex(h => clean(h).toLowerCase() === String(explicit).toLowerCase());
      if (idx >= 0 && idx < headers.length) out[field] = idx; continue;
    }
    const idx = keys.findIndex(k => names.includes(k));
    if (idx >= 0) out[field] = idx;
  }
  return out;
}

// ---------- normalisation ----------
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const stripMarks = s => s.normalize('NFD').replace(/\p{M}/gu, '');
const HONORIFIC = new Set(['dr', 'mr', 'mrs', 'ms', 'miss', 'prof', 'sir']);
export const nameKey = n => stripMarks(n).toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(t => t.length > 1 && !HONORIFIC.has(t)).sort().join(' ');
const LEGAL = new Set(['inc', 'incorporated', 'llc', 'ltd', 'limited', 'corp', 'corporation', 'co', 'company', 'gmbh', 'plc', 'llp', 'lp', 'pty', 'sa', 'ag', 'bv']);
export function companyKey(c) {
  let t = stripMarks(c).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  if (t[0] === 'the') t.shift();
  while (t.length > 1 && LEGAL.has(t.at(-1))) t.pop();
  return t.join(' ');
}
const MONTHS = {jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12, january: 1, february: 2, march: 3, april: 4, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12};
const validDate = (y, m, d) => { const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d && y >= 1970; };
const iso = (y, m, d) => `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
export function parseDate(text) {
  const s = clean(text); if (!s) return {date: null};
  let m;
  if ((m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(s))) return validDate(+m[1], +m[2], +m[3]) ? {date: iso(+m[1], +m[2], +m[3])} : {date: null, flag: 'invalid_date'};
  if ((m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(s))) {
    const a = +m[1], b = +m[2], y = +m[3];
    if (a > 12 && b <= 12) return validDate(y, b, a) ? {date: iso(y, b, a)} : {date: null, flag: 'invalid_date'};
    if (b > 12 && a <= 12) return validDate(y, a, b) ? {date: iso(y, a, b)} : {date: null, flag: 'invalid_date'};
    if (a <= 12 && b <= 12) return a === b && validDate(y, a, b) ? {date: iso(y, a, b)} : {date: null, flag: 'date_ambiguous'};
    return {date: null, flag: 'invalid_date'};
  }
  if ((m = /^(\d{1,2})\s+([A-Za-z]+)\.?,?\s+(\d{4})$/.exec(s)) && MONTHS[m[2].toLowerCase()]) return validDate(+m[3], MONTHS[m[2].toLowerCase()], +m[1]) ? {date: iso(+m[3], MONTHS[m[2].toLowerCase()], +m[1])} : {date: null, flag: 'invalid_date'};
  if ((m = /^([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/.exec(s)) && MONTHS[m[1].toLowerCase()]) return validDate(+m[3], MONTHS[m[1].toLowerCase()], +m[2]) ? {date: iso(+m[3], MONTHS[m[1].toLowerCase()], +m[2])} : {date: null, flag: 'invalid_date'};
  return {date: null, flag: 'invalid_date'};
}
function phoneOf(raw) {
  const s = clean(raw); if (!s) return {phone: '', key: ''};
  const digits = s.replace(/\D/g, ''), plus = s.startsWith('+') || s.startsWith('00');
  const d = s.startsWith('00') ? digits.slice(2) : digits;
  if (d.length < 7 || d.length > 15) return {phone: '', key: '', flag: 'invalid_phone'};
  return {phone: (plus ? '+' : '') + d, key: d.slice(-10)};
}
const DNC = ['do not contact', 'dnc', 'unsubscribed', 'opted out', 'opt out', 'closed', 'no contact'];
export function normalizeRow(raw, rowNumber, now) {
  const flags = new Set(), text = f => clean(raw[f]);
  for (const f of ['name', 'first_name', 'last_name', 'company', 'title', 'notes', 'tags']) if (raw[f] && isFormulaLike(String(raw[f]))) flags.add('formula_like');
  let [name, cutName] = cut([text('name') || [text('first_name'), text('last_name')].filter(Boolean).join(' ')].join(''), 200);
  const PLAIN = /^[\p{L}][\p{L}\p{M}'’. -]*$/u, comma = /^([^,]+),\s*([^,]+)$/.exec(name); if (comma && PLAIN.test(comma[1].trim()) && PLAIN.test(comma[2].trim())) { name = clean(comma[2] + ' ' + comma[1]); flags.add('name_reordered'); }
  const toks = name.split(' ').filter(Boolean);
  const cols = !flags.has('name_reordered'), first = (cols && text('first_name')) || toks[0] || '', last = (cols && text('last_name')) || (toks.length > 1 ? toks.at(-1) : '');
  const emails = clean(raw.email).split(/[;,\s]+/).filter(Boolean).map(e => e.replace(/^mailto:/i, '').toLowerCase());
  const good = emails.filter(e => EMAIL.test(e) && e.length <= 254);
  if (emails.length && !good.length) flags.add('invalid_email'); if (new Set(good).size > 1) flags.add('multiple_emails');
  const ph = phoneOf(raw.phone); if (ph.flag) flags.add(ph.flag);
  const dt = parseDate(raw.last_contact); if (dt.flag) flags.add(dt.flag);
  let lastContact = dt.date; if (lastContact && lastContact > now) { lastContact = null; flags.add('date_in_future'); }
  const [company, cutCo] = cut(text('company'), 200), [title, cutTi] = cut(text('title'), 200), [notes, cutNo] = cut(text('notes'), 2000);
  if (cutName || cutCo || cutTi || cutNo) flags.add('field_truncated');
  const tags = [...new Set(String(raw.tags ?? '').split(/[;,|]/).map(t => clean(t).toLowerCase().slice(0, 40)).filter(Boolean))].slice(0, LIMITS.maxTags);
  const blob = [...tags, notes.toLowerCase()].join(' | ');
  const closed = tags.some(t => DNC.includes(t)) || DNC.some(p => ('|' + blob + '|').includes(p));
  if (closed) flags.add('do_not_contact');
  const rec = {row: rowNumber, name, first_name: first, last_name: last, email: good[0] ?? '', phone: ph.phone, phone_key: ph.key, company, company_key: companyKey(company), title, notes, last_contact: lastContact, tags, flags: [...flags].sort()};
  return rec;
}

// ---------- categories, stages ----------
export const DEFAULT_RULES = [
  ['client', ['client', 'customer']], ['prospect', ['prospect', 'lead']], ['partner', ['partner', 'reseller', 'agency', 'integrator', 'affiliate']],
  ['investor', ['investor', 'venture', 'angel']], ['recruiter', ['recruiter', 'talent acquisition', 'headhunter']], ['mentor', ['mentor', 'advisor', 'adviser', 'coach']],
  ['vendor', ['vendor', 'supplier', 'contractor']], ['peer', ['peer', 'colleague', 'friend', 'classmate']]
];
const wordRegex = new Map();
const has = (hay, word) => { let re = wordRegex.get(word); if (!re) { re = new RegExp(`(^|[^a-z])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`); wordRegex.set(word, re); } return re.test(hay); };
export function categorize(rec, rules = DEFAULT_RULES) {
  for (const [cat, words] of rules) { const w = words.find(w => rec.tags.some(t => t === cat || has(t, w))); if (w) return {category: cat, source: 'tag', match: w}; }
  for (const [cat, words] of rules) { const w = words.find(w => has(rec.title.toLowerCase(), w)); if (w) return {category: cat, source: 'title', match: w}; }
  for (const [cat, words] of rules) { const w = words.find(w => has(rec.notes.toLowerCase(), w)); if (w) return {category: cat, source: 'notes', match: w}; }
  return {category: 'uncategorized', source: 'none', match: ''};
}
const day = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86400000;
export const STEPS = {new: 'Find a reason to reach out; check for a mutual connection', active: 'Move the next concrete step forward', warm: 'Follow up with something useful', dormant: 'Reconnect with a specific, low-pressure note', closed: 'Do not contact'};
export function stage(rec, now) {
  if (rec.flags.includes('do_not_contact')) return 'closed';
  if (!rec.last_contact) return 'new';
  const days = day(now) - day(rec.last_contact);
  return days <= 30 ? 'active' : days <= 180 ? 'warm' : 'dormant';
}
const VALUABLE = new Set(['client', 'partner', 'prospect', 'investor']);
export const priorityOf = (cat, st) => st === 'closed' ? 0 : VALUABLE.has(cat) && st !== 'active' ? 3 : cat !== 'uncategorized' ? 2 : 1;

// ---------- de-duplication (deterministic, explainable) ----------
export function dedupe(records) {
  const parent = records.map((_, i) => i), find = i => { let r = i; while (parent[r] !== r) r = parent[r]; while (parent[i] !== r) { const n = parent[i]; parent[i] = r; i = n; } return r; };
  const reasonPairs = []; // [member index, reason]: which rule linked this record to the first record of its key group
  const groupBy = keyOf => { const m = new Map(); records.forEach((r, i) => { const k = keyOf(r); if (k) { if (!m.has(k)) m.set(k, []); m.get(k).push(i); } }); return [...m.values()].filter(v => v.length > 1); };
  // Linking every member to the first one is enough to join the group and keeps the work linear, even for a hostile file
  // where tens of thousands of rows share one key.
  const rule = (reason, keyOf) => { for (const g of groupBy(keyOf)) for (let y = 1; y < g.length; y++) {
    const ra = find(g[0]), rb = find(g[y]); if (ra !== rb) parent[Math.max(ra, rb)] = Math.min(ra, rb);
    reasonPairs.push([g[0], reason]);
  } };
  rule('same email', r => r.email);
  rule('same name and company', r => nameKey(r.name) && r.company_key && nameKey(r.name) + '|' + r.company_key);
  rule('same name and phone', r => nameKey(r.name) && r.phone_key && nameKey(r.name) + '|' + r.phone_key);
  const reasonsByRoot = new Map(); for (const [i, reason] of reasonPairs) { const r = find(i); if (!reasonsByRoot.has(r)) reasonsByRoot.set(r, new Set()); reasonsByRoot.get(r).add(reason); }
  const groups = new Map(); records.forEach((_, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); });
  const list = [...groups.values()];
  const clusters = list.filter(g => g.length > 1).map(g => ({rows: g.map(i => records[i].row), reasons: [...(reasonsByRoot.get(find(g[0])) ?? [])].sort()}));
  // Possible duplicates are only suggestions and are never merged automatically.
  const possible = [];
  const loose = (reason, keyOf) => { const m = new Map(); list.forEach(g => { const k = keyOf(records[g[0]]); if (k) { if (!m.has(k)) m.set(k, []); m.get(k).push(g[0]); } }); for (const v of m.values()) if (v.length > 1) possible.push({rows: v.map(i => records[i].row), reason}); };
  loose('same name, different or missing company', r => nameKey(r.name).includes(' ') && nameKey(r.name));
  loose('same phone, different people (shared line?)', r => r.phone_key);
  return {groups: list, clusters, possible};
}
export function mergeGroup(records, group) {
  const rs = group.map(i => records[i]);
  const filled = r => ['name', 'email', 'phone', 'company', 'title', 'notes', 'last_contact'].filter(k => r[k]).length;
  const primary = [...rs].sort((a, b) => filled(b) - filled(a) || a.row - b.row)[0];
  const out = {...primary, tags: [...new Set(rs.flatMap(r => r.tags))].slice(0, LIMITS.maxTags), flags: [...new Set(rs.flatMap(r => r.flags))]};
  for (const k of ['email', 'phone', 'phone_key', 'company', 'company_key', 'title']) if (!out[k]) out[k] = rs.find(r => r[k])?.[k] ?? '';
  out.notes = [...new Set(rs.map(r => r.notes).filter(Boolean))].join(' | ').slice(0, 2000);
  out.last_contact = rs.map(r => r.last_contact).filter(Boolean).sort().at(-1) ?? null;
  if (rs.length > 1) { out.flags.push('merged'); out.merged_rows = rs.map(r => r.row).sort((a, b) => a - b); }
  out.flags = [...new Set(out.flags)].sort();
  return out;
}

// ---------- relationship strength (dates and direction only; never message content) ----------
// Input is a minimal CSV with the columns date,direction,type for ONE relationship. Any other column is ignored and
// never read into memory beyond the parser. The score is a documented rubric, not a prediction: see procedures/relationship-strength.md.
const DIRECTIONS = {in: 'in', inbound: 'in', received: 'in', out: 'out', outbound: 'out', sent: 'out', both: 'both', mutual: 'both'};
const KINDS = new Set(['meeting', 'call', 'message', 'email', 'other']);
export const STRENGTH_WINDOW_DAYS = 180;
export function relationshipStrength(text, {now = new Date().toISOString().slice(0, 10), limits = {}} = {}) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(now)) throw new ContactError('invalid_now');
  const rows = parseCsv(text, limits); if (rows.length < 1) throw new ContactError('no_data');
  const header = rows[0].map(h => clean(h).toLowerCase()), at = n => header.indexOf(n);
  if (at('date') < 0 || at('direction') < 0) throw new ContactError('no_recognisable_columns', 'need date and direction columns');
  const iType = at('type'), skipped = {bad_date: 0, future_date: 0, bad_direction: 0, bad_type: 0};
  const events = [];
  for (const cells of rows.slice(1)) {
    if (!cells.some(c => clean(c))) continue;
    const d = parseDate(cells[at('date')] ?? ''), dir = DIRECTIONS[clean(cells[at('direction')] ?? '').toLowerCase()];
    const kind = iType < 0 ? 'message' : (clean(cells[iType] ?? '').toLowerCase() || 'message');
    if (!d.date) { skipped.bad_date++; continue; }
    if (d.date > now) { skipped.future_date++; continue; }
    if (!dir) { skipped.bad_direction++; continue; }
    if (!KINDS.has(kind)) { skipped.bad_type++; continue; }
    events.push({date: d.date, dir, kind});
  }
  const counts = {meeting_or_call: 0, message_in: 0, message_out: 0};
  const recent = events.filter(e => day(now) - day(e.date) <= STRENGTH_WINDOW_DAYS);
  // A meeting or call is two-way by nature; messages count in the direction they went.
  let inbound = 0, outbound = 0;
  for (const e of recent) {
    if (e.kind === 'meeting' || e.kind === 'call' || e.dir === 'both') { counts.meeting_or_call++; inbound++; outbound++; }
    else if (e.dir === 'in') { counts.message_in++; inbound++; } else { counts.message_out++; outbound++; }
  }
  const last = events.map(e => e.date).sort().at(-1) ?? null;
  const daysSince = last ? day(now) - day(last) : null;
  const recency = last === null ? 0 : daysSince <= 14 ? 40 : daysSince <= 30 ? 32 : daysSince <= 90 ? 20 : daysSince <= 180 ? 10 : daysSince <= 365 ? 4 : 0;
  const days = new Set(recent.map(e => e.date)).size;
  const frequency = days === 0 ? 0 : days === 1 ? 8 : days <= 3 ? 16 : days <= 7 ? 24 : 30;
  const reciprocity = inbound === 0 || outbound === 0 ? 0 : Math.round(30 * Math.min(inbound, outbound) / Math.max(inbound, outbound));
  const score = recency + frequency + reciprocity;
  const band = events.length === 0 ? 'none' : score >= 70 ? 'strong' : score >= 40 ? 'moderate' : score >= 15 ? 'weak' : 'faint';
  const oneWay = events.length > 0 && recent.length > 0 && (inbound === 0 || outbound === 0);
  return {as_of: now, events_used: events.length, events_skipped: skipped, last_interaction: last, days_since_last: daysSince, interactions_in_window: recent.length, active_days_in_window: days,
    counts_in_window: counts, recency, frequency, reciprocity, score, band, one_way: oneWay,
    note: oneWay ? 'Only one side has been active recently; treat as outreach, not yet a relationship.' : ''};
}

// ---------- the import pipeline ----------
export function importContacts(text, {now = new Date().toISOString().slice(0, 10), mapping = {}, rules = DEFAULT_RULES, limits = {}} = {}) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(now)) throw new ContactError('invalid_now');
  const rows = parseCsv(text, limits); if (rows.length < 2) throw new ContactError('no_data');
  const header = rows[0], cols = mapColumns(header, mapping);
  if (cols.name === undefined && cols.first_name === undefined && cols.last_name === undefined && cols.email === undefined) throw new ContactError('no_recognisable_columns');
  const records = []; let skipped = 0, ragged = 0;
  rows.slice(1).forEach((cells, n) => {
    if (cells.length !== header.length) ragged++;
    const raw = {}; for (const [f, idx] of Object.entries(cols)) raw[f] = cells[idx] ?? '';
    if (!Object.values(raw).some(v => clean(v))) { skipped++; return; }
    const rec = normalizeRow(raw, n + 2, now);
    if (!rec.name && !rec.email) { skipped++; return; }
    records.push(rec);
  });
  const d = dedupe(records);
  const merged = d.groups.map(g => mergeGroup(records, g)).sort((a, b) => a.row - b.row).map(r => {
    const c = categorize(r, rules), st = stage(r, now);
    return {...r, category: c.category, category_source: c.source, category_match: c.match, stage: st, next_step: STEPS[st], priority: priorityOf(c.category, st)};
  });
  const count = (arr, f) => arr.reduce((m, x) => (m[f(x)] = (m[f(x)] ?? 0) + 1, m), {});
  const flagCount = {}; for (const r of records) for (const f of r.flags) flagCount[f] = (flagCount[f] ?? 0) + 1;
  const report = {as_of: now, rows_read: rows.length - 1, rows_skipped: skipped, ragged_rows: ragged, imported: records.length, contacts_after_merge: merged.length, duplicate_groups: d.clusters.length, possible_duplicate_groups: d.possible.length,
    by_category: count(merged, r => r.category), by_stage: count(merged, r => r.stage), flags: flagCount, mapped_columns: Object.fromEntries(Object.entries(cols).map(([k, i]) => [k, clean(header[i])]))};
  return {contacts: merged, clusters: d.clusters, possible: d.possible, report};
}

// ---------- outputs ----------
const mdCell = v => safeCell(String(v ?? '')).replace(/[|<>`\\]/g, c => '\\' + c).replace(/[\r\n]+/g, ' ');
const display = r => { const f = r.first_name || r.name.split(' ')[0] || 'Unknown', l = r.last_name ? ' ' + [...r.last_name][0] + '.' : ''; return f + l; };
export function pipelineMarkdown(contacts, {top = 25, details = false} = {}) {
  const live = contacts.filter(c => c.priority > 0).sort((a, b) => b.priority - a.priority || (a.last_contact ?? '').localeCompare(b.last_contact ?? '') || a.row - b.row).slice(0, top);
  const head = details ? '| Person | Company | Category | Stage | Last contact | Next step | Email | Phone |\n|---|---|---|---|---|---|---|---|' : '| Person | Company | Category | Stage | Last contact | Next step |\n|---|---|---|---|---|---|';
  const lines = live.map(c => `| ${mdCell(display(c))} | ${mdCell(c.company)} | ${c.category} | ${c.stage} | ${c.last_contact ?? ''} | ${mdCell(c.next_step)} |` + (details ? ` ${mdCell(c.email)} | ${mdCell(c.phone)} |` : ''));
  return `# Relationship pipeline (from a local import)\n\nSynthetic or personal data. Do not commit. Closed contacts are excluded. Highest priority first, then longest since last contact.\n\n${head}\n${lines.join('\n')}\n`;
}
export function cleanedCsv(contacts) {
  const cols = ['name', 'email', 'phone', 'company', 'title', 'category', 'category_reason', 'stage', 'last_contact', 'tags', 'notes', 'flags'];
  const view = c => ({...c, category_reason: c.category_source === 'none' ? '' : `${c.category_source}: ${c.category_match}`});
  return [cols.join(','), ...contacts.map(view).map(c => cols.map(k => csvCell(Array.isArray(c[k]) ? c[k].join('; ') : c[k] ?? '')).join(','))].join('\n') + '\n';
}
export function duplicatesMarkdown(result, details = false) {
  const nm = new Map(result.contacts.flatMap(c => [[c.row, c], ...(c.merged_rows ?? []).map(r => [r, c])]));
  const who = r => { const c = nm.get(r); return c ? mdCell(display(c)) + (details && c.email ? ` <${mdCell(c.email)}>` : '') : 'row ' + r; };
  const a = result.clusters.map(c => `- Merged rows ${c.rows.join(', ')} (${c.reasons.join('; ')}): ${who(c.rows[0])}`);
  const b = result.possible.map(c => `- Possible duplicate rows ${c.rows.join(', ')} (${c.reason}), not merged: ${c.rows.map(who).join(' / ')}`);
  return `# Duplicate review\n\n## Merged automatically\n${a.join('\n') || '- none'}\n\n## Please check by hand (not merged)\n${b.join('\n') || '- none'}\n`;
}

// ---------- command line ----------
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const IGNORED = ['work', 'scratch', 'private', 'accounts', 'chron', 'logs', 'imports'];
export function checkOutputDir(dir) {
  const abs = resolve(dir), rel = relative(REPO, abs);
  if (!(rel.startsWith('..') || isAbsolute(rel)) && !(rel !== '' && IGNORED.includes(rel.split(sep)[0])))
    throw new ContactError('unsafe_output_location', 'choose a folder outside this repository, or one under an ignored folder such as work/ or imports/');
  return abs;
}
function args(argv) {
  const o = {_: []};
  for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === '--details' || a === '--force' || a === '--help') o[a.slice(2)] = true; else if (['--out', '--now', '--mapping'].includes(a)) { o[a.slice(2)] = argv[++i]; if (o[a.slice(2)] === undefined) throw new ContactError('usage', a + ' needs a value'); } else if (a.startsWith('--')) throw new ContactError('usage', 'unknown option ' + a); else o._.push(a); }
  return o;
}
const HELP = `Usage: node tools/contacts.mjs strength <history.csv> [--now YYYY-MM-DD]   (columns date,direction,type for one relationship; dates and direction only)\n       node tools/contacts.mjs import <file.csv> [--out <folder>] [--now YYYY-MM-DD] [--mapping '{"email":"Work Email"}'] [--details] [--force]
Reads one local CSV, normalises it, merges certain duplicates, flags possible ones, categorises and stages contacts.
Prints counts only. With --out it writes cleaned.csv, pipeline.md, duplicates.md and report.json (never over existing files unless --force).
--details adds emails and phone numbers to pipeline.md and duplicates.md. Nothing is sent anywhere.`;
export function main(argv, io = {log: console.log, err: console.error}) {
  try {
    const o = args(argv);
    if (o.help || o._.length === 0) { io.log(HELP); return o.help ? 0 : 2; }
    if (!['import', 'strength'].includes(o._[0]) || o._.length !== 2) throw new ContactError('usage', 'expected: import <file.csv> or strength <history.csv>');
    const file = resolve(o._[1]); let st; try { st = statSync(file); } catch { throw new ContactError('file_not_found'); }
    if (!st.isFile()) throw new ContactError('file_not_found');
    if (st.size > LIMITS.maxBytes) throw new ContactError('too_large');
    if (o._[0] === 'strength') { io.log(JSON.stringify(relationshipStrength(readFileSync(file, 'utf8'), {now: o.now}), null, 2)); return 0; }
    let mapping = {}; if (o.mapping) { try { mapping = JSON.parse(o.mapping); } catch { throw new ContactError('usage', '--mapping must be JSON'); } if (!mapping || typeof mapping !== 'object' || Array.isArray(mapping)) throw new ContactError('usage', '--mapping must be a JSON object'); }
    const outDir = o.out ? checkOutputDir(o.out) : null;
    const files = outDir ? ['cleaned.csv', 'pipeline.md', 'duplicates.md', 'report.json'] : [];
    if (outDir && !o.force) for (const f of files) if (existsSync(join(outDir, f))) throw new ContactError('would_overwrite', f + ' exists; use --force');
    const result = importContacts(readFileSync(file, 'utf8'), {now: o.now, mapping});
    io.log(JSON.stringify(result.report, null, 2));
    if (outDir) {
      mkdirSync(outDir, {recursive: true, mode: 0o700});
      const w = (n, c) => writeFileSync(join(outDir, n), c, {mode: 0o600});
      w('cleaned.csv', cleanedCsv(result.contacts)); w('pipeline.md', pipelineMarkdown(result.contacts, {details: !!o.details}));
      w('duplicates.md', duplicatesMarkdown(result, !!o.details)); w('report.json', JSON.stringify(result.report, null, 2) + '\n');
      io.log(`Wrote ${files.join(', ')} to ${outDir}`);
    }
    return 0;
  } catch (e) {
    if (e instanceof ContactError) { io.err(e.message); return 2; }
    io.err('contacts: unexpected error'); return 1;
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
