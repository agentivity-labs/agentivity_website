// A text of en.json/fr.json may carry an internal link written as in Markdown: [words](/path/).
// linkHtml escapes the text and turns each such link into <a>; linkText keeps only the words,
// for the places that show plain text (meta, JSON-LD, llms.txt).
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const linkHtml = (s: string) => escape(String(s ?? '')).replace(LINK, '<a href="$2">$1</a>');
export const linkText = (s: string) => String(s ?? '').replace(LINK, '$1');

// An app's name, linked to its connection page at its first use: for the boxes of a solution that already know which
// app they name (by its id, the slug of /connections/<slug>/). Only the text outside the links already made is searched.
// The name may be written without its last "s" ("your Google Sheet").
export function linkApp(html: string, name: string, href: string): [string, boolean] {
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const names = name.endsWith('s') ? [name, name.slice(0, -1)] : [name];
  const re = new RegExp(`(^|[^\\w>])(${names.map((n) => esc(n)).join('|')})(?![\\w<])`);
  const parts = html.split(/(<a [^>]*>.*?<\/a>)/);
  for (let i = 0; i < parts.length; i += 2) {
    if (re.test(parts[i])) {
      parts[i] = parts[i].replace(re, `$1<a href="${href}">$2</a>`);
      return [parts.join(''), true];
    }
  }
  return [html, false];
}
