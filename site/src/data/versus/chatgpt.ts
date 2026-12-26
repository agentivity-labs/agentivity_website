import { shots, others, type VersusPair, type VersusCell } from './shared';

// Facts about the assistants, checked on their makers’ own pages on 26 December 2026.
const sources = [
  { label: 'Workspace agents in ChatGPT', href: 'https://openai.com/index/introducing-workspace-agents-in-chatgpt/' },
  { label: 'Interactive connectors in Claude', href: 'https://claude.com/blog/interactive-tools-in-claude' },
  { label: 'Scheduled tasks in Claude Cowork', href: 'https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-cowork' },
  { label: 'The Gemini agent and minis', href: 'https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace' },
];
const solutions = ['purchase-to-pay', 'hiring', 'complaint-handling'];

const en = shots('en');
const fr = shots('fr');

// The same mark for the three assistants, with or without a word of its own.
const three = (c: VersusCell): VersusCell[] => [c, c, c];

export const chatgpt: VersusPair = {
  en: {
    slug: 'chatgpt',
    tool: 'ChatGPT, Claude and Gemini',
    columns: ['ChatGPT', 'Claude', 'Gemini'],
    meta: {
      title: 'Agentivity vs ChatGPT, Claude and Gemini: AI Assistants or Agent Teams? | Agentivity',
      description: 'ChatGPT, Claude and Gemini are AI assistants that now act, run tasks and share agents. Agentivity runs your company’s processes with teams of AI agents, any model, and a Desk for everyone. An honest comparison.',
    },
    hero: {
      eyebrow: 'Compare',
      h1: 'Agentivity vs ChatGPT, Claude and Gemini.',
      accent: 'An assistant, or your company’s agents?',
      sub: 'ChatGPT, Claude and Gemini are excellent assistants, and they now act too: they use your apps, run tasks on a schedule and show interactive screens. The biggest difference is who they work for: each person and their conversation, or the processes of your company, run by teams of agents.',
      them: 'AI assistants. Each person talks with one assistant, which uses its own company’s models and your connected apps. Business plans add agents shared with the team.',
      us: 'built around teams of AI agents that run your company’s processes, on several levels, with your people and your systems. Each agent uses the model you choose, and your colleagues use the teams in the Desk.',
      shot: en.company,
    },
    verdict: {
      stay: [
        'you want help with your own work: writing, research, analysis, code;',
        'each person works in their own conversations;',
        'one company’s models are enough for you.',
      ],
      choose: [
        'a process of the company must run the same way every time, whoever starts it;',
        'the work needs several agents with different jobs, and people who approve at set steps;',
        'you want to choose the model of each agent, from several providers;',
        'you want each department to have its own page, with its figures and what waits for each person.',
      ],
    },
    differences: {
      h2: 'What Agentivity',
      accent: 'does differently.',
      items: [
        {
          eyebrow: 'TEAMS ON LEVELS',
          title: 'A team of agents for each process, on as many levels as your company.',
          body: 'Agents work in teams, teams inside teams, departments up to a whole company. Each team works in one of five ways: in turn, all at once, passing the case, in one conversation, or led by a manager. Each agent has its own job, tools and model, so you change one without breaking the others.',
          them: 'Each person works with one assistant. Business plans add agents shared with the team, such as workspace agents in ChatGPT or minis in Gemini; each of them works on its own.',
          shot: en.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Screens made for your process.',
          body: 'An agent can put a chart, a table, a form or a choice in the conversation, from twenty-two ready-made widgets. Or widgets made for your business: an exercise in 3D, a product sheet with its score, a plan change to approve. The agent fills them in at the right step, the person answers in them, and the work goes on.',
          them: 'They show interactive screens too: apps in ChatGPT, interactive connectors in Claude, preview cards in Gemini. Those screens come with the apps you connect, not with your process.',
          shot: en.board,
          phones: en.phones,
        },
        {
          eyebrow: 'THE DESK',
          title: 'One place where your company asks, follows and decides.',
          body: 'What you publish appears in the Desk. Sales, Support or Finance ask in their own words, follow the work as it goes, and find what waits for them in one list. Each department has its own starting page, with its teams and its figures.',
          them: 'Shared agents and projects live in the assistant, next to each person’s own conversations.',
          shot: en.desk,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Turn a team into your own application.',
          body: 'A VibeApp is an application with a team of AI specialists behind it, for your colleagues or your customers. The person sets the goal, and the app shows the right screen at the right moment. Build it with the React SDK.',
          them: 'ChatGPT Sites (in beta), Claude artifacts and Gemini Canvas make small apps from a conversation. There is no team of agents behind them.',
          shot: en.vibeapp,
        },
        {
          eyebrow: 'KNOWLEDGE AND DATA',
          title: 'Your documents and your tables, for every agent.',
          body: 'A Knowledge Base reads your documents, keeps them up to date and lets every agent that needs it search them by meaning. Data Tables are real tables in your workspace, which agents, workflows and cockpits read and write.',
          them: 'Projects and agents keep files, and the assistants reach your drives and spreadsheets through apps.',
          shot: en.knowledge,
        },
        {
          eyebrow: 'MONITORING',
          title: 'See what each agent did, and what it cost.',
          body: 'Every run is kept step by step, down to each call to the model. You see the time and the tokens of each agent and each team, and you set alerts and budgets. The model is billed by your provider, at its price.',
          them: 'The conversation is kept, and administrators get usage reports. Plans are paid by seat.',
          shot: en.trace,
        },
      ],
    },
    table: {
      h2: 'Everything,',
      accent: 'side by side.',
      groups: [
        {
          name: 'Automations',
          rows: [
            { feature: 'Starts on its own', detail: 'At a set time, or when something happens.', us: { mark: 'yes', label: 'Schedule, webhook, app event' }, them: [{ mark: 'yes', label: 'Scheduled tasks' }, { mark: 'yes', label: 'Scheduled tasks', note: 'In Cowork' }, { mark: 'yes', label: 'Scheduled workflows' }] },
            { feature: 'Workflows in a visual editor', detail: 'Steps between your apps, without code.', us: { mark: 'yes' }, them: [{ mark: 'no', note: 'Agent Builder is on OpenAI’s developer platform' }, { mark: 'no' }, { mark: 'partial', label: 'Agent Designer', note: 'In Gemini Enterprise' }] },
            { feature: 'Your company’s apps', detail: 'Work in the tools you already use.', us: { mark: 'yes' }, them: [{ mark: 'yes', label: 'Apps' }, { mark: 'yes', label: 'Connectors' }, { mark: 'yes', label: 'Workspace and apps' }] },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'AI agents you set up', detail: 'Their own instructions, tools and knowledge.', us: { mark: 'yes' }, them: [{ mark: 'yes', label: 'Workspace agents', note: 'Business and Enterprise, in preview' }, { mark: 'yes', label: 'Projects and skills' }, { mark: 'yes', label: 'Gems and minis' }] },
            { feature: 'Models from several providers', detail: 'Claude, GPT, Gemini and others, chosen for each agent.', us: { mark: 'yes' }, them: [{ mark: 'no', label: 'OpenAI only' }, { mark: 'no', label: 'Anthropic only' }, { mark: 'no', label: 'Google only' }] },
            { feature: 'Knowledge bases', detail: 'Your documents, searched by meaning.', us: { mark: 'yes', label: 'Built in' }, them: [{ mark: 'yes', label: 'Files in projects' }, { mark: 'yes', label: 'Files in projects' }, { mark: 'yes', label: 'Your Drive' }] },
            { feature: 'Data tables', detail: 'Tables your agents read and write.', us: { mark: 'yes', label: 'Real SQL tables' }, them: three({ mark: 'no', note: 'Spreadsheets, through apps' }) },
          ],
        },
        {
          name: 'Teams of agents',
          rows: [
            { feature: 'A team as one thing you build', detail: 'Several agents with one goal, set up together.', us: { mark: 'yes' }, them: three({ mark: 'no', note: 'Each agent works on its own' }) },
            { feature: 'Five ways to work together', detail: 'In turn, at once, handoff, shared conversation, led by a manager.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
            { feature: 'Watch the team work', detail: 'Who is working, who hands to whom, live.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
          ],
        },
        {
          name: 'Multi-level teams',
          rows: [
            { feature: 'Teams inside teams', detail: 'A team can be a member of another team.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
            { feature: 'Departments and a whole company', detail: 'Levels from the agent up to the company, on one map.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
            { feature: 'People and systems at every level', detail: 'A person or an app can take part wherever needed.', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'In the chat', note: 'It asks before some actions' }) },
          ],
        },
        {
          name: 'For your people',
          rows: [
            { feature: 'Interactive screens in answers', detail: 'Charts, tables, forms, cards.', us: { mark: 'yes', label: '22 ready-made' }, them: [{ mark: 'yes', label: 'Apps in ChatGPT' }, { mark: 'yes', label: 'Interactive apps' }, { mark: 'yes', label: 'Cards and Canvas' }] },
            { feature: 'Widgets made for your process', detail: 'Designed for one job, filled in by your agents at the right step.', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'From the apps', note: 'Screens come with the apps you connect' }) },
            { feature: 'A workspace for colleagues', detail: 'Where people ask, follow and approve.', us: { mark: 'yes', label: 'The Desk' }, them: [{ mark: 'partial', label: 'Shared agents' }, { mark: 'partial', label: 'Shared projects' }, { mark: 'partial', label: 'Shared minis' }] },
            { feature: 'A page for each department', detail: 'Its teams, its figures, what waits for each person.', us: { mark: 'yes', label: 'Cockpits' }, them: three({ mark: 'no' }) },
            { feature: 'Your own application', detail: 'A team behind an app you design.', us: { mark: 'yes', label: 'VibeApps', note: 'With the React SDK' }, them: [{ mark: 'partial', label: 'Sites', note: 'In beta, made from a conversation' }, { mark: 'partial', label: 'Artifacts', note: 'Small apps made in the chat' }, { mark: 'partial', label: 'Canvas', note: 'Apps made in the chat' }] },
          ],
        },
        {
          name: 'Build and control',
          rows: [
            { feature: 'A person approves before an action', us: { mark: 'yes' }, them: three({ mark: 'yes', label: 'Asks first' }) },
            { feature: 'Every step of every run kept', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'The conversation' }) },
            { feature: 'Cost of each agent and team', detail: 'Time and tokens, alerts and budgets.', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'Usage reports', note: 'By person' }) },
            { feature: 'Your own model key, billed by your provider', us: { mark: 'yes' }, them: three({ mark: 'no', label: 'Per seat' }) },
          ],
        },
      ],
      checked: 'ChatGPT, Claude and Gemini checked on their makers’ own pages on 26 December 2026, on their business plans. Their features change often: check their pages for the latest.',
      sources,
    },
    proof: {
      h2: 'Start from',
      accent: 'a team that already works.',
      sub: 'Each Solution brings a whole process: its agents, its team, its steps and the decisions it leaves to people.',
      solutions,
    },
    faq: [
      { q: 'Is Agentivity a ChatGPT alternative?', a: 'Not for personal help. For your own writing, research or code, an assistant is the simplest tool. Agentivity is for the processes of the company, run by teams of agents that everyone uses the same way.' },
      { q: 'Don’t the assistants have agents now?', a: 'They do: they use your apps, run tasks on a schedule, and business plans let a team share agents. What they do not have is several agents working as one team, levels from the team up to the company, any provider’s model for each agent, and a Desk with a page for each department.' },
      { q: 'Can I use GPT, Claude or Gemini in Agentivity?', a: 'Yes, and others such as Grok or DeepSeek. You choose the model for each agent, with your own key or an OpenRouter account. The model is billed by your provider.' },
      { q: 'Can we use both?', a: 'Yes. Many companies give each person an assistant for their own work, and run their shared processes on Agentivity.' },
      { q: 'Do I need to code?', a: 'No. You build in the visual Studio, or describe what you need and Winston builds a first version. Developers can use the API.' },
    ],
    others: others('en', 'chatgpt'),
  },
  fr: {
    slug: 'chatgpt',
    tool: 'ChatGPT, Claude et Gemini',
    columns: ['ChatGPT', 'Claude', 'Gemini'],
    meta: {
      title: 'Agentivity vs ChatGPT, Claude et Gemini : assistants IA ou équipes d’agents ? | Agentivity',
      description: 'ChatGPT, Claude et Gemini sont des assistants IA qui agissent, lancent des tâches et partagent des agents. Agentivity fait tourner les processus de votre entreprise avec des équipes d’agents IA, le modèle de votre choix, et un Desk pour tous. Une comparaison honnête.',
    },
    hero: {
      eyebrow: 'Comparer',
      h1: 'Agentivity vs ChatGPT, Claude et Gemini.',
      accent: 'Un assistant, ou les agents de votre entreprise ?',
      sub: 'ChatGPT, Claude et Gemini sont d’excellents assistants, et ils agissent aussi : ils utilisent vos applications, lancent des tâches à heure fixe et montrent des écrans interactifs. La plus grande différence est pour qui ils travaillent : chaque personne et sa conversation, ou les processus de votre entreprise, menés par des équipes d’agents.',
      them: 'des assistants IA. Chaque personne parle avec un assistant, qui utilise les modèles de sa propre entreprise et vos applications connectées. Les offres pour les entreprises ajoutent des agents partagés avec l’équipe.',
      us: 'construit autour d’équipes d’agents IA qui font tourner les processus de votre entreprise, sur plusieurs niveaux, avec vos collaborateurs et vos systèmes. Chaque agent utilise le modèle que vous choisissez, et vos collègues utilisent les équipes dans le Desk.',
      shot: fr.company,
    },
    verdict: {
      stay: [
        'vous voulez de l’aide pour votre propre travail : écrire, chercher, analyser, coder ;',
        'chaque personne travaille dans ses propres conversations ;',
        'les modèles d’une seule entreprise vous suffisent.',
      ],
      choose: [
        'un processus de l’entreprise doit se dérouler de la même façon à chaque fois, quel que soit celui qui le lance ;',
        'le travail demande plusieurs agents aux rôles différents, et des personnes qui valident à des étapes fixées ;',
        'vous voulez choisir le modèle de chaque agent, chez plusieurs fournisseurs ;',
        'vous voulez que chaque service ait sa page, avec ses chiffres et ce qui attend chacun.',
      ],
    },
    differences: {
      h2: 'Ce qu’Agentivity',
      accent: 'fait autrement.',
      items: [
        {
          eyebrow: 'ÉQUIPES SUR PLUSIEURS NIVEAUX',
          title: 'Une équipe d’agents pour chaque processus, sur autant de niveaux que votre entreprise.',
          body: 'Les agents travaillent en équipes, les équipes dans des équipes, des départements jusqu’à l’entreprise entière. Chaque équipe travaille de l’une de cinq façons : à tour de rôle, tous en même temps, en se passant le cas, dans une même conversation, ou menée par un manager. Chaque agent a son rôle, ses outils et son modèle : vous en changez un sans casser les autres.',
          them: 'Chaque personne travaille avec un assistant. Les offres pour les entreprises ajoutent des agents partagés avec l’équipe, comme les workspace agents de ChatGPT ou les minis de Gemini ; chacun travaille seul.',
          shot: fr.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Des écrans faits pour votre processus.',
          body: 'Un agent peut mettre un graphique, un tableau, un formulaire ou un choix dans la conversation, parmi vingt-deux widgets tout prêts. Ou des widgets faits pour votre métier : un exercice en 3D, une fiche produit avec sa note, un changement de programme à valider. L’agent les remplit à la bonne étape, la personne y répond, et le travail continue.',
          them: 'Ils montrent aussi des écrans interactifs : les applications dans ChatGPT, les connecteurs interactifs dans Claude, les cartes d’aperçu dans Gemini. Ces écrans viennent des applications que vous connectez, pas de votre processus.',
          shot: fr.board,
          phones: fr.phones,
        },
        {
          eyebrow: 'LE DESK',
          title: 'Un seul endroit où votre entreprise demande, suit et décide.',
          body: 'Ce que vous publiez apparaît dans le Desk. Les ventes, le support ou la finance demandent avec leurs mots, suivent le travail en cours, et trouvent ce qui les attend dans une seule liste. Chaque service a sa page de départ, avec ses équipes et ses chiffres.',
          them: 'Les agents et projets partagés vivent dans l’assistant, à côté des conversations de chacun.',
          shot: fr.desk,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Faites d’une équipe votre propre application.',
          body: 'Une VibeApp est une application avec une équipe de spécialistes IA derrière, pour vos collègues ou vos clients. La personne fixe le but, et l’application montre le bon écran au bon moment. Construisez-la avec le SDK React.',
          them: 'ChatGPT Sites (en bêta), les artifacts de Claude et Gemini Canvas font de petites applications à partir d’une conversation. Il n’y a pas d’équipe d’agents derrière.',
          shot: fr.vibeapp,
        },
        {
          eyebrow: 'CONNAISSANCES ET DONNÉES',
          title: 'Vos documents et vos tables, pour chaque agent.',
          body: 'Une Knowledge Base lit vos documents, les tient à jour et permet à chaque agent qui en a besoin d’y chercher par le sens. Les Data Tables sont de vraies tables dans votre espace, que les agents, les workflows et les cockpits lisent et écrivent.',
          them: 'Les projets et les agents gardent des fichiers, et les assistants atteignent vos disques et vos tableurs par des applications.',
          shot: fr.knowledge,
        },
        {
          eyebrow: 'SUIVI',
          title: 'Voyez ce que chaque agent a fait, et ce qu’il a coûté.',
          body: 'Chaque exécution est gardée étape par étape, jusqu’à chaque appel au modèle. Vous voyez le temps et les tokens de chaque agent et de chaque équipe, et vous posez des alertes et des budgets. Le modèle est facturé par votre fournisseur, à son prix.',
          them: 'La conversation est gardée, et les administrateurs ont des rapports d’utilisation. Les offres se paient par siège.',
          shot: fr.trace,
        },
      ],
    },
    table: {
      h2: 'Tout,',
      accent: 'côte à côte.',
      groups: [
        {
          name: 'Automations',
          rows: [
            { feature: 'Démarre tout seul', detail: 'À heure fixe, ou quand quelque chose arrive.', us: { mark: 'yes', label: 'Horaire, webhook, événement' }, them: [{ mark: 'yes', label: 'Tâches planifiées' }, { mark: 'yes', label: 'Tâches planifiées', note: 'Dans Cowork' }, { mark: 'yes', label: 'Workflows planifiés' }] },
            { feature: 'Workflows dans un éditeur visuel', detail: 'Des étapes entre vos applications, sans code.', us: { mark: 'yes' }, them: [{ mark: 'no', note: 'Agent Builder est sur la plateforme développeurs d’OpenAI' }, { mark: 'no' }, { mark: 'partial', label: 'Agent Designer', note: 'Dans Gemini Enterprise' }] },
            { feature: 'Les applications de votre entreprise', detail: 'Travailler dans les outils que vous utilisez déjà.', us: { mark: 'yes' }, them: [{ mark: 'yes', label: 'Applications' }, { mark: 'yes', label: 'Connecteurs' }, { mark: 'yes', label: 'Workspace et applications' }] },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'Agents IA que vous réglez', detail: 'Leurs propres instructions, outils et connaissances.', us: { mark: 'yes' }, them: [{ mark: 'yes', label: 'Workspace agents', note: 'Business et Enterprise, en aperçu' }, { mark: 'yes', label: 'Projets et skills' }, { mark: 'yes', label: 'Gems et minis' }] },
            { feature: 'Modèles de plusieurs fournisseurs', detail: 'Claude, GPT, Gemini et d’autres, choisis pour chaque agent.', us: { mark: 'yes' }, them: [{ mark: 'no', label: 'OpenAI seulement' }, { mark: 'no', label: 'Anthropic seulement' }, { mark: 'no', label: 'Google seulement' }] },
            { feature: 'Bases de connaissances', detail: 'Vos documents, cherchés par le sens.', us: { mark: 'yes', label: 'Intégrées' }, them: [{ mark: 'yes', label: 'Fichiers des projets' }, { mark: 'yes', label: 'Fichiers des projets' }, { mark: 'yes', label: 'Votre Drive' }] },
            { feature: 'Tables de données', detail: 'Des tables que vos agents lisent et écrivent.', us: { mark: 'yes', label: 'Vraies tables SQL' }, them: three({ mark: 'no', note: 'Des tableurs, par des applications' }) },
          ],
        },
        {
          name: 'Équipes d’agents',
          rows: [
            { feature: 'Une équipe qui se construit d’un seul tenant', detail: 'Plusieurs agents avec un même but, réglés ensemble.', us: { mark: 'yes' }, them: three({ mark: 'no', note: 'Chaque agent travaille seul' }) },
            { feature: 'Cinq façons de travailler ensemble', detail: 'À tour de rôle, en même temps, en se passant le cas, en conversation, menée par un manager.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
            { feature: 'Voir l’équipe travailler', detail: 'Qui travaille, qui passe la main à qui, en direct.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
          ],
        },
        {
          name: 'Équipes sur plusieurs niveaux',
          rows: [
            { feature: 'Des équipes dans des équipes', detail: 'Une équipe peut être membre d’une autre équipe.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
            { feature: 'Départements et entreprise entière', detail: 'Des niveaux de l’agent jusqu’à l’entreprise, sur une seule carte.', us: { mark: 'yes' }, them: three({ mark: 'no' }) },
            { feature: 'Personnes et systèmes à chaque niveau', detail: 'Une personne ou une application intervient là où il le faut.', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'Dans le chat', note: 'Il demande avant certaines actions' }) },
          ],
        },
        {
          name: 'Pour vos collaborateurs',
          rows: [
            { feature: 'Écrans interactifs dans les réponses', detail: 'Graphiques, tableaux, formulaires, cartes.', us: { mark: 'yes', label: '22 tout prêts' }, them: [{ mark: 'yes', label: 'Applications dans ChatGPT' }, { mark: 'yes', label: 'Applications interactives' }, { mark: 'yes', label: 'Cartes et Canvas' }] },
            { feature: 'Widgets faits pour votre processus', detail: 'Conçus pour un travail, remplis par vos agents à la bonne étape.', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'Venus des applications', note: 'Les écrans viennent avec les applications connectées' }) },
            { feature: 'Un espace pour les collègues', detail: 'Où chacun demande, suit et valide.', us: { mark: 'yes', label: 'Le Desk' }, them: [{ mark: 'partial', label: 'Agents partagés' }, { mark: 'partial', label: 'Projets partagés' }, { mark: 'partial', label: 'Minis partagés' }] },
            { feature: 'Une page pour chaque service', detail: 'Ses équipes, ses chiffres, ce qui attend chacun.', us: { mark: 'yes', label: 'Cockpits' }, them: three({ mark: 'no' }) },
            { feature: 'Votre propre application', detail: 'Une équipe derrière une application que vous concevez.', us: { mark: 'yes', label: 'VibeApps', note: 'Avec le SDK React' }, them: [{ mark: 'partial', label: 'Sites', note: 'En bêta, à partir d’une conversation' }, { mark: 'partial', label: 'Artifacts', note: 'De petites applications faites dans le chat' }, { mark: 'partial', label: 'Canvas', note: 'Des applications faites dans le chat' }] },
          ],
        },
        {
          name: 'Construire et contrôler',
          rows: [
            { feature: 'Une personne valide avant une action', us: { mark: 'yes' }, them: three({ mark: 'yes', label: 'Demande d’abord' }) },
            { feature: 'Chaque étape de chaque exécution gardée', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'La conversation' }) },
            { feature: 'Coût de chaque agent et de chaque équipe', detail: 'Temps et tokens, alertes et budgets.', us: { mark: 'yes' }, them: three({ mark: 'partial', label: 'Rapports d’utilisation', note: 'Par personne' }) },
            { feature: 'Votre propre clé de modèle, facturée par votre fournisseur', us: { mark: 'yes' }, them: three({ mark: 'no', label: 'Par siège' }) },
          ],
        },
      ],
      checked: 'ChatGPT, Claude et Gemini vérifiés sur les pages de leurs éditeurs le 26 décembre 2026, sur leurs offres pour les entreprises. Leurs fonctions changent souvent : consultez leurs pages pour la dernière version.',
      sources,
    },
    proof: {
      h2: 'Partez',
      accent: 'd’une équipe qui marche déjà.',
      sub: 'Chaque Solution apporte un processus entier : ses agents, son équipe, ses étapes et les décisions qu’elle laisse aux personnes.',
      solutions,
    },
    faq: [
      { q: 'Agentivity est-il une alternative à ChatGPT ?', a: 'Pas pour l’aide personnelle. Pour écrire, chercher ou coder pour vous-même, un assistant est l’outil le plus simple. Agentivity sert aux processus de l’entreprise, menés par des équipes d’agents que tout le monde utilise de la même façon.' },
      { q: 'Les assistants n’ont-ils pas des agents maintenant ?', a: 'Si : ils utilisent vos applications, lancent des tâches à heure fixe, et les offres pour les entreprises permettent à une équipe de partager des agents. Ce qu’ils n’ont pas : plusieurs agents qui travaillent comme une seule équipe, des niveaux de l’équipe jusqu’à l’entreprise, le modèle de n’importe quel fournisseur pour chaque agent, et un Desk avec une page pour chaque service.' },
      { q: 'Puis-je utiliser GPT, Claude ou Gemini dans Agentivity ?', a: 'Oui, et d’autres comme Grok ou DeepSeek. Vous choisissez le modèle de chaque agent, avec votre propre clé ou un compte OpenRouter. Le modèle est facturé par votre fournisseur.' },
      { q: 'Peut-on utiliser les deux ?', a: 'Oui. Beaucoup d’entreprises donnent à chacun un assistant pour son propre travail, et font tourner leurs processus partagés sur Agentivity.' },
      { q: 'Faut-il savoir coder ?', a: 'Non. Vous construisez dans le Studio visuel, ou vous décrivez ce qu’il vous faut et Winston construit une première version. Les développeurs peuvent utiliser l’API.' },
    ],
    others: others('fr', 'chatgpt'),
  },
};
