import test from 'node:test';
import assert from 'node:assert/strict';
import {validateConfig} from '../tools/config.mjs';

test('channel defaults to stable and selects the matching consent notice branch', () => {
  assert.deepEqual(validateConfig({}), {
    channel: 'stable',
    consent_notice_url: 'https://github.com/digzoman/ampgent-connect-agent/blob/main/docs/trial-notice.md'
  });
  for (const channel of ['edge', 'beta', 'stable']) {
    assert.equal(validateConfig({channel}).channel, channel);
    const branch = channel === 'stable' ? 'main' : channel;
    assert.ok(validateConfig({channel}).consent_notice_url.includes(`/blob/${branch}/`));
  }
});

test('unknown channels, malformed configuration and invalid notice URL are rejected', () => {
  for (const channel of ['main', 'preview', '', null, 1]) assert.throws(() => validateConfig({channel}), /release channel/);
  for (const value of [null, [], 'stable']) assert.throws(() => validateConfig(value), /configuration/);
  assert.throws(() => validateConfig({consent_notice_url: 'http://example.test'}), /notice URL/);
});

test('an explicit valid operator notice URL is preserved', () => {
  const url = 'https://example.test/notice';
  assert.equal(validateConfig({channel: 'beta', consent_notice_url: url}).consent_notice_url, url);
});
