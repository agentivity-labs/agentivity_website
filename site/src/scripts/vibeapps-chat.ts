// The conversation that plays on the phone of the VibeApps page: a request, the agent that checks what it needs and builds an interface to ask
// its question, the answer given in it by the finger of the film or by the visitor, and the agent that goes on with it.
import { widgets, type Hand, type Live } from './vibeapps-widgets';

const root = document.querySelector<HTMLElement>('.vc');
if (root) {
  const $ = <T extends Element = HTMLElement>(q: string) => root.querySelector<T>(q)!;
  const data = JSON.parse($('script[type="application/json"]').textContent!);
  const stage = $('.vp-stage'), body = $('.vp-phone'), screen = $('.vp-screen'), float = $('.vp-float'), thread = $('.pc-thread'), type = $('.pc-type'), send = $('.pc-send'), finger = $('.vp-finger'), cases = [...root.querySelectorAll<HTMLElement>('.vc-cases button')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, over = Symbol('over');
  let live: Live | null = null, run = 0, seen = false, touched = 0, inside = false, shown = 0, device: ReturnType<typeof import('./vibeapps-phone')['phone']> | null = null;

  const next = () => new Promise<number>((done) => requestAnimationFrame(done));
  type Wait = (ms: number) => Promise<void>;
  /** Waits, holds while the phone is off screen, and ends when another case has taken over. */
  const waiter = (me: number): Wait => async (ms) => { let left = ms, last = performance.now(); while (left > 0 || !seen) { const now = await next(); if (me !== run) throw over; if (seen) left -= now - last; last = now; } if (me !== run) throw over; };
  const tween = async (ms: number, wait: Wait, on: (k: number) => void) => { const start = performance.now(); for (let k = 0; k < 1;) { await wait(1); k = Math.min(1, (performance.now() - start) / ms); on(k); } };
  const write = (el: HTMLElement, text: string, ms: number, wait: Wait) => tween(ms, wait, (k) => { el.textContent = text.slice(0, Math.ceil(k * text.length)); });
  const scroll = (to: number, wait: Wait, ms = 380) => { const from = thread.scrollTop, end = Math.max(0, Math.min(to, thread.scrollHeight - thread.clientHeight)); if (calm) { thread.scrollTop = end; return Promise.resolve(); } return tween(ms, wait, (k) => { thread.scrollTop = from + (end - from) * (1 - (1 - k) ** 3); }); };
  const node = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
  /** Where an element is on the screen of the phone, in its own pixels, however the phone is turned. */
  const place = (el: HTMLElement) => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2; for (let e: HTMLElement | null = el; e && e !== screen; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; if (e === thread) y -= thread.scrollTop; } return { x, y }; };

  const hand = (me: number, wait: Wait): Hand => {
    const off = () => { if (me !== run) throw over; return !!touched; };
    const come = async (el: HTMLElement) => { const p = place(el); finger.style.left = `${p.x}px`; finger.style.top = `${p.y}px`; finger.classList.add('is-on'); await wait(330); return !off(); };
    return {
      async tap(el) { if (off() || !await come(el)) return; finger.classList.add('is-down'); el.classList.add('is-pressed'); await wait(150); finger.classList.remove('is-down', 'is-on'); el.classList.remove('is-pressed'); if (!off()) el.click(); },
      async drag(el, by, on) { if (off() || !await come(el)) return false; finger.classList.add('is-down'); const from = place(el).x; await tween(620, wait, (k) => { if (off()) return; const x = by * (.5 - Math.cos(k * Math.PI) / 2); on(x); finger.style.left = `${from + x}px`; }); finger.classList.remove('is-down', 'is-on'); return !off(); },
    };
  };

  /** The agent builds the interface in front of the phone, part by part, then puts it in its place in the conversation. */
  const build = async (box: HTMLElement, slot: HTMLElement, wait: Wait, show = 0) => {
    const parts = [...box.querySelectorAll<HTMLElement>('[data-b]')], p = place(slot);
    box.classList.add('is-building'); box.style.top = `${p.y - slot.offsetHeight / 2}px`; float.append(box);
    await wait(170); const gap = Math.min(95, 760 / parts.length);
    for (const part of parts) { part.classList.add('is-put'); await wait(gap); }
    await wait(330 + show); box.classList.add('is-home'); await wait(340);
    box.classList.remove('is-building', 'is-home'); box.style.top = ''; slot.append(box); slot.style.height = '';
  };

  const open = (item: any) => {
    live?.stop?.(); live = null;
    thread.textContent = ''; thread.scrollTop = 0; float.textContent = ''; type.textContent = '';
    root.style.setProperty('--tone', item.tone); body.classList.toggle('is-dark', !!item.dark);
    $('.pc-app strong').textContent = item.app; $('.pc-icon').innerHTML = cases[data.items.indexOf(item)].querySelector('i')!.innerHTML;
  };

  const turn = async (i: number, me: number) => {
    const wait = waiter(me), item = data.items[i];
    cases.forEach((c, j) => { if (j === i) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current'); });
    const row = cases[i].parentElement!; row.scrollTo({ left: cases[i].offsetLeft - row.clientWidth / 2 + cases[i].offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' });
    finger.classList.remove('is-on', 'is-down'); touched = 0; device?.face(0);
    if (i !== shown && device) { await device.flip(() => { if (me === run) open(item); }); if (me !== run) throw over; } else open(item);
    shown = i;
    if (!calm) { await write(type, item.ask, 380, wait); send.classList.add('is-down'); await wait(120); send.classList.remove('is-down'); }
    type.textContent = '';
    const ask = node('<p class="pc-ask"></p>'), reply = node(`<div class="pc-reply"><img class="pc-face" src="/media/home/desk-agent-visor.webp" alt=""><div><ul class="pc-steps">${item.steps.map(() => '<li><i></i><span></span></li>').join('')}</ul><p class="pc-say"></p></div></div>`), slot = node('<div class="pc-slot"></div>'), work = node('<p class="pc-work"><i></i></p>');
    ask.textContent = item.ask; thread.append(ask, reply);
    const steps = [...reply.querySelectorAll<HTMLElement>('li')], say = reply.querySelector<HTMLElement>('.pc-say')!;
    steps.forEach((s, j) => { s.querySelector('span')!.textContent = item.steps[j]; });
    for (const s of steps) { s.classList.add('is-on'); if (!calm) await wait(210); s.classList.add('is-done'); }
    if (calm) say.textContent = item.say; else await write(say, item.say, 460, wait);
    let given: { i: number; value: string } | null = null;
    const box = node(`<div class="pw pw-${item.key}" role="group"></div>`); box.setAttribute('aria-label', item.chip);
    const mine = await widgets[item.key](box, item.t, (k, value = '') => { given ??= { i: k, value }; });
    if (me !== run) { mine.stop?.(); throw over; }
    live = mine;
    slot.append(box); thread.append(slot); slot.style.height = `${box.offsetHeight}px`; box.remove();
    work.append(data.building); thread.append(work);
    await scroll(slot.offsetTop + slot.offsetHeight + 44 - thread.clientHeight, wait, 260);
    if (calm) { box.querySelectorAll('[data-b]').forEach((p) => p.classList.add('is-put')); slot.append(box); } else await build(box, slot, wait, mine.show);
    work.remove(); device?.face(1);
    if (!calm) { await wait(900); await mine.use(hand(me, wait), wait); }
    // The visitor may be the one who answers: the film waits for them.
    while (!given && (calm || (touched && performance.now() - touched < 15000))) await wait(100);
    if (!given) return;
    // What the agent does next is the same for every answer, unless the answer says otherwise.
    const { i: k, value } = given as { i: number; value: string }, [said, result, title, detail, doing = item.doing] = item.answers[k].map((s: string) => s.replace('{n}', value));
    await wait(380);
    const mineAsk = node('<p class="pc-ask"></p>'), then = node('<div class="pc-reply"><img class="pc-face" src="/media/home/desk-agent-visor.webp" alt=""><div><ul class="pc-steps"><li class="is-on"><i></i><span></span></li></ul><p class="pc-say"></p></div></div>'), receipt = node('<div class="pc-receipt"><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 8.500l3 3 6-7"/></svg></i><span><strong></strong><small></small></span></div>');
    mineAsk.textContent = said; then.querySelector('li span')!.textContent = doing; thread.append(mineAsk, then);
    await scroll(1e5, wait); if (!calm) await wait(480);
    then.querySelector('li')!.classList.add('is-done'); mine.after?.();
    const last = then.querySelector<HTMLElement>('.pc-say')!; last.textContent = result; receipt.querySelector('strong')!.textContent = title; receipt.querySelector('small')!.textContent = detail; then.lastElementChild!.append(receipt); last.style.minHeight = `${last.offsetHeight}px`;
    if (calm) { await scroll(1e5, wait); return; }
    void scroll(1e5, wait).catch(() => {}); await write(last, result, 480, wait); await wait(item.rest ?? 2100);
    while (touched && inside && performance.now() - touched < 5000) await wait(200);
  };
  const play = async (i: number) => { const me = ++run; try { for (;; i = (i + 1) % data.items.length) { try { await turn(i, me); if (calm) return; } catch (e) { if (e === over) throw e; /* A device without 3D: the next case. */ await waiter(me)(300); } } } catch (e) { if (e !== over) throw e; } };

  thread.addEventListener('pointerdown', (e) => { if ((e.target as Element).closest('.pw')) { touched = performance.now(); finger.classList.remove('is-on', 'is-down'); } });
  thread.addEventListener('keydown', () => { touched = performance.now(); finger.classList.remove('is-on', 'is-down'); });
  stage.addEventListener('pointerenter', () => { inside = true; }); stage.addEventListener('pointerleave', () => { inside = false; });
  cases.forEach((c, i) => c.addEventListener('click', () => void play(i)));
  let begun = false;
  new IntersectionObserver(async ([entry]) => { seen = entry.isIntersecting; if (!seen || begun) return; begun = true; void import('./vibeapps-city'); try { device = (await import('./vibeapps-phone')).phone(stage, body, calm); } catch { /* The phone drawn in CSS stays. */ } if (!run) void play(0); }, { threshold: .15 }).observe(stage);
}
