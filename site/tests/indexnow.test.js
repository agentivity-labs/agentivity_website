import { test } from 'node:test';
import assert from 'node:assert/strict';
import { changedUrls, pageWords } from '../src/lib/indexnow.mjs';

test('the first run sends every page', () => {
  assert.deepEqual(changedUrls(null, { 'https://www.agentivity.io/b/': '2', 'https://www.agentivity.io/a/': '1' }),
    ['https://www.agentivity.io/a/', 'https://www.agentivity.io/b/']);
});

test('only the pages that are new, changed or gone are sent', () => {
  const previous = { '/same/': 'x', '/changed/': 'old', '/gone/': 'g' };
  const next = { '/same/': 'x', '/changed/': 'new', '/new/': 'n' };
  assert.deepEqual(changedUrls(previous, next), ['/changed/', '/gone/', '/new/']);
});

test('the words of a page ignore scripts, styles and the names of built files', () => {
  const page = (css, js) => `<html><head><title>T</title><meta name="description" content="D"><link rel="stylesheet" href="/_astro/${css}.css"></head><body><script src="/_astro/${js}.js"></script><style>.a{}</style><h1>Hello</h1> <p>world</p></body></html>`;
  assert.equal(pageWords(page('a1', 'b1')), pageWords(page('a2', 'b2')));
  assert.equal(pageWords(page('a1', 'b1')), 'T\nD\nHello world'.replace(/\s+/g, ' '));
});
