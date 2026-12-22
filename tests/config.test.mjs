import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {validateConfig} from '../tools/config.mjs';

const NOTICE_HASH = '1f404b190b7eb0d570f0beab082361d4f03a51f695a756d1b128ca460dc049ad';

test('channel defaults to stable and selects the matching consent notice branch', () => {
  assert.deepEqual(validateConfig({consent_notice_sha256: NOTICE_HASH}), {
    channel: 'stable',
    consent_notice_url: 'https://github.com/digzoman/ampgent-connect-agent/blob/main/docs/trial-notice.md',
    consent_notice_sha256: NOTICE_HASH
  });
  for (const channel of ['edge', 'beta', 'stable']) {
    assert.equal(validateConfig({channel, consent_notice_sha256: NOTICE_HASH}).channel, channel);
    const branch = channel === 'stable' ? 'main' : channel;
    assert.ok(validateConfig({channel, consent_notice_sha256: NOTICE_HASH}).consent_notice_url.includes(`/blob/${branch}/`));
  }
});

test('copied example config follows each selected channel for its consent URL', () => {
  const example = JSON.parse(readFileSync(fileURLToPath(new URL('../config.example.json', import.meta.url)), 'utf8'));
  assert.equal(example.consent_notice_url, null);
  for (const [channel, branch] of [['edge', 'edge'], ['beta', 'beta'], ['stable', 'main']]) {
    const config = validateConfig({...example, channel});
    assert.equal(config.consent_notice_url, `https://github.com/digzoman/ampgent-connect-agent/blob/${branch}/docs/trial-notice.md`);
  }
});

test('standing-agent update check maps stable to main', () => {
  const doc = readFileSync(fileURLToPath(new URL('../procedures/standing-agent.md', import.meta.url)), 'utf8');
  assert.match(doc, /https:\/\/raw\.githubusercontent\.com\/digzoman\/ampgent-connect-agent\/main\//);
  assert.match(doc, /for `stable`/);
  assert.doesNotMatch(doc, /raw\.githubusercontent\.com\/digzoman\/ampgent-connect-agent\/<channel>/);
});

test('unknown channels and malformed configuration are rejected', () => {
  for (const channel of ['main', 'preview', '', null, 1]) assert.throws(() => validateConfig({channel}), /release channel/);
  for (const value of [null, [], 'stable']) assert.throws(() => validateConfig(value), /configuration/);
});

test('a stale explicit notice URL is replaced with the selected channel URL', () => {
  assert.equal(
    validateConfig({channel: 'beta', consent_notice_url: 'https://github.com/digzoman/ampgent-connect-agent/blob/main/docs/trial-notice.md', consent_notice_sha256: NOTICE_HASH}).consent_notice_url,
    'https://github.com/digzoman/ampgent-connect-agent/blob/beta/docs/trial-notice.md'
  );
});

test('the edge branch VERSION carries the edge channel suffix', () => {
  const version = readFileSync(fileURLToPath(new URL('../VERSION', import.meta.url)), 'utf8').trim();
  assert.match(version, /^\d+\.\d+\.\d+-edge$/);
});

test('notice fingerprints are required and must be lowercase SHA-256 hex', () => {
  for (const consent_notice_sha256 of [undefined, '', 'a'.repeat(63), 'g'.repeat(64), 'A'.repeat(64)]) {
    assert.throws(() => validateConfig({consent_notice_sha256}), /notice fingerprint/);
  }
});
