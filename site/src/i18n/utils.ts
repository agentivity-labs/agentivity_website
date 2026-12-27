import en from './en.json';
import fr from './fr.json';

export type Lang = 'en' | 'fr';

const translations = { en, fr } as const;

export function getLang(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang === 'fr') return 'fr';
  return 'en';
}

export function useTranslations(lang: Lang) {
  return translations[lang];
}

// Every address of the site ends with a slash (Vercel redirects the others to it): a link to a page gets one before its
// query or anchor, a file (a dot in its last part) keeps its name.
export function withSlash(href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  const rest = cut < 0 ? '' : href.slice(cut);
  if (path.endsWith('/') || /\.[a-z0-9]+$/i.test(path.split('/').pop() ?? '')) return href;
  return path + '/' + rest;
}

export function getLocalePath(lang: Lang, path: string): string {
  return withSlash(lang === 'en' ? path : '/fr' + path);
}
