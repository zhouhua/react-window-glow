import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('shadcn registry delivers the standalone component source', async () => {
  const item = JSON.parse(await readFile('registry/window-glow.json', 'utf8'));
  assert.equal(item.type, 'registry:ui');
  assert.equal(item.name, 'window-glow');
  const [file] = item.files;
  assert.equal(file.path, 'registry/ui/window-glow.tsx');
  assert.equal(file.content, await readFile(file.path, 'utf8'), 'Run npm run build:registry');
  assert.match(file.content, /@\/lib\/utils/);
  assert.doesNotMatch(file.content, /react-window-glow/);
});
