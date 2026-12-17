import { readFile, writeFile } from 'node:fs/promises';

const path = 'registry/ui/window-glow.tsx';
const item = {
  $schema: 'https://ui.shadcn.com/schema/registry-item.json',
  name: 'window-glow',
  title: 'Window Glow',
  type: 'registry:ui',
  description: 'Animated gradient borders with configurable colors, glow, width and speed.',
  files: [{ path, type: 'registry:ui', content: await readFile(path, 'utf8') }],
};

await writeFile('registry/window-glow.json', JSON.stringify(item, null, 2) + '\n');
