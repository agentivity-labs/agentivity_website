// Shopping Lab's product page (/apps/shopping-lab/): every text and visual of the page, read by the sections of the app landing
// kit (src/components/app-landing/). Facts come from the app (awesome-ai-vibe-apps/shopping_and_money/shopping_lab/shopper: its Team tab
// and its screens) and the Solutions Designer's brief (2026-12-13). The screens are the real app's, in its demo mode: made-up
// stores (Marlow, Brightcart), products and prices. How the agents are wired is not told: it is changing.
import type { AppPage, Member, Shot } from '../../components/app-landing/types';

const repo = 'https://github.com/agentivity-labs/awesome-ai-vibe-apps/tree/main/shopping_and_money/shopping_lab';
const template = 'https://synergi.agentivity.io/templates/shopping-lab';
const comic = (key: string) => `/media/apps/shopping-lab/comics/${key}.webp`;
const team = (key: string) => `/media/apps/shopping-lab/team/${key}.webp`;
const screen = (key: string, alt: string): Shot => ({ src: `/media/apps/shopping-lab/screens/${key}.webp`, alt, width: 750, height: 1624 });

const member = (key: string, initials: string, name: string, color: string, tag: string, role: string): Member =>
  ({ img: team(key), initials, name, color, tag, role });

export const shoppingLab: AppPage = {
  slug: 'shopping-lab',
  name: 'Shopping Lab',
  title: 'Shopping Lab: an AI shopping assistant run by a team of 9 AI agents',
  description:
    'Say what you want to buy. Nine AI agents read the stores, match the same product, read the reviews and score each one. Get the Template.',
  ogImage: '/media/apps/shopping-lab/og.jpg',
  theme: {
    scheme: 'light',
    bg: '#F6F6F8',
    bg2: '#EEECFC',
    card: '#FFFFFF',
    card2: '#EFEEF2',
    line: '#E7E7EC',
    text: '#111114',
    muted: '#5F5F6B',
    accent: '#5B4BDB',
    accent2: '#4A3BC4',
    hot: '#18794E',
    hot2: '#2E9E6A',
    ok: '#18794E',
    font: 'Inter, system-ui, sans-serif',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  },
  links: { code: repo, template, start: '/start/' },
  bar: { built: 'Built on Agentivity', builtLong: 'Built on Agentivity, the AI cloud of your app', href: '/', cta: 'Build yours' },
  hero: {
    tag: 'Code on GitHub · MIT licence',
    h1: 'Buy the right one,',
    h1Accent: 'with a team of 9 AI agents.',
    sub: 'The shopper says what they want in their own words. Nine agents ask what is missing, read the stores, match the same product across them, read the reviews and score every product. The shopper sees the pick, and why.',
    primary: 'Get the code',
    secondary: 'Import the Template',
    note: 'The Template: the 9 agents and the tables the app reads, ready to add to your Agentivity workspace.',
  },
  versus: {
    eyebrow: 'Why a team of agents',
    h2: 'Say what you want. The team does the legwork.',
    lead: 'Alone, a shopper reads the stores one tab at a time, then the reviews, late into the night. Here the shopper says it in one sentence, and the agents ask, read, match, compare and score at once. The shopper decides.',
    scenes: [
      {
        tab: 'Quiet headphones',
        before: {
          label: 'Alone, with the store pages',
          img: comic('shop-classic'),
          alt: 'Alone: on a noisy train, Maya wants quiet headphones; she opens tab after tab, reads reviews late into the night, and ends up with the wrong pair.',
          caption: 'Tab after tab… and the wrong pair.',
        },
        after: {
          label: 'Shopping Lab',
          img: comic('shop-team'),
          alt: 'Shopping Lab: on the same train, Maya types one line; the Needs Analyst asks for her budget and must-haves, the agents read the stores, match and score the headphones, and she has the right pair.',
          caption: 'One sentence: the team compares, the shopper picks.',
        },
        caption: 'Same shopper, same headphones, two endings.',
      },
    ],
  },
  cast: {
    eyebrow: 'The AI team',
    h2: 'Nine agents, one purchase.',
    lead: 'The shopper talks to one agent only. The others each do one job, from reading a store to writing the report.',
    more: { before: 'Read', label: 'how the team is built', href: '/blog/ai-agents-compare-products-shopping-lab/' },
    lead_member: member('needs-analyst', 'NA', 'Needs Analyst', '#5B4BDB', 'Talks to the shopper', 'Asks only what is missing: budget, must-haves, what to avoid.'),
    members: [
      member('query-planner', 'QP', 'Query Planner', '#2F6BF0', 'The search', 'Turns the needs into the right search for each store.'),
      member('scout-1', 'MS', 'Marlow Scout', '#0F8F86', 'First store', 'Reads the first store: prices, stock, ratings, specs.'),
      member('scout-2', 'BS', 'Brightcart Scout', '#E0532A', 'Second store', 'Reads the second store: prices, stock, ratings, specs.'),
      member('product-matcher', 'PM', 'Product Matcher', '#7B61D9', 'Same product', 'Finds the same product sold in both stores, and checks the must-haves.'),
      member('spec-normalizer', 'SN', 'Spec Normalizer', '#F2A33A', 'Same units', 'Puts every spec in the same units, so they compare.'),
      member('reviews-analyst', 'RA', 'Customer Reviews Analyst', '#2BA36B', 'Reviews', 'Reads the reviews and keeps what comes back often.'),
      member('scoring-analyst', 'SA', 'Scoring Analyst', '#5A6B85', 'The score', 'Scores each product with the shopper’s priorities, and shows how. Explains a score when the shopper asks.'),
      member('report-writer', 'RW', 'Report Writer', '#111114', 'The report', 'Writes the report: the pick, the others, and why. Answers the shopper’s questions about it afterwards.'),
    ],
  },
  journey: {
    id: 'ask',
    eyebrow: 'The team at work',
    h2: 'One sentence. The agents take it from there.',
    lead: 'The shopper says it as they would to a friend. The team asks two things, reads the stores and comes back with a pick.',
    device: 'phone',
    steps: [
      {
        t: 'Say it',
        d: 'The first screen after the welcome: one question, in the shopper’s own words.',
        alt: 'What are you shopping for? The shopper has typed: quiet headphones under $250',
        shot: screen('ask', 'What are you shopping for? The shopper has typed: quiet headphones under $250'),
      },
      {
        t: 'Only what is missing',
        d: 'The Needs Analyst asks two things before the scouts start: the budget and the must-haves.',
        alt: 'The Needs Analyst asks for the budget and the must-haves: noise cancelling, 30 hours of battery, over-ear',
        shot: screen('needs', 'The Needs Analyst asks for the budget and the must-haves: noise cancelling, 30 hours of battery, over-ear'),
      },
      {
        t: 'The team reads the stores',
        d: 'Each agent shows where it is: both stores read, the same products matched, the specs put in the same units.',
        alt: 'The team at work: the two stores read, the products matched, the specs being put in the same units',
        shot: screen('working', 'The team at work: the two stores read, the products matched, the specs being put in the same units'),
      },
      {
        t: 'The pick, in one line',
        d: 'The Report Writer says which one to buy and when another is the better choice.',
        alt: 'The Report Writer’s answer: Aurel Quiet 700 is the pick, Kova Studio NC if battery matters most',
        shot: screen('report', 'The Report Writer’s answer: Aurel Quiet 700 is the pick, Kova Studio NC if battery matters most'),
      },
    ],
  },
  day: {
    id: 'results',
    eyebrow: 'What the shopper sees',
    h2: 'The pick, the score, and why.',
    lead: 'Every product the team kept, scored with the shopper’s own priorities. Nothing hidden behind the number.',
    device: 'phone',
    steps: [
      {
        t: 'The results',
        d: 'The team’s pick first, then the others by score, with the best price, the was price and the must-haves met.',
        alt: 'Results: the team’s pick, Aurel Quiet 700, scored 91, then the other headphones by score',
        shot: screen('results', 'Results: the team’s pick, Aurel Quiet 700, scored 91, then the other headphones by score'),
      },
      {
        t: 'Why this score',
        d: 'Each criterion with its weight, the offer in each store, what the reviews say and the specs.',
        alt: 'A product: why 91, each criterion with its weight, and where to buy it',
        shot: screen('product', 'A product: why 91, each criterion with its weight, and where to buy it'),
      },
      {
        t: 'Side by side',
        d: 'The products compared line by line, in the same units, with the better value marked on each line.',
        alt: 'Three headphones compared side by side: score, price, noise cancelling, battery, weight',
        shot: screen('compare', 'Three headphones compared side by side: score, price, noise cancelling, battery, weight'),
      },
      {
        t: 'Saved for later',
        d: 'The products the shopper keeps, from every search, ready to compare again.',
        alt: 'Saved: three products from two searches',
        shot: screen('saved', 'Saved: three products from two searches'),
      },
    ],
  },
  points: {
    eyebrow: 'Agentic, on Agentivity',
    h2: 'The agents compare. The shopper decides.',
    lead: 'The 9 agents run in an Agentivity workspace; the app shows what they do.',
    items: [
      { t: 'Only what is missing', d: 'The Needs Analyst asks for the budget, the must-haves and what to avoid, and nothing the shopper already said.' },
      { t: 'A score you can read', d: 'Every product is scored with the shopper’s priorities, and the score shows each criterion with its weight.' },
      { t: 'The same product, every store', d: 'The Product Matcher finds the same product in each store, so the offers sit side by side.' },
      { t: 'Your stores', d: 'Out of the box the team reads two stores. Whoever uses the Template adds their own.' },
      { t: 'No account', d: 'Each phone is a guest: no sign-up to search, compare or save products.' },
    ],
  },
  final: {
    h2: 'Make Shopping Lab yours.',
    sub: 'Import the team, point it at the stores you want, and change what you like.',
    code: 'Get the code',
    template: 'Import the Template',
    start: 'Build your own app on Agentivity',
  },
  footer: {
    disclaimer: 'The screens show Shopping Lab’s demo mode: the stores (Marlow, Brightcart), the products and the prices are made up, and every price is an example.',
    credits: 'Product photos and agent avatars: generated for Agentivity with Recraft, owned by Agentivity.',
    links: [
      { label: 'The Template on Synergi', href: template },
      { label: 'Shopping Lab on Synergi', href: 'https://synergi.agentivity.io/vibeapps/shopping-lab' },
    ],
  },
};
