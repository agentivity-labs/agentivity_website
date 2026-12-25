// The app landing kit: a product page for one app (/apps/<slug>/), with its own look and the same sections for every
// app. An app gives its texts, visuals and theme in one file (src/apps/<slug>/page.ts); a section left out is not shown.

export interface AppTheme {
  bg: string; bg2: string; card: string; card2: string; line: string;
  text: string; muted: string; accent: string; accent2: string; hot: string; hot2: string; ok: string;
  font: string; fontsHref: string;
  /** 'light' for an app in light colours (the kit is dark by default). */
  scheme?: 'light' | 'dark';
  /** A second font for names (places, titles), used by the app's own styles. */
  serif?: string;
}
export interface Shot { src: string; alt: string; width: number; height: number }
/** A member of the app's team. `img`: an illustrated portrait (square); without it, initials in the member's colour. */
export interface Member { initials: string; name: string; color: string; tag: string; role: string; img?: string }
/** One line of a change card: what was there (none for an addition), what replaces it, and why. */
export interface ChangeRow { from?: string; to: string; why: string }
/** A choice the team offers in the chat, as the app's widget does: one card per option, its move in 3D, and the person
 * picks one (`pick`: the index picked in the scene; `answer`: what the person's reply bubble says). */
export interface SceneChoice { question: string; options: (Move & { why: string })[]; pick: number; answer: string }
/** A scene of the scripted chat: the person's message, the lead's answer, an optional choice widget, then the change
 * card to approve. */
export interface Scene { tab: string; user: string; coach?: string; choice?: SceneChoice; card: string; rows: ChangeRow[]; done: string }
export interface Versus { label: string; img: string; alt: string; caption: string }
/** One scene told twice: with a classic tool (`before`) and with the app's team (`after`). */
export interface VersusScene { tab: string; before: Versus; after: Versus; caption: string }
export interface Move { key: string; name: string; muscles: string; tint?: string }

/** A screen of the app. Without `shot`, its place waits for the real screenshot (never a mockup's). */
export interface ScreenStep { t: string; d: string; shot?: Shot; alt: string }
export interface Steps { id: string; eyebrow: string; h2: string; lead: string; device: 'phone' | 'desktop'; steps: ScreenStep[] }

export interface AppPage {
  slug: string;
  name: string;
  title: string;
  description: string;
  ogImage: string;
  theme: AppTheme;
  /** `code`: the app's repository; without it (code not public yet) the page leads to the Template first. */
  links: { code?: string; template?: string; start: string };
  bar: { built: string; builtLong: string; href: string; cta: string };
  hero: {
    tag: string; h1: string; h1Accent: string; sub: string; primary: string; secondary: string; note?: string;
    figure?: { cycle: Move[]; alt: string };
  };
  cast?: { eyebrow: string; h2: string; lead: string; lead_member: Member; members: Member[]; /** A link under the lead, to the article that explains the team: the text before the link, the link's words, its address. */ more?: { before: string; label: string; href: string } };
  adapt?: {
    eyebrow: string; h2: string; lead: string; after: string; saysTitle: string; about?: string; says: { say: string; does: string }[];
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
  /** A path through the app, one step per screen: a request followed through, an adviser's day. */
  journey?: Steps;
  day?: Steps;
  /** Two endings of the same moments, a classic tool against the app's team (one pair of pictures per scene). */
  versus?: { eyebrow: string; h2: string; lead: string; scenes: VersusScene[] };
  /** A comic: the same moment in a classic app (top row) and in this app with its team (bottom row), one picture. */
  comic?: { eyebrow: string; h2: string; lead: string; img: Shot };
  /** What the app shows, in a few points (for the developer who will take it). */
  points?: { eyebrow: string; h2: string; lead: string; items: { t: string; d: string }[] };
  /** How to run it, in a few numbered steps. */
  run?: { eyebrow: string; h2: string; lead: string; steps: { t: string; d: string }[]; more: { label: string; href: string } };
  final: { h2: string; sub: string; code: string; template: string; start: string };
  faq?: { q: string; a: string }[];
  footer: {
    disclaimer: string; credits?: string; links: { label: string; href: string }[];
    /** The photos shown on the page, each with its author and licence (listed under the footer). */
    photos?: { place: string; author: string; licence: string; page: string }[];
  };
}
