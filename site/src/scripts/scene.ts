// What the openings of the Assistant and Desk pages share: a pace that stops with the page, and pointers that go to a piece and press it.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Waits while the page is shown: a hidden tab does not make it run ahead. */
export const sleep = (ms: number) => new Promise<void>((done) => { let left = ms, last = performance.now(); const tick = () => { const now = performance.now(); if (!document.hidden) left -= Math.min(120, now - last); last = now; left <= 0 ? done() : setTimeout(tick, Math.min(40, left)); }; tick(); });
/** Types a text letter by letter. */
export const type = async (into: HTMLElement, text: string) => { into.textContent = ''; for (const letter of text) { into.textContent += letter; await sleep(letter === ' ' ? 24 : 12); } };
/** The pointers of a scene: they go to a place of an element, and press it. */
export function pointers(scene: HTMLElement) {
  const point = (who: HTMLElement, to: Element, x: number, y: number) => { const a = to.getBoundingClientRect(), o = scene.getBoundingClientRect(); who.style.transform = `translate(${a.left - o.left + a.width * x}px, ${a.top - o.top + a.height * y}px)`; who.classList.add('is-on'); };
  const press = async (who: HTMLElement, b: HTMLElement) => { point(who, b, .7, .6); await sleep(620); b.classList.add('is-pressed'); who.classList.add('is-down'); await sleep(170); who.classList.remove('is-down'); await sleep(160); who.classList.remove('is-on'); };
  return { point, press };
}
