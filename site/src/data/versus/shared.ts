// The comparison pages share one template (src/components/VersusPage.astro) and these types and captures.
export type Mark = 'yes' | 'partial' | 'no';

export type VersusCell = { mark: Mark; label?: string; note?: string };

export type Shot = { src: string; width: number; height: number; alt: string };

export type VersusPage = {
  slug: string;
  tool: string;
  /** One column per tool when the page compares several (ChatGPT, Claude, Gemini); else one column named tool. */
  columns?: string[];
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; accent: string; sub: string; them: string; us: string; shot: Shot };
  verdict: { stay: string[]; choose: string[] };
  differences: { h2: string; accent: string; items: { eyebrow: string; title: string; body: string; them: string; shot: Shot; phone?: Shot; phones?: Shot[] }[] };
  table: { h2: string; accent: string; groups: { name: string; rows: { feature: string; detail?: string; us: VersusCell; them: VersusCell | VersusCell[] }[] }[]; checked: string; sources: { label: string; href: string }[] };
  proof: { h2: string; accent: string; sub: string; solutions: string[] };
  faq: { q: string; a: string }[];
  others: { label: string; href: string }[];
};

export type VersusPair = { en: VersusPage; fr: VersusPage };

type Lang = 'en' | 'fr';
const pick = (lang: Lang, en: string, fr: string) => (lang === 'fr' ? fr : en);

// The real product, the same captures on every page; only the words change with the language.
export const shots = (l: Lang) => ({
  company: { src: '/media/home/northmoor-observation.webp', width: 1400, height: 900, alt: pick(l, 'A whole company of agents in the Studio: each department in its colour, with its teams and their agents around the head of the company.', 'Une entreprise entière d’agents dans le Studio : chaque département dans sa couleur, avec ses équipes et leurs agents autour de la direction.') },
  department: { src: '/media/home/northmoor-customer-care.webp', width: 1800, height: 1125, alt: pick(l, 'One department of a company of agents in the Studio: its teams, their agents and the systems they work in, linked to the rest of the company.', 'Un département d’une entreprise d’agents dans le Studio : ses équipes, leurs agents et les systèmes où ils travaillent, reliés au reste de l’entreprise.') },
  board: { src: '/media/apps/the-cube/boards/trend.webp', width: 950, height: 650, alt: pick(l, 'The Cube: the data team answers with a board of figures and a waterfall chart of revenue, month by month.', 'The Cube : l’équipe data répond avec un tableau de chiffres et un graphique en cascade du chiffre d’affaires, mois par mois.') },
  phones: [
    { src: '/media/apps/momentum/exercise-3d.webp', width: 780, height: 1688, alt: pick(l, 'Momentum: a custom widget shows the exercise in 3D, with its sets, repetitions and rest.', 'Momentum : un widget sur mesure montre l’exercice en 3D, avec ses séries, ses répétitions et le repos.') },
    { src: '/media/apps/shopping-lab/screens/product.webp', width: 750, height: 1624, alt: pick(l, 'Shopping Lab: a custom product sheet, with the photo, the price, the score and why it got it.', 'Shopping Lab : une fiche produit sur mesure, avec la photo, le prix, la note et ce qui la justifie.') },
    { src: '/media/apps/momentum/change-card.webp', width: 780, height: 1688, alt: pick(l, 'Momentum: the coach proposes a change to the plan in a card, with Approve and Not this.', 'Momentum : le coach propose un changement de programme dans une carte, avec Approve et Not this.') },
  ],
  vibeapp: { src: '/media/home/apps-momentum.jpg', width: 1920, height: 1200, alt: pick(l, 'Momentum, a coaching VibeApp on a phone: the head coach of the team finds the exercise and shows it as a card, with its 3D model.', 'Momentum, une VibeApp de coaching sur téléphone : le coach principal de l’équipe trouve l’exercice et le montre dans une carte, avec son modèle 3D.') },
  knowledge: { src: '/media/product/kb-search-dialog.jpg', width: 926, height: 708, alt: pick(l, 'A Knowledge Base named Payment terms: four documents synchronised, and a test question whose answers come from the right passages, with their scores.', 'Une Knowledge Base nommée Payment terms : quatre documents synchronisés, et une question de test dont les réponses viennent des bons passages, avec leurs scores.') },
  desk: { src: '/media/desk/cockpit-marketing.webp', width: 2000, height: 1100, alt: pick(l, 'The Marketing cockpit in the Desk: its three agents, what to make today, what goes out with the reach week by week, the questions waiting for the person, and the brand kit at hand.', 'Le cockpit Marketing dans le Desk : ses trois agents, ce qu’il faut faire aujourd’hui, ce qui sort avec la portée semaine par semaine, les questions qui attendent la personne, et le kit de marque à portée de main.') },
  trace: { src: '/media/monitoring/mo-trace.webp', width: 1600, height: 1000, alt: pick(l, 'The trace of one run: each agent of the team on a time line, with the duration of each call.', 'La trace d’une exécution : chaque agent de l’équipe sur une ligne de temps, avec la durée de chaque appel.') },
});

// The links to the other comparisons, in each language.
const all = (l: Lang) => [
  { slug: 'n8n', label: 'Agentivity vs n8n' },
  { slug: 'make', label: 'Agentivity vs Make' },
  { slug: 'dify', label: 'Agentivity vs Dify' },
  { slug: 'chatgpt', label: pick(l, 'Agentivity vs ChatGPT, Claude & Gemini', 'Agentivity vs ChatGPT, Claude et Gemini') },
];
// The tools that also have a page of alternatives (in English), linked after the other comparisons.
const alternatives: Record<string, string> = { n8n: 'n8n', make: 'Make', dify: 'Dify' };
export const others = (l: Lang, self: string) => [
  ...all(l).filter((o) => o.slug !== self).map((o) => ({ label: o.label, href: `${l === 'fr' ? '/fr' : ''}/compare/agentivity-vs-${o.slug}/` })),
  ...(alternatives[self] ? [{ label: pick(l, `All ${alternatives[self]} alternatives`, `Toutes les alternatives à ${alternatives[self]}`), href: `/alternatives/${self}/` }] : []),
];
