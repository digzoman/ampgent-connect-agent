import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {make, link, verify, normalize, sha256, noticeFromDoc, main, BEGIN, END, DEFAULT_NOTICE_URL} from '../tools/consent.mjs';
import {validateConfig} from '../tools/config.mjs';

const NOTICE = noticeFromDoc();
const NOTICE_HASH = '1f404b190b7eb0d570f0beab082361d4f03a51f695a756d1b128ca460dc049ad';
const SENDER = 'person@example.test', NOW = '2026-12-17T15:00:00Z';
const mail = make({notice: NOTICE});
const quote = (text, depth = 1) => text.split('\n').map(l => '>'.repeat(depth) + ' ' + l).join('\n');
const reply = (above, quotedText = quote(mail.body), from = SENDER) => ({from, body: above + '\n\nOn Tue, 17 Dec 2026, Ampgent wrote:\n' + quotedText + '\n'});
const check = (r, o = {}) => verify(r, {sender: SENDER, notice: NOTICE, id: mail.id, ...o}, {now: NOW});

test('make: markers, id, hash and the reply instruction', () => {
  assert.match(mail.body, new RegExp(BEGIN)); assert.match(mail.body, new RegExp(END)); assert.match(mail.body, /reply to this email with I AGREE/); assert.match(mail.body, /Do not edit the quoted text/);
  assert.match(mail.id, /^TN-[0-9a-f]{12}$/); assert.match(mail.hash, /^[0-9a-f]{64}$/); assert.ok(mail.body.includes('Notice SHA-256: ' + mail.hash));
  assert.equal(make({notice: NOTICE}).hash, mail.hash, 'deterministic');
  assert.notEqual(make({notice: NOTICE + ' x'}).hash, mail.hash);
  assert.notEqual(make({notice: NOTICE, id: 'TN-OTHER1'}).hash, mail.hash, 'the id is part of what is agreed');
  assert.throws(() => make({notice: ''}), /invalid notice/); assert.throws(() => make({notice: 'x', id: 'bad id'}), /invalid id/);
  assert.equal(sha256('a  b\n c'), sha256('a b c')); assert.equal(normalize(' a\r\n b '), 'a b');
  assert.match(NOTICE, /not been reviewed by a lawyer/); assert.match(NOTICE, /CrowdSet Inc\./); assert.match(NOTICE, /trial/i);
  assert.doesNotMatch(NOTICE, /[^\x00-\x7F]/, 'plain ASCII so mail clients cannot alter it');
});

test('link: short encoded mailto carries the exact subject, agreement, id, fingerprint and notice URL', () => {
  const m = link({notice: NOTICE, to: 'consent@example.test'});
  assert.equal(m.id, 'TN-1f404b190b7e');
  assert.equal(m.subject, 'I agree to the Ampgent Connect trial notice version 0.9');
  assert.ok(m.url.length < 2000);
  assert.match(m.url, /^mailto:consent@example\.test\?/);
  const params = new URL(m.url).searchParams;
  assert.equal(params.get('subject'), m.subject);
  assert.equal(params.get('body'), m.body);
  assert.match(m.body, /^I agree to the Ampgent Connect trial notice version 0\.9\.$/m);
  assert.ok(m.body.includes('Notice ID: ' + m.id));
  assert.ok(m.body.includes('Notice SHA-256: ' + m.hash));
  assert.ok(m.body.includes('Full notice: ' + DEFAULT_NOTICE_URL));
  assert.throws(() => link({notice: NOTICE}), /invalid link configuration/);
  assert.throws(() => link({notice: NOTICE, to: 'not-an-address'}), /invalid link configuration/);
  assert.throws(() => link({notice: NOTICE, to: 'a%40b@example.test'}), /invalid link configuration/);
});

test('verify: a clean reply with I AGREE above the quoted notice is accepted and yields a one-line record', () => {
  const r = check(reply('I AGREE'));
  assert.equal(r.ok, true); assert.equal(r.reason, 'agreed');
  const rec = JSON.parse(r.record); assert.deepEqual(Object.keys(rec), ['id', 'hash', 'sender', 'time']); assert.equal(rec.id, mail.id); assert.equal(rec.hash, mail.hash); assert.equal(rec.sender, SENDER); assert.equal(rec.time, NOW);
  assert.doesNotMatch(r.record, /\n/);
  assert.equal(check(reply('i agree.')).ok, true, 'case and a full stop are fine');
  assert.equal(check(reply('Hi,\n\nI AGREE\n\nThanks')).ok, true);
  assert.equal(check(reply('I AGREE', quote(mail.body, 2))).ok, true, 'deeper quote levels are stripped');
  assert.equal(check({from: 'Pat Person <Person@Example.Test>', body: reply('I AGREE').body}).ok, true, 'display name ignored, address compared in lower case');
  const wrapped = quote(mail.body.replace(/ (?=\w+ \w+ \w+ )/g, m => m).split('\n').map(l => l.replace(/(.{40,}?) /g, '$1\n')).join('\n'));
  assert.equal(check(reply('I AGREE', wrapped)).ok, true, 're-wrapped lines still match');
  assert.equal(check({from: SENDER, body: reply('I AGREE').body.replace(/\n/g, '\r\n')}).ok, true, 'CRLF');
});

test('verify: edited notice text, a changed liability sentence and extra clauses are refused', () => {
  const edit = (a, b) => reply('I AGREE', quote(mail.body.replace(a, b)));
  assert.equal(check(edit('The operator is not responsible if you lose an account', 'The operator is responsible if you lose an account')).reason, 'notice_edited');
  assert.equal(check(edit('is not responsible if your AI agent', 'is responsible if your AI agent')).reason, 'notice_edited');
  assert.equal(check(edit('There are no guarantees.', 'There are guarantees.')).reason, 'notice_edited');
  assert.equal(check(edit('You can stop at any time.', 'You can stop at any time after 12 months.')).reason, 'notice_edited');
  assert.equal(check(edit(END, 'Extra clause: the operator may keep all data forever.\n' + END)).reason, 'notice_edited');
  assert.equal(check(edit('Notice ID: ' + mail.id, 'Notice ID: TN-OTHER1')).reason, 'notice_edited', 'a different notice id');
  assert.equal(check(edit('7. This notice has not been reviewed by a lawyer.', '')).reason, 'notice_edited', 'a deleted clause');
  assert.equal(check(edit('This is a trial. It is', 'This is a tria1. It is')).reason, 'notice_edited');
  assert.equal(check(edit('Notice ID', 'Notice\u200b ID')).reason, 'notice_edited', 'invisible characters');
});

test('verify: missing, truncated and doubled notices are refused', () => {
  assert.equal(check({from: SENDER, body: 'I AGREE'}).reason, 'notice_missing');
  assert.equal(check(reply('I AGREE', '')).reason, 'notice_missing');
  assert.equal(check(reply('I AGREE', quote(mail.body.split(END)[0]))).reason, 'notice_truncated');
  assert.equal(check(reply('I AGREE', quote(mail.body.slice(mail.body.indexOf('Notice ID'))))).reason, 'notice_truncated', 'no BEGIN marker');
  assert.equal(check(reply('I AGREE', quote(BEGIN + '\n' + END))).reason, 'notice_edited');
  assert.equal(check(reply('I AGREE', quote(END + '\n' + BEGIN))).reason, 'notice_truncated');
  assert.equal(check(reply('I AGREE', quote(mail.body) + '\n' + quote(mail.body))).reason, 'multiple_notices');
  const half = quote(mail.body).split('\n').slice(0, 12).join('\n'); assert.notEqual(check(reply('I AGREE', half)).ok, true);
});

test('verify: the agreement phrase must be the person\'s own words above the quote', () => {
  assert.equal(check(reply('')).reason, 'agreement_missing');
  assert.equal(check({from: SENDER, body: ''}).reason, 'empty_reply');
  assert.equal(check({from: SENDER, body: '   \n\n '}).reason, 'empty_reply');
  assert.equal(check({from: SENDER}).reason, 'empty_reply');
  assert.equal(check(reply('Thanks, looks fine')).reason, 'agreement_missing', 'the phrase inside the quoted instruction does not count');
  assert.equal(check(reply('I AGREE with some of it')).reason, 'agreement_missing', 'must be the phrase on its own line');
  assert.equal(check({from: SENDER, body: quote(mail.body) + '\n\nI AGREE\n'}).reason, 'agreement_not_above_notice', 'below the quote does not count');
  assert.equal(check(reply('', quote('I AGREE\n' + mail.body))).reason, 'agreement_missing', 'a quoted I AGREE is not the person speaking');
  assert.equal(check(reply('I DO NOT AGREE')).reason, 'contradiction');
  assert.equal(check(reply('I AGREE\nActually I disagree')).reason, 'contradiction');
});

test('verify: forwarded mail and another sender are refused', () => {
  assert.equal(check(reply('I AGREE', quote(mail.body), 'someone.else@example.test')).reason, 'sender_mismatch');
  assert.equal(check(reply('I AGREE', quote(mail.body), 'person@example.test.evil.test')).reason, 'sender_mismatch');
  assert.equal(check(reply('I AGREE', quote(mail.body), 'garbage')).reason, 'sender_mismatch');
  assert.equal(check({from: SENDER, body: '---------- Forwarded message ---------\n' + reply('I AGREE').body}).reason, 'forwarded');
  assert.equal(check({from: SENDER, body: 'Begin forwarded message:\n' + reply('I AGREE').body}).reason, 'forwarded');
  assert.equal(check(reply('I AGREE'), {sender: 'not an address'}).reason, 'bad_expectation');
  assert.equal(verify(reply('I AGREE'), {sender: SENDER, notice: NOTICE}, {}).reason, 'bad_expectation');
});

test('verify: double agreement is accepted once, and nothing throws on odd input', () => {
  const r = check(reply('I AGREE\nI AGREE')); assert.equal(r.ok, true); assert.equal(r.agreements_found, 2); assert.equal(JSON.parse(r.record).id, mail.id);
  for (const x of [undefined, null, {}, {from: 1, body: 2}]) assert.equal(verify(x, {sender: SENDER, notice: NOTICE, id: mail.id}).ok, false);
  assert.equal(check({from: SENDER, body: 'x'.repeat(300_000)}).reason, 'oversize');
});

test('CLI: make prints the email, verify returns a record and exit codes', () => {
  const dir = mkdtempSync(join(tmpdir(), 'consent-')), f = join(dir, 'reply.txt'), cfg = join(dir, 'config.json'); writeFileSync(f, reply('I AGREE').body);
  writeFileSync(cfg, JSON.stringify({consent_to: 'consent@example.test', consent_notice_sha256: NOTICE_HASH}));
  const out = []; const io = {log: s => out.push(s), err: s => out.push('ERR ' + s)};
  assert.equal(main(['make'], io), 0); assert.match(out.at(-1), new RegExp(BEGIN)); assert.ok(out.at(-1).includes(mail.id));
  assert.equal(main(['link', '--config', cfg], io), 0); assert.match(out.at(-1), /^Mailto: mailto:/); assert.match(out.at(-1), /Plain-text body:/); assert.ok(out.at(-1).includes(mail.id));
  writeFileSync(cfg, JSON.stringify({consent_notice_sha256: NOTICE_HASH})); assert.equal(main(['link', '--config', cfg], io), 0); assert.ok(out.at(-1).includes('mailto:consent@connect.ampgent.com?'), 'default consent inbox'); writeFileSync(cfg, JSON.stringify({consent_to: 'not-an-address', consent_notice_sha256: NOTICE_HASH})); assert.equal(main(['link', '--config', cfg], io), 2);
  assert.equal(main(['verify', '--reply', f, '--from', SENDER, '--sender', SENDER, '--now', NOW], io), 0); assert.equal(JSON.parse(out.at(-1)).ok, true);
  assert.equal(main(['verify', '--reply', f, '--from', 'x@example.test', '--sender', SENDER], io), 1); assert.equal(JSON.parse(out.at(-1)).reason, 'sender_mismatch');
  assert.equal(main(['verify', '--reply', f], io), 2); assert.equal(main(['nope'], io), 2); assert.equal(main(['--help'], io), 0);
});

test('link: notice URL must be a real https address', () => {
  for (const bad of ['https://', 'https:///x', 'http://example.test/x', 'https://user:pw@example.test/x', 'https://localhost/x', 'javascript:alert(1)', 'https://example.test/x\nCc: a@b.test', 'https://example.test/\r\nx', 'https://exam\tple.test/x', 'https://example.test/a b']) assert.throws(() => link({notice: NOTICE, to: 'consent@example.test', noticeUrl: bad}), /invalid link configuration/, bad);
});

test('channel-specific consent links preserve the notice ID and fingerprint', () => {
  const links = ['edge', 'beta', 'stable'].map(channel => {
    const config = validateConfig({channel, consent_notice_sha256: NOTICE_HASH});
    const branch = channel === 'stable' ? 'main' : channel;
    assert.match(config.consent_notice_url, new RegExp(`/blob/${branch}/docs/trial-notice\\.md$`));
    return link({notice: NOTICE, to: 'consent@example.test', noticeUrl: config.consent_notice_url});
  });
  assert.deepEqual(links.map(x => x.id), [mail.id, mail.id, mail.id]);
  assert.deepEqual(links.map(x => x.hash), [mail.hash, mail.hash, mail.hash]);
  assert.equal(sha256(NOTICE), NOTICE_HASH, 'every channel URL must show the exact text fingerprint used by the consent helper');
});

test('CLI link uses the configured channel branch', () => {
  const dir = mkdtempSync(join(tmpdir(), 'consent-channel-'));
  const configPath = join(dir, 'config.json');
  writeFileSync(configPath, JSON.stringify({channel: 'beta', consent_to: 'consent@example.test', consent_notice_sha256: NOTICE_HASH}));
  let output = '';
  assert.equal(main(['link', '--config', configPath], {log: x => {output = x;}, err: () => {}}), 0);
  assert.match(output, /blob\/beta\/docs\/trial-notice\.md/);
});

test('CLI refuses to generate a link when the verified local text differs from the configured channel fingerprint', () => {
  const dir = mkdtempSync(join(tmpdir(), 'consent-mismatch-'));
  const configPath = join(dir, 'config.json');
  writeFileSync(configPath, JSON.stringify({channel: 'beta', consent_to: 'consent@example.test', consent_notice_sha256: '0'.repeat(64)}));
  const errors = [];
  assert.equal(main(['link', '--config', configPath], {log: () => {}, err: x => errors.push(x)}), 2);
  assert.deepEqual(errors, ['consent: notice fingerprint mismatch']);
});

test('the tool is local-only', () => {
  const src = readFileSync(new URL('../tools/consent.mjs', import.meta.url), 'utf8');
  for (const bad of [/node:(http|https|net|dns|tls|child_process|worker_threads|dgram|vm)/, /\bfetch\s*\(/, /XMLHttpRequest|WebSocket/, /\beval\s*\(|new Function/, /process\.env/, /\bimport\(/]) assert.doesNotMatch(src, bad);
});
