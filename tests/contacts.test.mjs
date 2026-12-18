import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, existsSync, writeFileSync, readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {relationshipStrength, parseCsv, importContacts, cleanedCsv, pipelineMarkdown, duplicatesMarkdown, safeCell, parseDate, nameKey, companyKey, checkOutputDir, main, ContactError, LIMITS} from '../tools/contacts.mjs';
// The fixture stays plain ASCII; invisible and bidirectional characters are injected here so no hidden characters are committed.
const fixture = readFileSync(new URL('./fixtures/contacts-synthetic.csv', import.meta.url), 'utf8').replace('{{RLO}}', '\u202e').replace('{{PDF}}', '\u202c').replace('{{ZWSP}}', '\u200b');
const NOW = '2026-12-10';
const run = (text = fixture, opts = {}) => importContacts(text, {now: NOW, ...opts});
const byName = (r, n) => r.contacts.find(c => c.name === n);

test('parser handles quotes, embedded newlines, CRLF, BOM, other delimiters and blank lines', () => {
  assert.deepEqual(parseCsv('\uFEFFa,b\r\n"x, y","line1\nline2"\r\n\r\n"q ""z"""'), [['a', 'b'], ['x, y', 'line1\nline2'], ['q "z"']]);
  assert.deepEqual(parseCsv('a;b\n1;2\n'), [['a', 'b'], ['1', '2']]);
  assert.deepEqual(parseCsv('a\tb\n1\t2'), [['a', 'b'], ['1', '2']]);
  assert.deepEqual(parseCsv('say "hi",b\n'), [['say "hi"', 'b']], 'a stray quote inside an unquoted field is literal');
});

test('parser is bounded: bytes, rows, columns, and an unterminated quote fail closed', () => {
  assert.throws(() => parseCsv('a'.repeat(LIMITS.maxBytes + 1)), {code: 'too_large'});
  assert.throws(() => parseCsv('a\n' + 'x\n'.repeat(LIMITS.maxRows + 1)), {code: 'too_many_rows'});
  assert.throws(() => parseCsv(Array.from({length: LIMITS.maxColumns + 1}, (_, i) => 'c' + i).join(',') + '\n1'), {code: 'too_many_columns'});
  assert.throws(() => parseCsv('a,b\n"open,2'), {code: 'malformed_csv'});
  assert.throws(() => parseCsv(42), {code: 'invalid_input'});
  assert.throws(() => importContacts('a,b\n1,2', {now: NOW}), {code: 'no_recognisable_columns'});
  assert.throws(() => importContacts('name\n', {now: NOW}), {code: 'no_data'});
  assert.throws(() => importContacts(fixture, {now: 'yesterday'}), {code: 'invalid_now'});
});

test('fixture import: counts, certain merges, possible duplicates are not merged', () => {
  const r = run();
  assert.equal(r.report.rows_read, 13);
  assert.equal(r.report.rows_skipped, 1, 'the row of empty fields');
  assert.equal(r.report.imported, 12);
  assert.equal(r.report.contacts_after_merge, 10);
  assert.equal(r.report.duplicate_groups, 2);
  assert.deepEqual(r.clusters.map(c => c.rows), [[2, 3], [6, 7]]);
  assert.deepEqual(r.clusters[0].reasons, ['same email']);
  assert.deepEqual(r.clusters[1].reasons, ['same name and company']);
  const sam = byName(r, 'Sam Kim');
  assert.equal(sam.email, 'sam.kim@example.test'); assert.equal(sam.phone, '+14165550101'); assert.deepEqual(sam.merged_rows, [2, 3]);
  assert.equal(sam.last_contact, '2026-11-20', 'the most recent contact wins');
  assert.equal(r.possible.length, 1); assert.equal(r.possible[0].reason, 'same name, different or missing company'); assert.deepEqual(r.possible[0].rows, [8, 9]);
  assert.equal(r.contacts.filter(c => c.name === 'Dana Wright').length, 2, 'same name at different companies stays separate');
});

test('categories, stages and priority are explainable and deterministic', () => {
  const r = run();
  const c = n => byName(r, n);
  assert.deepEqual([c('Sam Kim').category, c('Sam Kim').category_source], ['prospect', 'tag']);
  assert.equal(c('Priya Mehta').category, 'mentor'); assert.equal(c('Alex Rivera').category, 'client'); assert.equal(c('Lee Tran').category, 'partner');
  assert.deepEqual([c('Jordan Blake').category, c('Jordan Blake').category_source], ['recruiter', 'title']);
  assert.equal(c('Casey Ortiz').category, 'vendor');
  assert.equal(c('Sam Kim').stage, 'active'); assert.equal(c('Alex Rivera').stage, 'active');
  assert.equal(c('Priya Mehta').stage, 'dormant'); assert.equal(c('Lee Tran').stage, 'dormant');
  assert.equal(c('Dana Wright').stage === 'dormant' || c('Dana Wright').stage === 'new', true);
  assert.equal(c('Taylor Ng').stage, 'closed'); assert.equal(c('Taylor Ng').priority, 0); assert.match(c('Taylor Ng').next_step, /Do not contact/);
  assert.equal(c('Lee Tran').priority, 3, 'dormant partner is the top priority');
  assert.equal(JSON.stringify(run()), JSON.stringify(run()), 'same input, same output');
  const rows = parseCsv(fixture), plain = cells => cells.map(c => '"' + c.replace(/"/g, '""') + '"').join(',');
  const reversed = [plain(rows[0]), ...rows.slice(1).reverse().map(plain)].join('\n');
  const back = run(reversed);
  assert.equal(back.report.duplicate_groups, 2, 'row order does not change which duplicates are found');
  assert.equal(back.report.contacts_after_merge, 10);
  assert.deepEqual(Object.keys(back.report.by_category).sort(), Object.keys(run().report.by_category).sort());
});

test('dates: ISO, spelled months and day-first when unambiguous; ambiguous, invalid and future dates are refused with a flag', () => {
  assert.deepEqual(parseDate('2026-02-03'), {date: '2026-02-03'}); assert.deepEqual(parseDate('3 Feb 2026'), {date: '2026-02-03'});
  assert.deepEqual(parseDate('February 3, 2026'), {date: '2026-02-03'}); assert.deepEqual(parseDate('25/12/2025'), {date: '2025-12-25'}); assert.deepEqual(parseDate('12/25/2025'), {date: '2025-12-25'});
  assert.equal(parseDate('06/07/2026').flag, 'date_ambiguous'); assert.equal(parseDate('2026-02-30').flag, 'invalid_date'); assert.equal(parseDate('soon').flag, 'invalid_date'); assert.equal(parseDate('').date, null);
  const r = run('name,last contact\nAva Fox,2099-01-01\nBo Li,06/07/2026\n');
  assert.equal(byName(r, 'Ava Fox').last_contact, null); assert.ok(byName(r, 'Ava Fox').flags.includes('date_in_future')); assert.ok(byName(r, 'Bo Li').flags.includes('date_ambiguous'));
});

test('normalisation: emails, phones, names, companies, invisible characters, truncation', () => {
  const r = run();
  const taylor = byName(r, 'Taylor Ng'); assert.equal(taylor.email, ''); assert.ok(taylor.flags.includes('invalid_email') && taylor.flags.includes('invalid_phone'));
  assert.ok(byName(r, 'Alex Rivera'), '"Last, First" is reordered'); assert.ok(byName(r, 'Alex Rivera').flags.includes('name_reordered'));
  assert.match(byName(r, 'Alex Rivera').notes, /Quoted, with a comma and a newline inside/);
  const casey = byName(r, 'Casey Ortiz'); assert.doesNotMatch(casey.notes, /[\u202e\u202c\u200b]/); assert.equal(casey.notes, 'bidi and zero-width text'); assert.ok(casey.flags.includes('invalid_date'));
  assert.equal(nameKey('Dr. Sam  K. Kim'), nameKey('Kim Sam')); assert.equal(nameKey('José Núñez'), nameKey('Jose Nunez'));
  assert.equal(companyKey('The Acme Partners, Inc.'), 'acme partners'); assert.equal(companyKey('Café Müller GmbH'), 'cafe muller'); assert.equal(companyKey('Co'), 'co');
  const long = run('name,email,notes\nZed Yu,zed@example.test,' + 'n'.repeat(5000) + '\n');
  assert.equal(long.contacts[0].notes.length, 2000); assert.ok(long.contacts[0].flags.includes('field_truncated'));
  const multi = run('name,email\nMia Ruiz,"mia@example.test; other@example.test"\n'); assert.equal(multi.contacts[0].email, 'mia@example.test'); assert.ok(multi.contacts[0].flags.includes('multiple_emails'));
});

test('formula injection: flagged on import, neutralised in every file we write', () => {
  const r = run();
  const bad = r.contacts.find(c => c.flags.includes('formula_like')); assert.ok(bad, 'the hyperlink and cmd row is flagged'); assert.ok(!bad.flags.includes('name_reordered'), 'a formula with a comma is not mistaken for "Last, First"'); assert.match(bad.name, /^=HYPERLINK/);
  assert.equal(safeCell('=1+1'), "'=1+1"); assert.equal(safeCell('+1 416'), "'+1 416"); assert.equal(safeCell('-x'), "'-x"); assert.equal(safeCell('@SUM(A1)'), "'@SUM(A1)"); assert.equal(safeCell('\tx'), "'\tx"); assert.equal(safeCell('plain'), 'plain');
  const csv = cleanedCsv(r.contacts); assert.match(csv, /category_reason/); assert.match(csv, /tag: prospect/); assert.match(csv, /title: recruiter/);
  const records = parseCsv(csv);
  for (const row of records.slice(1)) for (const cell of row) assert.doesNotMatch(cell, /^[=+\-@\t\r]/, 'no cell may start like a formula: ' + cell.slice(0, 20));
  assert.match(csv, /'=HYPERLINK/); assert.match(csv, /'\+14165550101|'\+1/);
  const md = pipelineMarkdown(r.contacts); assert.doesNotMatch(md, /<script|\|\s*[=+@]|\|\s*-[^-\s]/, 'pasted into a spreadsheet, no table cell may start like a formula'); assert.match(md, /'=HYPERLINK/); assert.doesNotMatch(md, /Rivera, Alex/); assert.match(md, /Alex R\./);
});

test('outputs: minimal by default (no emails or phone numbers), details only on request, closed contacts excluded', () => {
  const r = run();
  const md = pipelineMarkdown(r.contacts);
  assert.doesNotMatch(md, /@example\.test|\+1416|Taylor/); assert.match(md, /Lee T\./); assert.match(md, /\| Sam K\. \|/);
  const withDetails = pipelineMarkdown(r.contacts, {details: true}); assert.match(withDetails, /sam\.kim@example\.test/);
  assert.ok(md.indexOf('Lee T.') < md.indexOf('Priya M.'), 'priority 3 sorts before priority 2');
  assert.doesNotMatch(duplicatesMarkdown(r), /@example\.test/); assert.match(duplicatesMarkdown(r, true), /@example\.test/);
  assert.match(duplicatesMarkdown(r), /Please check by hand/);
  assert.doesNotMatch(JSON.stringify(r.report), /@|example\.test|Kim|Mehta/, 'the report has counts only');
});

test('CLI: prints counts only, writes four files outside the repo, refuses unsafe locations and overwrites', () => {
  const dir = mkdtempSync(join(tmpdir(), 'contacts-')), out = join(dir, 'out'), csv = join(dir, 'in.csv'); writeFileSync(csv, fixture);
  const logs = [], errs = [], io = {log: s => logs.push(s), err: s => errs.push(s)};
  assert.equal(main(['import', csv, '--out', out, '--now', NOW], io), 0, errs.join());
  assert.deepEqual(readdirSync(out).sort(), ['cleaned.csv', 'duplicates.md', 'pipeline.md', 'report.json']);
  assert.doesNotMatch(logs.join('\n'), /@example\.test|Kim|Mehta/, 'stdout carries no personal data');
  assert.equal(main(['import', csv, '--out', out, '--now', NOW], {log() {}, err: s => errs.push(s)}), 2); assert.match(errs.at(-1), /would_overwrite/);
  assert.equal(main(['import', csv, '--out', out, '--now', NOW, '--force'], {log() {}, err() {}}), 0);
  const repo = new URL('..', import.meta.url).pathname;
  assert.throws(() => checkOutputDir(join(repo, 'tools')), {code: 'unsafe_output_location'}); assert.throws(() => checkOutputDir(repo), {code: 'unsafe_output_location'}); assert.throws(() => checkOutputDir(join(repo, 'playbooks')), {code: 'unsafe_output_location'});
  assert.doesNotThrow(() => checkOutputDir(join(repo, 'imports', 'mine'))); assert.doesNotThrow(() => checkOutputDir(join(repo, 'work', 'a')));
  assert.equal(main(['import', csv, '--out', join(repo, 'tools', 'x')], {log() {}, err: s => errs.push(s)}), 2); assert.equal(existsSync(join(repo, 'tools', 'x')), false);
  assert.equal(main(['import', join(dir, 'missing.csv')], {log() {}, err: s => errs.push(s)}), 2); assert.match(errs.at(-1), /file_not_found/);
  assert.equal(main(['import', csv, '--mapping', '[1]'], {log() {}, err: s => errs.push(s)}), 2);
  assert.equal(main(['import', csv, '--bogus'], {log() {}, err: s => errs.push(s)}), 2);
  assert.equal(main(['--help'], {log() {}, err() {}}), 0);
  const big = join(dir, 'big.csv'); writeFileSync(big, 'name\n' + 'x'.repeat(LIMITS.maxBytes)); assert.equal(main(['import', big], {log() {}, err: s => errs.push(s)}), 2); assert.match(errs.at(-1), /too_large/);
  const proc = spawnSync(process.execPath, [new URL('../tools/contacts.mjs', import.meta.url).pathname, 'import', csv, '--now', NOW], {encoding: 'utf8'});
  assert.equal(proc.status, 0, proc.stderr); assert.match(proc.stdout, /"contacts_after_merge": 10/);
});


test('limits: 100,000 rows and 25 MB, still bounded', () => {
  assert.equal(LIMITS.maxRows, 100_000); assert.equal(LIMITS.maxBytes, 25_000_000);
  assert.throws(() => parseCsv('a\n' + 'x\n'.repeat(100_001)), {code: 'too_many_rows'});
  assert.equal(parseCsv('a\n' + 'x\n'.repeat(100_000)).length, 100_001, 'exactly the cap is accepted');
});

test('a large synthetic address book (generated here, not committed) imports quickly and safely', () => {
  const lines = ['name,email,company,last contact,tags'];
  for (let i = 0; i < 60_000; i++) lines.push(`Person${i.toString(36)} Surname${(i * 7).toString(36)},user${i}@example.test,Company ${i % 700},2026-0${1 + (i % 9)}-1${i % 9},${i % 5 === 0 ? 'client' : ''}`);
  const text = lines.join('\n');
  assert.ok(Buffer.byteLength(text) > 4_000_000, 'larger than the old 2 MB cap');
  const t0 = Date.now(); const r = run(text); const ms = Date.now() - t0;
  assert.equal(r.report.rows_read, 60_000); assert.ok(r.report.imported === 60_000);
  assert.ok(ms < 15_000, 'finished in ' + ms + ' ms');
  assert.ok(cleanedCsv(r.contacts).length > 1_000_000);
});

test('a hostile file where every row shares one email does not blow up (linear grouping)', () => {
  const lines = ['name,email']; for (let i = 0; i < 50_000; i++) lines.push(`Person${i.toString(36)} Same,same@example.test`);
  const t0 = Date.now(); const r = run(lines.join('\n')); const ms = Date.now() - t0;
  assert.equal(r.report.contacts_after_merge, 1); assert.deepEqual(r.clusters[0].reasons, ['same email']); assert.equal(r.clusters[0].rows.length, 50_000);
  assert.ok(ms < 10_000, 'finished in ' + ms + ' ms');
});

const hist = rows => 'date,direction,type\n' + rows.map(r => r.join(',')).join('\n') + '\n';
const strength = (rows, now = NOW) => relationshipStrength(hist(rows), {now});
test('relationship strength: recent, frequent, two-way history is strong', () => {
  const r = strength([['2026-12-08', 'both', 'meeting'], ['2026-12-01', 'out', 'message'], ['2026-12-02', 'in', 'message'], ['2026-11-20', 'out', 'email'], ['2026-11-21', 'in', 'email'], ['2026-11-01', 'both', 'call']]);
  assert.equal(r.recency, 40); assert.equal(r.frequency, 24); assert.equal(r.reciprocity, 30); assert.equal(r.score, 94); assert.equal(r.band, 'strong'); assert.equal(r.one_way, false);
  assert.equal(r.last_interaction, '2026-12-08'); assert.equal(r.days_since_last, 2);
});
test('relationship strength: one-way outreach is weak and says so; old history fades; empty is none', () => {
  const oneWay = strength([['2026-12-09', 'out', 'message'], ['2026-12-05', 'out', 'message'], ['2026-12-01', 'out', 'email']]);
  assert.equal(oneWay.reciprocity, 0); assert.equal(oneWay.one_way, true); assert.equal(oneWay.score, 56); assert.equal(oneWay.band, 'moderate'); assert.match(oneWay.note, /outreach/);
  const old = strength([['2025-03-01', 'both', 'meeting']]);
  assert.equal(old.recency, 0); assert.equal(old.frequency, 0); assert.equal(old.score, 0); assert.equal(old.band, 'faint');
  assert.equal(strength([]).band, 'none');
  const balanced = strength([['2026-10-01', 'in', 'message'], ['2026-10-02', 'out', 'message']]); assert.equal(balanced.reciprocity, 30); assert.equal(balanced.recency, 20);
  const skew = strength([['2026-10-01', 'in', 'message'], ['2026-10-02', 'out', 'message'], ['2026-10-03', 'out', 'message'], ['2026-10-04', 'out', 'message']]); assert.equal(skew.reciprocity, 10);
});
test('relationship strength: only date, direction and type are read; bad rows are counted, not guessed', () => {
  const text = 'date,direction,type,subject,body\n2026-12-01,out,message,Re: invoice,SECRET BODY TEXT\nnot-a-date,out,message,x,y\n2099-01-01,in,message,x,y\n2026-12-02,sideways,message,x,y\n2026-12-03,in,carrier pigeon,x,y\n2026-12-04,in,email,x,y\n';
  const r = relationshipStrength(text, {now: NOW});
  assert.deepEqual(r.events_skipped, {bad_date: 1, future_date: 1, bad_direction: 1, bad_type: 1}); assert.equal(r.events_used, 2);
  assert.doesNotMatch(JSON.stringify(r), /SECRET|invoice|subject|body/, 'content columns never reach the result');
  assert.throws(() => relationshipStrength('when,who\n1,2', {now: NOW}), {code: 'no_recognisable_columns'});
  assert.throws(() => relationshipStrength('date,direction\n', {now: 'soon'}), {code: 'invalid_now'});
  assert.throws(() => relationshipStrength('date,direction\n' + 'x\n'.repeat(LIMITS.maxRows + 1)), {code: 'too_many_rows'});
  assert.equal(relationshipStrength('date,direction\n2026-12-01,sent\n', {now: NOW}).counts_in_window.message_out, 1, 'type column is optional');
  assert.equal(JSON.stringify(strength([['2026-12-01', 'out', 'message']])), JSON.stringify(strength([['2026-12-01', 'out', 'message']])), 'deterministic');
});
test('CLI strength prints the score for one history file and nothing else', () => {
  const dir = mkdtempSync(join(tmpdir(), 'strength-')), f = join(dir, 'h.csv'); writeFileSync(f, hist([['2026-12-08', 'both', 'meeting'], ['2026-12-02', 'in', 'message']]));
  const logs = []; assert.equal(main(['strength', f, '--now', NOW], {log: s => logs.push(s), err() {}}), 0);
  assert.equal(JSON.parse(logs.join('')).band, 'strong');
  assert.equal(main(['strength'], {log() {}, err() {}}), 2);
});

test('the tool is local-only: no network, process or dynamic-code APIs', () => {
  const src = readFileSync(new URL('../tools/contacts.mjs', import.meta.url), 'utf8');
  for (const bad of [/node:(http|https|net|dns|tls|child_process|worker_threads|dgram|vm)/, /\bfetch\s*\(/, /XMLHttpRequest|WebSocket|navigator\./, /\beval\s*\(|new Function/, /process\.env/]) assert.doesNotMatch(src, bad);
  assert.doesNotMatch(src, /\bimport\(/);
});

test('fixtures contain only synthetic addresses', () => {
  const emails = fixture.match(/[\w.+-]+@[\w.-]+/g) ?? [];
  assert.ok(emails.length > 5); for (const e of emails) assert.match(e, /@example\.test$|^SAM\.KIM@EXAMPLE\.TEST$/, e);
  assert.ok(ContactError);
});
