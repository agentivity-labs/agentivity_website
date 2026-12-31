// The drawings of the Assistant page, made in the page's own font, in the language of the Agents page: a pale ground of hexagons, blue hexagons
// for the agents, round nodes for what they use, curves between them; and the same in relief, on a dark ground, for a team of teams.
export type Point = [number, number];
export interface Node { key: string; at: Point; kind?: 'hex' | 'round' | 'photo' | 'diamond'; r?: number; icon?: string; logo?: { d: string; c: string }; label: string; sub?: string; above?: boolean }
export interface Drawing { w: number; h: number; font: number; nodes: Node[]; links: [string, string, string?][] }

export const PHOTO = '/media/process/faces/face04.jpg';
/** Signs drawn with lines, on a 24px grid. */
export const ICONS: Record<string, string> = {
  star: '<path d="M12 3c.9 5.600 3.400 8.100 9 9-5.600.9-8.100 3.400-9 9-.9-5.600-3.400-8.100-9-9 5.600-.9 8.100-3.400 9-9z"/>',
  form: '<rect x="5" y="3.500" width="14" height="17" rx="2"/><path d="M8.500 8h7M8.500 12h7M8.500 16h3.500"/>',
  tag: '<path d="M12.500 3.500H20v7.500l-9 9L3.500 12.500z"/><circle cx="16" cy="7.700" r="1.200"/>',
  pen: '<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z"/><path d="m13.500 7 3.500 3.500"/>',
  table: '<rect x="3.500" y="5" width="17" height="14" rx="1.500"/><path d="M3.500 10h17M3.500 14.500h17M9.500 10v9"/>',
  people: '<circle cx="12" cy="8" r="3.200"/><path d="M5.500 20c.6-4 3-6 6.500-6s5.900 2 6.500 6"/><path d="M4.500 11.500a2.300 2.300 0 1 1 1.700-4M19.500 11.500a2.300 2.300 0 1 0-1.700-4"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
  search: '<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800"/>',
  check: '<path d="m5 12.500 4.700 4.700L19.500 7"/>',
  split: '<path d="M4 12h5M9 12l4-6h7M9 12l4 6h7M17 3l3 3-3 3M17 15l3 3-3 3"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  book: '<path d="M4 5.500c2.700-.8 5.400-.6 8 1v13c-2.600-1.600-5.300-1.800-8-1zM20 5.500c-2.700-.8-5.400-.6-8 1v13c2.600-1.600 5.300-1.800 8-1z"/>',
  box: '<path d="m12 3 8 4.300v9.400L12 21l-8-4.300V7.300z"/><path d="m4 7.300 8 4.400 8-4.400M12 11.700V21"/>',
  truck: '<path d="M3 6h11v11H3zM14 10h4l3 3.500V17h-7"/><circle cx="7.500" cy="18" r="1.800"/><circle cx="17" cy="18" r="1.800"/>',
  back: '<path d="M8 5 4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11H8"/>',
  swap: '<path d="M4 8h14M14.500 4.500 18 8l-3.500 3.500M20 16H6M9.500 12.500 6 16l3.500 3.500"/>',
  bolt: '<path d="M13.500 3 5 13.500h6L10.500 21 19 10.500h-6z"/>',
  apps: '<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
  shield: '<path d="M12 3 5 6v5c0 4.500 3 8.300 7 10 4-1.700 7-5.500 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
};

/** A shape with rounded corners. */
export function rounded(points: Point[], radius: number): string {
  return points.map(([x, y], i) => {
    const [px, py] = points[(i + points.length - 1) % points.length], [nx, ny] = points[(i + 1) % points.length], a = Math.hypot(px - x, py - y), b = Math.hypot(nx - x, ny - y), r = Math.min(radius, a / 2, b / 2);
    return `${i ? 'L' : 'M'}${(x + (px - x) * r / a).toFixed(1)} ${(y + (py - y) * r / a).toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${(x + (nx - x) * r / b).toFixed(1)} ${(y + (ny - y) * r / b).toFixed(1)}`;
  }).join('') + 'Z';
}
const ring = (r: number, n = 6, from = -90, flat = 1): Point[] => Array.from({ length: n }, (_, i) => { const a = (from + i * 360 / n) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a) * flat]; });
const sign = (icon: string, size: number, color: string, flat = 1) => `<g transform="scale(${size / 24} ${size / 24 * flat}) translate(-12 -12)" fill="none" stroke="${color}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon] ?? ''}</g>`;
const safe = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** The colours, once in the page. */
export const DEFS = `<defs>
<linearGradient id="as-bg" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#FBFCFF"/><stop offset="1" stop-color="#E3EDFF"/></linearGradient>
<linearGradient id="as-soft" x2="0" y2="1"><stop offset="0" stop-color="#F7FAFF"/><stop offset="1" stop-color="#DCE8FF"/></linearGradient>
<linearGradient id="as-lead" x2="0" y2="1"><stop offset="0" stop-color="#3F7DF0"/><stop offset="1" stop-color="#1A55CC"/></linearGradient>
<linearGradient id="as-top" x2="1" y2="1"><stop offset="0" stop-color="#8DB6FF"/><stop offset="1" stop-color="#3F7DF0"/></linearGradient>
<linearGradient id="as-side" x2="1"><stop offset="0" stop-color="#1A4FC0"/><stop offset=".5" stop-color="#2A66DE"/><stop offset="1" stop-color="#123C98"/></linearGradient>
<linearGradient id="as-slab" x2="1" y2="1"><stop offset="0" stop-color="#25324A"/><stop offset="1" stop-color="#161D2B"/></linearGradient>
<radialGradient id="as-glow"><stop offset="0" stop-color="#4D8DFF" stop-opacity=".5"/><stop offset=".5" stop-color="#4D8DFF" stop-opacity=".2"/><stop offset="1" stop-color="#4D8DFF" stop-opacity="0"/></radialGradient>
<radialGradient id="as-shade"><stop offset="0" stop-color="#1F4FB0" stop-opacity=".32"/><stop offset=".6" stop-color="#1F4FB0" stop-opacity=".12"/><stop offset="1" stop-color="#1F4FB0" stop-opacity="0"/></radialGradient>
<radialGradient id="as-clear"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<clipPath id="as-round" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath></defs>`;

/** The pale ground of hexagons. */
export function ground(w: number, h: number, size = 150): string {
  const dx = size * .866 * 2, dy = size * 1.5; let d = '';
  for (let row = -1; row * dy < h + size; row++) for (let x = (row & 1 ? dx / 2 : 0) - dx; x < w + dx; x += dx) { const p = ring(size).map(([a, b]) => [a + x, b + row * dy]); d += `M${p[5][0].toFixed(0)} ${p[5][1].toFixed(0)}L${p[0].map((n) => n.toFixed(0)).join(' ')}L${p[1].map((n) => n.toFixed(0)).join(' ')}L${p[2].map((n) => n.toFixed(0)).join(' ')}`; }
  return `<rect width="${w}" height="${h}" fill="url(#as-bg)"/><path d="${d}" fill="none" stroke="#B4CCF8" stroke-width="2" opacity=".42"/><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * .56}" ry="${h * .62}" fill="url(#as-clear)"/>`;
}

const size = (n: Node) => n.r ?? (n.kind === 'round' || n.kind === 'photo' ? 40 : 54);
/** A curve from a node to another: sideways when they are side by side, else from the foot of one to the head of the other. */
function curve(a: Node, b: Node): string {
  const [x, y] = a.at, [X, Y] = b.at, ra = size(a), rb = size(b), side = (b.above === false || a.kind === 'diamond' || Math.abs(Y - y) < Math.abs(X - x) * .62) && (Math.abs(Y - y) < ra + rb || (a.kind === 'diamond' && Math.abs(X - x) > Math.abs(Y - y)) || b.above === false);
  if (side) { const s = Math.sign(X - x), from = x + s * ra * .9, to = X - s * rb * .98, m = (to - from) / 2; return `M${from} ${y}C${from + m} ${y} ${to - m} ${Y} ${to} ${Y}`; }
  const from = y + ra * .9, to = Y - rb * .98, m = (to - from) / 2; return `M${x} ${from}C${x} ${from + m} ${X} ${to - m} ${X} ${to}`;
}
function node(n: Node, i: number, font: number): string {
  const r = size(n), shape = n.kind === 'round' || n.kind === 'photo' ? `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z` : n.kind === 'diamond' ? rounded(ring(r, 4), r * .22) : rounded(ring(r), r * .2);
  const inner = n.kind === 'photo' ? `<image href="${PHOTO}" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#as-round)"/><path d="${shape}" fill="none" stroke="#1F5FD6" stroke-width="2.500"/>`
    : n.kind === 'round' ? `<path d="${shape}" fill="${n.logo ? '#fff' : 'url(#as-soft)'}" stroke="#A9C4F6" stroke-width="2"/>${n.logo ? `<g transform="scale(${r * .95 / 24}) translate(-12 -12)"><path d="${n.logo.d}" fill="${n.logo.c}"/></g>` : sign(n.icon!, r * .95, '#1F5FD6')}`
    : n.kind === 'diamond' ? `<path d="${shape}" fill="#fff" stroke="#3F7DF0" stroke-width="2.500"/>${sign(n.icon!, r * .8, '#1F5FD6')}`
    : `<path d="${shape}" fill="url(#as-lead)"/><path d="${rounded(ring(r * .9), r * .18)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.800"/>${sign(n.icon!, r * .92, '#fff')}`;
  const lines = [n.label, n.sub].filter(Boolean) as string[], y = n.above ? -r - 14 - (lines.length - 1) * font * 1.15 : r + font * 1.25;
  const text = lines.map((line, k) => `<text y="${(y + k * font * 1.15).toFixed(1)}" font-size="${k ? font * .82 : font}" font-weight="${k ? 600 : 700}" fill="${k ? '#1F5FD6' : '#0F1114'}" text-anchor="middle" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${safe(line)}</text>`).join('');
  return `<g class="as-n" data-key="${n.key}" style="--i:${i}" transform="translate(${n.at[0]} ${n.at[1]})"><circle class="as-n-glow" r="${r * 2.100}" fill="url(#as-glow)"/><path class="as-n-ghost" d="${shape}" fill="#fff" fill-opacity=".7" stroke="#7FA6EE" stroke-width="2" stroke-dasharray="6 7"/><g class="as-n-body"><ellipse cy="${r * 1.020}" rx="${r * .95}" ry="${r * .26}" fill="url(#as-shade)"/><path class="as-n-core" d="${shape}" fill="#fff"/>${inner}<path class="as-n-ring" d="${n.kind === 'round' || n.kind === 'photo' ? `M0 ${-r - 6}A${r + 6} ${r + 6} 0 1 1 0 ${r + 6}A${r + 6} ${r + 6} 0 1 1 0 ${-r - 6}Z` : rounded(ring(r * 1.140, n.kind === 'diamond' ? 4 : 6), r * .22)}" fill="none" stroke="#1F5FD6" stroke-width="3"/></g><g class="as-n-text">${text}</g></g>`;
}
/** A drawing of agents and of what they use. */
export function draw(d: Drawing, kind: string): string {
  const by = new Map(d.nodes.map((n) => [n.key, n])), order = d.nodes.map((n) => n.key);
  const links = d.links.map(([a, b, word]) => { const path = curve(by.get(a)!, by.get(b)!), [p, q] = [by.get(a)!.at, by.get(b)!.at], wide = d.w > 700, [x, y] = [p[0] + (q[0] - p[0]) * (wide ? .57 : .5), p[1] + (q[1] - p[1]) * (wide ? .68 : .5)]; return { b, html: `<g class="as-w" data-key="${b}" style="--i:${order.indexOf(b)}"><path class="as-w-line" d="${path}" pathLength="1"/><path class="as-w-run" d="${path}" pathLength="1"/></g>`, word: word ? `<g class="as-w-word" transform="translate(${x} ${y})"><rect x="${-word.length * 6 - 14}" y="-17" width="${word.length * 12 + 28}" height="34" rx="17" fill="#fff" stroke="#A9C4F6" stroke-width="1.500"/><text y="6.500" text-anchor="middle" font-size="19" font-weight="700" fill="#1F5FD6">${safe(word)}</text></g>` : '' }; });
  return `<svg class="as-draw as-draw-${kind}" viewBox="0 0 ${d.w} ${d.h}" aria-hidden="true">${ground(d.w, d.h, d.w > 700 ? 150 : 90)}${links.map((l) => l.html).join('')}${links.map((l) => l.word).join('')}<circle class="as-spark" r="8" fill="#fff" stroke="#1F5FD6" stroke-width="4"/>${d.nodes.map((n, i) => node(n, i, d.font)).join('')}</svg>`;
}

// ---------- in relief: a team of teams
export interface Team { name: string; kind: string; members: { name: string; icon: string; auto?: string }[] }
function prism(x: number, y: number, r: number, h: number, icon: string, flat = .58, box = false): string {
  const top = ring(r, box ? 4 : 6, 0, flat), p = (q: Point, down = 0) => `${q[0].toFixed(1)} ${(q[1] + down).toFixed(1)}`, side = box ? [top[2], top[1], top[0]] : [top[3], top[2], top[1], top[0]];
  return `<g transform="translate(${x} ${y})"><ellipse cy="${h + r * .12}" rx="${r * 1.500}" ry="${r * .8}" fill="url(#as-glow)"/><path d="M${side.map((q) => p(q)).join('L')}L${[...side].reverse().map((q) => p(q, h)).join('L')}Z" fill="${box ? '#D5E3FF' : 'url(#as-side)'}" stroke="${box ? '#D5E3FF' : '#1A4FC0'}" stroke-width="3" stroke-linejoin="round"/><path d="${rounded(top, r * .1)}" fill="${box ? '#fff' : 'url(#as-top)'}" stroke="#BBD3FF" stroke-width="1.500"/>${sign(icon, r * .95, box ? '#1F5FD6' : '#fff', flat + .1)}</g>`;
}
function slab(x: number, y: number, a: number, h: number): string {
  const shape = rounded([[0, -a * .58], [a, 0], [0, a * .58], [-a, 0]], a * .16); let s = '';
  for (let k = h; k > 0; k -= 2) s += `<path d="${shape}" transform="translate(0 ${k})" fill="${k > h - 4 ? '#4D8DFF' : '#101826'}"/>`;
  return `<g transform="translate(${x} ${y})"><ellipse cy="${h + 16}" rx="${a * 1.150}" ry="${a * .72}" fill="url(#as-glow)" opacity=".55"/>${s}<path d="${shape}" fill="url(#as-slab)" stroke="#4A6BAA" stroke-width="1.800"/></g>`;
}
export function levels(lead: { name: string; kind: string }, teams: Team[], phone: boolean): string {
  const w = phone ? 460 : 1400, h = phone ? 1330 : 850, cx = w / 2, a = phone ? 205 : 222, spots: Point[] = phone ? [[cx, 440], [cx, 790], [cx, 1140]] : [[232, 560], [cx, 610], [w - 232, 560]], top: Point = [cx, phone ? 130 : 170], t = (x: number, y: number, text: string, size: number, fill: string, weight = 700, anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" stroke="#0F1114" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${safe(text)}</text>`;
  let grid = ''; for (let k = -30; k < 60; k++) grid += `M${k * 80 - 400} 0l${h / .58} ${h}M${k * 80 + 400} 0l${-h / .58} ${h}`;
  const wires = spots.map(([x, y], i) => { const from: Point = [top[0] + (phone ? 0 : (i - 1) * 62), top[1] + 62], to = y - a * .5, s = i === 1 ? -1 : 1, d = phone ? (i ? `M${top[0] + s * 60} ${top[1] + 24}C${top[0] + s * 150} ${top[1] + 24} ${x + s * 222} ${top[1] + 60} ${x + s * 222} ${top[1] + 170}V${y - 40}Q${x + s * 222} ${y} ${x + s * a * .97} ${y}` : `M${from[0]} ${from[1]}V${to}`) : `M${from[0]} ${from[1]}C${from[0]} ${from[1] + 130} ${x} ${to - 150} ${x} ${to}`; return `<g class="as-w" style="--i:${i + 1}"><path class="as-w-line" d="${d}" pathLength="1"/><path class="as-w-run" d="${d}" pathLength="1"/></g>`; }).join('');
  const blocks = teams.map((team, i) => {
    const [x, y] = spots[i], places: Point[] = team.members.length > 2 ? [[-a * .5, 0], [a * .5, 0], [0, a * .3]] : [[-a * .46, 0], [a * .46, 0]];
    return `<g class="as-level" style="--i:${i + 1}">${slab(x, y, a, 20)}${team.members.map((m, k) => prism(x + places[k][0], y + places[k][1] - 22, m.auto ? 38 : 42, m.auto ? 16 : 22, m.icon, .58, !!m.auto)).join('')}${team.members.map((m, k) => t(x + places[k][0], y + places[k][1] - 58 + (m.auto ? 4 : 0), m.name, phone ? 18 : 18.500, '#fff', 600)).join('')}${t(x, y + a * .58 + 58, team.name, 25, '#fff')}${t(x, y + a * .58 + 84, team.kind, 18, '#8FB6FF', 600)}</g>`;
  }).join('');
  return `<svg class="as-draw as-levels as-draw-${phone ? 'phone' : 'wide'}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${grid}" stroke="#2A3A59" stroke-width="1" opacity=".5" fill="none" class="as-levels-grid"/><ellipse cx="${cx}" cy="${top[1] + 30}" rx="${phone ? 240 : 430}" ry="230" fill="url(#as-glow)" opacity=".7"/>${wires}<g class="as-level" style="--i:0">${prism(top[0], top[1], phone ? 78 : 94, 44, 'people')}${t(top[0], top[1] - (phone ? 84 : 98), lead.name, phone ? 25 : 28, '#fff')}${t(top[0], top[1] - (phone ? 58 : 68), lead.kind, 18, '#8FB6FF', 600)}</g>${blocks}</svg>`;
}
