import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = rel => readFileSync(new URL('../' + rel, import.meta.url), 'utf8');
const section = read('procedures/record-keeping.md')
  .split('## Before you draft: has a teammate already contacted them?')[1]
  .split('\n## ')[0];

test('the teammate check only reads what is already shared', () => {
  assert.match(section, /shares nothing new/);
  assert.match(section, /never upload or paste a contact list/);
  assert.match(section, /never send a teammate or their Muse a name/);
  assert.match(section, /Do not open another account to check/);
  assert.match(section, /no team and nobody else is in the account, skip it/);
});

test('the teammate check is honest about what it cannot see', () => {
  assert.match(section, /say you cannot tell/);
  assert.match(section, /Never say that nobody has contacted them/);
  assert.match(section, /Hold the draft and ask your owner/);
});

test('drafting and sending paths point to the teammate check', () => {
  for (const rel of ['SKILL.md', 'procedures/operating-plan.md', 'procedures/sending.md', 'procedures/standing-agent.md',
    'procedures/networking-loop.md', 'procedures/finding-contacts.md', 'procedures/connected-mode.md', 'playbooks/team-research.md']) {
    assert.match(read(rel), /record-keeping\.md#before-you-draft-has-a-teammate-already-contacted-them/, rel);
  }
});
