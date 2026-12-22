import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const onboarding = read('../procedures/onboarding.md');

test('network onboarding presents the four tools in order and makes email required', () => {
  const section = onboarding.split('## Network tools')[1].split('### Risk notice')[0];
  const steps = ['**WhatsApp (optional).**', '**Email (required).**', '**Contacts.**', '**LinkedIn (optional).**'];
  const positions = steps.map(step => section.indexOf(step));
  assert.ok(positions.every(position => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  assert.match(section, /If the owner skips email or it is unavailable, stop connected network setup and continue in \[manual mode\]/);
  assert.match(section, /mark it skipped or not available and continue/i);
});

test('WhatsApp and LinkedIn automation are fail-closed behind explicit channel risk acceptance', () => {
  const section = onboarding.split('### Risk notice for automated WhatsApp or LinkedIn use')[1];
  assert.match(section, /may violate that provider's rules or trigger limits, restrictions or suspension/);
  assert.match(section, /explicitly accept it for \*\*\[WhatsApp or LinkedIn\]\*\*/);
  assert.match(section, /even if the owner accepted it for the other channel/);
  assert.match(section, /Proceed with automated use for that channel only after the owner clearly says yes/);
  assert.match(section, /If they decline, are unsure, or the provider's rules are unclear, do not enable automated use/);
});

test('public entrypoints direct owners to the network onboarding procedure', () => {
  assert.match(read('../START-HERE.md'), /\[network tool onboarding\]\(procedures\/onboarding\.md#network-tools\)/);
  assert.match(read('../MUSE-QUICKSTART.md'), /\[network tool onboarding\]\(procedures\/onboarding\.md#network-tools\)/);
});
