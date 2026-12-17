// The motion of the app landing kit, with no library:
// - [data-rv] elements fade in when they come into view;
// - [data-play] blocks play a scripted chat: each [data-scn] scene shows its [data-step] elements one after another
//   (data-d = the pause before that step, in ms; data-transient = gone when the next step shows; data-press = the
//   scene's [data-acts] buttons are pressed just before that step shows; data-press="pick" presses the option picked in
//   the scene's [data-choice] widget instead). With several scenes, [data-tab] buttons pick one and the scenes follow each other in a loop.
// Without motion (prefers-reduced-motion), everything is shown at once and nothing plays by itself.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const seen = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }),
  { rootMargin: '0px 0px -8% 0px' },
);
document.querySelectorAll('[data-rv]').forEach((el) => seen.observe(el));

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

for (const root of document.querySelectorAll<HTMLElement>('[data-play]')) {
  const scenes = [...root.querySelectorAll<HTMLElement>('[data-scn]')];
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-tab]')];
  const hold = Number(root.dataset.hold || 3200);
  const loop = root.dataset.loop !== 'off';
  let run = 0;
  let current = 0;
  let visible = false;

  const show = (i: number) => {
    current = i;
    scenes.forEach((s, k) => (s.hidden = k !== i));
    tabs.forEach((t, k) => t.setAttribute('aria-selected', String(k === i)));
  };
  const reset = (scene: HTMLElement) => {
    scene.querySelectorAll('[data-step]').forEach((el) => el.classList.remove('on', 'gone'));
    scene.querySelectorAll('[data-acts],[data-choice]').forEach((el) => el.classList.remove('press'));
  };
  const all = (scene: HTMLElement) => {
    scene.querySelectorAll('[data-step]').forEach((el) => el.classList.add(el.hasAttribute('data-transient') ? 'gone' : 'on'));
  };

  async function play(i: number) {
    const me = ++run;
    show(i);
    const scene = scenes[i];
    reset(scene);
    if (still) return all(scene);
    let last: Element | null = null;
    for (const el of scene.querySelectorAll<HTMLElement>('[data-step]')) {
      await wait(Number(el.dataset.d || 700));
      if (me !== run) return;
      if (last?.hasAttribute('data-transient')) last.classList.add('gone');
      if (el.hasAttribute('data-press')) {
        scene.querySelector(el.dataset.press === 'pick' ? '[data-choice]' : '[data-acts]')?.classList.add('press');
        await wait(420);
        if (me !== run) return;
      }
      el.classList.add('on');
      last = el;
    }
    if (!loop) return;
    await wait(hold);
    if (me !== run) return;
    if (!visible) { run++; return; }
    play((i + 1) % scenes.length);
  }

  tabs.forEach((t, k) => t.addEventListener('click', () => play(k)));
  if (still) { show(0); all(scenes[0]); continue; }
  show(0);
  new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting;
    if (visible && !was) play(current);
  }, { threshold: 0.3 }).observe(root);
}
