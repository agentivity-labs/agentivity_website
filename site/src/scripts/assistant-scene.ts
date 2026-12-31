// The Assistant page's opening: a person writes a request to Winston and sends it, he draws the team he suggests, they say yes, and his pointer
// builds it piece by piece on the canvas while the steps are ticked in the chat. Published, the team handles a request; then it starts again.
import { scrollPlayer } from './scroll-player';

const root = document.querySelector<HTMLElement>('.as-window');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Waits while the page is shown: a hidden tab does not make it run ahead. */
const sleep = (ms: number) => new Promise<void>((done) => { let left = ms, last = performance.now(); const tick = () => { const now = performance.now(); if (!document.hidden) left -= Math.min(120, now - last); last = now; left <= 0 ? done() : setTimeout(tick, Math.min(40, left)); }; tick(); });

if (root) void open(root);
async function open(el: HTMLElement) {
  const $ = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s)!, all = (s: string) => [...el.querySelectorAll<HTMLElement>(s)];
  // The drawing for this width, wide or phone: only its own pieces are played.
  const svg = all('.as-canvas > svg').find((n) => n.getClientRects().length)!, pick = (s: string) => new Map([...svg.querySelectorAll<SVGGElement>(s)].map((n) => [n.dataset.key!, n]));
  const canvas = $('.as-canvas'), nodes = pick('.as-n'), links = pick('.as-w'), dot = svg.querySelector<SVGCircleElement>('.as-spark')!, steps = all('.as-log li'), status = $('.as-bar span'), ask = $('.as-ask'), box = $('.as-box'), typed = $('.as-box span'), hint = typed.textContent!;
  const him = $('.as-pointer.is-him'), her = $('.as-pointer.is-her'), says = him.querySelector('span')!;
  steps.forEach((s) => { const n = nodes.get(s.dataset.key!)!; s.addEventListener('pointerenter', () => n.classList.add('is-hit')); s.addEventListener('pointerleave', () => n.classList.remove('is-hit')); });
  if (calm) { el.classList.add('is-live'); return; }

  const point = (who: HTMLElement, to: Element, x: number, y: number) => { const a = to.getBoundingClientRect(), o = el.getBoundingClientRect(); who.style.transform = `translate(${a.left - o.left + a.width * x}px, ${a.top - o.top + a.height * y}px)`; who.classList.add('is-on'); };
  const press = async (b: HTMLElement) => { point(her, b, .7, .6); await sleep(620); b.classList.add('is-pressed'); her.classList.add('is-down'); await sleep(170); her.classList.remove('is-down'); await sleep(160); her.classList.remove('is-on'); };
  /** A request goes along the link that leads to a piece. */
  const travel = (k: string, ms = 620) => new Promise<void>((done) => { const path = links.get(k)!.querySelector('path')!, long = path.getTotalLength(), start = performance.now(); dot.classList.add('is-on'); const step = (now: number) => { const t = Math.min(1, (now - start) / ms), at = path.getPointAtLength(long * (t * t * (3 - 2 * t))); dot.setAttribute('cx', String(at.x)); dot.setAttribute('cy', String(at.y)); if (t < 1) requestAnimationFrame(step); else { dot.classList.remove('is-on'); done(); } }; requestAnimationFrame(step); });
  const work = async (k: string, ms: number) => { const n = nodes.get(k)!; n.classList.add('is-hit'); await sleep(ms); n.classList.remove('is-hit'); };
  const show = (s: string) => $(s).classList.add('is-on'), send = $('.as-box i'), go = $('.is-plan b'), publish = $('.is-ready b');
  for (;;) {
    el.classList.remove('is-live'); el.classList.add('is-playing'); all('.is-on, .is-now, .is-done, .is-pressed, .is-sent, .is-draft, .is-hit').forEach((n) => n.classList.remove('is-on', 'is-now', 'is-done', 'is-pressed', 'is-sent', 'is-draft', 'is-hit')); links.forEach((l) => l.classList.remove('is-on')); status.textContent = el.dataset.draft!; show('.is-hello');
    await sleep(900); typed.textContent = ''; box.classList.add('is-typing');
    for (const letter of el.dataset.ask!) { typed.textContent += letter; await sleep(letter === ' ' ? 24 : 12); }
    await sleep(250); await press(send); box.classList.remove('is-typing'); typed.textContent = hint; show('.is-me');
    await sleep(350); el.classList.add('is-thinking'); await sleep(900); el.classList.remove('is-thinking'); show('.is-plan'); for (const s of steps) { const k = s.dataset.key!; nodes.get(k)!.classList.add('is-draft'); links.get(k)?.classList.add('is-on'); await sleep(110); } await sleep(1300); await press(go);
    await sleep(250); show('.is-work');
    for (const s of steps) {
      const k = s.dataset.key!, n = nodes.get(k)!; s.classList.add('is-now'); says.textContent = s.dataset.doing!; { const core = n.querySelector('.as-n-ghost')!, right = core.getBoundingClientRect().left - canvas.getBoundingClientRect().left > canvas.clientWidth * .6; him.classList.toggle('is-left', right); point(him, core, right ? .3 : .62, .7); } await sleep(560); n.classList.add('is-hit'); await sleep(330); n.classList.remove('is-hit'); n.classList.replace('is-draft', 'is-on'); s.classList.replace('is-now', 'is-done'); await sleep(200);
    }
    him.classList.remove('is-on'); await sleep(300); show('.is-ready'); await sleep(1100); await press(publish); el.classList.add('is-live'); status.textContent = el.dataset.live!; await sleep(900);
    await work('starts', 500); await travel('manager'); await work('manager', 350); await travel('pricing'); await work('pricing', 250); await travel('prices'); await work('prices', 450); await travel('writer', 700); await work('writer', 700); await travel('you'); nodes.get('you')!.classList.add('is-hit');
    ask.classList.add('is-on'); await sleep(1700); await press(ask.querySelector('b')!); ask.classList.add('is-sent'); nodes.get('you')!.classList.remove('is-hit'); await travel('requests'); await work('requests', 900); await sleep(3200);
  }
}

// An existing team: the three things to ask, one after the other until the visitor chooses.
const old = document.querySelector<HTMLElement>('.as-old');
if (old) {
  const tabs = [...old.querySelectorAll<HTMLButtonElement>('.as-asks button')], screen = old.querySelector<HTMLElement>('.as-studio')!; let now = 0, timer = 0;
  const show = (i: number) => { now = i; tabs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); screen.dataset.show = String(i); };
  tabs.forEach((b, i) => b.addEventListener('click', () => { clearInterval(timer); timer = -1; show(i); }));
  if (!calm) new IntersectionObserver(([e]) => { if (timer === -1) return; clearInterval(timer); timer = 0; if (e.isIntersecting) timer = window.setInterval(() => show((now + 1) % tabs.length), 4600); }, { threshold: .4 }).observe(screen);
}

// What he can create: held still while the page scrolls through the three of them. The department rises when it comes on screen.
const kinds = document.querySelector<HTMLElement>('.as-kinds'); if (kinds) scrollPlayer(kinds);
const dept = document.querySelector<HTMLElement>('.as-dept-fig');
if (dept && !calm) { dept.classList.add('is-waiting'); new IntersectionObserver(([e], io) => { if (e.isIntersecting) { dept.classList.replace('is-waiting', 'is-seen'); io.disconnect(); } }, { threshold: .25 }).observe(dept); }
