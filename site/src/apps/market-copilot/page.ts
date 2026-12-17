// Market Copilot's product page (/apps/market-copilot/): every text and visual of the page, read by the sections of the app
// landing kit (src/components/app-landing/). Facts come from the app (awesome-ai-vibe-apps/shopping_and_money/market_copilot:
// its README, its app sheet and its screens; the agents' portraits by the Media Creator, Recraft) and the Solutions Builder's request (2026-12-15).
// The founder's rule: it is a concept, not a tool to trade with. So the page says it high up, shows no result of any plan
// (no R, no win rate, no statistics of the Analyses screen) and never promises a gain.
import type { AppPage, Member, Shot } from '../../components/app-landing/types';

const repo = 'https://github.com/agentivity-labs/awesome-ai-vibe-apps/tree/main/shopping_and_money/market_copilot';
const template = 'https://synergi.agentivity.io/templates/market-copilot';
export const screen = (key: string, alt: string, height = 1000): Shot =>
  ({ src: `/media/apps/market-copilot/screens/${key}.webp`, alt, width: 1600, height });

const member = (key: string, initials: string, name: string, color: string, tag: string, role: string): Member =>
  ({ img: `/media/apps/market-copilot/team/${key}.webp`, initials, name, color, tag, role });

export const marketCopilot: AppPage = {
  slug: 'market-copilot',
  name: 'Market Copilot',
  title: 'Market Copilot: crypto technical analysis by a team of 5 AI agents',
  description:
    'A concept app: 5 AI agents run a technical analysis on Binance candles and set up a long or short position on the chart, explained in plain words.',
  ogImage: '/media/apps/market-copilot/og.jpg',
  theme: {
    scheme: 'dark',
    bg: '#121212',
    bg2: '#1E1813',
    card: '#1B1B1B',
    card2: '#252525',
    line: '#2F2F2F',
    text: '#F2F1EE',
    muted: '#A6A39D',
    accent: '#D9773F',
    accent2: '#E8894F',
    hot: '#C9A227',
    hot2: '#E0B84A',
    ok: '#9FD3AE',
    font: 'Inter, system-ui, sans-serif',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  },
  links: { code: repo, template, start: '/start/' },
  bar: { built: 'Built on Agentivity', builtLong: 'Built on Agentivity, the AI cloud of your app', href: '/', cta: 'Build yours' },
  hero: {
    tag: 'Code on GitHub · MIT licence',
    h1: 'Crypto technical analysis,',
    h1Accent: 'by a team of 5 AI agents.',
    sub: 'Pick a coin. Five agents run the technical analysis on real Binance candles, set up a long or short position on the chart, and explain it in plain words.',
    primary: 'Get the code',
    secondary: 'Import the Template',
    note: 'A concept, not a tool to trade with: analysis only, not financial advice, paper trades only. The app places no order and connects to no exchange.',
  },
  cast: {
    eyebrow: 'The AI team',
    h2: 'Five agents, one analysis.',
    lead: 'The numbers come from a fixed script. The agents read them, never make them up.',
    lead_member: member('copilot', 'CO', 'Copilot', '#D9773F', 'Talks to you', 'Answers you, sets up the position, explains it.'),
    members: [
      member('market-reader', 'MR', 'Market Reader', '#7D7A73', 'The candles', 'Trend, levels, RSI, MACD, ATR, on three timeframes.'),
      member('setup-builder', 'SB', 'Setup Builder', '#C9A227', 'The position', 'Long or short: zone, stop, target, reward/risk.'),
      member('scanner', 'SC', 'Scanner', '#5F8FB8', 'Other coins', 'Watches the other coins.'),
      member('skeptic', 'SK', 'Skeptic', '#9A7FCB', 'The checks', 'Checks every claim against the numbers.'),
    ],
  },
  journey: {
    id: 'plan',
    eyebrow: 'What you see',
    h2: 'Long or short, and why, word by word.',
    lead: 'Every position comes with its reasons, for people who are not analysts.',
    device: 'desktop',
    steps: [
      {
        t: 'In plain words',
        d: 'Why this zone, step by step, and what could go wrong.',
        alt: 'The plan in plain words: Bitcoin, sell only if the price climbs back to the zone, then what the chart says, why this zone and the plan step by step',
        shot: screen('report', 'The plan in plain words: Bitcoin, sell only if the price climbs back to the zone, then what the chart says, why this zone and the plan step by step'),
      },
      {
        t: 'A journal of your plans',
        d: 'Every saved plan, long or short, followed on the new candles.',
        alt: 'Analyses: the saved plans on Bitcoin, Ethereum, Solana and XRP, long and short, each with its zone, stop, target and the candles since',
        shot: screen('analyses', 'Analyses: the saved plans on Bitcoin, Ethereum, Solana and XRP, long and short, each with its zone, stop, target and the candles since'),
      },
      {
        t: 'Start here',
        d: 'Chart reading in 5 minutes, for beginners.',
        alt: 'Start here: reading a price chart, for people who never have. A candle, the trend, support and resistance, three gauges',
        shot: screen('start-here', 'Start here: reading a price chart, for people who never have. A candle, the trend, support and resistance, three gauges', 872),
      },
    ],
  },
  comic: {
    eyebrow: 'A classic app, or an agentic app',
    h2: 'Not alone with the chart.',
    lead: 'A classic charting app gives you the indicators and leaves you with them. Here, a team reads the chart, checks itself and explains it in plain words. A concept, not financial advice.',
    img: {
      src: '/media/apps/market-copilot/comic.webp',
      alt: 'A comic in two rows. The classic app: a beginner alone with RSI and MACD jargon ends up guessing. The agentic app: the Market Reader reads three timeframes, the Setup Builder sets a zone, a stop and a target, the Skeptic rejects a claim the numbers do not back, and the Copilot explains the plan in plain words. A concept, not financial advice.',
      width: 1600,
      height: 1360,
    },
  },
  points: {
    eyebrow: 'Agentic, on Agentivity',
    h2: 'Numbers from a script. Words from the agents.',
    lead: 'The 5 agents run in an Agentivity workspace.',
    items: [
      { t: 'The same candles, the same numbers', d: 'Every number comes from a fixed script.' },
      { t: 'Ask the desk', d: 'Chat with the team about the chart on screen.' },
      { t: 'A team that checks itself', d: 'The Skeptic rejects what the numbers do not back.' },
      { t: 'One method per team', d: 'Charts only: no news, no price predictions.' },
      { t: 'A journal in your workspace', d: 'Saved plans live in the workspace’s tables.' },
      { t: 'No account', d: 'Each browser is an anonymous visitor.' },
    ],
  },
  final: {
    h2: 'Make Market Copilot yours.',
    sub: 'Import the team, change the coins and the words, and study technical analysis on paper.',
    code: 'Get the code',
    template: 'Import the Template',
    start: 'Build your own app on Agentivity',
  },
  faq: [
    { q: 'Can I trade with it?', a: 'No. Market Copilot is a concept that shows what a team of AI agents can do with one method, technical analysis on price charts. Plans are paper trades: the app places no order and connects to no exchange or bank account.' },
    { q: 'Is it financial advice?', a: 'No. Nothing in it is financial, investment, tax or legal advice, or a recommendation to buy, sell or hold any asset. The plans are produced automatically and can be wrong, late or incomplete. For advice about your money, talk to a licensed financial adviser.' },
    { q: 'Where do the prices come from?', a: 'From a public Binance feed, without a key. They may be delayed or inaccurate.' },
    { q: 'Does it need the AI team to work?', a: 'The chart, the plan and the report are computed in the browser. The chat with the desk needs the team, imported from the Template into an Agentivity workspace.' },
  ],
  footer: {
    credits: 'Agent portraits: generated for Agentivity with Recraft, owned by Agentivity.',
    disclaimer: 'Market Copilot is a concept, not a tool to trade with. Nothing on this page or in the app is financial advice. Crypto-assets are very volatile, and people who trade them can lose all the money they put in. Prices on the screens come from a public Binance feed.',
    links: [
      { label: 'The Template on Synergi', href: template },
    ],
  },
};
