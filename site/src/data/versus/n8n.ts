import { shots, others, type VersusPair } from './shared';

const sources = [
  { label: 'AI Agent Tool', href: 'https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolaiagent' },
  { label: 'Chat Hub', href: 'https://docs.n8n.io/build/ways-of-building-workflows/chat-hub' },
  { label: 'Human review of tools', href: 'https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools' },
  { label: 'AI Workflow Builder', href: 'https://docs.n8n.io/build/ways-of-building-workflows/ai-workflow-builder' },
  { label: 'n8n Chat', href: 'https://www.npmjs.com/package/@n8n/chat' },
  { label: 'RAG in n8n', href: 'https://docs.n8n.io/advanced-ai/rag-in-n8n/' },
];
const solutions = ['purchase-to-pay', 'hiring', 'complaint-handling'];

const en = shots('en');
const fr = shots('fr');

export const n8n: VersusPair = {
  en: {
    slug: 'n8n',
    tool: 'n8n',
    meta: {
      title: 'Agentivity vs n8n: Teams of AI Agents or Workflows? | Agentivity',
      description: 'n8n builds workflows, with AI agents as steps in them. Agentivity builds teams of AI agents that your colleagues use from one Desk. What each does best, checked on n8n’s own documentation.',
    },
    hero: {
      eyebrow: 'Compare',
      h1: 'Agentivity vs n8n.',
      accent: 'Which one fits your work?',
      sub: 'Both have workflows and AI agents. The biggest difference is where they start from: a workflow you wire step by step, or a team of AI agents that your company uses every day.',
      them: 'a workflow tool. You connect steps between apps, and an AI agent is one of the steps. Its library of app nodes is very large.',
      us: 'built around teams of AI agents that work with your people and your systems, on several levels. Agents answer with real screens, your colleagues use them in the Desk, and a team can become your own application.',
      shot: en.company,
    },
    verdict: {
      stay: [
        'most of your steps move data from one app to another;',
        'AI is one step in a larger chain of steps;',
        'your team already knows n8n and its nodes.',
      ],
      choose: [
        'the work needs several AI agents with different jobs, working as one team;',
        'people outside the build team must ask for work, follow it and approve, without seeing the editor;',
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
          body: 'Agents work in teams, teams inside teams, departments up to a whole company. Each team works in one of five ways: in turn, all at once, passing the case, in one conversation, or led by a manager. Workflows call teams, teams call your systems, and people decide at the level where it matters.',
          them: 'No teams of agents: an agent can call other agents as tools, and workflows call sub-workflows, wired by hand. People come in through forms and approval messages.',
          shot: en.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Agents answer with screens, not only text.',
          body: 'An agent can put a chart, a table, a form or a choice in the conversation, from twenty-two ready-made widgets. Or widgets made for your business: an exercise in 3D, a product sheet with its score, a plan change to approve. The agent fills them in, the person answers in them, and the work goes on.',
          them: 'Agents answer with text in the chat, and the chat window can be embedded in a website. Forms are separate steps of a workflow.',
          shot: en.board,
          phones: en.phones,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Turn a team into your own application.',
          body: 'A VibeApp is an application with a team of AI specialists behind it. The person sets the goal, and the app shows the right screen at the right moment. Build it with the React SDK: the conversation, the widgets and the team at work come ready to use.',
          them: 'An app can start a workflow through a webhook or the API, and get its answer back.',
          shot: en.vibeapp,
        },
        {
          eyebrow: 'KNOWLEDGE AND DATA',
          title: 'Your documents and your tables, built in.',
          body: 'A Knowledge Base reads your documents, from files or a folder, keeps them up to date and lets agents search them by meaning. Data Tables are real tables in your workspace, which agents, workflows and cockpits read and write. Nothing to set up elsewhere.',
          them: 'Search by meaning is assembled from vector store nodes, with a store you choose and run. Data tables keep simple data for workflows.',
          shot: en.knowledge,
        },
        {
          eyebrow: 'THE DESK',
          title: 'One place where your company asks, follows and decides.',
          body: 'What you publish appears in the Desk. Sales, Support or Finance ask in their own words, follow the work as it goes, and find what waits for them in one list. Each department has its own starting page. They use it; they do not see the editor.',
          them: 'Chat Hub lets chat users talk to agents built as workflows, without seeing them.',
          shot: en.desk,
        },
        {
          eyebrow: 'MONITORING',
          title: 'See what each agent did, and what it cost.',
          body: 'Every run is kept step by step, down to each call to the model. You see the time and the tokens of each agent and each team, and you set alerts and budgets.',
          them: 'Every execution is kept, with insights on the workflows and evaluations for AI steps.',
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
            { feature: 'Workflows in a visual editor', detail: 'Steps between your apps, without code.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Triggers', detail: 'A schedule, a webhook, an event in an app.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'App integrations', detail: 'Ready-made connections to other tools.', us: { mark: 'partial', label: 'Growing' }, them: { mark: 'yes', label: 'Much larger' } },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'AI agents', detail: 'Their own instructions, tools and model.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Models from several providers', detail: 'With your own key.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Knowledge bases', detail: 'Your documents, searched by meaning.', us: { mark: 'yes', label: 'Built in' }, them: { mark: 'partial', label: 'To assemble', note: 'From vector store nodes and a store you choose' } },
            { feature: 'Data tables', detail: 'Tables your agents read and write.', us: { mark: 'yes', label: 'Real SQL tables' }, them: { mark: 'yes', label: 'Simple tables' } },
          ],
        },
        {
          name: 'Teams of agents',
          rows: [
            { feature: 'A team as one thing you build', detail: 'Several agents with one goal, set up together.', us: { mark: 'yes' }, them: { mark: 'no', note: 'An agent can call other agents as tools, wired in a workflow' } },
            { feature: 'Five ways to work together', detail: 'In turn, at once, handoff, shared conversation, led by a manager.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Watch the team work', detail: 'Who is working, who hands to whom, live.', us: { mark: 'yes' }, them: { mark: 'no' } },
          ],
        },
        {
          name: 'Multi-level teams',
          rows: [
            { feature: 'Teams inside teams', detail: 'A team can be a member of another team.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Sub-workflows, wired by hand' } },
            { feature: 'Departments and a whole company', detail: 'Levels from the agent up to the company, on one map.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'People and systems at every level', detail: 'A person or an app can take part wherever needed.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Step by step', note: 'A person approves a step or a tool call' } },
          ],
        },
        {
          name: 'For your people',
          rows: [
            { feature: 'Answers with widgets', detail: 'Charts, tables, forms, cards, and widgets of your own.', us: { mark: 'yes' }, them: { mark: 'no', label: 'Text', note: 'Answers in the chat are text' } },
            { feature: 'A workspace for colleagues', detail: 'Where people ask, follow and approve.', us: { mark: 'yes', label: 'The Desk' }, them: { mark: 'partial', label: 'Chat Hub', note: 'To chat with workflow agents' } },
            { feature: 'A page for each department', detail: 'Its teams, its figures, what waits for each person.', us: { mark: 'yes', label: 'Cockpits' }, them: { mark: 'no' } },
            { feature: 'Your own application', detail: 'A team behind an app you design.', us: { mark: 'yes', label: 'VibeApps', note: 'With the React SDK' }, them: { mark: 'partial', label: 'Chat window', note: 'An embeddable chat, webhooks and the API' } },
          ],
        },
        {
          name: 'Build and control',
          rows: [
            { feature: 'Built from a description', detail: 'You describe it, a draft is built for you to check.', us: { mark: 'yes', label: 'Winston', note: 'Agents, teams and workflows' }, them: { mark: 'yes', label: 'AI Workflow Builder', note: 'Workflows' } },
            { feature: 'Ready-made use cases', us: { mark: 'yes', label: 'Solutions' }, them: { mark: 'yes', label: 'Templates' } },
            { feature: 'A person approves before an action', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Every step of every run kept', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Cost of each agent and team', detail: 'Time and tokens, alerts and budgets.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'In part', note: 'Insights and evaluations' } },
          ],
        },
      ],
      checked: 'n8n checked on its own pages and documentation on 26 December 2026. Their features change often: check their pages for the latest.',
      sources,
    },
    proof: {
      h2: 'Start from',
      accent: 'a team that already works.',
      sub: 'Each Solution brings a whole process: its agents, its team, its steps and the decisions it leaves to people.',
      solutions,
    },
    faq: [
      { q: 'Is Agentivity an n8n alternative?', a: 'For work done by AI agents, yes: teams of agents, the Desk for your colleagues, approvals and the record of each run are built in. For automations that mostly move data between many apps, n8n has more integrations.' },
      { q: 'When should I stay with n8n?', a: 'When most of your steps are app to app, or when your team already builds well in n8n.' },
      { q: 'Can I use both?', a: 'Yes. An n8n workflow can start an Agentivity team or workflow by calling its webhook. Some companies keep n8n for the app plumbing and Agentivity for the agents.' },
      { q: 'Do I need to code?', a: 'No. You build in the visual Studio, or describe what you need and Winston builds a first version. Developers can use the API.' },
      { q: 'Which AI models can I use?', a: 'Claude, GPT, Gemini, Grok, DeepSeek and others, with your own key or an OpenRouter account. The model is billed by your provider.' },
      { q: 'Can I bring my n8n workflows?', a: 'There is no import from n8n. You rebuild the work in the Studio, or describe it to Winston.' },
    ],
    others: others('en', 'n8n'),
  },
  fr: {
    slug: 'n8n',
    tool: 'n8n',
    meta: {
      title: 'Agentivity vs n8n : équipes d’agents IA ou workflows ? | Agentivity',
      description: 'n8n construit des workflows, avec des agents IA comme étapes. Agentivity construit des équipes d’agents IA que vos collègues utilisent depuis un seul Desk. Ce que chacun fait le mieux, vérifié dans la documentation de n8n.',
    },
    hero: {
      eyebrow: 'Comparer',
      h1: 'Agentivity vs n8n.',
      accent: 'Lequel va avec votre travail ?',
      sub: 'Les deux ont des workflows et des agents IA. La plus grande différence est leur point de départ : un workflow que vous câblez étape par étape, ou une équipe d’agents IA que votre entreprise utilise tous les jours.',
      them: 'un outil de workflows. Vous reliez des étapes entre des applications, et un agent IA est l’une de ces étapes. Sa bibliothèque d’applications est très grande.',
      us: 'construit autour d’équipes d’agents IA qui travaillent avec vos collaborateurs et vos systèmes, sur plusieurs niveaux. Les agents répondent avec de vrais écrans, vos collègues les utilisent dans le Desk, et une équipe peut devenir votre propre application.',
      shot: fr.company,
    },
    verdict: {
      stay: [
        'la plupart de vos étapes font passer des données d’une application à une autre ;',
        'l’IA est une étape dans une chaîne plus longue ;',
        'votre équipe connaît déjà n8n et ses nœuds.',
      ],
      choose: [
        'le travail demande plusieurs agents IA aux rôles différents, qui travaillent comme une seule équipe ;',
        'des personnes hors de l’équipe qui construit doivent demander du travail, le suivre et valider, sans voir l’éditeur ;',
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
          body: 'Les agents travaillent en équipes, les équipes dans des équipes, des départements jusqu’à l’entreprise entière. Chaque équipe travaille de l’une de cinq façons : à tour de rôle, tous en même temps, en se passant le cas, dans une même conversation, ou menée par un manager. Les workflows appellent les équipes, les équipes appellent vos systèmes, et les personnes décident au niveau où cela compte.',
          them: 'Pas d’équipes d’agents : un agent peut appeler d’autres agents comme outils, et les workflows appellent des sous-workflows, reliés à la main. Les personnes interviennent par des formulaires et des messages de validation.',
          shot: fr.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Les agents répondent avec des écrans, pas seulement du texte.',
          body: 'Un agent peut mettre un graphique, un tableau, un formulaire ou un choix dans la conversation, parmi vingt-deux widgets tout prêts. Ou des widgets faits pour votre métier : un exercice en 3D, une fiche produit avec sa note, un changement de programme à valider. L’agent les remplit, la personne y répond, et le travail continue.',
          them: 'Les agents répondent par du texte dans le chat, et la fenêtre de chat peut être intégrée à un site. Les formulaires sont des étapes à part du workflow.',
          shot: fr.board,
          phones: fr.phones,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Faites d’une équipe votre propre application.',
          body: 'Une VibeApp est une application avec une équipe de spécialistes IA derrière. La personne fixe le but, et l’application montre le bon écran au bon moment. Construisez-la avec le SDK React : la conversation, les widgets et l’équipe au travail sont prêts à l’emploi.',
          them: 'Une application peut lancer un workflow par un webhook ou l’API, et récupérer sa réponse.',
          shot: fr.vibeapp,
        },
        {
          eyebrow: 'CONNAISSANCES ET DONNÉES',
          title: 'Vos documents et vos tables, intégrés.',
          body: 'Une Knowledge Base lit vos documents, depuis des fichiers ou un dossier, les tient à jour et permet aux agents d’y chercher par le sens. Les Data Tables sont de vraies tables dans votre espace, que les agents, les workflows et les cockpits lisent et écrivent. Rien à installer ailleurs.',
          them: 'La recherche par le sens s’assemble avec des nœuds de base vectorielle, sur une base que vous choisissez et faites tourner. Les data tables gardent des données simples pour les workflows.',
          shot: fr.knowledge,
        },
        {
          eyebrow: 'LE DESK',
          title: 'Un seul endroit où votre entreprise demande, suit et décide.',
          body: 'Ce que vous publiez apparaît dans le Desk. Les ventes, le support ou la finance demandent avec leurs mots, suivent le travail en cours, et trouvent ce qui les attend dans une seule liste. Chaque service a sa page de départ. Ils l’utilisent ; ils ne voient pas l’éditeur.',
          them: 'Chat Hub permet aux utilisateurs du chat de parler à des agents construits en workflows, sans les voir.',
          shot: fr.desk,
        },
        {
          eyebrow: 'SUIVI',
          title: 'Voyez ce que chaque agent a fait, et ce qu’il a coûté.',
          body: 'Chaque exécution est gardée étape par étape, jusqu’à chaque appel au modèle. Vous voyez le temps et les tokens de chaque agent et de chaque équipe, et vous posez des alertes et des budgets.',
          them: 'Chaque exécution est gardée, avec des statistiques sur les workflows et des évaluations pour les étapes d’IA.',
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
            { feature: 'Workflows dans un éditeur visuel', detail: 'Des étapes entre vos applications, sans code.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Déclencheurs', detail: 'Un horaire, un webhook, un événement dans une application.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Intégrations d’applications', detail: 'Des connexions toutes prêtes vers d’autres outils.', us: { mark: 'partial', label: 'En croissance' }, them: { mark: 'yes', label: 'Bien plus nombreuses' } },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'Agents IA', detail: 'Leurs propres instructions, outils et modèle.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Modèles de plusieurs fournisseurs', detail: 'Avec votre propre clé.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Bases de connaissances', detail: 'Vos documents, cherchés par le sens.', us: { mark: 'yes', label: 'Intégrées' }, them: { mark: 'partial', label: 'À assembler', note: 'Avec des nœuds de base vectorielle et une base que vous choisissez' } },
            { feature: 'Tables de données', detail: 'Des tables que vos agents lisent et écrivent.', us: { mark: 'yes', label: 'Vraies tables SQL' }, them: { mark: 'yes', label: 'Tables simples' } },
          ],
        },
        {
          name: 'Équipes d’agents',
          rows: [
            { feature: 'Une équipe qui se construit d’un seul tenant', detail: 'Plusieurs agents avec un même but, réglés ensemble.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Un agent peut appeler d’autres agents comme outils, reliés dans un workflow' } },
            { feature: 'Cinq façons de travailler ensemble', detail: 'À tour de rôle, en même temps, en se passant le cas, en conversation, menée par un manager.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Voir l’équipe travailler', detail: 'Qui travaille, qui passe la main à qui, en direct.', us: { mark: 'yes' }, them: { mark: 'no' } },
          ],
        },
        {
          name: 'Équipes sur plusieurs niveaux',
          rows: [
            { feature: 'Des équipes dans des équipes', detail: 'Une équipe peut être membre d’une autre équipe.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Des sous-workflows, reliés à la main' } },
            { feature: 'Départements et entreprise entière', detail: 'Des niveaux de l’agent jusqu’à l’entreprise, sur une seule carte.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Personnes et systèmes à chaque niveau', detail: 'Une personne ou une application intervient là où il le faut.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Étape par étape', note: 'Une personne valide une étape ou l’appel d’un outil' } },
          ],
        },
        {
          name: 'Pour vos collaborateurs',
          rows: [
            { feature: 'Réponses avec des widgets', detail: 'Graphiques, tableaux, formulaires, cartes, et vos propres widgets.', us: { mark: 'yes' }, them: { mark: 'no', label: 'Texte', note: 'Les réponses du chat sont du texte' } },
            { feature: 'Un espace pour les collègues', detail: 'Où chacun demande, suit et valide.', us: { mark: 'yes', label: 'Le Desk' }, them: { mark: 'partial', label: 'Chat Hub', note: 'Pour discuter avec les agents des workflows' } },
            { feature: 'Une page pour chaque service', detail: 'Ses équipes, ses chiffres, ce qui attend chacun.', us: { mark: 'yes', label: 'Cockpits' }, them: { mark: 'no' } },
            { feature: 'Votre propre application', detail: 'Une équipe derrière une application que vous concevez.', us: { mark: 'yes', label: 'VibeApps', note: 'Avec le SDK React' }, them: { mark: 'partial', label: 'Fenêtre de chat', note: 'Un chat intégrable, des webhooks et l’API' } },
          ],
        },
        {
          name: 'Construire et contrôler',
          rows: [
            { feature: 'Construit à partir d’une description', detail: 'Vous décrivez, un brouillon est construit pour que vous le vérifiiez.', us: { mark: 'yes', label: 'Winston', note: 'Agents, équipes et workflows' }, them: { mark: 'yes', label: 'AI Workflow Builder', note: 'Workflows' } },
            { feature: 'Cas d’usage tout prêts', us: { mark: 'yes', label: 'Solutions' }, them: { mark: 'yes', label: 'Modèles' } },
            { feature: 'Une personne valide avant une action', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Chaque étape de chaque exécution gardée', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Coût de chaque agent et de chaque équipe', detail: 'Temps et tokens, alertes et budgets.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'En partie', note: 'Statistiques et évaluations' } },
          ],
        },
      ],
      checked: 'n8n vérifié sur ses propres pages et sa documentation le 26 décembre 2026. Ses fonctions changent souvent : consultez ses pages pour la dernière version.',
      sources,
    },
    proof: {
      h2: 'Partez',
      accent: 'd’une équipe qui marche déjà.',
      sub: 'Chaque Solution apporte un processus entier : ses agents, son équipe, ses étapes et les décisions qu’elle laisse aux personnes.',
      solutions,
    },
    faq: [
      { q: 'Agentivity est-il une alternative à n8n ?', a: 'Pour le travail fait par des agents IA, oui : les équipes d’agents, le Desk pour vos collègues, les validations et l’historique de chaque exécution sont intégrés. Pour des automations qui font surtout passer des données entre beaucoup d’applications, n8n a plus d’intégrations.' },
      { q: 'Quand rester sur n8n ?', a: 'Quand la plupart de vos étapes vont d’une application à une autre, ou quand votre équipe construit déjà bien dans n8n.' },
      { q: 'Peut-on utiliser les deux ?', a: 'Oui. Un workflow n8n peut lancer une équipe ou un workflow Agentivity en appelant son webhook. Certaines entreprises gardent n8n pour la tuyauterie entre applications et Agentivity pour les agents.' },
      { q: 'Faut-il savoir coder ?', a: 'Non. Vous construisez dans le Studio visuel, ou vous décrivez ce qu’il vous faut et Winston construit une première version. Les développeurs peuvent utiliser l’API.' },
      { q: 'Quels modèles d’IA puis-je utiliser ?', a: 'Claude, GPT, Gemini, Grok, DeepSeek et d’autres, avec votre propre clé ou un compte OpenRouter. Le modèle est facturé par votre fournisseur.' },
      { q: 'Puis-je reprendre mes workflows n8n ?', a: 'Il n’y a pas d’import depuis n8n. Vous reconstruisez le travail dans le Studio, ou vous le décrivez à Winston.' },
    ],
    others: others('fr', 'n8n'),
  },
};
