// IndexNow: at each production build, the addresses whose words changed are sent to the search engines that share
// IndexNow (Bing, Yandex, Naver, Seznam and others; Google does not use it), so they read them again within hours.
//
// How a change is found: the build writes /indexnow-manifest.json, one fingerprint per indexed address (its title,
// its description and the text of the page, never the file names of styles and scripts, which change at every build).
// It reads the manifest of the site still online, then sends the addresses that are new, whose fingerprint changed,
// or that are gone (so the engines drop them). The first time, when no manifest is online, every address is sent.
// The indexed addresses are those of the sitemaps of the build (the site's and the Academy's).
//
// It runs only on Vercel's production build (VERCEL_ENV=production). It never stops the build: any failure is written
// in the build log and the deployment goes on. `node src/lib/indexnow.mjs --dry` shows locally what it would send.
// The key is the file of the same name at the root of the site (public/<key>.txt), which proves the site is ours.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SITE = 'https://www.agentivity.io';
export const KEY = 'a3f8c2e1d4b7950f6a2c8e3d1b4f7a09';
export const MANIFEST = 'indexnow-manifest.json';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 10000; // the most IndexNow takes in one request

/** The indexed addresses of a build: every <loc> of its sitemaps that is a page of this site. */
export function sitemapUrls(distDir) {
  const files = readdirSync(distDir, { recursive: true }).map(String).filter((f) => /sitemap[^/\\]*\.xml$/.test(f) && !/sitemap-index\.xml$/.test(f));
  const urls = new Set();
  for (const f of files) {
    for (const [, loc] of readFileSync(join(distDir, f), 'utf8').matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
      if (loc.startsWith(SITE + '/') && !loc.endsWith('.xml')) urls.add(loc);
    }
  }
  return [...urls].sort();
}

/** The words of a page that a reader sees: its title, its description and its text, without markup, scripts or styles. */
export function pageWords(html) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const body = (html.match(/<body[\s\S]*<\/body>/)?.[0] ?? html)
    .replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return [title, description, body].join('\n').replace(/\s+/g, ' ').trim();
}

/** One fingerprint per indexed address of the build, read from its built page. */
export function fingerprints(distDir, urls) {
  const out = {};
  for (const url of urls) {
    const path = new URL(url).pathname;
    const file = join(distDir, path.endsWith('/') ? path + 'index.html' : path);
    if (!existsSync(file)) continue;
    out[url] = createHash('sha256').update(pageWords(readFileSync(file, 'utf8'))).digest('hex').slice(0, 16);
  }
  return out;
}

/** The addresses to send: new, changed, or gone since the manifest online. With no manifest online, all of them. */
export function changedUrls(previous, next) {
  if (!previous) return Object.keys(next).sort();
  const changed = Object.keys(next).filter((url) => previous[url] !== next[url]);
  const gone = Object.keys(previous).filter((url) => !(url in next));
  return [...changed, ...gone].sort();
}

async function onlineManifest() {
  try {
    const res = await fetch(`${SITE}/${MANIFEST}`, { signal: AbortSignal.timeout(15000), headers: { 'cache-control': 'no-cache' } });
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data.pages === 'object' ? data.pages : null;
  } catch {
    return null;
  }
}

/** Writes the manifest of the build, then sends what changed (production only, or nothing with dry). Never throws. */
export async function indexNow(distDir, { dry = false, log = console.log } = {}) {
  try {
    const pages = fingerprints(distDir, sitemapUrls(distDir));
    writeFileSync(join(distDir, MANIFEST), JSON.stringify({ pages }));
    const production = process.env.VERCEL_ENV === 'production';
    if (!production && !dry) return;
    const previous = await onlineManifest();
    const urls = changedUrls(previous, pages).slice(0, MAX_URLS);
    log(`[indexnow] ${Object.keys(pages).length} indexed pages, ${previous ? 'manifest online' : 'no manifest online (first run: all pages)'}, ${urls.length} to send`);
    if (dry) { urls.slice(0, 50).forEach((u) => log('  ' + u)); return; }
    if (urls.length === 0) return;
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
      signal: AbortSignal.timeout(30000),
    });
    log(`[indexnow] sent ${urls.length} addresses: HTTP ${res.status}`);
  } catch (error) {
    log(`[indexnow] not sent: ${error?.message ?? error}`);
  }
}

// node src/lib/indexnow.mjs [--dry]: on the built site in dist/.
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  await indexNow(join(process.cwd(), 'dist'), { dry: process.argv.includes('--dry') });
}
