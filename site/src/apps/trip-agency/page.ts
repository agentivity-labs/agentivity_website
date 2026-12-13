// Trip Agency's product page (/apps/trip-agency/): every text and visual of the page, read by the sections of the app
// landing kit (src/components/app-landing/). Facts and wording come from the app (awesome-ai-vibe-apps/travel_and_leisure/
// trip_agency: its README and agentivity.app.json) and the Solutions Designer's brief (2026-12-13): one app, for the
// advisers. The clip and the screens are the real app's, filmed with the real team.
// Not published yet: it waits for the founder's yes, the code on GitHub and the Template on Synergi.
import type { AppPage, Member, Shot } from '../../components/app-landing/types';
import { credited } from './photos';

const repo = 'https://github.com/agentivity-labs/awesome-ai-vibe-apps/tree/main/travel_and_leisure/trip_agency';
// Online once the founder publishes the Template from the workspace.
const template = 'https://synergi.agentivity.io/templates/trip-agency';
const team = (key: string) => `/media/apps/trip-agency/team/${key}.webp`;
const comic = (key: string) => `/media/apps/trip-agency/comics/${key}.webp`;
const screen = (key: string, alt: string, height = 1062): Shot => ({ src: `/media/apps/trip-agency/screens/${key}.webp`, alt, width: 1600, height });

const member = (key: string, initials: string, name: string, color: string, tag: string, role: string): Member =>
  ({ img: team(key), initials, name, color, tag, role });

export const tripAgency: AppPage = {
  slug: 'trip-agency',
  name: 'Trip Agency',
  title: 'Trip Agency: a travel agency whose advisers work with a team of 13 AI agents',
  description:
    'The desktop app of a travel agency’s advisers, with a team of 13 AI agents behind it. The team plans; the adviser and the client decide. Get the code or the team.',
  ogImage: '/media/apps/trip-agency/og.jpg',
  theme: {
    scheme: 'light',
    bg: '#EEF3F7',
    bg2: '#D9ECF7',
    card: '#FFFFFF',
    card2: '#F4F7FA',
    line: '#DCE3EA',
    text: '#0E1420',
    muted: '#4A5468',
    accent: '#FF6A3D',
    accent2: '#E0532A',
    hot: '#0F8F86',
    hot2: '#3FB5AC',
    ok: '#0F8F86',
    font: 'Inter, system-ui, sans-serif',
    serif: '"Instrument Serif", Georgia, serif',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap',
  },
  links: { code: repo, template, start: '/start/' },
  bar: { built: 'Built on Agentivity', builtLong: 'Built on Agentivity, the AI cloud of your app', href: '/', cta: 'Build yours' },
  hero: {
    tag: 'Code on GitHub · MIT licence',
    h1: 'A travel agency,',
    h1Accent: 'with a team of 13 AI agents.',
    sub: 'The adviser says the trip in a few lines. The Trip Manager asks only what is missing and hands the work to twelve specialists: flights, hotels, tables, documents, budget, payment. They file the trip as they go; the adviser and the client decide.',
    primary: 'Get the code',
    secondary: 'Import the Template',
    note: 'The Template: the 13 agents and the six tables the app reads, ready to add to your Agentivity workspace.',
  },
  versus: {
    eyebrow: 'Why a team of agents',
    h2: 'Say the trip. The team does the legwork.',
    lead: 'With classic travel tools, an adviser searches flights, hotels and tables one site at a time, and the client waits. Here the adviser says it in one sentence, and the agents search, check and re-plan at once. The adviser decides.',
    scenes: [
      {
        tab: 'At the desk',
        before: {
          label: 'A classic agency tool',
          img: comic('desk-classic'),
          alt: 'A classic tool: a client asks for four days in Seville; her adviser searches site after site late into the night, and the next day she has booked elsewhere.',
          caption: 'Tab after tab… and the client books elsewhere.',
        },
        after: {
          label: 'Trip Agency',
          img: comic('desk-team'),
          alt: 'Trip Agency: a client asks for four days in Seville; her adviser types one line, the Trip Manager hands the work to the specialists, the proposals come back, and the trip is filed.',
          caption: 'One sentence: the team plans, the client picks.',
        },
        caption: 'Same client, same trip, two endings.',
      },
      {
        tab: 'On the road',
        before: {
          label: 'A classic agency tool',
          img: comic('road-classic'),
          alt: 'A classic tool: a client’s flight is cancelled at night; her adviser searches alone, she sleeps at the airport, and in the morning says she will book it herself.',
          caption: 'A long night alone… and a client lost.',
        },
        after: {
          label: 'Trip Agency',
          img: comic('road-team'),
          alt: 'Trip Agency: a client’s flight is cancelled at night; her adviser tells the team, the agents re-plan, he approves, and she is in a hotel room.',
          caption: 'One line: the team re-plans, the adviser approves.',
        },
        caption: 'Same night, same cancelled flight, two endings.',
      },
    ],
  },
  journey: {
    id: 'ask',
    eyebrow: 'The team at work',
    h2: 'One request. The agents take it from there.',
    lead: 'The adviser types the trip as the client said it. The agents ask, search, propose and file the trip; the adviser only picks.',
    device: 'desktop',
    steps: [
      {
        t: 'Ask the team',
        d: 'The first screen. Choose the client, say what they want, or start from an idea: a new trip, inspiration, a road trip, a last-minute escape.',
        alt: 'Ask the team: the adviser has chosen Léa and typed her trip to Seville',
        shot: screen('ask', 'Ask the team: the adviser has chosen Léa and typed her trip to Seville'),
      },
      {
        t: 'The Trip Manager takes it',
        d: 'It sums up what it understood: where, when, who, the budget. Then it hands the work to its specialists, who start at once.',
        alt: 'The Trip Manager’s overview of Léa’s trip to Seville',
        shot: screen('overview', 'The Trip Manager’s overview of Léa’s trip to Seville', 1200),
      },
      {
        t: 'The specialists propose',
        d: 'Flights are set; the Hotel Specialist found three stays. Each proposal comes as a card the agents chose to show. The adviser picks with the client, and the team goes on.',
        alt: 'Three hotels in Seville to choose from, in the conversation with the team',
        shot: screen('hotel', 'Three hotels in Seville to choose from, in the conversation with the team', 1200),
      },
      {
        t: 'Passports, before the flights',
        d: 'Before booking the flights, the Trip Manager asks for each traveller’s details as on their passport, in a form it chose to show.',
        alt: 'The Trip Manager asks for Léa’s passport details in a form',
        shot: screen('passport', 'The Trip Manager asks for Léa’s passport details in a form', 1200),
      },
    ],
  },
  day: {
    id: 'day',
    eyebrow: 'The adviser’s day',
    h2: 'Every client, every trip, one desk.',
    lead: 'The agents work on their own. The adviser sees every client, every trip as the agents file it, and the clients who are travelling, with the team live beside them.',
    device: 'desktop',
    steps: [
      {
        t: 'Every client',
        d: 'Each client with their tastes, and their next trip: where it stands, from team planning to on the road.',
        alt: 'Clients, each with the photo of their next trip',
        shot: screen('agency-clients', 'Clients, each with the photo of their next trip'),
      },
      {
        t: 'The trip file',
        d: 'What the team filed: travellers, bookings, the plan day by day, decisions, and the conversation with the team beside it.',
        alt: 'A trip file to Rome, with the conversation with the team',
        shot: screen('agency-trip-file', 'A trip file to Rome, with the conversation with the team'),
      },
      {
        t: 'On the road',
        d: 'The clients travelling today, today’s plan, and the team live. A client wants a fado evening; the team proposes two.',
        alt: 'On the road in Lisbon: the team proposes two fado dinners',
        shot: screen('agency-on-the-road', 'On the road in Lisbon: the team proposes two fado dinners'),
      },
    ],
  },
  cast: {
    eyebrow: 'The AI team',
    h2: '13 agents run the agency’s trips.',
    lead: 'The Trip Manager talks to the adviser and hands the work to twelve specialists, each with one job, from the flights to the bookings. Every conversation gets its own full team, so ten trips move forward at the same time.',
    lead_member: member('trip-manager', 'TM', 'Trip Manager', '#FF6A3D', 'Talks to the adviser', 'The only one who talks to the adviser. Asks what it needs and hands the work to the specialists.'),
    members: [
      member('flights', 'FS', 'Flight Specialist', '#2F6BF0', 'Flights', 'Finds and proposes flights.'),
      member('hotels', 'HS', 'Hotel Specialist', '#0F8F86', 'Stays', 'Finds stays that fit the client.'),
      member('cars', 'CR', 'Car Rental Specialist', '#4C8DF6', 'Cars', 'Proposes rental cars.'),
      member('transfers', 'GT', 'Ground Transport', '#3FB5AC', 'Transfers', 'Airport transfers and passes.'),
      member('dining', 'RD', 'Restaurants & Dining', '#E0532A', 'Tables', 'Tables that fit tastes and diets.'),
      member('insurance', 'TI', 'Travel Insurance', '#5A6B85', 'Cover', 'Cover levels to choose from.'),
      member('activities', 'AP', 'Activity Planner', '#F2A33A', 'The days', 'The trip, day by day.'),
      member('documents', 'VD', 'Visas & Documents', '#7B61D9', 'Entry rules', 'Entry rules and passports.'),
      member('budget', 'CB', 'Currency & Budget', '#2BA36B', 'Budget', 'Keeps the total in the budget.'),
      member('payment', 'PA', 'Payment Agent', '#0E1420', 'Payment', 'The payment step.'),
      member('reservations', 'RA', 'Reservation Agent', '#2F6BF0', 'Bookings', 'Books everything once paid.'),
      member('on-trip', 'OT', 'On-Trip Assistant', '#FF6A3D', 'On the road', 'Helps on the road and re-plans when something changes.'),
    ],
  },
  points: {
    eyebrow: 'Agentic, on Agentivity',
    h2: 'The agents work. People decide.',
    lead: 'The 13 agents run in an Agentivity workspace; the app shows what they do. What you take with the code, whatever you build from it.',
    items: [
      { t: 'The adviser and the client decide', d: 'Every choice and every change comes to the adviser as a card in the conversation, to pick or approve with the client. Nothing is booked or changed without it.' },
      { t: 'The agents choose how to answer', d: 'Cards, choices, timelines and summaries are standard components the agents pick themselves. The app adds no custom widget, so the same team also runs in Agentivity Studio.' },
      { t: 'A person only where it matters', d: 'Over budget, a refused payment, a question the team cannot answer: the Trip Manager files an approval, any adviser decides it, and the team goes on.' },
      { t: 'Colleagues in the loop', d: 'With the right role, an adviser sees the other advisers’ conversations with the team, and any of them can decide what the team asks.' },
    ],
  },
  run: {
    eyebrow: 'Run it',
    h2: 'Running in three steps.',
    lead: 'You need an Agentivity workspace connected to an AI model, and the code from GitHub.',
    steps: [
      { t: 'Add the Template', d: 'In your workspace, open Templates and add Trip Agency. The team and its six tables come together.' },
      { t: 'Make the advisers’ key and role', d: 'The agency key in Administration › API keys, a role for the advisers, then invite each adviser.' },
      { t: 'Start the app', d: 'Fill in the app’s settings in agency/, then npm install and npm run dev.' },
    ],
    more: { label: 'Every step in the README', href: `${repo}#run-it` },
  },
  final: {
    h2: 'Make Trip Agency yours.',
    sub: 'Take the app and the team, connect the agency’s own systems, and change what you like.',
    code: 'Get the code',
    template: 'Import the Template',
    start: 'Build your own app on Agentivity',
  },
  footer: {
    disclaimer: 'Trip Agency is a demo: flights, hotels, prices and bookings are made up by the agents, and no real airline, hotel or booking service is connected.',
    credits: 'Photos: Wikimedia Commons, credited below. Agent avatars: generated for Agentivity with Recraft, owned by Agentivity.',
    photos: credited,
    links: [{ label: 'The README', href: `${repo}#readme` }, { label: 'Trip Agency on Synergi', href: 'https://synergi.agentivity.io/vibeapps/trip-agency' }],
  },
};
