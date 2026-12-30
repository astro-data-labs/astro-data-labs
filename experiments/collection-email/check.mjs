import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

for (const file of ['index.html', 'shared.html', 'shared.txt', 'compact.html', 'compact.txt']) {
  const output = await readFile(new URL('./dist/' + file, import.meta.url), 'utf8');
  const web = file === 'index.html';
  const prefix = web ? '#' : 'https://field.example/#';
  assert.doesNotMatch(output, /Unpublished log|Still checking the coordinates/);
  assert.ok(output.includes('How a lighthouse tells you its name'), file);
  assert.ok(output.includes('A field guide to the markings'), file);
  assert.ok(output.includes(file.endsWith('.txt') ? 'Fog & light' : 'Fog &amp; light'), file);
  assert.ok(output.includes('Reading the tide'), file);
  const first = output.indexOf(prefix + 'beacon');
  assert.ok(first >= 0 && output.indexOf(prefix + 'tides') > first, file);
  assert.equal(output.includes('Count the flashes'), web, file);
  if (!web) assert.doesNotMatch(output, /<script\b|<astro-island\b/i);
  console.log(file, 'passed');
}
