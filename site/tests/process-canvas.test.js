// The process canvas library is kept by the Solutions team outside this repository and copied here by
// tools/sync-process.mjs: the copy must match its source, and every solution file must have its two languages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const site = join(import.meta.dirname, '..');
const source = join(process.env.AGENTIVITY_SOLUTIONS ?? 'C:/Agentivity/_solutions', '_lib', 'process-canvas', 'agentivity-process-canvas.js');

test('the site copy of the process canvas matches its source', { skip: !existsSync(source) && 'the source is not on this machine' }, () => {
  const copy = readFileSync(join(site, 'public', 'agentivity-process-canvas.js'), 'utf8');
  assert.equal(copy, readFileSync(source, 'utf8'), 'run: node tools/sync-process.mjs');
});

test('each solution drawn with its process exists in English and in French', () => {
  const list = (lang) => readdirSync(join(site, 'src', 'content', 'solutions', lang)).filter((name) => name.endsWith('.json')).sort();
  assert.deepEqual(list('fr'), list('en'));
});

test('the French file keeps the English process, step for step', () => {
  for (const name of readdirSync(join(site, 'src', 'content', 'solutions', 'en'))) {
    const read = (lang) => JSON.parse(readFileSync(join(site, 'src', 'content', 'solutions', lang, name), 'utf8')).process;
    const en = read('en'), fr = read('fr');
    assert.deepEqual(fr.nodes.map((n) => [n.id, n.col, n.lane, n.row, n.kind]), en.nodes.map((n) => [n.id, n.col, n.lane, n.row, n.kind]), name);
    assert.deepEqual(fr.edges.map((e) => [e[0], e[1]]), en.edges.map((e) => [e[0], e[1]]), name);
  }
});
