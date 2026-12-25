// The Academy is a static build copied into public/academy/ (and public/fr/academy/) by hand, when the founder approves a
// release. Until those files are there, every link to it (the Learn menu, the footer, the 404 page) stays hidden, so that no
// page of the site links to a missing page.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const academyLive = existsSync(join(process.cwd(), 'public', 'academy', 'index.html'));

const isAcademy = (href: string) => /^\/(fr\/)?academy(\/|$)/.test(href);

/** The links, without those to the Academy while it is not published. */
export function withAcademy<T extends { href: string }>(links: T[]): T[] {
  return academyLive ? links : links.filter((link) => !isAcademy(link.href));
}
