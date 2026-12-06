// Brings the process canvas and the solutions drawn with it into the site. The source is kept by the Solutions team, outside
// this repository: the library in _solutions/_lib/process-canvas, each solution's words and process in
// _solutions/<folder>/mockups (page.json, process.json, faces/).
//   node tools/sync-process.mjs                 the library and its logos
//   node tools/sync-process.mjs hiring          the same, plus the English data and the faces of /solutions/hiring
// The French data (src/content/solutions/fr/<slug>.json) is written on the site and never overwritten here.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE = process.env.AGENTIVITY_SOLUTIONS ?? 'C:/Agentivity/_solutions';
// The folder of each solution in the source, by its slug on the site.
const FOLDERS = { hiring: 'hiring-desk', 'purchase-to-pay': 'purchase-to-pay', 'quote-to-cash': 'quote-to-cash', 'employee-onboarding': 'employee-onboarding', 'month-end-close': 'month-end-close', 'employee-offboarding': 'employee-offboarding', 'social-media-studio': 'social-media-manager', 'complaint-handling': 'complaint-handling' };

const site = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const lib = join(SOURCE, '_lib', 'process-canvas');
if (!existsSync(lib)) { console.error(`No library at ${lib} (set AGENTIVITY_SOLUTIONS).`); process.exit(1); }

const copyDir = (from, to, keep = () => true) => {
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from).filter(keep)) copyFileSync(join(from, name), join(to, name));
};

copyFileSync(join(lib, 'agentivity-process-canvas.js'), join(site, 'public', 'agentivity-process-canvas.js'));
copyDir(join(lib, 'logos'), join(site, 'public', 'media', 'process', 'logos'), (n) => n.endsWith('.svg'));
console.log('library and logos copied');

for (const slug of process.argv.slice(2)) {
  const folder = FOLDERS[slug];
  if (!folder) { console.error(`Unknown solution "${slug}": add it to FOLDERS.`); process.exit(1); }
  const mockups = join(SOURCE, folder, 'mockups');
  // The page is served under the site's slug, which may differ from the Solutions team's folder.
  const page = { ...JSON.parse(readFileSync(join(mockups, 'page.json'), 'utf8')), slug };
  const processData = JSON.parse(readFileSync(join(mockups, 'process.json'), 'utf8'));
  const out = join(site, 'src', 'content', 'solutions', 'en', `${slug}.json`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify({ page, process: processData }, null, 2) + '\n');
  copyDir(join(mockups, 'faces'), join(site, 'public', 'media', 'process', 'faces'), (n) => /\.(jpe?g|png|webp)$/.test(n));
  // A solution may bring a logo the library does not have (the content calendar, for example); the library's win otherwise.
  const logos = join(site, 'public', 'media', 'process', 'logos');
  if (existsSync(join(mockups, 'logos'))) copyDir(join(mockups, 'logos'), logos, (n) => n.endsWith('.svg') && !existsSync(join(logos, n)));
  console.log(`${slug}: data and faces copied`);
}
