// The images people may download: the screenshots (real product), the covers and the squares, shared by /press/,
// /partners/apps/ and /partners/creators/. Files in public/media/press/, each with a small version (sm-…) for the page.
// Made by Media Creator (2026-12-30). The words of the covers are the validated ones of the marketing kit.
export type KitImage = { file: string; title: string; note: string };

const base = '/media/press/';
export const kitSrc = (file: string) => base + file;
export const kitThumb = (file: string) => base + file.replace(/([^/]+)$/, 'sm-$1');

/** 3840 × 2160 each. */
export const kitScreens: KitImage[] = [
  { file: 'agentivity-ai-company-live.jpg', title: 'An AI company, live', note: "Northmoor Coffee Roasters, a demonstration company, in the Studio's Observation view: the chief executive, the departments, their managers and specialists." },
  { file: 'agentivity-ai-team.jpg', title: 'An AI team', note: 'The Trip Agency team in the Observation view: a Trip Manager and its specialists, in four groups: Support, Money, Booking and Advice.' },
  { file: 'agentivity-org-chart-studio.jpg', title: 'An org chart in the Studio', note: 'Northmoor Coffee Roasters in the editor: the chief executive and the six departments.' },
  { file: 'agentivity-automation.jpg', title: 'An automation in the Studio', note: 'Complaint Handling in the editor: the AI reads the complaint, finds the likely cause, drafts the reply and notes what to fix.' },
  { file: 'agentivity-monitoring-map.jpg', title: 'The monitoring map', note: 'The agents, teams and workflows that ran in the last 35 days, grouped by space and by folder: the colour shows the tokens, the size the calls.' },
  { file: 'agentivity-desk-marketing.jpg', title: 'The Marketing page of the Desk', note: 'Where a marketing team works with its AI agents: the work to start, the answers they wait for, the results and the brand.' },
];

const cover = (file: string, title: string, note: string): KitImage => ({ file: `covers/agentivity-${file}.jpg`, title, note });
/** 2540 × 1520 each, in the order of the story. */
export const kitCovers: KitImage[] = [
  cover('01-build-your-own-ai-team', 'Build your own AI team.', 'AI agent platform'),
  cover('02-ai-factory', 'Agentivity is the AI factory.', 'Build, run and govern your own AI workforce.'),
  cover('03-one-agent', 'Start with one agent.', 'Give your AI real superpowers.'),
  cover('04-ai-teams', 'Grow to AI teams.', 'A manager, specialists: a whole department at work.'),
  cover('05-ai-company', 'One agent. Then a whole AI company.', 'AI agent platform'),
  cover('06-automate', 'Automate everything. Even the thinking.', 'Classic automation, with AI where it counts.'),
  cover('07-connected', 'Connected to the tools you already use.', 'Your apps, data and APIs, working as one.'),
  cover('08-vibeapps', 'Apps that think with their users.', 'They handle the complexity and adapt to each user.'),
  cover('09-desk', 'The Desk: where people and agents work together.', 'AI teams, agents and automations, in one workspace.'),
  cover('10-control', 'Stay in control at any scale.', 'See inside every agent, team and automation.'),
];

const square = (n: string, title: string): KitImage => ({ file: `squares/agentivity-square-${n}.jpg`, title, note: 'AI agent platform' });
/** 1080 × 1080 each. */
export const kitSquares: KitImage[] = [
  square('01', 'One agent. Then a whole AI company.'),
  square('02', 'Automate everything. Even the thinking.'),
  square('03', 'Stay in control at any scale.'),
  square('04', 'The AI factory. Build anything with AI.'),
  square('05', 'AI teams and automations, at scale.'),
  square('06', 'Your business runs on AI, day and night.'),
];
