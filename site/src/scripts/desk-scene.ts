// The Desk page. The opening: each person starts an agent from their Desk, it does the work on the platform, and the result comes back. Below, a
// Desk from the inside: a request from start to end, then its other views; and a conversation shared with colleagues.
// Without motion, everything stays in its finished state.
import { calm, pointers, sleep, type } from './scene';

/** A light goes along a path, or back. */
const run = (dot: SVGCircleElement, path: SVGPathElement, back = false, ms = 700) => new Promise<void>((done) => { const long = path.getTotalLength(), start = performance.now(); dot.classList.add('is-on'); const move = (now: number) => { const t = Math.max(0, Math.min(1, (now - start) / ms)), eased = t * t * (3 - 2 * t), at = path.getPointAtLength(long * (back ? 1 - eased : eased)); dot.setAttribute('cx', String(at.x)); dot.setAttribute('cy', String(at.y)); if (t < 1) requestAnimationFrame(move); else { dot.classList.remove('is-on'); done(); } }; requestAnimationFrame(move); });
const seen = (el: Element, threshold: number, then: () => void) => new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); then(); } }, { threshold }).observe(el);

const drawing = document.querySelector<HTMLElement>('.dk-open');
if (drawing && !calm) {
  drawing.classList.add('is-waiting', 'is-told');
  seen(drawing, .1, () => { drawing.classList.replace('is-waiting', 'is-seen'); void story(drawing); });
}
async function story(el: HTMLElement) {
  const svg = [...el.querySelectorAll<SVGSVGElement>('svg.as-draw')].find((n) => n.getClientRects().length)!, all = <T extends Element>(s: string) => [...svg.querySelectorAll<T>(s)];
  const of = (cls: string, i: number, k: number) => svg.querySelector(`${cls}[data-of="${i}-${k}"]`)!, paths = all<SVGPathElement>('.pf-link path'), sparks = all<SVGCircleElement>('.pf-spark');
  const travel = (i: number, k: number, up: boolean) => run(sparks[i], paths[i * 2 + k], !up);
  /** One person starts one of their agents: it does the work on the platform, and the result comes back to the Desk. */
  const start = async (i: number, k: number) => { const row = of('.pf-row', i, k), agent = of('.pf-agent', i, k), desk = row.closest('.pf-desk')!; row.classList.add('is-asking'); desk.classList.add('is-asking'); await sleep(600); await travel(i, k, false); agent.classList.add('is-hit'); await sleep(1100); agent.classList.remove('is-hit'); await travel(i, k, true); row.classList.replace('is-asking', 'is-done'); desk.classList.remove('is-asking'); };
  await sleep(1900);
  for (;;) {
    all('.pf-row').forEach((r) => r.classList.remove('is-done')); await sleep(700);
    for (const k of [0, 1]) await Promise.all([1, 0, 2].map(async (i, order) => { await sleep(order * 1100); await start(i, k); }));
    await sleep(3200);
  }
}

// A Desk from the inside: its views, chosen by the reader. The first one is played.
const scene = document.querySelector<HTMLElement>('.dk-scene')!, tabs = [...document.querySelectorAll<HTMLButtonElement>('.dk-tabs-big button')], views = ['ask', 'wait', 'result', 'cockpit'];
const show = (i: number) => { scene.dataset.view = views[i]; tabs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); };
let chosen = false;
tabs.forEach((b, i) => b.addEventListener('click', () => { chosen = true; show(i); }));
if (!calm) { scene.classList.add('is-playing'); scene.dataset.step = '0'; seen(scene, .35, () => void play(scene)); }
async function play(el: HTMLElement) {
  const $ = (s: string) => el.querySelector<HTMLElement>(s)!, all = (s: string) => [...el.querySelectorAll<HTMLElement>(s)], { press } = pointers(el), her = $('.as-pointer'), typed = $('.dk-typed');
  const step = (n: number) => { el.dataset.step = String(n); all('[data-from]').forEach((e) => e.classList.toggle('is-on', Number(e.dataset.from) <= n)); };
  const here = async () => { while (el.dataset.view !== 'ask') await sleep(200); }, click = async (s: string) => { await here(); await press(her, $(s)); };
  for (;;) {
    all('.is-pressed').forEach((b) => b.classList.remove('is-pressed')); typed.textContent = ''; step(0);
    await sleep(900); await here(); await type(typed, el.dataset.ask!); await sleep(300); await click('.dk-home .dk-send');
    step(1); await sleep(1000); step(2); await sleep(1300); await click('.dk-choices .is-picked'); await sleep(300);
    step(3); await sleep(1800); step(4); await sleep(1700); step(5); await sleep(1400); await click('.dk-yes'); await sleep(250);
    step(6); await sleep(4200); await here();
    // Until the reader picks a view, the Desk shows its other ones by itself. On a phone, the page would move under the reader.
    if (!chosen && innerWidth > 700) for (const i of [1, 2, 3, 0]) { if (!chosen) { show(i); if (i) await sleep(4600); } }
  }
}

// The real screens, side by side: chosen by name, by hand, or one after the other until the reader takes over.
const track = document.querySelector<HTMLElement>('.dk-track')!, slides = [...track.children] as HTMLElement[], chips = [...document.querySelectorAll<HTMLButtonElement>('.dk-chips button')];
let current = 0, taken = calm;
const go = (i: number) => track.scrollTo({ left: slides[i].offsetLeft - (track.clientWidth - slides[i].offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
const mark = () => { const middle = track.scrollLeft + track.clientWidth / 2, near = slides.reduce((best, one, i) => Math.abs(one.offsetLeft + one.offsetWidth / 2 - middle) < Math.abs(slides[best].offsetLeft + slides[best].offsetWidth / 2 - middle) ? i : best, 0); if (near === current) return; current = near; slides.forEach((one, i) => one.classList.toggle('is-on', i === near)); chips.forEach((b, i) => b.setAttribute('aria-pressed', String(i === near))); };
track.addEventListener('scroll', mark, { passive: true });
for (const kind of ['pointerdown', 'wheel', 'touchstart', 'keydown', 'focusin']) track.addEventListener(kind, () => { taken = true; }, { passive: true });
chips.forEach((b, i) => b.addEventListener('click', () => { taken = true; go(i); }));
slides.forEach((one, i) => one.addEventListener('click', () => go(i)));
if (!calm) seen(track, .5, async () => { for (;;) { await sleep(4200); if (taken) return; if (!track.matches(':hover')) go((current + 1) % slides.length); } });

// One piece of work, passed from a person to an agent and on to the next person.
const pass = document.querySelector<HTMLElement>('.dk-pass');
if (pass && !calm) { pass.classList.add('is-told'); seen(pass, .25, () => void hand(pass)); }
async function hand(el: HTMLElement) {
  const svg = [...el.querySelectorAll<SVGSVGElement>('svg.as-draw')].find((n) => n.getClientRects().length)!, stops = [...svg.querySelectorAll('.rl-stop')], wires = [...svg.querySelectorAll('.rl-wire')], dot = svg.querySelector<SVGCircleElement>('.pf-spark')!;
  for (;;) {
    [...stops, ...wires].forEach((one) => one.classList.remove('is-now', 'is-done')); await sleep(600);
    for (const [i, stop] of stops.entries()) {
      stop.classList.add('is-now'); await sleep(i === stops.length - 1 ? 300 : 1150); stop.classList.replace('is-now', 'is-done');
      if (wires[i]) { wires[i].classList.add('is-done'); await sleep(200); await run(dot, wires[i].querySelector<SVGPathElement>('.rl-run')!, false, 650); }
    }
    await sleep(4500);
  }
}

// The shared conversation: what each one says comes one after the other.
const talk = document.querySelector<HTMLElement>('.dk-shared');
if (talk && !calm) { talk.classList.add('is-told'); seen(talk, .4, async () => { for (const one of talk.querySelectorAll('[data-say]')) { await sleep(700); one.classList.add('is-on'); } }); }
