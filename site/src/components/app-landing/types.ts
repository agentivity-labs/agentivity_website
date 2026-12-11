// The app landing kit: a product page for one app (/apps/<slug>/), with its own look and the same sections for every
// app. An app gives its texts, visuals and theme in one file (src/apps/<slug>/page.ts); a section left out is not shown.

export interface AppTheme {
  bg: string; bg2: string; card: string; card2: string; line: string;
  text: string; muted: string; accent: string; accent2: string; hot: string; hot2: string; ok: string;
  font: string; fontsHref: string;
}
export interface Shot { src: string; alt: string; width: number; height: number }
/** A member of the app's team. `img`: an illustrated portrait (square); without it, initials in the member's colour. */
export interface Member { initials: string; name: string; color: string; tag: string; role: string; img?: string }
/** One line of a change card: what was there (none for an addition), what replaces it, and why. */
export interface ChangeRow { from?: string; to: string; why: string }
export interface Scene { tab: string; user: string; coach?: string; card: string; rows: ChangeRow[]; done: string }
export interface Versus { label: string; img: string; alt: string; caption: string }
export interface Move { key: string; name: string; muscles: string; tint?: string }

export interface AppPage {
  slug: string;
  name: string;
  title: string;
  description: string;
  ogImage: string;
  theme: AppTheme;
  links: { code: string; template: string; start: string };
  bar: { built: string; builtLong: string; href: string; cta: string };
  hero: {
    tag: string; h1: string; h1Accent: string; sub: string; primary: string; secondary: string; note?: string;
    figure: { cycle: Move[]; alt: string };
  };
  cast?: { eyebrow: string; h2: string; lead: string; lead_member: Member; members: Member[] };
  adapt?: {
    eyebrow: string; h2: string; lead: string; after: string; saysTitle: string; says: { say: string; does: string }[];
    scenes: Scene[]; alt: string;
    /** A before / after: the same moment in a classic app and in this one (a picture each). */
    versus?: { before: Versus; after: Versus; caption: string };
  };
  moves?: { eyebrow: string; h2: string; lead: string; items: Move[]; count: string };
  week?: { eyebrow: string; h2: string; lead: string; points: string[]; shots: Shot[] };
  safety?: {
    eyebrow: string; h2: string; lead: string; after?: string; user: string; coach: string; question: string;
    options: { t: string; d: string }[];
  };
  hood?: { eyebrow: string; h2: string; lead: string; points: { t: string; d: string }[]; shot: Shot; model?: string; caption?: string };
  final: { h2: string; sub: string; code: string; template: string; start: string };
  faq?: { q: string; a: string }[];
  footer: { disclaimer: string; links: { label: string; href: string }[] };
}
