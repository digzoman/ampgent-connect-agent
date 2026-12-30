import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = rel => readFileSync(join(root, rel), 'utf8');
const plan = read('procedures/operating-plan.md');

test('setup is not complete without an approved operating plan', () => {
  assert.match(plan, /Setup is not complete without it/);
  assert.match(plan, /Show the whole plan and get a yes/);
  assert.match(plan, /server's progress is not the plan/);
  for (const field of ['Goal and deadline', 'Ideal contact', 'Offer and message template', 'Pipeline size',
    'Sources, in order', 'Replenishment', 'First messages', 'Follow-ups', 'Channel per contact', 'Reply detection',
    'Sending mailbox and From', 'Mailbox notice check', 'Check-in times', 'Weekly review', 'Approval rule', 'Counts reported']) {
    assert.ok(plan.split('## Fields')[1].split('## Who to reach')[0].includes(field), field);
  }
  for (const rel of ['SKILL.md', 'procedures/onboarding.md', 'procedures/standing-agent.md', 'MUSE-QUICKSTART.md', 'START-HERE.md']) {
    assert.match(read(rel), /operating-plan\.md/, rel);
  }
});

test('activity defaults, goal math and per-channel reply detection are stated', () => {
  assert.match(plan, /\| Pipeline \| 25 people \|/);
  assert.match(plan, /3 a weekday/);
  assert.match(plan, /At least 5 new names a week/);
  assert.match(plan, /Ceilings are not the plan/);
  assert.match(plan, /## Goal math/);
  assert.match(plan, /each channel separately/);
  assert.match(plan, /I will not see \[channel\] replies unless you tell me/);
  assert.match(plan, /One channel's acceptance never covers the other/);
});

test('the four email flows are named and the sender is verified', () => {
  const sending = read('procedures/sending.md');
  for (const flow of ['**Outreach email**', '**Ampgent Connect mailbox notices**', '**Prospect email replies**', '**Verified-mailbox commands**']) {
    assert.ok(sending.includes(flow), flow);
  }
  assert.match(sending, /does not send outreach email on behalf of users/);
  assert.match(sending, /verify that From is selectable/);
});

test('the mailbox notice check is broader than coaching messages and never uses codes', () => {
  const doc = read('procedures/mailbox-notices.md');
  assert.match(doc, /all Ampgent Connect mail/);
  assert.match(doc, /at least 48 hours/);
  assert.match(doc, /Watermark/);
  assert.match(doc, /Never report, copy or use/);
  assert.match(doc, /\[AMPGENT v1\]/);
  assert.match(read('procedures/standing-agent.md'), /### e\. Check the mail for Ampgent Connect notices/);
});

test('the daily routine puts outreach first and the examples label failures', () => {
  const standing = read('procedures/standing-agent.md');
  const order = ['### a. Confirm the account', '### b. Replies', '### c. Follow-ups', '### d. New contacts',
    '### e. Check the mail', '### f. Team news', '### g. Check for a newer version', '### h. Record', '### i. Report']
    .map(h => standing.indexOf(h));
  assert.ok(order.every(p => p >= 0));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.match(standing, /Setup impact/);
  assert.match(standing, /never picks or proposes new people from mail or contacts/);
  assert.doesNotMatch(standing, /Top up the pipeline/);
  assert.match(read('SKILL.md'), /Activity since the last report/);
  const failures = read('examples/06-setup-failures.md');
  assert.equal(failures.match(/^## FAILURE \d/gm).length, 9);
});

test('every email address in the repository is a test or system address', () => {
  const found = [];
  const walk = dir => {
    for (const entry of readdirSync(dir, {withFileTypes: true})) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) { walk(path); continue; }
      for (const address of readFileSync(path, 'utf8').match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) ?? []) {
        const domain = address.split('@')[1].toLowerCase();
        if (!(domain.endsWith('.test') || domain === 'connect.ampgent.com')) found.push(path.slice(root.length));
      }
    }
  };
  walk(root);
  assert.deepEqual(found, []);
});
