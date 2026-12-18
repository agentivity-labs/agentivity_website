// The "alternatives" pages (/alternatives/<tool>/), English only, drawn by src/components/AlternativesPage.astro as long-form
// reviews: how to choose, the eight at a glance, the comparison in checks and crosses, then one review per tool in the same
// shape (what sets it apart, its key features, two or three screens, where it shines, what to watch for), ours first.
// From marketing-content's drafts (_agents_tmp/seo/alternatives-pages-draft-2026-12-18.md), approved by the founder on
// 2026-12-18 without any price (KB-0403) and, the same day, without the Community edition; reworked the same day after his
// reviews: every tool with the same depth, a simple layout, a table of checks on the capabilities that matter.
// Each tool's facts come from its own pages and documentation, read on the date under the table.

export const tools = {
  agentivity: { name: 'Agentivity' },
  n8n: { name: 'n8n' },
  make: { name: 'Make' },
  zapier: { name: 'Zapier' },
  activepieces: { name: 'Activepieces' },
  dify: { name: 'Dify' },
  nodered: { name: 'Node-RED' },
  gumloop: { name: 'Gumloop' },
  relevance: { name: 'Relevance AI' },
  lindy: { name: 'Lindy' },
} as const;

type Tool = keyof typeof tools;

/** The capabilities compared, in groups. */
export const capabilities: { group: string; items: { label: string; help?: string }[] }[] = [
  { group: 'Build', items: [
    { label: 'Visual automation builder' },
    { label: 'Ready-made app connections', help: "Each tool's own count" },
    { label: 'Code in a step' },
    { label: 'AI builds it from a description' },
  ] },
  { group: 'AI agents', items: [
    { label: 'AI agents with tools' },
    { label: 'Teams of agents that work together' },
    { label: 'Teams inside teams: a whole AI company', help: 'Departments, their teams, their agents, in one org chart' },
    { label: 'Knowledge base on your documents' },
    { label: 'Built-in data tables' },
  ] },
  { group: 'Control and monitoring', items: [
    { label: 'Approval by a person' },
    { label: 'Every step of a run, live or after' },
    { label: 'Token and cost tracking' },
    { label: 'Alerts on errors and budgets' },
    { label: 'Testing prompts and agents', help: 'Saved cases, evaluations' },
  ] },
  { group: 'Governance', items: [
    { label: 'Roles and permissions' },
    { label: 'Audit log' },
    { label: 'Separate spaces per team or client' },
  ] },
  { group: 'Rollout', items: [
    { label: 'An agentic portal for the whole company', help: 'More than a chat: a cockpit per department, what waits for each person, every solution in one place' },
    { label: 'SDK to build your own app on it', help: 'Your app, with a team of agents behind it' },
    { label: 'Self-hosting' },
    { label: 'Open-source licence' },
    { label: 'Lasting free plan' },
  ] },
];

// One value per capability, in the order above (22). "y" yes, "p" partly or on some plans, "n" no, "-" not said on its own pages,
// "#" a value in words; after a colon, the short note shown under the mark.
export const matrix: Record<Tool, string[]> = {
  agentivity: ['y', '#Smaller library', 'y:JavaScript', 'y:The Assistant', 'y', 'y:Five ways', 'y', 'y', 'y', 'y', 'y', 'y:Budgets and alerts', 'y:Errors and budgets', 'y:Prompt Studio', 'y:Your own roles', 'p:On Business', 'y:Spaces', 'y:The Desk, cockpits by department', 'y:VibeApps', 'p:With our Services team', 'n', 'n'],
  n8n: ['y', '#500+', 'y:JavaScript, Python', 'p:Through your AI, over MCP', 'y', 'p:An agent calls another', 'n', 'p:Built from vector store steps', 'y', 'y', 'y', 'p:Usage dashboards', 'p:Real-time alerts', 'y:Evaluations', 'y:RBAC', 'y', '-', 'n:Chat and forms', '-', 'y', 'n:Fair-code', 'p:Free on your own server'],
  make: ['y', '#3,500+', 'y:JavaScript, Python', 'y:Maia', 'y', '-', 'n', '-', 'y:Data stores', 'p:Enterprise app', 'y:Reasoning panel', 'p:Visible usage', '-', '-', '-', '-', '-', '-', '-', 'n', 'n', 'y'],
  zapier: ['y', '#10,000+', 'y:JavaScript, Python', 'y:From your AI chat', 'y:Zapier Agents', '-', 'n', 'y:Company knowledge', 'y:Zapier Tables', 'p:Paid plans', 'y', '-', 'p:Diagnoses failed runs', '-', 'y:Governance controls', '-', '-', 'p:Interfaces, pages you build', '-', 'n', 'n', 'y'],
  activepieces: ['y', '#770+', 'y:TypeScript', 'y:Chat drafts flows', 'y', '-', 'n', '-', 'y', 'y', 'y', '-', '-', '-', 'y', 'y:Streamed to your SIEM', 'y:Projects', 'n:A chat', '-', 'y', 'y:MIT core', 'y'],
  dify: ['y', '#Plugin marketplace', 'y', 'p:Agents by chatting', 'y', 'p:Agents as workflow steps', 'n', 'y:Knowledge Pipeline', '-', 'y', 'y:Logs', 'p:Usage data', '-', 'p:Feedback, annotations', 'p:Enterprise', 'p:Enterprise', '-', 'n:A web app per app', 'y:API, embed', 'y', 'p:Apache 2.0 with conditions', 'y'],
  nodered: ['y', '#5,000+ nodes', 'y:JavaScript', '-', 'n', 'n', 'n', 'n', '-', 'n', 'p:Debug panel', 'n', 'n', 'n', '-', '-', '-', 'n', '-', 'y', 'y:Apache 2.0', 'y:Free software'],
  gumloop: ['y', '-', '-', '-', 'y', 'p:Subagents', 'n', '-', '-', 'y', '-', 'y:AI spend by model', '-', '-', '-', '-', '-', 'n:A team chat', '-', 'p:VPC on Enterprise', 'n', 'n:14-day trial'],
  relevance: ['p:As a process', '-', '-', '-', 'y', 'y:Workforce', 'n', '-', '-', 'y', 'y:Monitor', 'p:Cost per meeting', 'p:Error rate', 'y:Evals', '-', '-', '-', '-', '-', 'n', 'n', 'n:Free plan retired'],
  lindy: ['n', '#3,000+', '-', 'y:Suggests the jobs', 'y', '-', 'n', 'p:Memory', '-', 'y', '-', '-', '-', '-', '-', '-', '-', 'n:Slack, email, text', '-', '-', 'n', 'p:$50 in credits'],
};

/** A product screen; with `video`, a real loop of the product and `src` as its poster. */
export type Figure = { src: string; video?: string; width: number; height: number; alt: string };


export type ToolSection = {
  tool: Tool;
  /** What it is, in a few words. */
  tagline: string;
  bestFor: string;
  /** What sets the tool apart, from its own pages. */
  apart: string;
  features: { title: string; body: string }[];
  /** Two or three screens of the product itself (not of its website), from its own help pages, GitHub or blog, credited under them. */
  shots: Figure[];
  /** Where the screens come from, as said under them. */
  site: string;
  shines: string[];
  watch: string[];
};

export type AlternativesPage = {
  slug: string;
  /** The tool the page is about. */
  tool: Tool;
  title: string;
  description: string;
  h1: string;
  dek: string;
  cover: { big: string; small: string };
  intro: string[];
  criteria: { title: string; intro: string; points: { q: string; a: string }[] };
  glanceTitle: string;
  /** Our own section, page by page: who it is for, the opening, what to watch for; the rest is `agentivity`. */
  ours: { bestFor: string; opening: string; watch: string[]; link: { label: string; href: string } };
  /** The other seven, in order. */
  sections: ToolSection[];
  /** The columns of the table, the reference tool first. */
  rows: Tool[];
  /** Questions people search for, each an H2 with its answer. */
  questions: { h: string; body: string[] }[];
  pick: { title: string; short: { when: string; pick: string }[]; stayTitle: string; stay: string };
  faq: { q: string; a: string }[];
  links: { label: string; href: string }[];
};

export const updated = { iso: '2026-12-18', text: '18 December 2026' };

export const tableNote =
  "Read on each tool's own pages and documentation on 18 December 2026. A dash means its pages do not say. Numbers of apps are each tool's own count, and plans count different things (executions, credits, tasks).";

// Our own review, in the same shape as the others and no longer (founder, 2026-12-18: "je ne veux pas plus de contenu pour
// agentivity que pour les autres"). Who it is for, the opening and what to watch for are on each page.
export const agentivity = {
  tagline: 'AI agents, teams of agents and a whole AI company, with automations around them',
  features: [
    { title: 'Automations, with AI where you want it', body: 'Draw the steps on a canvas. A schedule, a webhook or an app event starts it; your apps, forms, conditions, loops, JavaScript and Data Tables are steps, and AI works only in the steps you choose.' },
    { title: 'Agents and teams of agents', body: 'Brief an agent like a colleague and give it tools, your Knowledge Bases, any API or MCP server. Put agents in a team that works one of five ways: led by a manager, one after another, passing the case on, in a discussion, or all at once.' },
    { title: 'A whole AI company', body: 'Teams inside teams: a chief executive, departments, their teams, their agents and automations, in one org chart. Observation shows it at work: who is working now, and the same company by errors, tokens or latency.' },
    { title: 'The Assistant builds it', body: 'Describe what you need; the Assistant asks what it needs to know, shows a plan and builds a draft agent, team or automation. Ask it for a change, or to challenge what you built.' },
    { title: 'Monitoring and governance', body: 'Every agent, team and automation of every space in one Organization view, down to each call to a model or a tool; errors grouped, alerts and token budgets, your own dashboards. Spaces kept apart, roles of your own, an audit log on Business.' },
    { title: 'The Desk and VibeApps', body: 'Colleagues use what you built on the Desk, with a cockpit per department and what waits for their answer. With the SDK, a developer builds your own app with a team of agents behind it.' },
  ],
  shots: [
    { src: '/media/partners/clips/c5-automations.jpg', video: '/media/partners/clips/c5-automations.mp4', width: 1600, height: 672, alt: 'An automation in the Studio: an AI agent scores a new lead, then HubSpot, Google Sheets, Slack, Notion and Google Calendar take it from there.' },
    { src: '/media/lp/ai-teams/organization.jpg', video: '/media/lp/ai-teams/organization.mp4', width: 1200, height: 900, alt: 'An AI company in Observation: a chief executive, six departments and their teams of agents, the tasks lighting up as they are done.' },
    { src: '/media/alternatives/agentivity-desk.webp', width: 1120, height: 790, alt: "The Marketing cockpit of the Desk: the department's agents, what to make today, what waits for an answer, and the reach of what went out." },
  ] as Figure[],
  shines: [
    'Teams of agents, up to a whole AI company you can watch at work',
    'The Assistant builds agents, teams and automations from a description',
    'Every step, token and error in view, across the whole company',
    'A portal for colleagues, and an SDK for your own apps',
  ],
};

// The other tools, each in the same shape as ours: what sets it apart, its key features, where it shines, what to watch
// for. From their own pages, read on 2026-12-18.
const sections: Record<string, ToolSection> = {
  n8n: {
    tool: 'n8n',
    tagline: 'Workflow automation for technical teams, in the cloud or on your servers',
    bestFor: 'technical teams that want visual automation with code, on their own server.',
    apart: 'n8n is the reference for automation you can host yourself: a top 50 project on GitHub with 214.5k stars and a community of 250k+ developers, by its own count. It mixes a visual builder with code, and its message today is agents "you can follow": open any step, see what it did, and explain it to anyone.',
    features: [
      { title: 'A visual builder, code when you need it', body: 'Draw workflows anyone can read, and drop into JavaScript or Python for the step that needs it. The workflow is its own documentation.' },
      { title: '500+ integrations, any API, any agent', body: 'Native integrations for the common apps, any API through an HTTP request, and any agent or coding assistant through MCP.' },
      { title: 'Agents you can follow', body: 'Connect any model, watch agents work live or open any past run, inside the same workflow, and add a human approval before an action.' },
      { title: 'Move fast, break nothing', body: 'Replay a past run or mock the data instead of waiting on outside systems. The logs show what happened, and every change is tracked.' },
      { title: 'Enterprise controls', body: 'A fully on-premises option, SSO with SAML and LDAP, encrypted secret stores, Git-based version control, isolated environments, roles, audit logs streamed to your SIEM.' },
      { title: 'AI governance', body: 'Human-in-the-loop, guardrails around AI actions, and evaluations to check that agents keep doing the job well.' },
    ],
    site: "n8n's GitHub page and n8n.io",
    shots: [
      { src: '/media/alternatives/n8n-1.webp', width: 1600, height: 962, alt: 'The n8n editor: an email assistant workflow, from a Gmail trigger and a filter to an AI step with its model and output parser, then a Gmail draft and a Slack message.' },
      { src: '/media/alternatives/n8n-2.webp', width: 1600, height: 630, alt: 'An n8n workflow with an AI agent step that checks a refund claim against the policy, the order history and past tickets, then asks for approval on Slack.' },
    ],
    shines: [
      'Self-hosting, from a single server to a full enterprise setup',
      'Code in the same workflow when the visual steps are not enough',
      'Replay and mock data make debugging fast',
      'A very large community, with templates and courses',
    ],
    watch: [
      'Made for technical builders: the people who use the result mostly reach it through chats and forms',
      'No lasting free hosted plan: n8n Cloud has a 14-day trial',
    ],
  },
  make: {
    tool: 'make',
    tagline: 'Visual, no-code automation of cloud apps, now with AI agents',
    bestFor: 'connecting many cloud apps in visual scenarios, with nothing to install.',
    apart: 'Make has one of the largest libraries of ready-made apps, 3,500+ by its own count, in a visual builder many teams find easy to read; 500,000+ companies use it. Its AI agents live on the same canvas as the scenarios, and you can see each of their decisions step by step.',
    features: [
      { title: 'Visual scenarios', body: 'Drag and drop the steps on a canvas, with no code. Custom integrations reach anything with an API, and JavaScript or Python cover the custom step.' },
      { title: 'Make AI Agents', body: 'Agents that reason, choose what to do next and trigger real workflows, built, run and debugged in the same canvas. One agent can be reused across many scenarios. Available on all plans.' },
      { title: 'The Reasoning panel', body: 'Every decision an agent makes, shown step by step on the canvas, so a wrong turn is easy to spot and correct.' },
      { title: 'Maia, and building from your AI', body: 'An AI assistant that builds scenarios and agents from a prompt, and an MCP server to build from Claude or ChatGPT.' },
      { title: 'Control as you grow', body: 'Rules, manual approvals and stop points around agents, with visible usage and costs.' },
      { title: 'A library of agents', body: 'Ready-made agents for common business problems, to deploy and adapt.' },
    ],
    site: "Make's help center",
    shots: [
      { src: '/media/alternatives/make-1.webp', width: 1600, height: 838, alt: 'The Make scenario editor: a Google Sheets trigger, a router, Slack, a text aggregator and an iOS push, with the Run once button and the schedule.' },
      { src: '/media/alternatives/make-2.webp', width: 1118, height: 926, alt: 'A Make AI Agent on the canvas, with the settings of one of its tools and the outputs returned to the agent.' },
      { src: '/media/alternatives/make-3.webp', width: 1600, height: 844, alt: 'A Make scenario after a run, with the output bundles of the Google Sheets step open.' },
    ],
    shines: [
      '3,500+ apps out of the box',
      'Easy to start, with a lasting free plan',
      'Agents and fixed steps on the same canvas, with their reasoning in view',
      'GDPR, SOC 2 Type II and SOC 3',
    ],
    watch: [
      'A cloud service only: it cannot run on your own server',
      'Approval by a person is an Enterprise app today',
    ],
  },
  zapier: {
    tool: 'zapier',
    tagline: 'The widest library of apps, now built from your own AI chat',
    bestFor: 'the widest choice of apps and the quickest start for simple automations.',
    apart: 'Zapier connects the most apps of any tool here, 10,000+ by its own count, and 3.4 million companies use it. Its new angle: let the AI you already use (Claude, ChatGPT, Claude Code, Codex, Cursor) build the automation, and run it on Zapier, which keeps the logins, the runs and the fixes.',
    features: [
      { title: 'Build with your own AI', body: 'Describe the outcome in Claude, ChatGPT or another agent interface; it finds the apps and builds the Zap. Logins stay in Zapier, never pasted in a chat.' },
      { title: 'Zaps on events and schedules', body: 'A Zap starts when something happens in your apps, or at a set time, and runs on Zapier even after you close your laptop.' },
      { title: 'Runs that fix themselves', body: 'Check any run step by step in the Workflow Manager. When a run fails, Zapier diagnoses it and prepares a fix; you decide which fixes it applies on its own, each one a version.' },
      { title: 'From fixed steps to fully AI', body: 'Every Zap sits on a scale from fixed rules to fully agentic, and Zapier can suggest turning an AI step that always decides the same into a fixed step that uses fewer tokens.' },
      { title: 'Zapier Agents', body: 'AI teammates with company knowledge (FAQs, documents, links) that work across your apps, on command or on a schedule, with templates for meeting prep, lead qualification or support tickets.' },
      { title: 'Governance for every team', body: 'Guardrails set by IT, for companies where people who are not security experts build their own automations.' },
    ],
    site: "Zapier's blog and zapier.com",
    shots: [
      { src: '/media/alternatives/zapier-1.webp', width: 1028, height: 860, alt: 'An AI step in a Zap: the model, the prompt, tools and knowledge sources.' },
      { src: '/media/alternatives/zapier-2.webp', width: 1600, height: 1154, alt: 'The runs of a Zap in Zapier, step by step, with their status and duration.' },
    ],
    shines: [
      '10,000+ apps, the widest library on this list',
      'The quickest start, with a lasting free plan',
      'Failed runs diagnosed, with a fix ready to review',
      'Tables, interfaces and chatbots around the Zaps',
    ],
    watch: [
      'No self-hosting: Zapier runs in its own cloud only',
      'Human in the Loop is on paid plans',
    ],
  },
  activepieces: {
    tool: 'activepieces',
    tagline: 'Open-source automation and agents, on its cloud or your servers',
    bestFor: 'teams that want an open-source automation tool they can host themselves.',
    apart: 'Activepieces is the closest to n8n in spirit, with an MIT core: chat, agents, flows and tables in one workspace with 770+ apps by its own count, and the choice of running it in its cloud, on your servers, or fully air-gapped. It is built for the whole company, not only for builders.',
    features: [
      { title: 'One workspace', body: 'Chat, agents, flows, runs, tables, connections, templates and an MCP server, side by side. An app connected once is there for every flow, agent and teammate.' },
      { title: 'Agents from plain words', body: 'Describe a job; the agent works out the steps and picks its own tools among your apps and any MCP server. Steps that touch money, customers or production wait for an approval.' },
      { title: 'Simple by default, deep on demand', body: 'Chat drafts most flows, and the builder has branching, retries, waitpoints, subflows, error handling and approvals. Describe a step and AI writes it, or write TypeScript inline.' },
      { title: 'Runs that resume', body: 'A run that stops picks up from its last checkpoint, never from the start.' },
      { title: 'Ready for the whole company', body: 'A project per team, sign-in with Okta or Entra, roles to the permission, credentials in your own vault, audit logs streamed to your SIEM, analytics of what runs, your own AI keys.' },
      { title: 'Deploy your way', body: 'Its cloud, your Docker or Kubernetes, or fully air-gapped with no outbound network.' },
    ],
    site: "Activepieces' GitHub page and activepieces.com",
    shots: [
      { src: '/media/alternatives/activepieces-1.webp', width: 1440, height: 900, alt: 'The Activepieces flow builder: a daily schedule, then three code steps, each with its own test button.' },
      { src: '/media/alternatives/activepieces-2.webp', width: 1600, height: 720, alt: 'The Agents screen of Activepieces, with a support triage agent and an invoice intake agent.' },
    ],
    shines: [
      'Open source (MIT) core, self-hosting on every plan',
      'A lasting free hosted plan',
      'Projects, SSO, roles, secrets and audit logs from the first flow',
      'Runs resume from their last checkpoint',
    ],
    watch: [
      'The enterprise features on your own server need a paid licence',
    ],
  },
  dify: {
    tool: 'dify',
    tagline: 'A platform to build and run AI apps and agents',
    bestFor: 'building an AI app, such as a chatbot or an assistant that searches your documents.',
    apart: 'Dify is built for AI apps more than business automation, and it is strong on knowledge: a pipeline that prepares your documents and lets you test retrieval before an agent uses them. Its Community edition has 163K stars on GitHub, by its own count, and Gartner names it in its 2026 Magic Quadrant for AI agent management platforms.',
    features: [
      { title: 'Workflow Studio', body: 'Visual blocks and prompts that define how an app thinks, retrieves data, decides, uses tools and asks a person for input, with the logic in view to test and debug.' },
      { title: 'Agents', body: 'Built by chatting or by configuring them, with skills, tools and knowledge; used as an app, embedded in a website, or as a step inside a workflow.' },
      { title: 'Knowledge Pipeline', body: 'Repeatable pipelines for files, websites, online documents and drives: extract, clean, chunk, index, and test retrieval before agents use it.' },
      { title: 'Plugins', body: 'Model providers, tools, data sources and MCP integrations from a marketplace, or your own, reused across apps.' },
      { title: 'Publish and monitor', body: 'The same logic as a web app, an API, an embed or an MCP tool; logs, feedback, annotations, latency and usage to improve it.' },
      { title: 'Deploy your way', body: 'Dify Cloud, Dify Enterprise in your own servers or VPC (SSO, roles, audit logs, SOC 2 Type II, ISO 27001), or the Community edition with Docker.' },
    ],
    site: "Dify's GitHub page",
    shots: [
      { src: '/media/alternatives/dify-1.webp', width: 1328, height: 896, alt: 'The Dify workflow editor, with the node list and a test run panel.' },
      { src: '/media/alternatives/dify-2.webp', width: 1328, height: 896, alt: 'A Dify agent: instructions, variables, knowledge and tools on the left, a debug chat on the right.' },
      { src: '/media/alternatives/dify-3.webp', width: 1382, height: 912, alt: 'A Dify knowledge pipeline, from files, Notion and web pages to a chunker.' },
    ],
    shines: [
      'Strong on documents and retrieval',
      'One app published as a web app, an API, an embed or an MCP tool',
      'Self-hosting, from Docker to Kubernetes',
      'A lasting free plan in the cloud',
    ],
    watch: [
      'Fewer ready-made app connections and business automations around the AI',
      'Its licence adds conditions to Apache 2.0',
    ],
  },
  nodered: {
    tool: 'nodered',
    tagline: 'Free, open-source flows for devices, machines and APIs',
    bestFor: 'connecting devices, machines and APIs, on anything from a server to a Raspberry Pi.',
    apart: 'Node-RED is free, open-source software for event-driven flows, from home automation to industrial control, and a project of the OpenJS Foundation. It runs at the edge of the network on low-cost hardware as well as in the cloud, and its community has built over 5,000 nodes and flows.',
    features: [
      { title: 'Flows in the browser', body: 'Wire nodes together in a browser editor, and deploy the flow in one click.' },
      { title: 'Runs anywhere', body: 'On a Raspberry Pi, a device, a server, Docker or the cloud, close to the machines it talks to.' },
      { title: 'A large community library', body: 'Over 5,000 nodes and flows shared by the community, for protocols, devices and services.' },
      { title: 'Real-time data', body: 'Collect, transform and show data as it arrives, with JavaScript in a function node for the custom step.' },
    ],
    site: "Node-RED's GitHub page",
    shots: [
      { src: '/media/alternatives/nodered-1.webp', width: 1258, height: 832, alt: 'The Node-RED editor: nodes on the left, a flow in the middle, the help of the selected node on the right.' },
      { src: '/media/alternatives/nodered-2.webp', width: 600, height: 460, alt: 'A Node-RED dashboard with gauges, sliders and charts.' },
    ],
    shines: [
      'Open source under Apache 2.0, and free',
      'Lightweight enough for small devices',
      'Made for real-time and industrial data',
    ],
    watch: [
      'AI agents, approvals and token tracking are not part of the core product',
      'A tool for developers and engineers, with no hosted plan of its own',
    ],
  },
  gumloop: {
    tool: 'gumloop',
    tagline: 'An AI agent platform for business teams',
    bestFor: 'teams that want AI-first automations and agents in a cloud tool.',
    apart: 'Gumloop puts agents first and is aimed at business teams more than engineers. Each agent gets a model, instructions, connectors and skills; a dashboard shows the AI spend by model and who uses the agents most.',
    features: [
      { title: 'Agents with skills', body: 'Choose the model, write the instructions, plug in connectors such as Slack, HubSpot, Gong, Gmail or Salesforce, and add skills like account research or call summaries.' },
      { title: 'Agents by team', body: 'Agents grouped by team (Revenue, Customer Success…), each one reachable in a chat, with subagents.' },
      { title: 'AI spend in view', body: 'Credits used each day, the share of each model provider, and the spend by model.' },
      { title: 'Adoption by person', body: 'How many tasks each person runs with the agents.' },
      { title: 'Human in the Loop', body: 'A person can be asked before an agent goes on.' },
    ],
    site: "Gumloop's documentation",
    shots: [
      { src: '/media/alternatives/gumloop-1.webp', width: 1600, height: 1000, alt: 'A Gumloop agent with its tasks, and its performance panel: connectors, skills, triggers and subagents used.' },
      { src: '/media/alternatives/gumloop-2.webp', width: 1600, height: 732, alt: "A Gumloop agent's triggers: created with AI, an app event, a webhook, a schedule or a one-time run." },
    ],
    shines: [
      'Agents first, simple to set up for business teams',
      'AI spend and adoption on one screen',
    ],
    watch: [
      'No lasting free plan: there is a 14-day trial of Pro',
      'No self-hosting; a Virtual Private Cloud option exists on Enterprise',
    ],
  },
  relevance: {
    tool: 'relevance',
    tagline: 'AI Factories for sales and revenue teams',
    bestFor: 'sales and revenue teams that want a team of AI agents in the cloud.',
    apart: 'Relevance AI is focused on go-to-market work. Its "AI Factories" bring specialist agents, tools and people together in one process, triggered by your systems, checked on every task, and reported against pipeline.',
    features: [
      { title: 'AI Factories', body: 'A process made of specialist agents, conditions and approvals, started by your CRM or your forms, and run in its cloud.' },
      { title: 'Specialist agents', body: 'Agents with one scoped job each (research, qualify, book, write the follow-up), grouped in a Workforce.' },
      { title: 'Evaluations on every task', body: 'Checks run on each task, a quality score by day, the error rate, and what was sent to a person.' },
      { title: 'Reporting tied to pipeline', body: 'Demo requests, qualified leads, meetings booked, pipeline created and cost per meeting.' },
      { title: 'Suggestions to improve', body: 'It points out where leads stall and suggests changes to the process.' },
    ],
    site: "Relevance AI's documentation",
    shots: [
      { src: '/media/alternatives/relevance-1.webp', width: 1600, height: 856, alt: "Relevance AI's Invent building a sales research agent from a description: the plan on the left, the agent's instructions on the right." },
      { src: '/media/alternatives/relevance-2.webp', width: 1600, height: 856, alt: "The timeline of a Relevance AI agent's run, with each tool it used." },
    ],
    shines: [
      'Agents measured on quality and on revenue',
      'Approvals and escalations in the process',
    ],
    watch: [
      'Built around sales and marketing more than any process',
      'No self-hosting, and no free plan: its documentation says the Free plan is retired',
    ],
  },
  lindy: {
    tool: 'lindy',
    tagline: 'An AI employee that works in your email, Slack and calendar',
    bestFor: 'a small team that wants an AI assistant it shares, with little to build.',
    apart: 'Lindy is sold as an "AI employee" rather than a builder: it works in Slack, email, text and your calendar, looks at how you work and suggests the jobs it can take. At first anything with outside impact waits for your OK.',
    features: [
      { title: 'Set up in minutes', body: 'Connect your email, calendar and apps; it suggests its first jobs, or you tell it one.' },
      { title: 'Ready roles', body: 'Account manager, media buyer, social media manager, sales rep, executive assistant, receptionist, bookkeeper, customer service.' },
      { title: 'Skills, memory, routines', body: 'Forty-plus jobs it already knows, memory of your clients and preferences, recurring work done on schedule, and tasks it learns by watching you once.' },
      { title: 'Meetings and phone calls', body: 'It takes notes, sends follow-ups, and handles phone work such as booking times with callers.' },
      { title: 'Trust that grows', body: 'It asks first; once you trust it with a job, it runs it end to end.' },
    ],
    site: "Lindy's documentation",
    shots: [
      { src: '/media/alternatives/lindy-1.webp', width: 1586, height: 992, alt: "Lindy's home page: the next meetings, past meetings, what you need to know and what it has done." },
      { src: '/media/alternatives/lindy-2.webp', width: 1120, height: 680, alt: "Lindy in a Slack channel, triaging the night's tickets and drafting replies." },
    ],
    shines: [
      'Little to build: it finds its own jobs',
      '3,000+ integrations plus MCP, by its own count',
      'Works where your team already is',
    ],
    watch: [
      'Not made to build your own automations step by step',
      'Its pages do not mention self-hosting',
    ],
  },
};

const pick = (keys: string[]) => keys.map((k) => sections[k]);

export const alternatives: Record<string, AlternativesPage> = {
  n8n: {
    slug: 'n8n',
    tool: 'n8n',
    title: 'n8n Alternatives for AI Agents in 2026: 8 Tools Compared',
    description: 'Eight n8n alternatives compared, self-hosted and open-source options included: what sets each one apart, where it shines, what to watch for, free plans, AI agents and approvals.',
    h1: '8 best n8n alternatives for AI agents in 2026',
    dek: 'We compared eight n8n alternatives, cloud services and tools you can host yourself: what sets each one apart, where it shines, and what to watch for.',
    cover: { big: 'n8n', small: 'alternatives for AI agents' },
    intro: [
      'If you build automations or AI agents, there is a good chance you have used n8n. It is a strong tool: visual workflows, a large library of nodes, code when you need it, and a version you can run on your own server.',
      'People still look for something else, for three common reasons. They want AI agents that work as a team, not one AI step in a workflow. They want to see and control what the AI does across many workflows. Or they want a different licence, or nothing to host.',
      'Below, we explain what to look for, then compare eight alternatives side by side and review each one: what sets it apart, its key features, where it shines and what to watch for. We make one of them, Agentivity, so read our own section with that in mind. Ours has its limits too, and we say them.',
    ],
    criteria: {
      title: 'What makes a good n8n alternative?',
      intro: 'There is no best tool in general, only the best tool for your work. Four questions sort the list quickly.',
      points: [
        { q: 'Is the work app-to-app, or does it need judgment?', a: 'For app-to-app, pick the largest library of apps. For judgment, look at how the tool handles several agents, how you test them, and how a person approves.' },
        { q: 'Where must it run?', a: 'On your own server: Activepieces, Dify and Node-RED, as n8n. Make, Zapier, Gumloop and Relevance AI are cloud services.' },
        { q: 'How much do you need to see?', a: 'With many AI steps, you want every execution, every call to a model and every token traced, and alerts before a budget runs out.' },
        { q: 'Does the licence matter to you?', a: 'Only Activepieces (MIT core) and Node-RED (Apache 2.0) are open source in the strict sense. n8n is source available. Dify adds conditions to Apache 2.0.' },
      ],
    },
    glanceTitle: 'The 8 best n8n alternatives in 2026',
    ours: {
      bestFor: 'AI work done by agents, teams of agents and a whole AI company, with automations around them and every token in view.',
      opening: "If you like n8n's canvas, you will feel at home: Agentivity has visual automations too. What it adds is everything around the AI: agents you brief like a colleague, teams of agents that share the work, a whole AI company you can watch at work, an Assistant that builds them for you, and monitoring of every step and every token.",
      watch: [
        "A smaller library of app connections than n8n's, Make's or Zapier's. If most of your work is moving data between many apps, n8n is the better choice today.",
        'No import from n8n: you rebuild your workflows, or describe them to the Assistant.',
        'No lasting free plan.',
      ],
      link: { label: 'Agentivity and n8n, side by side', href: '/compare/agentivity-vs-n8n/' },
    },
    sections: pick(['activepieces', 'make', 'zapier', 'dify', 'gumloop', 'relevance', 'nodered']),
    rows: ['n8n', 'agentivity', 'activepieces', 'make', 'zapier', 'dify', 'gumloop', 'relevance', 'nodered'],
    questions: [
      {
        h: 'Is there a free version of n8n?',
        body: [
          'Yes, on your own server: the n8n Community edition is free to run. n8n Cloud has a 14-day trial and no lasting free plan.',
          'Among the alternatives, Activepieces, Make, Zapier and Dify have a lasting free hosted plan. Node-RED is free software with no hosted plan of its own.',
        ],
      },
      {
        h: 'Is there an open-source n8n alternative?',
        body: [
          'Yes: Activepieces, whose core is under the MIT licence, and Node-RED, under Apache 2.0. Dify uses a modified Apache 2.0 with conditions.',
          'n8n itself calls its model "fair-code": its code is available under the Sustainable Use License, with a separate licence for enterprise files. That is source available, not open source in the strict sense.',
        ],
      },
    ],
    pick: {
      title: 'Which n8n alternative should you pick?',
      short: [
        { when: 'You want AI agents that work as a team, an Assistant that builds them, and every token in view:', pick: 'Agentivity.' },
        { when: 'You want an open-source tool to self-host, close to n8n in spirit:', pick: 'Activepieces.' },
        { when: 'You want the largest library of apps and nothing to install:', pick: 'Zapier or Make.' },
        { when: 'You build an AI app on your documents (a chatbot, a search):', pick: 'Dify.' },
        { when: 'You want agents for sales and revenue work:', pick: 'Relevance AI.' },
        { when: 'You connect machines, sensors and devices:', pick: 'Node-RED.' },
      ],
      stayTitle: 'When to stay with n8n',
      stay: 'Stay if you connect many apps and most steps go from one app to another, if AI is one step in a larger automation, or if your team already knows n8n well. Some teams use two tools: n8n for the app connections, and another tool for the agents.',
    },
    faq: [
      { q: 'What is the best n8n alternative?', a: 'It depends on why you are leaving. For teams of AI agents and monitoring of every token, Agentivity. For open source and self-hosting, Activepieces. For the most apps with nothing to install, Zapier or Make.' },
      { q: 'Which n8n alternatives can I self-host?', a: 'Activepieces, Dify and Node-RED. Make, Zapier, Gumloop and Relevance AI are cloud services.' },
      { q: 'Can I move my n8n workflows to another tool?', a: 'Not directly in the tools we checked for this: Agentivity has no import from n8n. Plan to rebuild your most important workflows first, or describe them to the Assistant.' },
    ],
    links: [
      { label: 'Agentivity and n8n, side by side', href: '/compare/agentivity-vs-n8n/' },
      { label: 'Make alternatives', href: '/alternatives/make/' },
    ],
  },
  make: {
    slug: 'make',
    tool: 'make',
    title: 'Make.com Alternatives for AI Agents in 2026: 8 Tools Compared',
    description: 'Eight Make.com alternatives compared: what sets each one apart, where it shines, what to watch for, self-hosting, free plans, AI agents and approvals.',
    h1: '8 best Make.com alternatives for AI agents in 2026',
    dek: 'We compared eight Make.com alternatives, cloud services and tools you can host yourself: what sets each one apart, where it shines, and what to watch for.',
    cover: { big: 'Make', small: 'alternatives for AI agents' },
    intro: [
      'Make.com, formerly Integromat, connects cloud apps in visual scenarios. It is easy to start with, it has a very large library of apps and a lasting free plan, and it now has AI agents.',
      'People look for something else for three common reasons. They need to run the tool on their own server. They want AI agents that work as a team, not AI as one step in a scenario. Or they want to see and control what the AI does across many scenarios.',
      'Below, we explain what to look for, then compare eight alternatives to Make side by side and review each one: what sets it apart, its key features, where it shines and what to watch for. We make one of them, Agentivity, so read our own section with that in mind. Ours has its limits too, and we say them.',
    ],
    criteria: {
      title: 'What makes a good Make alternative?',
      intro: 'There is no best tool in general, only the best tool for your work. Three questions sort the list quickly.',
      points: [
        { q: 'Is the work app-to-app, or does it need judgment?', a: 'For app-to-app, Make and Zapier have the most ready-made. For judgment, look at how the tool handles several agents, how you test them, and how a person approves.' },
        { q: 'Where must it run?', a: 'On your own server: n8n, Activepieces or Dify. Make, Zapier, Gumloop and Relevance AI are cloud services.' },
        { q: 'How much do you need to see?', a: 'With many AI steps, you want every execution, every call to a model and every token traced, and alerts before a budget runs out.' },
      ],
    },
    glanceTitle: 'The 8 best Make alternatives in 2026',
    ours: {
      bestFor: 'AI work done by agents, teams of agents and a whole AI company, with automations around them and every token in view.',
      opening: 'Where Make puts AI as one step in a scenario, Agentivity is built around the agents, with visual automations around them. It adds agents you brief like a colleague, teams of agents that share the work, a whole AI company you can watch at work, an Assistant that builds them for you, and monitoring of every step and every token.',
      watch: [
        "Make's library of apps is far larger than ours. If you want a cloud tool to connect many apps with a little AI, Make is the better choice.",
        'No import of Make scenarios: you rebuild them, or describe them to the Assistant.',
        'No lasting free plan.',
      ],
      link: { label: 'Agentivity and Make, side by side', href: '/compare/agentivity-vs-make/' },
    },
    sections: pick(['n8n', 'zapier', 'activepieces', 'dify', 'gumloop', 'relevance', 'lindy']),
    rows: ['make', 'agentivity', 'n8n', 'zapier', 'activepieces', 'dify', 'gumloop', 'relevance', 'lindy'],
    questions: [
      {
        h: 'Can Make be self-hosted?',
        body: ['No. Make describes itself as cloud-first on every plan. If you need the tool on your own server, look at n8n, Activepieces or Dify.'],
      },
      {
        h: 'Is there an open-source alternative to Make?',
        body: ['Yes: Activepieces, whose core is under the MIT licence. n8n is source available under its own licence, which it calls "fair-code". Dify uses a modified Apache 2.0 with conditions.'],
      },
      {
        h: 'Which Make alternatives have a free plan?',
        body: ['Activepieces, Zapier and Dify have a lasting free plan for their hosted version. n8n has a Community edition that is free on your own server.'],
      },
    ],
    pick: {
      title: 'Which Make alternative should you pick?',
      short: [
        { when: 'You want AI agents that work as a team, an Assistant that builds them, and every token in view:', pick: 'Agentivity.' },
        { when: 'You need to self-host:', pick: 'n8n, Activepieces or Dify.' },
        { when: 'You want the same kind of tool with even more apps:', pick: 'Zapier.' },
        { when: 'You want an AI assistant your team shares, with little to build:', pick: 'Lindy.' },
        { when: 'You want agents for sales and revenue work:', pick: 'Relevance AI.' },
        { when: 'You build an AI app on your documents:', pick: 'Dify.' },
      ],
      stayTitle: 'When to stay with Make',
      stay: "Stay if you connect many cloud apps, want nothing to install, and AI is one step in your scenarios. Make's free plan and its library of apps are hard to beat for that.",
    },
    faq: [
      { q: 'What is the best Make.com alternative?', a: 'It depends on why you are leaving. For teams of AI agents and monitoring of every token, Agentivity. To self-host: n8n or Activepieces. For more apps: Zapier.' },
      { q: 'Is Make the same as GNU Make?', a: 'No. GNU Make is a tool developers use to build software. Make.com, formerly Integromat, is an automation service. This page is about Make.com.' },
      { q: 'Can I import my Make scenarios into another tool?', a: 'Agentivity has no import from Make. Plan to rebuild your most important scenarios first, or describe them to the Assistant.' },
    ],
    links: [
      { label: 'Agentivity and Make, side by side', href: '/compare/agentivity-vs-make/' },
      { label: 'n8n alternatives', href: '/alternatives/n8n/' },
    ],
  },
};
