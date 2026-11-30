import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const parts = ['core', 'discovery', 'reading', 'profile', 'social'];
const sources = await Promise.all(parts.map(name => readFile(join(root, name + '.part'), 'utf8')));
await build({
  stdin: { contents: sources.join('\n'), resolveDir: root, sourcefile: 'readmap.js' },
  bundle: true, format: 'iife', target: ['chrome60'],
  outfile: join(root, '../app/src/main/assets/bundle.js')
});
