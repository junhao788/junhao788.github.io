import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const testDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(testDirectory, '..');
const html = fs.readFileSync(path.join(projectRoot, 'out', 'index.html'), 'utf8');

test('renders projects in the requested priority order', () => {
  // Every project gets its own shot in the work reel, in content order.
  const titles = [...html.matchAll(/<h3[^>]*>(Higgspay|WarrenText|PAYtience|Nullform|Fizzé|Tamarind House|AI Nova|AI Nova Web)<\/h3>/g)].map((m) => m[1]);
  assert.deepEqual(titles, ['Higgspay', 'WarrenText', 'PAYtience', 'Nullform', 'Fizzé', 'Tamarind House', 'AI Nova', 'AI Nova Web']);
});

test('keeps the Higgspay project image available', () => {
  assert.equal(
    fs.existsSync(path.join(projectRoot, 'public', 'higgspay.png')),
    true,
    'expected public/higgspay.png to exist',
  );
});
