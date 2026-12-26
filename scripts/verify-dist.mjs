import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';

const root = new URL('../', import.meta.url);
const artifacts = [
  'minaui.css', 'minaui.js', 'minaui-aqua-compat.css',
  'minaui.glass.js', 'legacy/minaui.glass.v2.js'
];
for (const name of artifacts) {
  const [source, published] = await Promise.all(
    [name, 'dist/' + name].map(path => readFile(new URL(path, root)))
  );
  assert.ok(source.equals(published), 'dist/' + name + ' is stale; run npm run build');
}
console.log('Verified all five distribution copies against source.');
