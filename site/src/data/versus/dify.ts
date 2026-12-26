import { shots, others, type VersusPair } from './shared';

const sources = [
  { label: 'Human Input node', href: 'https://docs.dify.ai/en/use-dify/nodes/human-input' },
  { label: 'Embedding in websites', href: 'https://docs.dify.ai/en/use-dify/publish/webapp/embedding-in-websites' },
  { label: 'Workflow Studio', href: 'https://dify.ai/workflows' },
  { label: 'Human Input, on its blog', href: 'https://dify.ai/blog/the-human-input-node-bringing-human-judgment-into-automated-workflows' },
];
const solutions = ['purchase-to-pay', 'hiring', 'complaint-handling'];

const en = shots('en');
const fr = shots('fr');

export const dify: VersusPair = {
  en: {
    slug: 'dify',
    tool: 'Dify',
    meta: {
      title: 'Agentivity vs Dify: Teams of AI Agents or AI Apps? | Agentivity',
      description: 'Dify builds AI apps and workflows you publish as a web app, an embed or an API. Agentivity builds teams of AI agents that your colleagues use from one Desk. What each does best, checked on Dify’s own documentation.',
    },
    hero: {
      eyebrow: 'Compare',
      h1: 'Agentivity vs Dify.',
      accent: 'Which one fits your work?',
      sub: 'Both have AI agents, workflows and knowledge bases. The biggest difference is where they start from: an AI app you publish for others, or a team of AI agents that your company uses every day.',
      them: 'a platform to build AI apps. An agent or a workflow becomes an app you share as a web app, an embed or an API. Its knowledge pipeline reads many kinds of documents.',
      us: 'built around teams of AI agents that work with your people and your systems, on several levels. Agents answer with real screens, your colleagues use them in the Desk, and a team can become your own application.',
      shot: en.company,
    },
    verdict: {
      stay: [
        'you want to publish an AI app in a few clicks: a web app, a chat bubble on your site, an API;',
        'your knowledge bases must read many kinds of documents, such as PDFs, slides and online drives;',
        'one agent per app, or agents as steps in a workflow, is enough.',
      ],
      choose: [
        'the work needs several AI agents with different jobs, working as one team;',
        'colleagues must ask for work, follow it and approve in one place, without seeing the editor;',
        'you want agents to answer with real screens made for your process;',
        'you want real tables in your workspace, read and written by agents, workflows and cockpits.',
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
          them: 'An agent is an app of its own, or a step in a workflow, and steps can be nested. There are no teams of agents on levels.',
          shot: en.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Agents answer with screens, not only text.',
          body: 'An agent can put a chart, a table, a form or a choice in the conversation, from twenty-two ready-made widgets. Or widgets made for your business: an exercise in 3D, a product sheet with its score, a plan change to approve. The agent fills them in, the person answers in them, and the work goes on.',
          them: 'The chat answers with text, and a Human Input step shows a form that a person fills in.',
          shot: en.board,
          phones: en.phones,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Turn a team into your own application.',
          body: 'A VibeApp is an application with a team of AI specialists behind it. The person sets the goal, and the app shows the right screen at the right moment. Build it with the React SDK: the conversation, the widgets and the team at work come ready to use.',
          them: 'Publishing is Dify’s strength: each app becomes a web app, an embed and an API in a few clicks. Its screens are the chat’s, or those of your own code.',
          shot: en.vibeapp,
        },
        {
          eyebrow: 'DATA',
          title: 'Your tables, built in, next to your documents.',
          body: 'Data Tables are real tables in your workspace, which agents, workflows and cockpits read and write. A Knowledge Base reads your documents, keeps them up to date and lets agents search them by meaning.',
          them: 'Its knowledge pipeline reads more kinds of documents than ours, PDFs, slides and online drives included. We found no tables of its own in its documentation.',
          shot: en.knowledge,
        },
        {
          eyebrow: 'THE DESK',
          title: 'One place where your company asks, follows and decides.',
          body: 'What you publish appears in the Desk. Sales, Support or Finance ask in their own words, follow the work as it goes, and find what waits for them in one list. Each department has its own starting page. They use it; they do not see the editor.',
          them: 'Each app is published on its own, as a web app. A person answers a Human Input step from the web app, by e-mail or in a chat tool.',
          shot: en.desk,
        },
        {
          eyebrow: 'MONITORING',
          title: 'See what each agent did, and what it cost.',
          body: 'Every run is kept step by step, down to each call to the model. You see the time and the tokens of each agent and each team, and you set alerts and budgets.',
          them: 'Each app keeps its logs and its usage.',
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
            { feature: 'Integrations', detail: 'Ready-made connections to other tools.', us: { mark: 'partial', label: 'Growing' }, them: { mark: 'yes', label: 'Marketplace', note: 'Models, tools, data sources' } },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'AI agents', detail: 'Their own instructions, tools and model.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Models from several providers', detail: 'With your own key.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Knowledge bases', detail: 'Your documents, searched by meaning.', us: { mark: 'yes', label: 'Built in', note: 'Files, pages, feeds, APIs, databases, kept up to date' }, them: { mark: 'yes', label: 'Knowledge pipeline', note: 'More kinds of documents, PDFs and slides included' } },
            { feature: 'Data tables', detail: 'Tables your agents read and write.', us: { mark: 'yes', label: 'Real SQL tables' }, them: { mark: 'no', note: 'None found in its documentation' } },
          ],
        },
        {
          name: 'Teams of agents',
          rows: [
            { feature: 'A team as one thing you build', detail: 'Several agents with one goal, set up together.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Agents are steps in a workflow' } },
            { feature: 'Five ways to work together', detail: 'In turn, at once, handoff, shared conversation, led by a manager.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Watch the team work', detail: 'Who is working, who hands to whom, live.', us: { mark: 'yes' }, them: { mark: 'no' } },
          ],
        },
        {
          name: 'Multi-level teams',
          rows: [
            { feature: 'Teams inside teams', detail: 'A team can be a member of another team.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Nested steps of a workflow' } },
            { feature: 'Departments and a whole company', detail: 'Levels from the agent up to the company, on one map.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'People and systems at every level', detail: 'A person or an app can take part wherever needed.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Step by step', note: 'A Human Input step waits for a person' } },
          ],
        },
        {
          name: 'For your people',
          rows: [
            { feature: 'Answers with widgets', detail: 'Charts, tables, forms, cards, and widgets of your own.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Forms', note: 'The form of a Human Input step; answers are text' } },
            { feature: 'A workspace for colleagues', detail: 'Where people ask, follow and approve.', us: { mark: 'yes', label: 'The Desk' }, them: { mark: 'partial', label: 'Web apps', note: 'One web app for each published app' } },
            { feature: 'A page for each department', detail: 'Its teams, its figures, what waits for each person.', us: { mark: 'yes', label: 'Cockpits' }, them: { mark: 'no' } },
            { feature: 'Your own application', detail: 'An app you share or design.', us: { mark: 'yes', label: 'VibeApps', note: 'A team behind your app, with the React SDK' }, them: { mark: 'yes', label: 'Web app, embed, API', note: 'Its strength: published in a few clicks' } },
          ],
        },
        {
          name: 'Build and control',
          rows: [
            { feature: 'Built from a description', detail: 'You describe it, a draft is built for you to check.', us: { mark: 'yes', label: 'Winston', note: 'Agents, teams and workflows' }, them: { mark: 'partial', label: 'In beta', note: 'An agent built by chatting' } },
            { feature: 'Ready-made use cases', us: { mark: 'yes', label: 'Solutions' }, them: { mark: 'yes', label: 'Templates' } },
            { feature: 'A person approves before an action', us: { mark: 'yes' }, them: { mark: 'yes', label: 'Human Input' } },
            { feature: 'Every step of every run kept', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Cost of each agent and team', detail: 'Time and tokens, alerts and budgets.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'By app', note: 'Logs and usage of each app' } },
          ],
        },
      ],
      checked: 'Dify checked on its own pages and documentation in November and December 2026. Its features change often: check its pages for the latest.',
      sources,
    },
    proof: {
      h2: 'Start from',
      accent: 'a team that already works.',
      sub: 'Each Solution brings a whole process: its agents, its team, its steps and the decisions it leaves to people.',
      solutions,
    },
    faq: [
      { q: 'Is Agentivity a Dify alternative?', a: 'For work that needs a team of agents, yes: teams, the Desk for your colleagues, approvals and the record of each run are built in. To publish an AI app in a few clicks, or to search many kinds of documents, Dify has more.' },
      { q: 'When should I stay with Dify?', a: 'When your goal is an AI app shared by a link or put on your site, or when your documents are mostly PDFs, slides and online drives.' },
      { q: 'Does Agentivity have a knowledge base for RAG?', a: 'Yes. A Knowledge Base reads texts, web pages, a sitemap, a feed, an API or a database, and stays up to date. Your agents search it by meaning.' },
      { q: 'Can my customers use what I build?', a: 'Yes, through a VibeApp: a ready-made portal under your brand, or an application of your own built with our React SDK. A developer sets it up; building and changing the team needs no developer.' },
      { q: 'Which AI models can I use?', a: 'Claude, GPT, Gemini, Grok, DeepSeek and others, with your own key or an OpenRouter account. The model is billed by your provider.' },
      { q: 'Can I bring my Dify apps?', a: 'There is no import from Dify. You rebuild the app in the Studio, or describe it to Winston.' },
    ],
    others: others('en', 'dify'),
  },
  fr: {
    slug: 'dify',
    tool: 'Dify',
    meta: {
      title: 'Agentivity vs Dify : équipes d’agents IA ou applications IA ? | Agentivity',
      description: 'Dify construit des applications IA et des workflows que vous publiez en application web, en intégration ou en API. Agentivity construit des équipes d’agents IA que vos collègues utilisent depuis un seul Desk. Ce que chacun fait le mieux, vérifié dans la documentation de Dify.',
    },
    hero: {
      eyebrow: 'Comparer',
      h1: 'Agentivity vs Dify.',
      accent: 'Lequel va avec votre travail ?',
      sub: 'Les deux ont des agents IA, des workflows et des bases de connaissances. La plus grande différence est leur point de départ : une application IA que vous publiez pour d’autres, ou une équipe d’agents IA que votre entreprise utilise tous les jours.',
      them: 'une plateforme pour construire des applications IA. Un agent ou un workflow devient une application que vous partagez en application web, en intégration ou en API. Sa chaîne de connaissances lit beaucoup de types de documents.',
      us: 'construit autour d’équipes d’agents IA qui travaillent avec vos collaborateurs et vos systèmes, sur plusieurs niveaux. Les agents répondent avec de vrais écrans, vos collègues les utilisent dans le Desk, et une équipe peut devenir votre propre application.',
      shot: fr.company,
    },
    verdict: {
      stay: [
        'vous voulez publier une application IA en quelques clics : une application web, une bulle de chat sur votre site, une API ;',
        'vos bases de connaissances doivent lire beaucoup de types de documents, comme des PDF, des présentations et des disques en ligne ;',
        'un agent par application, ou des agents comme étapes d’un workflow, vous suffit.',
      ],
      choose: [
        'le travail demande plusieurs agents IA aux rôles différents, qui travaillent comme une seule équipe ;',
        'vos collègues doivent demander du travail, le suivre et valider à un seul endroit, sans voir l’éditeur ;',
        'vous voulez que les agents répondent avec de vrais écrans faits pour votre processus ;',
        'vous voulez de vraies tables dans votre espace, lues et écrites par les agents, les workflows et les cockpits.',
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
          them: 'Un agent est une application à lui seul, ou une étape d’un workflow, et les étapes peuvent s’imbriquer. Il n’y a pas d’équipes d’agents sur plusieurs niveaux.',
          shot: fr.department,
        },
        {
          eyebrow: 'WIDGETS',
          title: 'Les agents répondent avec des écrans, pas seulement du texte.',
          body: 'Un agent peut mettre un graphique, un tableau, un formulaire ou un choix dans la conversation, parmi vingt-deux widgets tout prêts. Ou des widgets faits pour votre métier : un exercice en 3D, une fiche produit avec sa note, un changement de programme à valider. L’agent les remplit, la personne y répond, et le travail continue.',
          them: 'Le chat répond par du texte, et une étape Human Input montre un formulaire qu’une personne remplit.',
          shot: fr.board,
          phones: fr.phones,
        },
        {
          eyebrow: 'VIBEAPPS',
          title: 'Faites d’une équipe votre propre application.',
          body: 'Une VibeApp est une application avec une équipe de spécialistes IA derrière. La personne fixe le but, et l’application montre le bon écran au bon moment. Construisez-la avec le SDK React : la conversation, les widgets et l’équipe au travail sont prêts à l’emploi.',
          them: 'La publication est le point fort de Dify : chaque application devient une application web, une intégration et une API en quelques clics. Ses écrans sont ceux du chat, ou ceux de votre propre code.',
          shot: fr.vibeapp,
        },
        {
          eyebrow: 'DONNÉES',
          title: 'Vos tables, intégrées, à côté de vos documents.',
          body: 'Les Data Tables sont de vraies tables dans votre espace, que les agents, les workflows et les cockpits lisent et écrivent. Une Knowledge Base lit vos documents, les tient à jour et permet aux agents d’y chercher par le sens.',
          them: 'Sa chaîne de connaissances lit plus de types de documents que la nôtre, PDF, présentations et disques en ligne compris. Nous n’avons pas trouvé de tables à lui dans sa documentation.',
          shot: fr.knowledge,
        },
        {
          eyebrow: 'LE DESK',
          title: 'Un seul endroit où votre entreprise demande, suit et décide.',
          body: 'Ce que vous publiez apparaît dans le Desk. Les ventes, le support ou la finance demandent avec leurs mots, suivent le travail en cours, et trouvent ce qui les attend dans une seule liste. Chaque service a sa page de départ. Ils l’utilisent ; ils ne voient pas l’éditeur.',
          them: 'Chaque application est publiée à part, en application web. Une personne répond à une étape Human Input depuis l’application web, par e-mail ou dans un outil de messagerie.',
          shot: fr.desk,
        },
        {
          eyebrow: 'SUIVI',
          title: 'Voyez ce que chaque agent a fait, et ce qu’il a coûté.',
          body: 'Chaque exécution est gardée étape par étape, jusqu’à chaque appel au modèle. Vous voyez le temps et les tokens de chaque agent et de chaque équipe, et vous posez des alertes et des budgets.',
          them: 'Chaque application garde ses journaux et sa consommation.',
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
            { feature: 'Intégrations', detail: 'Des connexions toutes prêtes vers d’autres outils.', us: { mark: 'partial', label: 'En croissance' }, them: { mark: 'yes', label: 'Marketplace', note: 'Modèles, outils, sources de données' } },
          ],
        },
        {
          name: 'Agents',
          rows: [
            { feature: 'Agents IA', detail: 'Leurs propres instructions, outils et modèle.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Modèles de plusieurs fournisseurs', detail: 'Avec votre propre clé.', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Bases de connaissances', detail: 'Vos documents, cherchés par le sens.', us: { mark: 'yes', label: 'Intégrées', note: 'Fichiers, pages, flux, API, bases de données, tenus à jour' }, them: { mark: 'yes', label: 'Chaîne de connaissances', note: 'Plus de types de documents, PDF et présentations compris' } },
            { feature: 'Tables de données', detail: 'Des tables que vos agents lisent et écrivent.', us: { mark: 'yes', label: 'Vraies tables SQL' }, them: { mark: 'no', note: 'Aucune trouvée dans sa documentation' } },
          ],
        },
        {
          name: 'Équipes d’agents',
          rows: [
            { feature: 'Une équipe qui se construit d’un seul tenant', detail: 'Plusieurs agents avec un même but, réglés ensemble.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Les agents sont des étapes d’un workflow' } },
            { feature: 'Cinq façons de travailler ensemble', detail: 'À tour de rôle, en même temps, en se passant le cas, en conversation, menée par un manager.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Voir l’équipe travailler', detail: 'Qui travaille, qui passe la main à qui, en direct.', us: { mark: 'yes' }, them: { mark: 'no' } },
          ],
        },
        {
          name: 'Équipes sur plusieurs niveaux',
          rows: [
            { feature: 'Des équipes dans des équipes', detail: 'Une équipe peut être membre d’une autre équipe.', us: { mark: 'yes' }, them: { mark: 'no', note: 'Des étapes imbriquées d’un workflow' } },
            { feature: 'Départements et entreprise entière', detail: 'Des niveaux de l’agent jusqu’à l’entreprise, sur une seule carte.', us: { mark: 'yes' }, them: { mark: 'no' } },
            { feature: 'Personnes et systèmes à chaque niveau', detail: 'Une personne ou une application intervient là où il le faut.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Étape par étape', note: 'Une étape Human Input attend une personne' } },
          ],
        },
        {
          name: 'Pour vos collaborateurs',
          rows: [
            { feature: 'Réponses avec des widgets', detail: 'Graphiques, tableaux, formulaires, cartes, et vos propres widgets.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Formulaires', note: 'Le formulaire d’une étape Human Input ; les réponses sont du texte' } },
            { feature: 'Un espace pour les collègues', detail: 'Où chacun demande, suit et valide.', us: { mark: 'yes', label: 'Le Desk' }, them: { mark: 'partial', label: 'Applications web', note: 'Une application web par application publiée' } },
            { feature: 'Une page pour chaque service', detail: 'Ses équipes, ses chiffres, ce qui attend chacun.', us: { mark: 'yes', label: 'Cockpits' }, them: { mark: 'no' } },
            { feature: 'Votre propre application', detail: 'Une application que vous partagez ou concevez.', us: { mark: 'yes', label: 'VibeApps', note: 'Une équipe derrière votre application, avec le SDK React' }, them: { mark: 'yes', label: 'Web, intégration, API', note: 'Son point fort : publiée en quelques clics' } },
          ],
        },
        {
          name: 'Construire et contrôler',
          rows: [
            { feature: 'Construit à partir d’une description', detail: 'Vous décrivez, un brouillon est construit pour que vous le vérifiiez.', us: { mark: 'yes', label: 'Winston', note: 'Agents, équipes et workflows' }, them: { mark: 'partial', label: 'En bêta', note: 'Un agent construit en discutant' } },
            { feature: 'Cas d’usage tout prêts', us: { mark: 'yes', label: 'Solutions' }, them: { mark: 'yes', label: 'Modèles' } },
            { feature: 'Une personne valide avant une action', us: { mark: 'yes' }, them: { mark: 'yes', label: 'Human Input' } },
            { feature: 'Chaque étape de chaque exécution gardée', us: { mark: 'yes' }, them: { mark: 'yes' } },
            { feature: 'Coût de chaque agent et de chaque équipe', detail: 'Temps et tokens, alertes et budgets.', us: { mark: 'yes' }, them: { mark: 'partial', label: 'Par application', note: 'Journaux et consommation de chaque application' } },
          ],
        },
      ],
      checked: 'Dify vérifié sur ses propres pages et sa documentation en novembre et décembre 2026. Ses fonctions changent souvent : consultez ses pages pour la dernière version.',
      sources,
    },
    proof: {
      h2: 'Partez',
      accent: 'd’une équipe qui marche déjà.',
      sub: 'Chaque Solution apporte un processus entier : ses agents, son équipe, ses étapes et les décisions qu’elle laisse aux personnes.',
      solutions,
    },
    faq: [
      { q: 'Agentivity est-il une alternative à Dify ?', a: 'Pour un travail qui demande une équipe d’agents, oui : les équipes, le Desk pour vos collègues, les validations et l’historique de chaque exécution sont intégrés. Pour publier une application IA en quelques clics, ou chercher dans beaucoup de types de documents, Dify en fait plus.' },
      { q: 'Quand rester sur Dify ?', a: 'Quand votre but est une application IA partagée par un lien ou posée sur votre site, ou quand vos documents sont surtout des PDF, des présentations et des disques en ligne.' },
      { q: 'Agentivity a-t-il une base de connaissances pour le RAG ?', a: 'Oui. Une Knowledge Base lit des textes, des pages web, un sitemap, un flux, une API ou une base de données, et reste à jour. Vos agents y cherchent par le sens.' },
      { q: 'Mes clients peuvent-ils utiliser ce que je construis ?', a: 'Oui, par une VibeApp : un portail tout prêt à vos couleurs, ou votre propre application construite avec notre SDK React. Un développeur la met en place ; construire et modifier l’équipe ne demande pas de développeur.' },
      { q: 'Quels modèles d’IA puis-je utiliser ?', a: 'Claude, GPT, Gemini, Grok, DeepSeek et d’autres, avec votre propre clé ou un compte OpenRouter. Le modèle est facturé par votre fournisseur.' },
      { q: 'Puis-je reprendre mes applications Dify ?', a: 'Il n’y a pas d’import depuis Dify. Vous reconstruisez l’application dans le Studio, ou vous la décrivez à Winston.' },
    ],
    others: others('fr', 'dify'),
  },
};
