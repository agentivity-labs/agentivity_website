import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { BLOG_TAGS } from './lib/blog';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title:       z.string(),
    // The <title> of the page when it should be shorter than the H1 (the title above); without it, the H1 is the <title>.
    seoTitle:    z.string().optional(),
    seoDescription: z.string().optional(),
    description: z.string(),
    pubDate:     z.coerce.date(),
    // Set when an article is rewritten: shown next to the date and given to search engines as dateModified.
    updated:     z.coerce.date().optional(),
    author:      z.string().default('Agentivity Team'),
    tags:        z.array(z.enum(BLOG_TAGS)).default([]),
    // The small image of the article in the blog index, 800 x 500; also its preview when shared, without an image of its own.
    thumb:       z.string().optional(),
    // The id of its Template on Synergi, when there is one: the article then links to it.
    template:    z.string().optional(),
    image:       z.string().optional(),
    imageAlt:    z.string().optional(),
    lang:        z.enum(['en', 'fr']).default('en'),
    draft:       z.boolean().default(false),
    faq:         z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    // The video the article goes with: given to search engines as a VideoObject with its chapters (key moments), once its
    // YouTube address is known. Without `url`, nothing is given.
    video: z.object({
      url: z.string().url().optional(),
      name: z.string(),
      // ISO 8601, e.g. PT8M.
      duration: z.string(),
      uploadDate: z.coerce.date().optional(),
      chapters: z.array(z.object({ at: z.number(), name: z.string() })).default([]),
    }).optional(),
  }),
});

// The documentation: generated from the agentivity_docs project (see agentivity_docs/tools/docs.mjs), never edited here.
const docs = defineCollection({ loader: docsLoader(), schema: docsSchema() });

// Landing pages: one file per page and per language, src/content/landings/<lang>/<slug>.yaml, served at /lp/<slug>
// (and /fr/lp/<slug> once a French route exists). A page is a list of sections, drawn by LandingPage.astro.
// New one: node tools/landing.mjs new <slug>. Check them all: node tools/landing.mjs check.
const action = z.object({ label: z.string(), href: z.string(), github: z.boolean().default(false) });
const clip = z.object({
  title: z.string(),
  body: z.string(),
  video: z.string(),
  poster: z.string(),
  alt: z.string(),
  width: z.number().default(1280),
  height: z.number().default(640),
});
// A view of the product: an image, or a loop (video) with the image as its poster.
const shot = z.object({ src: z.string(), video: z.string().optional(), alt: z.string(), width: z.number().int(), height: z.number().int() });
const section = z.discriminatedUnion('type', [
  z.object({ type: z.literal('banner'), text: z.string(), detail: z.string().optional() }),
  z.object({
    type: z.literal('hero'),
    eyebrow: z.string().optional(),
    title: z.string(),
    accent: z.string().optional(),
    sub: z.string(),
    // The sign-up form right in the hero: the main action of most landing pages, seen without scrolling.
    form: z.object({ submit: z.string(), fine: z.string().optional() }).optional(),
    primary: action.optional(),
    secondary: action.optional(),
    note: z.string().optional(),
    film: z.object({ video: z.string(), poster: z.string(), alt: z.string() }).optional(),
  }),
  // A block of the home page, drawn from the translation files: the fixed wording stays in one place.
  z.object({ type: z.literal('home'), block: z.enum(['values', 'ladder']) }),
  z.object({
    type: z.literal('offer'),
    id: z.string().default('offer'),
    eyebrow: z.string().optional(),
    title: z.string(),
    accent: z.string().optional(),
    items: z.array(z.object({ title: z.string(), body: z.string(), action: action.optional() })).min(1),
    fine: z.string().optional(),
  }),
  z.object({
    type: z.literal('clips'),
    eyebrow: z.string().optional(),
    title: z.string(),
    accent: z.string().optional(),
    sub: z.string().optional(),
    note: z.string().optional(),
    items: z.array(clip).min(1),
  }),
  z.object({
    type: z.literal('steps'),
    eyebrow: z.string().optional(),
    title: z.string(),
    accent: z.string().optional(),
    items: z.array(z.object({ title: z.string(), body: z.string(), command: z.string().optional() })).min(1),
    link: action.optional(),
  }),
  // The sections of a sales page, in the look of the home page, drawn by LandingSales.astro. A title can end with an
  // accent, set in italics on its own line. Every visual is a real view of the product: a capture, or a loop with its poster.
  z.object({ type: z.literal('sales-hero'), title: z.string(), accent: z.string().optional(), sub: z.string(), cta: z.string(),
    note: z.string().optional(), shot,
    // A loop of its own for phones (portrait), shown instead of the shot below 600 px wide; same alt as the shot.
    mobile: z.object({ src: z.string(), video: z.string(), width: z.number().int(), height: z.number().int() }).optional(),
    // The presenter beside the capture: a cut-out (transparent background), standing at its lower-left, presenting it.
    presenter: shot.omit({ video: true }).optional() }),
  // A big title on a dark band, then short lines that arrive one after another. No image.
  z.object({ type: z.literal('sales-statement'), title: z.string(), accent: z.string().optional(), lines: z.array(z.string()).min(1) }),
  // A title over one large view, opened by a mask as the section arrives.
  z.object({ type: z.literal('sales-band'), eyebrow: z.string().optional(), title: z.string(), accent: z.string().optional(), sub: z.string(),
    cta: z.string().optional(), shot,
    // A label set on the view, at x / y in percent of its width and height (the boss of a team).
    mark: z.object({ label: z.string(), x: z.number().min(0).max(100), y: z.number().min(0).max(100) }).optional() }),
  // One sentence on one side, what the product makes of it on the other.
  z.object({ type: z.literal('sales-before-after'), eyebrow: z.string().optional(), title: z.string(), accent: z.string().optional(),
    sub: z.string(), sentence: z.string(), shot }),
  // Cards that scroll sideways.
  z.object({ type: z.literal('sales-carousel'), eyebrow: z.string().optional(), title: z.string(), accent: z.string().optional(), sub: z.string(),
    cta: z.string().optional(), items: z.array(z.object({ title: z.string(), delivers: z.string(), meta: z.string().optional(), shot })).min(2) }),
  // A real user's words, large, with their name, role and photo. Only with a real person's agreement.
  z.object({ type: z.literal('sales-quote'), quote: z.string(), name: z.string(), role: z.string(), photo: z.string().optional() }),
  // Three steps on a rail that fills as the reader scrolls; the third one wider.
  z.object({ type: z.literal('sales-grow'), eyebrow: z.string().optional(), title: z.string(), accent: z.string().optional(),
    items: z.array(z.object({ title: z.string(), body: z.string(), shot })).length(3) }),
  // The closing band, as at the end of the home page.
  z.object({ type: z.literal('sales-close'), title: z.string(), accent: z.string().optional(), sub: z.string().optional(), cta: z.string(),
    note: z.string().optional(), link: action.optional() }),
  z.object({ type: z.literal('faq'), eyebrow: z.string().optional(), title: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })).min(1) }),
  z.object({
    type: z.literal('cta'),
    id: z.string().default('cta'),
    title: z.string(),
    accent: z.string().optional(),
    sub: z.string().optional(),
    submit: z.string().optional(),
    fine: z.string().optional(),
    secondary: action.optional(),
  }),
]);
const landings = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/landings' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(50).max(160),
    // Campaign pages are not indexed by default: they repeat the site, for one audience at a time.
    noindex: z.boolean().default(true),
    ogImage: z.string().optional(),
    header: z.object({ label: z.string(), href: z.string() }),
    // false: no line about the trial under the buttons (a first-contact page that does not talk about the trial).
    trialNote: z.boolean().default(true),
    // false: no GitHub link in the header (a sales page keeps one action).
    github: z.boolean().default(true),
    // The plan the page's buttons open the trial on (/start?plan=…): pro for a page that sells the Desk.
    plan: z.string().optional(),
    sections: z.array(section).min(1),
  }),
});

// A case file of the Services section, shown at /services/work/<file name>: a concept or a client mission, how it was designed,
// its mockup, its team and its tests. One JSON file per case; the pages and their components are the same for all. Every
// section but the hero is optional.
const titled = { title: z.string(), lead: z.string().optional() };
const link = z.object({ label: z.string(), href: z.string() });
const cases = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/cases' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(50).max(160),
    ogImage: z.string().optional(),
    // "Concept": built to show an idea; "Client mission": real work for a client, explained with its agreement;
    // "Solution": one of our turnkey Solutions, delivered as a service (shown with its process, see `solution`).
    type: z.enum(['Concept', 'Client mission', 'Solution']),
    // A case that shows a Solution with its process (src/content/solutions/en/<slug>.json): the page is drawn by
    // SolutionProcessPage in its "case" framing, from this file's hero and the solution's process.
    solution: z.string().optional(),
    name: z.string(),
    kind: z.string(),
    // One or two sentences for the list of case files.
    summary: z.string(),
    h1: z.string(),
    h1_accent: z.string(),
    lead: z.string(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    disclaimer: z.string().optional(),
    stages: z.object({ ...titled, items: z.array(z.object({ name: z.string(), body: z.string() })) }).optional(),
    mockup: z.object({
      ...titled,
      // A page of its own under public/, shown in the page in a frame; never linked as such.
      src: z.string().startsWith('/'),
      label: z.string(),
      width: z.number(),
      height: z.number(),
      screens: z.array(z.object({ label: z.string(), query: z.string() })).default([]),
    }).optional(),
    modes: z.object({
      ...titled,
      items: z.array(z.object({ label: z.string(), meaning: z.string(), ink: z.string(), tint: z.string() })),
      // Design decisions that follow from the modes, under their own small heading.
      decisions_title: z.string().optional(),
      // `mode`, when one applies, is a label of `items`: the decision's card takes its tint.
      decisions: z.array(z.object({ title: z.string(), text: z.string(), mode: z.string().optional() })).default([]),
    }).optional(),
    moments: z.object({
      ...titled,
      cards_title: z.string().optional(),
      cards: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      head: z.tuple([z.string(), z.string()]),
      rows: z.array(z.tuple([z.string(), z.string()])),
    }).optional(),
    journeys: z.object({
      ...titled,
      // A step's mode is one of the labels in `modes`; its screen, one of the ids in `canvas.screens`.
      items: z.array(z.object({
        name: z.string(),
        when: z.string(),
        steps: z.array(z.object({ mode: z.string(), text: z.string(), screen: z.string().optional() })),
        tested: z.string().optional(),
      })),
    }).optional(),
    // The map of the app's screens: each a live miniature of the mockup (its `src` with ?screen=<id>&embed=1), placed at x, y.
    // The arrows come from the journeys: one step's screen to the next one's.
    canvas: z.object({
      ...titled,
      screens: z.array(z.object({ id: z.string(), name: z.string(), mode: z.string(), x: z.number(), y: z.number() })),
    }).optional(),
    team: z.object({ ...titled, members: z.array(z.object({ name: z.string(), role: z.string() })), rules: z.array(z.string()).default([]) }).optional(),
    widgets: z.object({ ...titled, items: z.array(z.object({ name: z.string(), body: z.string() })) }).optional(),
    catalogue: z.object({
      ...titled,
      groups: z.array(z.object({ pattern: z.string(), exercises: z.array(z.string()) })),
      rules_title: z.string().optional(),
      rules_lead: z.string().optional(),
      rules: z.array(z.object({ family: z.string(), rule: z.string() })).default([]),
    }).optional(),
    tests: z.object({
      ...titled,
      items: z.array(z.object({ case: z.string(), result: z.string() })),
      limits_title: z.string().optional(),
      limits: z.array(z.string()).default([]),
    }).optional(),
    links: z.object({
      title: z.string(),
      template: link.extend({ note: z.string().optional() }).optional(),
      article: link.optional(),
      // The code of the app, when it is public.
      code: link.optional(),
      more: z.array(link).default([]),
    }).optional(),
  }),
});


// A page per connected application, at /connections/<file name>/ (and /fr/connections/<file name>/ when the French file
// exists): what the agents do with the app, one real example, how to connect it, its limits and a FAQ. An application's
// publisher can link to it. One YAML file per app and per language, src/content/integrations/<lang>/<slug>.yaml. There is no
// page without its own text: an app with no file keeps only its tile on /connections. A file marked draft shows only on the
// local server (astro dev).
const integrations = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/integrations' }),
  schema: z.object({
    // The name of the app as written in src/data/connections.ts: its mark and its tile on /connections come from there.
    app: z.string(),
    // Google cuts a title past about 60 characters: "<App> AI agents | Agentivity" fits.
    title: z.string().max(60),
    description: z.string().min(50).max(160),
    draft: z.boolean().default(false),
    h1: z.string(),
    h1_accent: z.string().optional(),
    // A promise in one line (2026-12-11, pilot Tally): when set it is the h1, and "<h1> <h1_accent>" moves above it.
    promise: z.string().optional(),
    promise_accent: z.string().optional(),
    lead: z.string(),
    // The app in its publisher's own words, quoted from its site (source: the page read), at most two short sentences.
    about: z.object({ text: z.string(), source: z.string().url() }).optional(),
    trademark: z.string().optional(),
    // Two or three jobs the agent takes on with the app (2026-12-22, five pages Google already showed): what starts it, what
    // it does, where a person approves or a thing to know. A job marked example is the page's example, drawn further down.
    jobs: z.object({
      items: z.array(z.object({ name: z.string(), starts: z.string().optional(), does: z.string().optional(), approves: z.string().optional(), note: z.string().optional(), example: z.boolean().optional() })).min(2).max(3),
    }).optional(),
    // The app beside another service people weigh it against for AI agents: a short text, a two-column table, the gist and
    // where the facts were read, dated.
    compare: z.object({
      title: z.string(), intro: z.string(), cols: z.tuple([z.string(), z.string()]),
      rows: z.array(z.object({ label: z.string(), cells: z.tuple([z.string(), z.string()]) })).min(1),
      summary: z.string(), source: z.string(),
    }).optional(),
    // Pages of other apps named in words ("HubSpot AI agent"), beside the related connections.
    see_also: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    // One sentence under the related connections, toward a page of the site: its link written as [words](/path/).
    see_more: z.string().optional(),
    does: z.object({ title: z.string(), items: z.array(z.object({ title: z.string(), body: z.string() })).min(2) }),
    // What the connector really does, from its definition in agentivity_service (FormServices.cs, FormTriggers.cs…): its
    // triggers and its steps, grouped as in the Studio. When set, the cards show these instead of does.items.
    ops: z.object({
      trigger: z.array(z.object({ name: z.string(), body: z.string() })).default([]),
      actions: z.array(z.object({ group: z.string(), items: z.array(z.object({ name: z.string(), body: z.string() })).min(1) })).min(1),
    }).optional(),
    // The Studio at work with the app: an image (or a clip, .mp4) of a real workflow that uses it.
    shot: z.object({ src: z.string(), poster: z.string().optional(), w: z.number(), h: z.number(), alt: z.string(), caption: z.string() }).optional(),
    // The example drawn as the pair at work (ConnectionHub, 2026-12-11): the app on the left, the workflow in Agentivity, the
    // customer's tools on the right (one or two ways out, each with the marks of src/data/brand-logos.ts).
    hub: z.object({
      source: z.object({ kind: z.enum(['form', 'record', 'schedule', 'desk']).optional(), app: z.boolean().optional(), side: z.string().optional(), title: z.string(), fields: z.array(z.string()).optional(), button: z.string().optional(), caption: z.string(), sub: z.string() }),
      trigger: z.object({ label: z.string(), sub: z.string(), icon: z.enum(['bolt', 'clock', 'chat', 'webhook']).optional() }),
      agent: z.object({ label: z.string(), sub: z.string() }),
      branch: z.string().optional(),
      exits: z.array(z.object({ label: z.string(), icon: z.enum(['crm', 'support', 'mail', 'doc', 'chat', 'table', 'task', 'calendar', 'cart', 'money', 'code']), tool: z.string(), logos: z.array(z.string()), note: z.string() })).min(1).max(2),
    }).optional(),
    example: z.object({
      title: z.string(),
      body: z.string().optional(),
      // A step is a sentence, or a sentence with who does it (drawn as a node of the flow): the app itself, an AI agent,
      // a choice between two ways, another tool, or a person. label is the node's short name.
      steps: z.array(z.union([
        z.string(),
        z.object({ text: z.string(), who: z.enum(['app', 'agent', 'branch', 'tool', 'person']), label: z.string() }),
      ])).min(2),
      result: z.string().optional(),
      // A page of the site that shows it at work (a solution, an article).
      link: z.object({ label: z.string(), href: z.string() }).optional(),
    }),
    connect: z.object({
      title: z.string(),
      steps: z.array(z.string()).min(1),
      docs: z.object({ label: z.string(), href: z.string() }).optional(),
    }),
    limits: z.object({ title: z.string(), items: z.array(z.string()).min(1) }).optional(),
    faq: z.object({ title: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })).min(2) }),
  }),
});

// A Solution drawn with its process (the "Solution with process" format, 2026-12-05): one file per language,
// src/content/solutions/<lang>/<slug>.json, holding the words of the page (page) and the process the canvas draws (process).
// The English file comes from the Solutions team (node tools/sync-process.mjs <slug>); the French one is written here.
// Served at /solutions/<slug> (and /fr/solutions/<slug>), and in its case framing at /services/work/<slug>.
const pair = z.tuple([z.string(), z.string()]);
const solutions = defineCollection({
  loader: glob({ pattern: '*/*.json', base: './src/content/solutions' }),
  schema: z.object({
    page: z.object({
      slug: z.string(),
      eyebrow: z.string(),
      title: z.string(),
      lead: z.string(),
      // A shorter title and description for search engines and shares; the title above is the h1.
      meta: z.object({ title: z.string().max(70), description: z.string().min(50).max(160) }).optional(),
      cta: z.object({ label: z.string(), href: z.string(), second: z.string() }),
      facts: z.array(pair),
      pains: z.array(pair),
      cases: z.array(z.object({ title: z.string(), node: z.string(), text: z.string() })),
      control: z.object({ title: z.string(), never: z.array(z.string()), kept: z.array(z.string()), note: z.string() }),
      limits: z.object({ title: z.string(), items: z.array(z.string()) }),
      team: z.object({ title: z.string(), lead: z.string(), members: z.array(pair), rules: z.array(z.string()) }),
      apps_how: z.record(z.string()),
      decides: z.record(z.string()),
      delivery: z.object({ title: z.string(), lead: z.string(), steps: z.array(pair) }),
      next: z.array(pair),
      contact: z.object({ title: z.string(), text: z.string() }),
      faq: z.array(pair),
      footnote: z.string(),
      gains: z.object({
        title: z.string(), lead: z.string(), sizes: z.array(z.string()), axis: z.string(), mark: z.number().optional(),
        mark_label: z.string().optional(), note: z.string(),
        dims: z.array(z.object({
          name: z.string(), without: z.array(z.number()), with: z.array(z.number()),
          without_why: z.array(z.string()), with_why: z.array(z.string()), nodes: z.array(z.string()),
          top: z.string().optional(), bottom: z.string().optional(), invert: z.boolean().optional(),
        })),
      }),
    }).passthrough(),
    // The library's own data (see agentivity-process-canvas.js and its README): checked by the library, not here.
    process: z.object({ people: z.array(z.any()), systems: z.array(z.any()), phases: z.array(z.any()), nodes: z.array(z.any()) }).passthrough(),
  }),
});

export const collections = { blog, docs, landings, cases, integrations, solutions };
