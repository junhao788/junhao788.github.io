import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'out', 'index.html'), 'utf8');

test('the landing slate names me before it gives my role', () => {
  const top = html.indexOf('id="top"');
  const title = html.indexOf('Jun Hao Lim', top);
  const introduction = html.indexOf('Frontend &amp; Full-Stack Developer', top);

  assert.ok(top >= 0 && title > top && introduction > title);
  assert.ok(html.indexOf('id="intro"') > introduction, 'the opening statements follow the landing');
});
