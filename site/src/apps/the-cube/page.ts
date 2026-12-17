// theCube's product page (/apps/the-cube/): every text and visual of the page, read by the sections of the app landing kit
// (src/components/app-landing/). Facts come from the app (awesome-ai-vibe-apps/productivity/the_cube: its README, its app sheet,
// its screens taken from the real app connected to its real team, and the agents' portraits) and the Solutions Builder's
// request (2026-12-16). The sample data is a fictitious subscription company: every name and figure on the screens is invented.
import type { AppPage, Member, Shot } from '../../components/app-landing/types';

const repo = 'https://github.com/agentivity-labs/awesome-ai-vibe-apps/tree/main/productivity/the_cube';
const template = 'https://synergi.agentivity.io/templates/the-cube';
export const screen = (key: string, alt: string, height = 1000): Shot =>
  ({ src: `/media/apps/the-cube/screens/${key}.webp`, alt, width: 1600, height });

const member = (key: string, initials: string, name: string, color: string, tag: string, role: string): Member =>
  ({ img: `/media/apps/the-cube/team/${key}.webp`, initials, name, color, tag, role });

export const theCube: AppPage = {
  slug: 'the-cube',
  name: 'theCube',
  title: 'theCube: ask your data a question, a team of AI agents builds the analysis',
  description:
    'Ask a business question in plain words. Five AI agents plan, query, check and draw the analysis on the spot. No dashboard to build in advance.',
  ogImage: '/media/apps/the-cube/og.jpg',
  theme: {
    scheme: 'light',
    bg: '#FBF8F5',
    bg2: '#FCEFEA',
    card: '#FFFFFF',
    card2: '#F3EFEC',
    line: '#ECE6E1',
    text: '#141217',
    muted: '#5E5A63',
    accent: '#E8366B',
    accent2: '#D02A5C',
    hot: '#F07F2A',
    hot2: '#F59E3B',
    ok: '#16A34A',
    font: 'Inter, system-ui, sans-serif',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  },
  links: { code: repo, template, start: '/start/' },
  bar: { built: 'Built on Agentivity', builtLong: 'Built on Agentivity, the AI cloud of your app', href: '/', cta: 'Build yours' },
  hero: {
    tag: 'Code on GitHub · MIT licence',
    h1: 'Ask your data a question.',
    h1Accent: 'A team of agents builds the analysis.',
    sub: 'No dashboard to build in advance. For each question, five AI agents decide what to measure, query your tables, check what the numbers really say and draw the board that fits.',
    primary: 'Get the code',
    secondary: 'Import the Template',
    note: 'Comes with sample data from a fictitious subscription company, ready to question.',
  },
  cast: {
    eyebrow: 'The AI team',
    h2: 'Five agents. A new analysis for each question.',
    lead: 'They work like an analyst team: one plans, one queries, one checks, one draws. No agent invents a number.',
    lead_member: member('cube-lead', 'CL', 'Cube Lead', '#FF3D81', 'Talks with you', 'Takes your question, hands it to the team, gives you the answer and its board.'),
    members: [
      member('planner', 'PL', 'Planner', '#8B5CF6', 'The plan', 'Decides what to measure for this question, and the chart that shows it best.'),
      member('data-analyst', 'DA', 'Data Analyst', '#0EA5E9', 'The numbers', 'Gets every number with read-only SQL, with its query.'),
      member('insight-analyst', 'IA', 'Insight Analyst', '#F59E0B', 'The checks', 'Keeps only the claims the numbers support.'),
      member('board-designer', 'BD', 'Board Designer', '#16A34A', 'The board', 'Draws the board for this question and saves it to the Library.'),
    ],
  },
  journey: {
    id: 'screens',
    eyebrow: 'The app',
    h2: 'What the team works with.',
    lead: 'The queries behind each board, the analyses it has built, and what it knows about your tables.',
    device: 'desktop',
    steps: [
      {
        t: 'The queries',
        d: 'How it was computed: every query behind the board, with the table it read.',
        alt: 'How it was computed: the SQL query behind the churn board, with its table, above the KPIs and the radar of the segments',
        shot: screen('sql', 'How it was computed: the SQL query behind the churn board, with its table, above the KPIs and the radar of the segments'),
      },
      {
        t: 'The Library',
        d: 'Every analysis the team built for you. Open one to see its board again.',
        alt: 'The Library: five saved analyses, on churn, revenue, support tickets and marketing spend, each with its headline and a small chart',
        shot: screen('library', 'The Library: five saved analyses, on churn, revenue, support tickets and marketing spend, each with its headline and a small chart'),
      },
      {
        t: 'The Data Model',
        d: 'What each table holds, how the tables link, and how strong each link is.',
        alt: 'The Data Model: customers, support tickets and marketing budget, the churn rate and MRR lost to churn, and two links marked needs review and low confidence',
        shot: screen('data-model', 'The Data Model: customers, support tickets and marketing budget, the churn rate and MRR lost to churn, and two links marked needs review and low confidence'),
      },
      {
        t: 'The Data Sources',
        d: 'The four tables the team reads, with their real number of rows.',
        alt: 'Data Sources: four tables in the workspace, customers (900 rows), subscriptions (6,019), tickets (5,475) and marketing (350)',
        shot: screen('sources', 'Data Sources: four tables in the workspace, customers (900 rows), subscriptions (6,019), tickets (5,475) and marketing (350)', 600),
      },
    ],
  },
  comic: {
    eyebrow: 'A classic app, or an agentic app',
    h2: 'The question changes. The board follows.',
    lead: 'A dashboard answers the questions it was built for. A team of agents builds the board for the question you ask today.',
    img: {
      src: '/media/apps/the-cube/comic.webp',
      alt: "A comic in two rows. The classic app: the old dashboard does not answer, the ticket waits in the data team's queue, and weeks later the question has changed. The agentic app: the manager asks why churn went up, the Planner picks what to measure, the Data Analyst gets every number with read-only SQL, the Insight Analyst rejects a claim the numbers do not back, and a new board arrives in minutes.",
      width: 1600,
      height: 1318,
    },
  },
  points: {
    eyebrow: 'Agentic, on Agentivity',
    h2: 'A team instead of a dashboard.',
    lead: 'A dashboard answers the questions someone planned. The team answers the one you have now.',
    items: [
      { t: 'A new analysis for each question', d: 'Nothing to build or keep up to date. The team plans each answer from your words.' },
      { t: 'The chart fits the question', d: 'A radar to compare, a waterfall for a trend, a heatmap for odd days, stacked bars for a split.' },
      { t: 'A team that checks itself', d: 'The Insight Analyst rejects what the numbers do not show.' },
      { t: 'Every number from a query', d: 'The Data Analyst reads your tables with read-only SQL. Nothing invented or estimated.' },
      { t: 'Honest about the data', d: 'The team says when a link between tables is weak, and what the data cannot answer.' },
      { t: 'Every analysis kept', d: 'Each board goes to the Library, to open again later.' },
    ],
  },
  final: {
    h2: 'Make theCube yours.',
    sub: 'Import the team, load your own tables, and ask your questions.',
    code: 'Get the code',
    template: 'Import the Template',
    start: 'Build your own app on Agentivity',
  },
  faq: [
    { q: 'Can I use my own data?', a: 'Yes. Load it in tables with the same columns, or change the columns and update the Data Analyst’s instructions in the Studio: they list the tables, their columns and how they link.' },
    { q: 'Can the agents change my data?', a: 'No. The team reads the company tables with read-only SQL. It writes only the analyses it saves for the Library.' },
    { q: 'How long does an answer take?', a: 'A few minutes: five agents plan, query, check and draw each analysis in turn, and the board appears when they are done.' },
    { q: 'Is the sample data real?', a: 'No. It is a fictitious subscription company: 900 customers, seven months of revenue, 5,475 support tickets and 350 rows of campaign spend. The companies and people in it are invented.' },
    { q: 'Do I need an account?', a: 'No. Each browser is an anonymous visitor with its own Library.' },
    { q: 'Does it need the AI team to work?', a: 'Yes. The team runs in an Agentivity workspace, imported from the Template with its data tables.' },
  ],
  footer: {
    disclaimer: 'The data on the screens is sample data from a fictitious subscription company: its customers, figures and campaigns are invented.',
    links: [
      { label: 'The Template on Synergi', href: template },
    ],
  },
};
