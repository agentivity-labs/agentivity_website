// The interfaces the agent builds in the conversation of the VibeApps page. With each one it shows what it found and asks; what the person
// does in it is their answer, and the agent goes on from there. The parts marked data-b arrive one after the other.
/** The finger of the film. It stops as soon as the visitor touches the screen. */
export interface Hand { tap(el: HTMLElement): Promise<void>; drag(el: HTMLElement, by: number, on: (x: number) => void): Promise<boolean> }
export interface Live { use(hand: Hand, wait: (ms: number) => Promise<void>): Promise<void>; /** Once the agent has done the work. */ after?(): void; stop?(): void; /** Time it stays in front of the phone before it goes in the conversation. */ show?: number }
/** `answer` takes the number of the answer, and what it says when the person has set something. */
type Make = (el: HTMLElement, t: Record<string, any>, answer: (i: number, value?: string) => void) => Live | Promise<Live>;

const $ = <T extends Element = HTMLElement>(el: Element, q: string) => el.querySelector<T>(q)!;
const all = <T extends Element = HTMLElement>(el: Element, q: string) => [...el.querySelectorAll<T>(q)];
const choose = (el: HTMLElement, buttons: HTMLElement[], on: (i: number) => void) => buttons.forEach((b, i) => b.addEventListener('click', () => { if (el.classList.contains('is-answered')) return; el.classList.add('is-answered'); b.classList.add('is-it'); on(i); }));
const check = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 8.500l3 3 6-7"/></svg>';
const face = (n: number) => `<img src="/media/process/faces/face${String(n).padStart(2, '0')}.jpg" alt="">`;
const line = (points: number[][]) => points.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = points[i - 1], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join('');

const fleet: Make = async (el, t, answer) => {
  el.innerHTML = `<div class="wf-map" data-b><div class="wf-view"></div>
    <p class="wf-pin is-closed" data-at="closed">${t.closed}</p>${t.stops.map((s: string, i: number) => `<p class="wf-pin is-stop" data-at="stop${i}"><i>${i + 1}</i>${s}</p>`).join('')}<p class="wf-pin is-truck" data-at="truck">${face(t.photo)}</p>
    ${t.ways.map(([a, b]: string[], i: number) => `<button type="button" class="wf-pin is-way is-way${i}" data-at="way${i}"><strong>${a}</strong><small>${b}</small></button>`).join('')}</div>
    <div class="wf-top" data-b><i class="w-face">${face(t.photo)}</i><span><strong>${t.who}</strong><small>${t.load}</small></span><em>${t.state[0]}</em></div>`;
  const map = $(el, '.wf-map'), pins = all(el, '.wf-pin'), buttons = all(el, 'button'), state = $(el, '.wf-top em');
  const view = (await import('./vibeapps-city')).city($(el, '.wf-view'), () => map.classList.contains('is-put'), (at) => pins.forEach((p) => { const q = at[p.dataset.at!], up = p.matches('.is-truck, .is-stop') ? 1 : .5; const x = q.x - p.offsetWidth / 2; p.style.left = `${p.matches('.is-way') && !el.classList.contains('is-answered') ? Math.max(9, Math.min(map.offsetWidth - p.offsetWidth - 9, x)) : x}px`; p.style.top = `${q.y - p.offsetHeight * up}px`; }), (i) => { pins.find((p) => p.dataset.at === `stop${i}`)!.classList.add('is-done'); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) view.whole();
  choose(el, buttons, (i) => { view.choose(i); el.classList.add(`is-by${i}`); answer(i); });
  return { stop: view.stop, show: 1500, use: (hand) => hand.tap(buttons[0]), after: () => { view.drive(); state.textContent = t.state[1]; state.classList.add('is-good'); } };
};

const invoice: Make = (el, t, answer) => {
  el.innerHTML = `<header data-b><i class="w-logo">N</i><div><strong>${t.who}</strong><span>${t.ref}</span></div><div class="is-right"><strong>${t.total}</strong><span class="w-due">${t.due}</span></div></header>
    <div class="wi-table"><div class="wi-head" data-b><span></span><span>${t.cols[0]}</span><span>${t.cols[1]}</span></div>${t.rows.map(([a, b, c]: string[], i: number) => `<div data-b class="${i ? '' : 'is-off'}"><span>${a}</span><span>${b}</span><span>${c}${i ? check : ''}</span></div>`).join('')}</div>
    <div class="wi-gap" data-b><span>${t.gap[0]}<small>${t.gap[1]}</small></span><b>${t.gap[2]}</b></div>
    <div class="w-acts" data-b><button type="button" class="is-main">${t.acts[0]}</button><button type="button">${t.acts[1]}</button></div>`;
  const buttons = all(el, 'button'); choose(el, buttons, answer);
  return { use: (hand) => hand.tap(buttons[0]) };
};

const machine: Make = (el, t, answer) => {
  const y = (v: number) => 132 - v * 13, past = [2.9, 3.1, 2.8, 3.2, 3, 3.4, 3.2, 3.7, 3.6, 4.1, 4, 4.5, 4.4, 5, 5.1, 5.6, 5.7, 6.2].map((v, i) => [i * 11.5, y(v)]), end = past.at(-1)!, next = [end, [228, y(6.7)], [254, y(7.400)], [280, y(8.300)], [300, y(9.100)]];
  el.innerHTML = `<header data-b><i class="w-logo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg></i><div><strong>${t.name}</strong><span>${t.what}</span></div><em class="w-live"><i></i>${t.live}</em></header>
    <div class="wm-now" data-b><b>6,2<small>mm/s</small></b><span>${t.trend}</span></div>
    <svg class="wm-chart" data-b viewBox="0 0 326 160"><defs><linearGradient id="wmf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FF9F2E" stop-opacity=".42"/><stop offset="1" stop-color="#FF9F2E" stop-opacity="0"/></linearGradient></defs>
      ${[2, 4, 6, 8].map((v) => `<path class="g" d="M0 ${y(v)}H300"/><text x="326" y="${y(v) + 4}">${v}</text>`).join('')}<rect class="z" x="${end[0]}" y="8" width="${300 - end[0]}" height="124"/>
      <path class="lim" d="M0 ${y(7.1)}H300"/><text class="limt" x="0" y="${y(7.1) - 6}">${t.limit}</text><path fill="url(#wmf)" d="${line(past)}V132H0z"/><path class="p" pathLength="1" d="${line(past)}"/><path class="n" d="${line(next)}"/><circle cx="${end[0]}" cy="${end[1]}" r="5"/><circle class="x" cx="247" cy="${y(7.1)}" r="5"/>
      ${t.hours.map((h: string, i: number) => `<text class="h" x="${[0, 98, end[0], 300][i]}" y="154" text-anchor="${['start', 'middle', 'middle', 'end'][i]}">${h}</text>`).join('')}</svg>
    <div class="wm-slots">${t.slots.map(([a, b, c]: string[], i: number) => `<button type="button" data-b><i></i><span><strong>${a}</strong><small>${b}</small></span><b class="${i ? 'is-bad' : 'is-good'}">${c}</b></button>`).join('')}</div>`;
  if (document.documentElement.lang.startsWith('en')) $(el, '.wm-now b').firstChild!.textContent = '6.2';
  const buttons = all(el, 'button'); choose(el, buttons, answer);
  return { use: (hand) => hand.tap(buttons[0]) };
};

const contract: Make = (el, t, answer) => {
  el.innerHTML = `<header data-b><div><strong>${t.title}</strong><span>${t.ref}</span></div><em class="w-risk">${t.risk}</em></header>
    <div class="wc-page" data-b><h5 data-b>${t.article}</h5><p data-b>${t.before} <del>${t.del} </del><ins>${t.ins}</ins> ${t.after}</p></div>
    <div class="wc-why" data-b>${check}<span>${t.why}</span></div>
    <div class="w-acts is-half" data-b><button type="button" class="is-main">${t.acts[0]}</button><button type="button">${t.acts[1]}</button></div>`;
  const buttons = all(el, 'button'); choose(el, buttons, (i) => { el.classList.add(i ? 'is-kept' : 'is-changed'); answer(i); });
  return { use: (hand) => hand.tap(buttons[0]) };
};

const interview: Make = (el, t, answer) => {
  const busy = [[[0, 1.5], [3, 1], [5, 1]], [[0, 1], [2.5, 1.5], [5, 2]], [[.5, 1], [2.5, 1], [5.500, 1]]], free = [[1.5, 1], [4, 1]], top = (h: number) => 30 + h * 30;
  el.innerHTML = `<header data-b><i class="w-face">${face(t.photo)}</i><div><strong>${t.name}</strong><span>${t.role}</span></div><em class="w-ok">${t.stage}</em></header>
    <div class="wr-facts" data-b>${t.facts.map((f: string) => `<span>${check}${f}</span>`).join('')}</div>
    <div class="wr-day" data-b><h5>${t.day}</h5><div class="wr-grid">${[9, 10, 11, 12, 13, 14, 15].map((h, i) => `<u style="top:${top(i)}px">${t.hour.replace('{h}', String(h))}</u>`).join('')}
      ${t.team.map(([n, f]: [string, number], c: number) => `<div class="wr-who" style="--c:${c}"><i class="w-face">${face(f)}</i>${n}</div>${busy[c].map(([h, l]) => `<s style="--c:${c};top:${top(h)}px;height:${l * 30 - 3}px"></s>`).join('')}`).join('')}
      ${free.map(([h, l], i) => `<button type="button" data-b style="top:${top(h)}px;height:${l * 30 - 2}px">${t.slots[i]}</button>`).join('')}</div></div>`;
  const buttons = all(el, 'button'); choose(el, buttons, answer);
  return { use: (hand) => hand.tap(buttons[0]) };
};

const discount: Make = (el, t, answer) => {
  const margin = [20.5, 23.9, 30], tall = (m: number) => m * 4.4;
  el.innerHTML = `<header data-b><i class="w-face">${face(t.photo)}</i><div><strong>${t.who}</strong><span>${t.role}</span></div><div class="is-right"><strong>${t.deal}</strong><span>${t.client}</span></div></header>
    <blockquote data-b>${t.quote}</blockquote>
    <div class="wd-chart" data-b><h5>${t.chart}</h5><div class="wd-rule" style="bottom:${tall(22) + 52}px"><span>${t.rule}</span></div>${t.options.map(([a, b]: string[], i: number) => `<button type="button" data-b class="is-${['low', 'best', 'high'][i]}"><b>${b}</b><i style="height:${tall(margin[i])}px"></i><strong>${a}</strong></button>`).join('')}</div>
    <p class="wd-tip" data-b>${check}<span>${t.tip}</span></p>`;
  const buttons = all(el, 'button'); choose(el, buttons, answer);
  return { use: (hand) => hand.tap(buttons[1]) };
};

const stock: Make = (el, t, answer) => {
  const left = [28, 23, 17, 8, 0, 0, 0]; let count = 36;
  el.innerHTML = `<div class="ws-photo" data-b><img src="/media/apps/phone/wine.webp" alt=""><div><strong>${t.name}</strong><span>${t.from}</span></div></div>
    <div class="ws-bars" data-b><h5>${t.chart}<em>${t.out}</em></h5><div>${left.map((v, i) => `<span class="${v ? '' : 'is-out'}"><b>${v}</b><i style="height:${v ? v * 2 : 3}px"></i>${t.days[i]}</span>`).join('')}</div></div>
    <div class="ws-count" data-b><span><strong>${t.order}</strong><small></small></span><div><button type="button" aria-label="−">−</button><b></b><button type="button" aria-label="+">+</button></div></div>
    <div class="ws-slide" data-b><i></i><span>${t.slide}</span><button type="button" aria-label="${t.slide}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>`;
  const [less, more, knob] = all<HTMLButtonElement>(el, 'button'), rail = $(el, '.ws-slide'), room = () => rail.clientWidth - knob.offsetWidth - 10; let x = 0;
  const show = () => { $(el, '.ws-count div b').textContent = String(count); $(el, '.ws-count small').textContent = t.covers.replace('{n}', String(count / 6)); };
  const set = (v: number) => { x = Math.max(0, Math.min(room(), v)); knob.style.transform = `translateX(${x}px)`; rail.style.setProperty('--k', String(x / room())); };
  const done = () => { if (el.classList.contains('is-answered')) return; if (x < room() * .85) { set(0); return; } set(room()); el.classList.add('is-answered'); answer(0, String(count)); };
  less.addEventListener('click', () => { count = Math.max(12, count - 6); show(); }); more.addEventListener('click', () => { count = Math.min(72, count + 6); show(); }); show();
  let from = 0, held = false; const size = () => rail.getBoundingClientRect().width / rail.offsetWidth;
  knob.addEventListener('pointerdown', (e) => { if (el.classList.contains('is-answered')) return; held = true; from = e.clientX - x * size(); knob.setPointerCapture(e.pointerId); });
  knob.addEventListener('pointermove', (e) => { if (held) set((e.clientX - from) / size()); }); knob.addEventListener('pointerup', () => { if (held) { held = false; done(); } });
  knob.addEventListener('keydown', (e) => { if (e.key === 'Enter') { set(room()); done(); } });
  return { async use(hand, wait) { await hand.tap(more); await wait(260); if (await hand.drag(knob, room(), set)) done(); }, after: () => all(el, '.ws-bars span').forEach((s, i) => { const v = left[i] || count - (i - 4) * 6; $(s, 'b').textContent = String(v); $(s, 'i').style.height = `${v * Math.min(2, 74 / count)}px`; if (!left[i]) { s.classList.remove('is-out'); s.classList.add('is-in'); } const e = $(el, '.ws-bars em'); e.textContent = t.fixed; e.classList.add('is-in'); }) };
};

const post: Make = (el, t, answer) => {
  const photos = ['dish', 'dish-close', 'dish-detail'];
  el.innerHTML = `<header data-b><i class="w-logo">V</i><div><strong>${t.name}</strong><span>${t.place}</span></div></header>
    <div class="wp-photo" data-b>${photos.map((p, i) => `<img class="${i ? '' : 'is-on'}" src="/media/apps/phone/${p}.webp" alt="">`).join('')}</div>
    <div class="wp-row">${photos.map((p, i) => `<button type="button" data-b class="${i ? '' : 'is-on'}" aria-label="${t.photo} ${i + 1}"><img src="/media/apps/phone/${p}.webp" alt=""></button>`).join('')}<p data-b><b>${t.score[0]}</b>${t.why[0]}</p></div>
    <p class="wp-text" data-b>${t.text}</p>
    <div class="w-acts" data-b><button type="button" class="is-main">${t.act}</button></div>`;
  const thumbs = all(el, '.wp-row button'), big = all(el, '.wp-photo img'), go = $(el, '.is-main'), note = $(el, '.wp-row p'); let on = 0;
  thumbs.forEach((b, i) => b.addEventListener('click', () => { if (el.classList.contains('is-answered')) return; on = i; [thumbs, big].forEach((l) => l.forEach((x, j) => x.classList.toggle('is-on', i === j))); note.innerHTML = `<b>${t.score[i]}</b>${t.why[i]}`; }));
  go.addEventListener('click', () => { if (el.classList.contains('is-answered')) return; el.classList.add('is-answered'); go.classList.add('is-it'); answer(on); });
  return { async use(hand, wait) { await hand.tap(thumbs[1]); await wait(650); await hand.tap(go); } };
};

export const widgets: Record<string, Make> = { fleet, invoice, machine, contract, interview, discount, stock, post };
