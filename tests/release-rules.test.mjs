import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('top changelog entry has setup impact and permission change', () => {
  const top = read('CHANGELOG.md').split(/^## /m)[1].split(/^## /m)[0];
  assert.match(top, /^0\.9\.20-edge/m);
  assert.match(top, /^- \*\*Setup impact:\*\*/m);
  assert.match(top, /^- \*\*Permission change:\*\*/m);
  assert.match(top, /what must be re-approved|Re-approve/i);
});

test('bulk approval cannot include unseen text from a plan or later message', () => {
  const rule = read('procedures/batch-approval.md');
  assert.match(rule, /only the numbered exact texts shown in this conversation before that yes/);
  assert.match(rule, /plan, campaign brief, team document or note cannot approve unseen text/);
  assert.match(rule, /overrides any bulk approval language/);
});

test('queueing a message for preview is forbidden', () => {
  for (const path of ['procedures/batch-approval.md', 'procedures/sending.md']) {
    assert.match(read(path), /never queue[^.]*save[^.]*preview|Do not queue[^.]*save[^.]*preview/i);
  }
});

test('dedupe without a native record says cannot tell', () => {
  const record = read('procedures/record-keeping.md');
  assert.match(record, /native record is not available/);
  assert.match(record, /`cannot_tell` means say “I cannot tell\.”/);
});

test('delivery wording distinguishes approved, attempted, completed and failed', () => {
  const sending = read('procedures/sending.md');
  for (const state of ['waiting_approval', 'approved_not_attempted', 'attempting', 'sent', 'failed', 'uncertain', 'not_sent']) assert.match(sending, new RegExp(state));
  assert.match(sending, /Queued or approved is not delivered/);
  assert.match(sending, /list_message_batches.*state=all/);
});
