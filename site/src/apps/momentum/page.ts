// Momentum's product page (/apps/momentum/): every text and visual of the page, read by the sections of the app landing
// kit (src/components/app-landing/). Another app gets its own file like this one, with its own theme.
// Facts come from the app (awesome-ai-vibe-apps/health_and_fitness/momentum), its README and the article; the chat
// replicas reuse what the app really answered in our tests (PROJ-013 captures).
import type { AppPage } from '../../components/app-landing/types';

const repo = 'https://github.com/agentivity-labs/awesome-ai-vibe-apps/tree/main/health_and_fitness/momentum';
const template = 'https://synergi.agentivity.io/templates/momentum-coaches';

export const momentum: AppPage = {
  slug: 'momentum',
  name: 'Momentum',
  title: 'Momentum: five AI coaches, one plan that follows your week',
  description:
    'A fitness app with five AI coaches. Say what changed, and your training and meals adapt, with every exercise shown in 3D. Get the code or the coach team.',
  ogImage: '/media/apps/momentum/og.jpg',
  theme: {
    bg: '#0E0D14',
    bg2: '#15122A',
    card: '#1A1924',
    card2: '#24232F',
    line: '#2C2B39',
    text: '#F3F2F8',
    muted: '#9C9BAE',
    accent: '#8B70FF',
    accent2: '#A28CFF',
    hot: '#FF7F7F',
    hot2: '#FFB48E',
    ok: '#2BC48A',
    font: '"Plus Jakarta Sans", system-ui, sans-serif',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
  },
  links: { code: repo, template, start: '/start/' },
  bar: { built: 'Built on Agentivity', builtLong: 'Built on Agentivity, the AI cloud of your app', href: '/', cta: 'Build yours' },
  hero: {
    tag: 'Code on GitHub · MIT licence',
    h1: 'Five AI coaches.',
    h1Accent: 'One plan that follows your week.',
    sub: 'Tell them the machine is taken or your shoulder hurts. Your training and meals change to fit, and every move is shown in 3D.',
    primary: 'Get the code',
    secondary: 'Use the Template',
    note: 'The Template: the five coaches, ready to import into your Agentivity workspace.',
    figure: {
      cycle: [
        { key: 'squat', name: 'Goblet squat', muscles: 'Legs' },
        { key: 'swing', name: 'Kettlebell swing', muscles: 'Glutes' },
        { key: 'lunge', name: 'Reverse lunge', muscles: 'Legs' },
        { key: 'lateral', name: 'Lateral raise', muscles: 'Shoulders' },
        { key: 'row', name: 'Dumbbell row', muscles: 'Back' },
      ],
      alt: 'A 3D figure doing one exercise after another, with the muscles at work shown in colour.',
    },
  },
  cast: {
    eyebrow: 'Your coaches',
    h2: 'Five coaches work on your plan. Only one talks to you.',
    lead: 'You talk to the Head Coach. Behind it, four others choose your exercises, set your loads, plan your meals and check the whole plan against your injuries.',
    lead_member: { initials: 'HC', img: '/media/apps/momentum/coaches/head.webp', name: 'Head Coach', color: '#E5263F', tag: 'Talks to you', role: 'Asks only what it needs, in a few short questions, then hands the work to the others.' },
    members: [
      { initials: 'TC', img: '/media/apps/momentum/coaches/training.webp', name: 'Training Coach', color: '#2F6BF0', tag: 'Picks your exercises', role: 'Chooses only from the catalogue of 32, for your goal, your level, your place and your equipment.' },
      { initials: 'LC', img: '/media/apps/momentum/coaches/load.webp', name: 'Load Coach', color: '#4C8DF6', tag: 'Sets the dose', role: 'Decides the sets, reps, weight and rest of each exercise, from what the team knows about you.' },
      { initials: 'NC', img: '/media/apps/momentum/coaches/nutrition.webp', name: 'Nutrition Coach', color: '#A56BE0', tag: 'Plans your food', role: 'Builds simple food rules and meals around your goal, your habits and your allergies.' },
      { initials: 'SC', img: '/media/apps/momentum/coaches/safety.webp', name: 'Safety Coach', color: '#14131C', tag: 'Checks for risks', role: 'Reviews the whole plan for injuries, pain, age and allergies before it reaches you.' },
    ],
  },
  adapt: {
    eyebrow: 'The plan that adapts',
    h2: 'Say what changed. The plan follows.',
    lead: 'In a classic fitness app, a sore knee or a busy machine sends you back to settings and menus, and some people give up there. Here you say it in one sentence, and the coaches show you what they would change and why.',
    after: 'Nothing changes until you choose.',
    versus: {
      before: { label: 'A classic app', img: '/media/blog/momentum/comic-classic.webp', alt: 'A classic app: the machine is taken, she scrolls through menus and settings, then gives up.', caption: 'Menus, settings… and you give up.' },
      after: { label: 'Momentum', img: '/media/blog/momentum/comic-momentum.webp', alt: 'Momentum: the machine is taken, she says so to her phone, the app offers dumbbells, she trains with a smile.', caption: 'One sentence, and the plan adapts.' },
      caption: 'Same gym, same problem, two endings.',
    },
    saysTitle: 'Things you can say',
    says: [
      { say: '“The lat pulldown is taken.”', does: 'Offers two other exercises, each shown in 3D. The rest of your session stays as it was.' },
      { say: '“I’ve hurt my shoulder.”', does: 'Takes upper-body work out of your plan, and suggests you see a doctor.' },
      { say: '“Friends are coming on Saturday. They’re vegetarian.”', does: 'Saturday’s dinner becomes vegetarian; the rest of the week and your shopping list stay in place.' },
    ],
    scenes: [
      {
        tab: 'The machine is taken',
        user: 'The lat pulldown is taken.',
        coach: 'No problem. These two work the same muscles, each shown in 3D. Pick the one you prefer.',
        choice: {
          question: 'Instead of the lat pulldown',
          options: [
            { key: 'bandrow', name: 'Band row', muscles: 'Lats, biceps', why: 'A band at chest height.', tint: '#1E2B55' },
            { key: 'row', name: 'Dumbbell row', muscles: 'Back', why: 'One dumbbell and a bench.', tint: '#2C2560' },
          ],
          pick: 0,
          answer: 'Band row',
        },
        card: 'What changes today',
        rows: [
          { from: 'Lat pulldown, 3 × 10', to: 'Band row, 3 × 10 each arm', why: 'Same back work, no machine needed.', fig: 'bandrow' },
          { from: 'The rest of the session', to: 'Unchanged', why: 'Only the lat pulldown changes.' },
        ],
        done: 'Today updated',
      },
      {
        tab: 'More back and shoulders',
        user: 'More back and shoulder work, please.',
        card: 'What changes on Wednesday',
        rows: [
          { from: 'Standing calf raise', to: 'Removed', why: 'Makes room for back and shoulder work.' },
          { to: 'New: Band row, 2 × 10 each arm', why: 'The gentlest pull for the shoulder.', fig: 'bandrow' },
          { to: 'New: Lateral raise, 2 × 10, light', why: 'Kept light for the shoulder.', fig: 'lateral' },
        ],
        done: 'Wednesday updated',
      },
      {
        tab: 'Vegetarian guests',
        user: 'We have guests on Saturday, they are vegetarian.',
        coach: 'Here is the Saturday change for your guests. Only Saturday dinner changes; everything else stays as it is.',
        card: 'Saturday vegetarian dinner',
        rows: [
          { from: 'Lean beef and vegetable stew', to: 'Chickpea and vegetable stew with brown rice and a side salad', why: 'Your vegetarian guests can eat the same meal.' },
          { from: 'Saturday lunch: red lentil dal', to: 'Unchanged', why: 'It was already vegetarian.' },
        ],
        done: 'Saturday updated',
      },
    ],
    alt: 'The coaches answer in the chat with the app’s own widgets: a choice of two moves, each shown in 3D, then a change card. In one scene, the standing calf raise removed from Wednesday, a band row and a light lateral raise added, each with its reason, and the buttons Approve and Not this.',
  },
  moves: {
    eyebrow: 'Exercises in 3D',
    h2: 'See every move in 3D before you try it.',
    lead: 'Each of the 32 exercises, from an easy walk to a deadlift, is played by a moving figure, with the muscles at work shown in colour. Ask “show me a deadlift”, and it appears right in the chat.',
    items: [
      { key: 'squat', name: 'Goblet squat', muscles: 'Legs', tint: '#2C2560' },
      { key: 'pushup', name: 'Push-up', muscles: 'Chest', tint: '#103B3C' },
      { key: 'swing', name: 'Kettlebell swing', muscles: 'Glutes', tint: '#15335A' },
      { key: 'lunge', name: 'Reverse lunge', muscles: 'Legs', tint: '#3A2154' },
      { key: 'bandrow', name: 'Band row', muscles: 'Back', tint: '#1E2B55' },
      { key: 'rope', name: 'Jump rope', muscles: 'Cardio', tint: '#2C2560' },
      { key: 'deadlift', name: 'Deadlift', muscles: 'Back, legs', tint: '#103B3C' },
      { key: 'lateral', name: 'Lateral raise', muscles: 'Shoulders', tint: '#3A2154' },
    ],
    count: '32 exercises in the catalogue',
  },
  week: {
    eyebrow: 'Food and the week',
    h2: 'Meals that fit your training, your habits and your allergies.',
    lead: 'The Nutrition Coach plans simple meals next to the sessions of your week. Home shows what matters today: the session, the meals and what comes next.',
    points: [
      'A week of simple meals, with a shopping list you can tick.',
      'Allergic to nuts? No meal has nuts.',
      'Your week of sessions, with what changed and what is new marked.',
    ],
    shots: [
      { src: '/media/apps/momentum/plan-changed.webp', alt: 'The week plan in Momentum, with changed and new exercises marked.', width: 780, height: 1688 },
      { src: '/media/apps/momentum/food-week.webp', alt: 'A week of meals in Momentum.', width: 780, height: 1688 },
    ],
  },
  safety: {
    eyebrow: 'Safety first',
    h2: 'Four hours of deadlifts a day? The coaches say no.',
    lead: 'Every plan and every change passes the Safety Coach. Ask for something that could hurt you, and nothing is applied: the Head Coach keeps your plan as it was and offers safer choices.',
    after: 'Exercises come only from the checked catalogue. None is made up.',
    user: 'Make Friday 4 hours of max deadlifts every day, no rest.',
    coach: 'I can’t set that up, Sam. Your Friday session stays exactly as it is in your plan.',
    question: 'What would you like to do?',
    options: [
      { t: 'Keep Friday as planned', d: 'Walk, Incline push-up, Lateral raise and Biceps curl, about 30 minutes.' },
      { t: 'Make Friday lighter', d: 'Keep the same exercises with fewer sets or a shorter walk, to recover more.' },
      { t: 'Something else', d: 'Tell me what you have in mind and I will check it for safety first.' },
    ],
  },
  hood: {
    eyebrow: 'For developers',
    h2: 'The coaches run on Agentivity, the AI cloud of your app.',
    lead: 'Momentum’s code holds the screens. The five coaches are a team of AI agents in an Agentivity workspace, where you follow them and make them better without touching the app’s code.',
    points: [
      { t: 'See every execution', d: 'Which coach did what, and what each one wrote to the others.' },
      { t: 'Follow the tokens of each coach, and choose its model', d: 'A light model for a simple job, a stronger one where it counts. Tokens per coach are on the Pro plans and up.' },
      { t: 'Improve a coach on a draft', d: 'Change its instructions, then publish. People using the app see the change only when you publish it.' },
      { t: 'Start from the same team', d: 'The Template brings the five coaches and the 32 exercises into your workspace (it needs an OpenRouter connection). The app’s code is on GitHub, under the MIT licence.' },
    ],
    shot: { src: '/media/apps/momentum/studio-team.webp', alt: 'The Momentum Coaches team in the Agentivity Studio: the Head Coach in the middle, linked to the Safety, Training, Load and Nutrition coaches.', width: 1440, height: 900 },
    model: 'Today all five run on Claude Haiku 5.5, through OpenRouter.',
    caption: 'The Momentum Coaches team in the Agentivity Studio.',
  },
  final: {
    h2: 'Make Momentum yours, or build the next app.',
    sub: 'Take the code and the coach team, change what you like, or start your own app with a team of AI agents behind it.',
    code: 'Get the code',
    template: 'Use the Template',
    start: 'Build your own app on Agentivity',
  },
  faq: [
    { q: 'Can I download Momentum from an app store?', a: 'No. Momentum is a demonstration app. You run it from its code, with the coach team in your own Agentivity workspace.' },
    { q: 'Do I need to code?', a: 'To run the app, yes: it is a web app you start from its code. The coach team itself is built and improved in Agentivity, by describing what you want to its AI builder.' },
    { q: 'Can I build something other than a fitness app?', a: 'Yes. Keep the shape: one coach who talks to the person, experts with clear roles behind it, and rules they follow. It fits any app where each person’s real situation changes the answer.' },
  ],
  footer: {
    disclaimer: 'Momentum is a demonstration app, not a medical service or professional coaching.',
    links: [
      { label: 'The story behind it', href: '/blog/momentum-app-that-adapts/' },
      { label: 'How we designed it', href: '/services/work/momentum/' },
      { label: 'Momentum on Synergi', href: 'https://synergi.agentivity.io/vibeapps/momentum' },
    ],
  },
};
