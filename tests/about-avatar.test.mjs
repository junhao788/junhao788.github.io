import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'out', 'index.html'), 'utf8');
const aboutStart = html.indexOf('id="about"');
const experienceStart = html.indexOf('id="experience"', aboutStart);
const hero = html.slice(0, aboutStart);
const about = html.slice(aboutStart, experienceStart);

test('the hero and About are type-led, with no photo or avatar', () => {
  assert.ok(aboutStart > 0);
  assert.ok(experienceStart > aboutStart);
  assert.ok(!hero.includes('junhao-hero-color.jpg'), 'hero should not show the photo');
  assert.ok(!about.includes('junhao-chibi-laptop-transparent.png'), 'About should not show the avatar');
  assert.ok(about.includes('contracts.'), 'About keeps its statement');
});
