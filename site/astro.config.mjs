// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { lastmods } from './src/lib/lastmod.mjs';
import { indexNow } from './src/lib/indexnow.mjs';

// The menu of the documentation comes from agentivity_docs (docs.json), through tools/docs.mjs.
// Pages marked draft are shown by the local server (astro dev) and left out of the build: the published site lists
// only the sections that have a published page.
const isDev = process.argv[2] === 'dev';
const navFile = fileURLToPath(new URL('./src/generated/docs-sidebar.json', import.meta.url));
/** @type {{ home: { label: Record<string, string>, published: boolean }, sections: { id: string, label: Record<string, string>, total: number, published: number }[] }} */
const nav = existsSync(navFile)
  ? JSON.parse(readFileSync(navFile, 'utf8'))
  : { home: { label: { en: 'Overview' }, published: false }, sections: [] };
const visibleSections = nav.sections.filter((section) => (isDev ? section.total : section.published) > 0);
const homeVisible = isDev || nav.home.published;
const docsSidebar = [
  ...(homeVisible ? [{ label: nav.home.label.en, translations: { fr: nav.home.label.fr ?? nav.home.label.en }, slug: 'docs' }] : []),
  ...visibleSections.map((section) => ({
    label: section.label.en,
    translations: { fr: section.label.fr ?? section.label.en },
    items: [{ autogenerate: { directory: `docs/${section.id}` } }],
  })),
];
// The French documentation pages that exist in French. The others are shown in English under /fr/docs/ (Starlight's
// fallback): they name the English page as canonical (DocsHead.astro) and stay out of the sitemap.
const frDocsDir = fileURLToPath(new URL('./src/content/docs/fr/docs/', import.meta.url));
const frDocsPaths = new Set(
  (existsSync(frDocsDir) ? readdirSync(frDocsDir, { recursive: true }) : [])
    .map((file) => String(file).replace(/\\/g, '/'))
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => '/fr/docs/' + file.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '') + '/')
    .map((path) => path.replace(/\/+$/, '/')),
);
const isFrenchFallbackDoc = (pathname) => pathname.startsWith('/fr/docs/') && !frDocsPaths.has(pathname);

// Until the documentation has a published home page, the Docs link of the website must not end on a 404.
const docsRedirects = isDev || nav.home.published ? {} : { '/docs': '/how-it-works', '/fr/docs': '/fr/how-it-works' };

// The solution pages moved under /solutions/ (2026-11-11). Vercel answers these with a 301 (vercel.json); these pages cover the
// local preview.
const solutionRedirects = {
  '/use-cases': '/solutions',
  '/use-cases/shopping-lab': '/solutions/product-compare-team',
  '/use-cases/cv-screening': '/solutions/cv-screener',
  '/use-cases/invoice-clerk': '/solutions/invoice-clerk',
  '/use-cases/trip-planner': '/solutions/trip-planner',
  '/fr/use-cases': '/fr/solutions',
  '/fr/use-cases/shopping-lab': '/fr/solutions/product-compare-team',
  '/fr/use-cases/cv-screening': '/fr/solutions/cv-screener',
  '/fr/use-cases/invoice-clerk': '/fr/solutions/invoice-clerk',
  '/fr/use-cases/trip-planner': '/fr/solutions/trip-planner',
  '/solutions/makers': '/solutions/your-own-projects',
  '/solutions/builders-and-agencies': '/solutions/freelancers-and-agencies',
  '/solutions/support-desk-team': '/solutions/service-desk',
};

const pageDates = lastmods(fileURLToPath(new URL('.', import.meta.url)));

export default defineConfig({
  site: 'https://www.agentivity.io',

  integrations: [
    starlight({
      // The end of every documentation <title>, kept short for search results; the header of the docs shows its own name.
      title: { en: 'Agentivity Docs', fr: 'Docs Agentivity' },
      description: 'How to install Agentivity, connect an AI model and build agents, teams and workflows.',
      // The languages come from the i18n block of Astro below (English at the root, French under /fr).
      favicon: '/favicon.svg',
      disable404Route: true,
      credits: false,
      lastUpdated: false,
      sidebar: docsSidebar,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      customCss: ['./src/styles/docs.css', './src/styles/brand.css'],
      // Long commands wrap instead of scrolling sideways.
      expressiveCode: { defaultProps: { wrap: true } },
      components: {
        Head: './src/components/docs/DocsHead.astro',
        Header: './src/components/docs/DocsHeader.astro',
        PageFrame: './src/components/docs/DocsPageFrame.astro',
        ThemeProvider: './src/components/docs/DocsThemeProvider.astro',
        ThemeSelect: './src/components/docs/DocsEmpty.astro',
        LanguageSelect: './src/components/docs/DocsEmpty.astro',
        SocialIcons: './src/components/docs/DocsEmpty.astro',
      },
    }),
    sitemap({
      // The Academy is a static build copied into public/academy/ (src/lib/academy.ts); it brings its own sitemap, listed in the index.
      customSitemaps: ['https://www.agentivity.io/academy/sitemap-academy.xml'],
      // Landing pages under /lp/ are campaign pages, the creators page (/partners/creators) is given by email during its pilot (the affiliate page, /partners/affiliates, is indexed), the pages shown after a sign-up are thank-you pages, and "find my
      // workspace" (/find), the badges of /featured and the press kit of /brand are not for search (noindex): they stay
      // out of the sitemap too.
      // The trial sign-up (/start) is indexed on purpose: it is the main door, and people search for the trial.
      filter: (page) => {
        const { pathname } = new URL(page);
        return !/^\/(lp\/|partners\/creators|thank-you\/|fr\/merci\/|find\/|fr\/find\/|featured\/|fr\/featured\/|brand\/|fr\/brand\/)/.test(pathname) && !isFrenchFallbackDoc(pathname);
      },
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', fr: 'fr-FR' },
      },
      // <lastmod>: the date the page really last changed, only when it is sure (src/lib/lastmod.mjs).
      serialize: (item) => {
        const date = pageDates.get(new URL(item.url).pathname);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
    // After the sitemaps: tell the IndexNow engines which pages changed (production builds only, src/lib/indexnow.mjs).
    {
      name: 'indexnow',
      hooks: { 'astro:build:done': async ({ dir }) => { await indexNow(fileURLToPath(dir)); } },
    },
  ],

  output: 'static',

  redirects: { ...docsRedirects, ...solutionRedirects },

  devToolbar: { enabled: false },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
