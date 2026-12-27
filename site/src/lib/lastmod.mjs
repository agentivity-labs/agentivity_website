// The date each page of the sitemap last really changed (<lastmod>), so search engines can tell new or changed pages
// apart. A date only when it is sure, never the build date (a date moving at every build teaches Google to ignore it):
//   - an article: its "updated" date, else its publication date (front matter);
//   - a connection, solution process, documentation page, app page, alternatives or comparison page, legal page, case file
//     (/services/work/), the press page and the partner pages that hold their own words: the date of the last commit of its source files;
//   - any other page: no date (its words live in shared files, so no file tells when that page changed).
// Git history: when the clone is shallow (a host may build from the last commits only), the history is fetched first;
// if it cannot be, a file whose last change is not within the history given gets no date rather than a wrong one.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });

/** Last commit date of every file under the given folders, by path relative to the site folder. */
function gitDates(siteDir, folders) {
  const dates = new Map();
  try {
    if (git(siteDir, ['rev-parse', '--is-shallow-repository']).trim() === 'true') {
      try { git(siteDir, ['fetch', '--unshallow', '--quiet']); } catch { /* keep the shallow history, see below */ }
    }
    const top = git(siteDir, ['rev-parse', '--show-toplevel']).trim();
    const shallowFile = join(siteDir, git(siteDir, ['rev-parse', '--git-path', 'shallow']).trim());
    const boundary = new Set(existsSync(shallowFile) ? readFileSync(shallowFile, 'utf8').split(/\s+/).filter(Boolean) : []);
    const log = git(siteDir, ['log', '--format=@@%H %cI', '--name-only', '--no-renames', '--', ...folders]);
    let hash = '', date = '';
    for (const line of log.split('\n')) {
      if (line.startsWith('@@')) { [hash, date] = line.slice(2).split(' '); continue; }
      const file = line.trim();
      if (!file) continue;
      const rel = relative(siteDir, join(top, file)).replace(/\\/g, '/');
      if (!dates.has(rel)) dates.set(rel, boundary.has(hash) ? null : date);
    }
  } catch { /* no git: no dates */ }
  return dates;
}

const walk = (dir) => (existsSync(dir) ? readdirSync(dir, { recursive: true }).map((f) => String(f).replace(/\\/g, '/')) : []);
const front = (text, key) => text.match(new RegExp(`^${key}:\\s*["']?([0-9]{4}-[0-9]{2}-[0-9]{2}[^"'\\s]*)`, 'm'))?.[1];

/** Map of pathname (/blog/x/) to its lastmod. */
export function lastmods(siteDir) {
  const out = new Map();
  const dates = gitDates(siteDir, ['src/content/integrations', 'src/content/solutions', 'src/content/docs', 'src/apps', 'src/pages/apps', 'src/pages/alternatives', 'src/data/alternatives.ts', 'src/components/AlternativesPage.astro',
    'src/pages/compare', 'src/pages/fr/compare', 'src/data/versus', 'src/components/VersusPage.astro',
    'src/pages/legal', 'src/pages/legal.astro', 'src/pages/fr/legal', 'src/pages/fr/legal.astro',
    'src/pages/partners/index.astro', 'src/pages/partners/affiliates.astro', 'src/pages/press.astro', 'src/content/cases']);
  const newest = (...files) => files.map((f) => dates.get(f)).reduce((a, b) => (a === null || b === null ? null : !a ? b : !b ? a : a > b ? a : b), undefined);
  const set = (path, date) => { if (date) out.set(path, date); };

  // Articles: their own dates.
  const blog = join(siteDir, 'src/content/blog');
  for (const f of walk(blog).filter((f) => /\.mdx?$/.test(f))) {
    const text = readFileSync(join(blog, f), 'utf8');
    if (/^draft:\s*true/m.test(text)) continue;
    const fr = f.startsWith('fr/');
    set(`${fr ? '/fr' : ''}/blog/${f.replace(/^fr\//, '').replace(/\.mdx?$/, '')}/`, front(text, 'updated') ?? front(text, 'pubDate'));
  }
  // Connection pages: src/content/integrations/<lang>/<slug>.yaml.
  for (const f of walk(join(siteDir, 'src/content/integrations')).filter((f) => /\.ya?ml$/.test(f))) {
    const [lang, ...rest] = f.split('/');
    set(`${lang === 'fr' ? '/fr' : ''}/connections/${rest.join('/').replace(/\.ya?ml$/, '')}/`, newest(`src/content/integrations/${f}`));
  }
  // Solution process pages: src/content/solutions/<lang>/<file>.json, at the address of page.slug.
  for (const f of walk(join(siteDir, 'src/content/solutions')).filter((f) => f.endsWith('.json'))) {
    const slug = JSON.parse(readFileSync(join(siteDir, 'src/content/solutions', f), 'utf8'))?.page?.slug;
    if (slug) set(`${f.startsWith('fr/') ? '/fr' : ''}/solutions/${slug}/`, newest(`src/content/solutions/${f}`));
  }
  // Documentation: src/content/docs/docs/<path> and src/content/docs/fr/docs/<path>.
  for (const f of walk(join(siteDir, 'src/content/docs')).filter((f) => /\.mdx?$/.test(f))) {
    set('/' + f.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '') + '/', newest(`src/content/docs/${f}`));
  }
  // App pages: the page and everything of the app (src/apps/<slug>/).
  for (const f of walk(join(siteDir, 'src/pages/apps')).filter((f) => f.endsWith('.astro'))) {
    const slug = f.replace(/\.astro$/, '');
    const own = [...dates.keys()].filter((k) => k.startsWith(`src/apps/${slug}/`));
    set(`/apps/${slug}/`, newest(`src/pages/apps/${f}`, ...own));
  }
  // Alternatives pages: the page, its data and its component.
  for (const f of walk(join(siteDir, 'src/pages/alternatives')).filter((f) => f.endsWith('.astro'))) {
    set(`/alternatives/${f.replace(/\.astro$/, '')}/`, newest(`src/pages/alternatives/${f}`, 'src/data/alternatives.ts', 'src/components/AlternativesPage.astro'));
  }
  // Comparison pages: the page, the data of the other tool, the shared data and the component.
  for (const lang of ['', 'fr/']) {
    for (const f of walk(join(siteDir, `src/pages/${lang}compare`)).filter((f) => f.endsWith('.astro'))) {
      const slug = f.replace(/\.astro$/, '');
      const tool = slug.replace(/^agentivity-vs-/, '');
      set(`/${lang}compare/${slug}/`, newest(`src/pages/${lang}compare/${f}`, `src/data/versus/${tool}.ts`, 'src/data/versus/shared.ts', 'src/components/VersusPage.astro'));
    }
  }
  // Legal pages: each holds its own text (src/pages/legal/<x>.astro, src/pages/legal.astro, and the French ones).
  for (const lang of ['', 'fr/']) {
    set(`/${lang}legal/`, newest(`src/pages/${lang}legal.astro`));
    for (const f of walk(join(siteDir, `src/pages/${lang}legal`)).filter((f) => f.endsWith('.astro'))) {
      set(`/${lang}legal/${f.replace(/\.astro$/, '')}/`, newest(`src/pages/${lang}legal/${f}`));
    }
  }
  // The press page and the partner pages that hold their own words.
  set('/press/', newest('src/pages/press.astro'));
  set('/partners/', newest('src/pages/partners/index.astro'));
  set('/partners/affiliates/', newest('src/pages/partners/affiliates.astro'));
  // Case files (/services/work/<slug>/): the case, and the solution it shows when it shows one.
  for (const f of walk(join(siteDir, 'src/content/cases')).filter((f) => f.endsWith('.json'))) {
    const solution = JSON.parse(readFileSync(join(siteDir, 'src/content/cases', f), 'utf8'))?.solution;
    set(`/services/work/${f.replace(/\.json$/, '')}/`, newest(`src/content/cases/${f}`, ...(solution ? [`src/content/solutions/en/${solution}.json`] : [])));
  }
  return out;
}
