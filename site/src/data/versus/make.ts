import { shots, others, type VersusPair } from './shared';

const sources = [
  { label: 'Make AI Agents', href: 'https://www.make.com/en/blog/announcing-next-generation-make-ai-agents' },
  { label: 'Knowledge files for AI agents', href: 'https://help.make.com/knowledge-files-for-ai-agents' },
  { label: 'Maia by Make', href: 'https://help.make.com/maia-by-make-system-card' },
  { label: 'Make AI agents page', href: 'https://www.make.com/en/ai-agents' },
];
const solutions = ['purchase-to-pay', 'hiring', 'complaint-handling'];

const en = shots('en');
const fr = shots('fr');

export const make: VersusPair = {
  en: {
    slug: 'make',
    tool: 'Make',
    meta: {
      title: 'Agentivity vs Make: Teams of AI Agents or Scenarios? | Agentivity',
      description: 'Make connects your apps in visual scenarios, with AI agents on the canvas. Agentivity builds teams of AI agents that your colleagues use from one Desk. What each does best, checked on Make’s own pages.',
    },
    hero: {
      eyebrow: 'Compare',
      h1: 'Agentivity vs Make.',
      accent: 'Which one fits your work?',
      sub: 'Both have visual automations and AI agents. The biggest difference is where they start from: a scenario that moves data between your apps, or a team of AI agents that your company uses every day.',
      them: 'an automation tool. You connect apps in visual scenarios, and AI agents now sit on the same canvas. Its library of apps is very large.',
      us: 'built around teams of AI agents that work with your people and your systems, on several levels. Agents answer with real screens, your colleagues use them in the Desk, and a team can become your own application.',
      shot: en.company,
    },
    verdict: {
      stay: [
        'most of your work moves data between many apps;',
        'AI is one step in your scenarios;',
        'your team already builds well in Make.',
      ],
      choose: [
        'the work needs several AI agents with different jobs, working as one team;',
        'colleagues must ask for work, follow it and approve, without opening the editor;',
        'you want agents to answer with real screens, or to build your own application on a team;',
        'you want to see what each agent did, and what it cost, in every run.',
      ],
    },
    differences: {
      h2: 'What Agentivity',
      accent: 'does differently.',
      items: [
        {
          eyebrow: 'ORCHESTRATION',
          title: 'People, systems and agents, on as many levels as your company.',
          body: 'Agents work in teams, teams inside teams, departments up to a whole company. Each team works in one of five ways: in turn, all at once, passing the case, in one conversation, or led by a manager. Automations call teams, teams call your systems, and people decide at the level where it matters.',
          them: 'Agents are built on the scenario canvas, and an orchestrator agent can coordinate other agents and tools. Make Grid draws a map of your scenarios and agents. There are no teams of agents on levels.',
          shot: en.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Agents answer with screens, not only text.',
          body: 'An agent can put a chart, a table, a form or a choice in the conversation, from twenty-two ready-made widgets. Or widgets made for your business: an exercise in 3D, a product sheet with its score, a plan change to approve. The agent fills them in, the person answers in them, and the work goes on.',
          them: 'You chat with an agent on the canvas to test it, and its answers are text. What a scenario produces goes to your other apps.',
          shot: en.board,
          phones: en.phones,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Turn a team into your own application.',
          body: 'A VibeApp is an application with a team of AI specialists behind it. The person sets the goal, and the app shows the right screen at the right moment. Build it with the React SDK: the conversation, the widgets and the team at work come ready to use.',
          them: 'An app can start a scenario through a webhook or the API, and get its answer back.',
          shot: en.vibeapp,
        },
        {
          eyebrow: 'KNOWLEDGE AND DATA',
          title: 'Your documents and your tables, built in.',
          body: 'A Knowledge Base reads your documents, from files or a folder, keeps them up to date and lets agents search them by meaning, for every agent that needs it. Data Tables are real tables in your workspace, which agents, workflows and cockpits read and write.',
          them: 'Each agent has knowledge files, uploaded by hand or by a scenario. Data stores keep simple records for your scenarios.',
          shot: en.knowledge,
        },
        {
          eyebrow: 'THE DESK',
          title: 'One place where your company asks, follows and decides.',
          body: 'What you publish appears in the Desk. Sales, Support or Finance ask in their own words, follow the work as it goes, and find what waits for them in one list. Each department has its own starting page. They use it; they do not see the editor.',
          them: 'Scenarios run in the background, and the people who build them follow them in Make. We found no space where other colleagues ask and approve.',
          shot: en.desk,
        },
        {
          eyebrow: 'MONITORING',
          title: 'See what each agent did, and what it cost.',
          body: 'Every run is kept step by step, down to each call to the model. You see the time and the tokens of each agent and each team, and you set alerts and budgets.',
          them: 'Each execution is kept, and the Reasoning panel shows each decision of an agent on the canvas. MakeOS, to follow the activity and cost of each agent, is in closed beta.',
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
            { feature: 'Workflows in a visual editor', detail: 'Steps between your apps, without code.', us: { mark: 'yes' }, them: { mark: 'yes', label: 'Scenarios' } },
            { feature: 'Triggers', detail: 'A schedule, a webhook, an event in an app.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'App integrations', detail: 'Ready-made connections to other tools.', us: { mark: 'partial', label: 'Growing' }, them: { mark: 'yes', label: 'Much larger' } },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'AI agents', detail: 'Their own instructions, tools and model.', us: { mark: 'yes' }, them: { mark: 'yes', note: 'Shown as beta on its pricing page' } },
            { feature: 'Models from several providers', detail: 'With your own key.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Knowledge bases', detail: 'Your documents, searched by meaning.', us: { mark: 'yes', label: 'Built in', note: 'Shared by the agents that need them' }, them: { mark: 'partial', label: 'Knowledge files', note: 'Files given to one agent' } },
            { feature: 'Data tables', detail: 'Tables your agents read and write.', us: { mark: 'yes', label: 'Real SQL tables' }, them: { mark: 'yes', label: 'Data stores', note: 'Simple records for scenarios' } },
          ],
        },
        {
          name: 'Teams of agents',
          rows: [
            { feature: 'A team as one thing you build', detail: 'Several agents with one goal, set up together.', us: { mark: 'yes' }, them: { mark: 'no', note: 'An orchestrator agent can coordinate other agents and tools' } },
            { feature: 'Five ways to work together', detail: 'In turn, at once, handoff, shared conversation, led by a manager.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Watch the team work', detail: 'Who is working, who hands to whom, live.', us: { mark: 'yes' }, them: { mark: 'no', note: 'The Reasoning panel shows one agent at a time' } },
          ],
        },
        {
          name: 'Multi-level teams',
          rows: [
            { feature: 'Teams inside teams', detail: 'A team can be a member of another team.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Departments and a whole company', detail: 'Levels from the agent up to the company, on one map.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Make Grid', note: 'A map of your scenarios and agents, not levels of teams' } },
            { feature: 'People and systems at every level', detail: 'A person or an app can take part wherever needed.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'In beta', note: 'An approval step, on the Enterprise plan' } },
          ],
        },
        {
          name: 'For your people',
          rows: [
            { feature: 'Answers with widgets', detail: 'Charts, tables, forms, cards, and widgets of your own.', us: { mark: 'yes' }, them: { mark: 'no', label: 'Text' } },
            { feature: 'A workspace for colleagues', detail: 'Where people ask, follow and approve.', us: { mark: 'yes', label: 'The Desk' }, them: { mark: 'no', note: 'Make is used by the people who build' } },
            { feature: 'A page for each department', detail: 'Its teams, its figures, what waits for each person.', us: { mark: 'yes', label: 'Cockpits' }, them: { mark: 'no' } },
            { feature: 'Your own application', detail: 'A team behind an app you design.', us: { mark: 'yes', label: 'VibeApps', note: 'With the React SDK' }, them: { mark: 'partial', label: 'Webhooks', note: 'Webhooks and the API' } },
          ],
        },
        {
          name: 'Build and control',
          rows: [
            { feature: 'Built from a description', detail: 'You describe it, a draft is built for you to check.', us: { mark: 'yes', label: 'Winston', note: 'Agents, teams and workflows' }, them: { mark: 'yes', label: 'Maia', note: 'Scenarios' } },
            { feature: 'Ready-made use cases', us: { mark: 'yes', label: 'Solutions' }, them: { mark: 'yes', label: 'Templates' } },
            { feature: 'A person approves before an action', us: { mark: 'yes' }, them: { mark: 'partial', label: 'In beta' } },
            { feature: 'Every step of every run kept', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Cost of each agent and team', detail: 'Time and tokens, alerts and budgets.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Closed beta', note: 'MakeOS' } },
          ],
        },
      ],
      checked: 'Make checked on its own pages and help centre in November and December 2026. Its features change often: check its pages for the latest.',
      sources,
    },
    proof: {
      h2: 'Start from',
      accent: 'a team that already works.',
      sub: 'Each Solution brings a whole process: its agents, its team, its steps and the decisions it leaves to people.',
      solutions,
    },
    faq: [
      { q: 'Is Agentivity a Make alternative?', a: 'For work done by AI agents, yes: teams of agents, the Desk for your colleagues, approvals and the record of each run are built in. For automations that mostly move data between many apps, Make has more integrations.' },
      { q: 'When should I stay with Make?', a: 'When most of your work is app to app, or when your team already builds well in Make.' },
      { q: 'Can I use both?', a: 'Yes. A Make scenario can start an Agentivity team or workflow by calling its webhook. Some companies keep Make for the app plumbing and Agentivity for the agents.' },
      { q: 'Do I need to code?', a: 'No. You build in the visual Studio, or describe what you need and Winston builds a first version. Developers can use the API.' },
      { q: 'Which AI models can I use?', a: 'Claude, GPT, Gemini, Grok, DeepSeek and others, with your own key or an OpenRouter account. The model is billed by your provider.' },
      { q: 'Can I bring my Make scenarios?', a: 'There is no import from Make. You rebuild the work in the Studio, or describe it to Winston.' },
    ],
    others: others('en', 'make'),
  },
  fr: {
    slug: 'make',
    tool: 'Make',
    meta: {
      title: 'Agentivity vs Make : équipes d’agents IA ou scénarios ? | Agentivity',
      description: 'Make relie vos applications dans des scénarios visuels, avec des agents IA sur le même canevas. Agentivity construit des équipes d’agents IA que vos collègues utilisent depuis un seul Desk. Ce que chacun fait le mieux, vérifié sur les pages de Make.',
    },
    hero: {
      eyebrow: 'Comparer',
      h1: 'Agentivity vs Make.',
      accent: 'Lequel va avec votre travail ?',
      sub: 'Les deux ont des automations visuelles et des agents IA. La plus grande différence est leur point de départ : un scénario qui fait passer des données entre vos applications, ou une équipe d’agents IA que votre entreprise utilise tous les jours.',
      them: 'un outil d’automation. Vous reliez des applications dans des scénarios visuels, et les agents IA sont maintenant sur le même canevas. Sa bibliothèque d’applications est très grande.',
      us: 'construit autour d’équipes d’agents IA qui travaillent avec vos collaborateurs et vos systèmes, sur plusieurs niveaux. Les agents répondent avec de vrais écrans, vos collègues les utilisent dans le Desk, et une équipe peut devenir votre propre application.',
      shot: fr.company,
    },
    verdict: {
      stay: [
        'la plupart de votre travail fait passer des données entre beaucoup d’applications ;',
        'l’IA est une étape de vos scénarios ;',
        'votre équipe construit déjà bien dans Make.',
      ],
      choose: [
        'le travail demande plusieurs agents IA aux rôles différents, qui travaillent comme une seule équipe ;',
        'vos collègues doivent demander du travail, le suivre et valider, sans ouvrir l’éditeur ;',
        'vous voulez que les agents répondent avec de vrais écrans, ou construire votre propre application sur une équipe ;',
        'vous voulez voir ce que chaque agent a fait, et ce qu’il a coûté, à chaque exécution.',
      ],
    },
    differences: {
      h2: 'Ce qu’Agentivity',
      accent: 'fait autrement.',
      items: [
        {
          eyebrow: 'ORCHESTRATION',
          title: 'Personnes, systèmes et agents, sur autant de niveaux que votre entreprise.',
          body: 'Les agents travaillent en équipes, les équipes dans des équipes, des départements jusqu’à l’entreprise entière. Chaque équipe travaille de l’une de cinq façons : à tour de rôle, tous en même temps, en se passant le cas, dans une même conversation, ou menée par un manager. Les automations appellent les équipes, les équipes appellent vos systèmes, et les personnes décident au niveau où cela compte.',
          them: 'Les agents se construisent sur le canevas des scénarios, et un agent orchestrateur peut coordonner d’autres agents et outils. Make Grid dessine une carte de vos scénarios et de vos agents. Il n’y a pas d’équipes d’agents sur plusieurs niveaux.',
          shot: fr.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Les agents répondent avec des écrans, pas seulement du texte.',
          body: 'Un agent peut mettre un graphique, un tableau, un formulaire ou un choix dans la conversation, parmi vingt-deux widgets tout prêts. Ou des widgets faits pour votre métier : un exercice en 3D, une fiche produit avec sa note, un changement de programme à valider. L’agent les remplit, la personne y répond, et le travail continue.',
          them: 'Vous discutez avec un agent sur le canevas pour le tester, et ses réponses sont du texte. Ce que produit un scénario part vers vos autres applications.',
          shot: fr.board,
          phones: fr.phones,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Faites d’une équipe votre propre application.',
          body: 'Une VibeApp est une application avec une équipe de spécialistes IA derrière. La personne fixe le but, et l’application montre le bon écran au bon moment. Construisez-la avec le SDK React : la conversation, les widgets et l’équipe au travail sont prêts à l’emploi.',
          them: 'Une application peut lancer un scénario par un webhook ou l’API, et récupérer sa réponse.',
          shot: fr.vibeapp,
        },
        {
          eyebrow: 'CONNAISSANCES ET DONNÉES',
          title: 'Vos documents et vos tables, intégrés.',
          body: 'Une Knowledge Base lit vos documents, depuis des fichiers ou un dossier, les tient à jour et permet aux agents d’y chercher par le sens, pour chaque agent qui en a besoin. Les Data Tables sont de vraies tables dans votre espace, que les agents, les workflows et les cockpits lisent et écrivent.',
          them: 'Chaque agent a ses fichiers de connaissances, envoyés à la main ou par un scénario. Les data stores gardent des enregistrements simples pour vos scénarios.',
          shot: fr.knowledge,
        },
        {
          eyebrow: 'LE DESK',
          title: 'Un seul endroit où votre entreprise demande, suit et décide.',
          body: 'Ce que vous publiez apparaît dans le Desk. Les ventes, le support ou la finance demandent avec leurs mots, suivent le travail en cours, et trouvent ce qui les attend dans une seule liste. Chaque service a sa page de départ. Ils l’utilisent ; ils ne voient pas l’éditeur.',
          them: 'Les scénarios tournent en arrière-plan, et ceux qui les construisent les suivent dans Make. Nous n’avons pas trouvé d’espace où les autres collègues demandent et valident.',
          shot: fr.desk,
        },
        {
          eyebrow: 'SUIVI',
          title: 'Voyez ce que chaque agent a fait, et ce qu’il a coûté.',
          body: 'Chaque exécution est gardée étape par étape, jusqu’à chaque appel au modèle. Vous voyez le temps et les tokens de chaque agent et de chaque équipe, et vous posez des alertes et des budgets.',
          them: 'Chaque exécution est gardée, et le panneau Reasoning montre chaque décision d’un agent sur le canevas. MakeOS, pour suivre l’activité et le coût de chaque agent, est en bêta fermée.',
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
            { feature: 'Workflows dans un éditeur visuel', detail: 'Des étapes entre vos applications, sans code.', us: { mark: 'yes' }, them: { mark: 'yes', label: 'Scénarios' } },
            { feature: 'Déclencheurs', detail: 'Un horaire, un webhook, un événement dans une application.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Intégrations d’applications', detail: 'Des connexions toutes prêtes vers d’autres outils.', us: { mark: 'partial', label: 'En croissance' }, them: { mark: 'yes', label: 'Bien plus nombreuses' } },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'Agents IA', detail: 'Leurs propres instructions, outils et modèle.', us: { mark: 'yes' }, them: { mark: 'yes', note: 'Indiqués en bêta sur sa page de tarifs' } },
            { feature: 'Modèles de plusieurs fournisseurs', detail: 'Avec votre propre clé.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Bases de connaissances', detail: 'Vos documents, cherchés par le sens.', us: { mark: 'yes', label: 'Intégrées', note: 'Partagées par les agents qui en ont besoin' }, them: { mark: 'partial', label: 'Fichiers de connaissances', note: 'Des fichiers donnés à un agent' } },
            { feature: 'Tables de données', detail: 'Des tables que vos agents lisent et écrivent.', us: { mark: 'yes', label: 'Vraies tables SQL' }, them: { mark: 'yes', label: 'Data stores', note: 'Des enregistrements simples pour les scénarios' } },
          ],
        },
        {
          name: 'Équipes d’agents',
          rows: [
            { feature: 'Une équipe qui se construit d’un seul tenant', detail: 'Plusieurs agents avec un même but, réglés ensemble.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Un agent orchestrateur peut coordonner d’autres agents et outils' } },
            { feature: 'Cinq façons de travailler ensemble', detail: 'À tour de rôle, en même temps, en se passant le cas, en conversation, menée par un manager.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Voir l’équipe travailler', detail: 'Qui travaille, qui passe la main à qui, en direct.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Le panneau Reasoning montre un agent à la fois' } },
          ],
        },
        {
          name: 'Équipes sur plusieurs niveaux',
          rows: [
            { feature: 'Des équipes dans des équipes', detail: 'Une équipe peut être membre d’une autre équipe.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Départements et entreprise entière', detail: 'Des niveaux de l’agent jusqu’à l’entreprise, sur une seule carte.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Make Grid', note: 'Une carte de vos scénarios et agents, pas des niveaux d’équipes' } },
            { feature: 'Personnes et systèmes à chaque niveau', detail: 'Une personne ou une application intervient là où il le faut.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'En bêta', note: 'Une étape de validation, sur l’offre Enterprise' } },
          ],
        },
        {
          name: 'Pour vos collaborateurs',
          rows: [
            { feature: 'Réponses avec des widgets', detail: 'Graphiques, tableaux, formulaires, cartes, et vos propres widgets.', us: { mark: 'yes' }, them: { mark: 'no', label: 'Texte' } },
            { feature: 'Un espace pour les collègues', detail: 'Où chacun demande, suit et valide.', us: { mark: 'yes', label: 'Le Desk' }, them: { mark: 'no', note: 'Make est utilisé par ceux qui construisent' } },
            { feature: 'Une page pour chaque service', detail: 'Ses équipes, ses chiffres, ce qui attend chacun.', us: { mark: 'yes', label: 'Cockpits' }, them: { mark: 'no' } },
            { feature: 'Votre propre application', detail: 'Une équipe derrière une application que vous concevez.', us: { mark: 'yes', label: 'VibeApps', note: 'Avec le SDK React' }, them: { mark: 'partial', label: 'Webhooks', note: 'Des webhooks et l’API' } },
          ],
        },
        {
          name: 'Construire et contrôler',
          rows: [
            { feature: 'Construit à partir d’une description', detail: 'Vous décrivez, un brouillon est construit pour que vous le vérifiiez.', us: { mark: 'yes', label: 'Winston', note: 'Agents, équipes et workflows' }, them: { mark: 'yes', label: 'Maia', note: 'Scénarios' } },
            { feature: 'Cas d’usage tout prêts', us: { mark: 'yes', label: 'Solutions' }, them: { mark: 'yes', label: 'Modèles' } },
            { feature: 'Une personne valide avant une action', us: { mark: 'yes' }, them: { mark: 'partial', label: 'En bêta' } },
            { feature: 'Chaque étape de chaque exécution gardée', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Coût de chaque agent et de chaque équipe', detail: 'Temps et tokens, alertes et budgets.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Bêta fermée', note: 'MakeOS' } },
          ],
        },
      ],
      checked: 'Make vérifié sur ses propres pages et son centre d’aide en novembre et décembre 2026. Ses fonctions changent souvent : consultez ses pages pour la dernière version.',
      sources,
    },
    proof: {
      h2: 'Partez',
      accent: 'd’une équipe qui marche déjà.',
      sub: 'Chaque Solution apporte un processus entier : ses agents, son équipe, ses étapes et les décisions qu’elle laisse aux personnes.',
      solutions,
    },
    faq: [
      { q: 'Agentivity est-il une alternative à Make ?', a: 'Pour le travail fait par des agents IA, oui : les équipes d’agents, le Desk pour vos collègues, les validations et l’historique de chaque exécution sont intégrés. Pour des automations qui font surtout passer des données entre beaucoup d’applications, Make a plus d’intégrations.' },
      { q: 'Quand rester sur Make ?', a: 'Quand la plupart de votre travail va d’une application à une autre, ou quand votre équipe construit déjà bien dans Make.' },
      { q: 'Peut-on utiliser les deux ?', a: 'Oui. Un scénario Make peut lancer une équipe ou un workflow Agentivity en appelant son webhook. Certaines entreprises gardent Make pour la tuyauterie entre applications et Agentivity pour les agents.' },
      { q: 'Faut-il savoir coder ?', a: 'Non. Vous construisez dans le Studio visuel, ou vous décrivez ce qu’il vous faut et Winston construit une première version. Les développeurs peuvent utiliser l’API.' },
      { q: 'Quels modèles d’IA puis-je utiliser ?', a: 'Claude, GPT, Gemini, Grok, DeepSeek et d’autres, avec votre propre clé ou un compte OpenRouter. Le modèle est facturé par votre fournisseur.' },
      { q: 'Puis-je reprendre mes scénarios Make ?', a: 'Il n’y a pas d’import depuis Make. Vous reconstruisez le travail dans le Studio, ou vous le décrivez à Winston.' },
    ],
    others: others('fr', 'make'),
  },
};
