// Momentum's 3D figure on its product page: the app's own engine (./figure, copied from the app), which loads the
// figure from the three.js examples on jsDelivr, as the app does; the file is never copied here (licence note:
// _solutions/momentum/build/3d-character-licence.md).
// Every canvas[data-fig] draws its move while it is on screen. The hero's stage ([data-cycle]) goes through several
// moves, with their name. Without motion, each canvas shows one still pose.
import { loadEngine } from './figure/engine.js';

type Engine = { draw(target: HTMLCanvasElement, key: string, now: number): void };
type Move = { key: string; name: string; muscles: string };

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvases = [...document.querySelectorAll<HTMLCanvasElement>('canvas[data-fig]')];
const onScreen = new Map<Element, boolean>();
const seen = new IntersectionObserver((entries) => entries.forEach((e) => onScreen.set(e.target, e.isIntersecting)), { rootMargin: '120px' });
canvases.forEach((c) => seen.observe(c));

function cycle(stage: HTMLElement) {
  const moves = JSON.parse(stage.dataset.cycle || '[]') as Move[];
  const canvas = stage.querySelector<HTMLCanvasElement>('canvas[data-fig]');
  const label = stage.querySelector<HTMLElement>('[data-fig-label]');
  const dots = [...stage.querySelectorAll('.al-dots i')];
  if (!canvas || moves.length < 2 || still) return;
  let i = 0;
  setInterval(() => {
    if (!onScreen.get(canvas) || document.hidden) return;
    i = (i + 1) % moves.length;
    canvas.classList.add('swap');
    label?.classList.add('swap');
    setTimeout(() => {
      canvas.dataset.fig = moves[i].key;
      if (label) {
        label.querySelector('[data-n]')!.textContent = moves[i].name;
        label.querySelector('[data-m]')!.textContent = moves[i].muscles;
      }
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      requestAnimationFrame(() => { canvas.classList.remove('swap'); label?.classList.remove('swap'); });
    }, 230);
  }, 4200);
}

if (canvases.length) {
  (loadEngine() as Promise<Engine>).then((engine) => {
    const drawn = new Set<Element>();
    const frame = (now: number) => {
      requestAnimationFrame(frame);
      for (const c of canvases) {
        if (!onScreen.get(c)) continue;
        if (still && drawn.has(c)) continue;
        engine.draw(c, c.dataset.fig!, still ? 700 : now);
        if (!drawn.has(c)) { drawn.add(c); c.closest('[data-fig-wrap]')?.classList.add('is-ready'); }
      }
    };
    requestAnimationFrame(frame);
    document.querySelectorAll<HTMLElement>('[data-cycle]').forEach(cycle);
  });
}
