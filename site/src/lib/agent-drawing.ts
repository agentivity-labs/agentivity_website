// The drawings of the Assistant and Desk pages, made in the page's own font, in the language of the Agents page: a pale ground of hexagons, blue hexagons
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
  home: '<path d="M4 11 12 4l8 7v9h-5.500v-6h-5v6H4z"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>',
  mail: '<rect x="3.500" y="5.500" width="17" height="13" rx="1.500"/><path d="m4 7 8 6 8-6"/>',
  help: '<circle cx="12" cy="12" r="8.500"/><path d="M9.700 9.500a2.400 2.400 0 1 1 3.300 2.200c-.7.300-1 .8-1 1.600M12 16.300v.2"/>',
  file: '<path d="M6.500 3.500h7.500l4 4v13H6.500zM14 3.500v4h4M9.500 12h5M9.500 15.500h5"/>',
  image: '<rect x="3.500" y="5" width="17" height="14" rx="1.500"/><circle cx="9" cy="10" r="1.600"/><path d="m4 17 5-4 3.500 2.500L16 12l4.500 4"/>',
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

// ---------- the people, their Desks, and the one platform where the agents are
export interface DeskOf { dept: string; agents: { name: string; icon: string }[]; face: string }
export interface Platform { desks: DeskOf[]; platform: string; base: string[] }
/** Three people, each with their Desk, above the platform: each Desk is linked to its own agents. The second person's Desk stands in front.
 * The groups are played by desk-scene.ts: pf-desk (a person's Desk) and its pf-row, pf-link (from an agent to its Desk), pf-agent (at work). */
export function platform(d: Platform, phone: boolean): string {
  const w = phone ? 460 : 1400, h = phone ? 1010 : 900, mid = w / 2, use = (id: string) => `url(#pf-${id}-${w})`;
  const text = (x: number, y: number, words: string, size: number, fill: string, weight = 700, anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${safe(words)}</text>`;
  // Where each Desk stands: its middle, its top, its scale.
  const places: [number, number, number][] = phone ? [[112, 366, .62], [mid, 58, .8], [348, 366, .62]] : [[222, 104, 1], [mid, 66, 1.160], [1178, 104, 1]];
  const W = 356, H = 272, foot = (i: number): Point => [places[i][0], places[i][1] + H * places[i][2]];
  const back: [number, number, number] = phone ? [40, 420, 590] : [150, 1250, 500], front: [number, number, number] = phone ? [2, 458, 842] : [12, 1388, 706], edge = phone ? 54 : 70, low = phone ? 44 : 56;
  const spot = (i: number, k: number): Point => phone ? [mid + (i - 1) * (k ? 146 : 134), k ? 764 : 656] : [mid + (i * 2 + k - 2.500) * 207, 590];
  const face = rounded([[back[0], back[2]], [back[1], back[2]], [front[1], front[2]], [front[0], front[2]]], phone ? 24 : 38), by = front[2] + edge;
  // The plate: a blue face with a faint pattern of hexagons, its thick front, and what it stands on.
  const layers = (from: number, to: number, fill: (k: number) => string, inset = 0) => { let out = ''; for (let k = to; k > from; k -= 3) out += `<path d="${face}" transform="translate(${inset} ${k}) scale(${1 - 2 * inset / w} 1)" fill="${fill(k)}"/>`; return out; };
  let cells = ''; const cell = phone ? 46 : 88; for (let row = 0; row < 9; row++) for (let k = -1; k < w / (cell * 1.700) + 1; k++) cells += `M${ring(cell, 6, -90, .5).map(([x, y]) => `${(x + (k + (row & 1) / 2) * cell * 1.732).toFixed(0)} ${(y + back[2] + row * cell * .75).toFixed(0)}`).join('L')}Z`;
  const part = (front[1] - front[0] - 40) / d.base.length, size = phone ? 15.500 : 21;
  const base = d.base.map((words, i) => { const x = front[0] + 20 + part * (i + .5), y = by + low / 2 + size * .36 + 2; return `${phone ? '' : `<g transform="translate(${x - words.length * size * .28 - 14} ${y - 7.500})">${sign(['shield', 'table', 'apps', 'split'][i], 25, '#1F5FD6')}</g>`}${text(phone ? x : x + 14, y, words, size, '#1B3C78')}`; }).join('');
  const ground = `<g class="as-level" style="--i:0"><ellipse cx="${mid}" cy="${by + low + 4}" rx="${w * .5}" ry="${phone ? 34 : 54}" fill="url(#as-shade)"/>${layers(edge, edge + low, () => '#D3E2FF', phone ? 6 : 18)}${layers(0, edge, (k) => k > edge - 5 ? '#0F3587' : '#174BB6')}<path d="${face}" fill="${use('top')}"/><g clip-path="${use('clip')}"><path d="${cells}" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="2"/><ellipse cx="${mid}" cy="${back[2]}" rx="${w * .36}" ry="${phone ? 90 : 110}" fill="#fff" opacity=".28" filter="${use('soft')}"/></g><path d="${face}" fill="none" stroke="#A9C8FF" stroke-width="2.500"/>${text(mid, front[2] + edge / 2 + (phone ? 8 : 12), d.platform, phone ? 18.500 : 31, '#fff')}${base}</g>`;
  // The agents: white hexagons in relief, their name under them.
  const r = phone ? 33 : 52, deep = phone ? 13 : 20, top = ring(r, 6, 0, .6), p = (q: Point, down = 0) => `${q[0].toFixed(1)} ${(q[1] + down).toFixed(1)}`, side = [top[3], top[2], top[1], top[0]];
  const agents = `<g class="as-level" style="--i:.5">${d.desks.map((k, i) => k.agents.map((one, n) => { const [x, y] = spot(i, n); return `<g transform="translate(${x} ${y})"><ellipse cy="${deep + 6}" rx="${r * 1.300}" ry="${r * .74}" fill="#0C3486" opacity=".34" filter="${use('near')}"/><g class="pf-agent" data-of="${i}-${n}"><path d="M${side.map((q) => p(q)).join('L')}L${[...side].reverse().map((q) => p(q, deep)).join('L')}Z" fill="${use('side')}" stroke="${use('side')}" stroke-width="3" stroke-linejoin="round"/><path class="pf-face" d="${rounded(top, r * .1)}" fill="#fff" stroke="#fff" stroke-width="2"/>${sign(one.icon, r * .92, '#1F5FD6', .74)}</g>${text(0, r * .6 + deep + (phone ? 21 : 31), one.name, phone ? 15 : 22, '#fff')}</g>`; }).join('')).join('')}</g>`;
  // From each agent to the Desk of the person who starts it.
  const wires = d.desks.map((k, i) => k.agents.map((_, n) => {
    const [x, y] = spot(i, n), [X, Y] = foot(i), from = y - r * .5;
    const path = phone ? (i === 1 ? `M${mid} ${spot(1, 0)[1] - r * .5}V${Y}` : `M${spot(i, 0)[0]} ${spot(i, 0)[1] - r * .5}C${spot(i, 0)[0]} ${back[2]} ${X} ${back[2]} ${X} ${Y}`) : `M${x} ${from}C${x} ${from - 120} ${X} ${Y + 120} ${X} ${Y}`;
    return `<g class="as-w pf-link" style="--i:${1.900 + i * .3}"><path class="as-w-line" style="stroke:${use('wire')}" d="${path}" pathLength="1"/></g>`;
  }).join('')).join('');
  const sparks = d.desks.map(() => `<circle class="pf-spark" r="${phone ? 6.500 : 10}" fill="#1F5FD6" stroke="#fff" stroke-width="3.500"/>`).join('');
  // A person and their Desk: their face, their job, the agents they can start.
  const desk = (i: number) => {
    const k = d.desks[i], [cx, y, scale] = places[i], x = -W / 2;
    return `<g class="as-level" style="--i:${.7 + (i === 1 ? 0 : 1) * .5}"><g transform="translate(${cx} ${y}) scale(${scale})"><g class="pf-desk"><rect x="${x + 16}" y="34" width="${W - 32}" height="${H - 10}" rx="26" fill="#1746A8" opacity=".3" filter="${use('soft')}"/><rect class="pf-frame" x="${x}" width="${W}" height="${H}" rx="22" fill="#fff" stroke="#C6D9FB" stroke-width="1.500"/><path d="M${x + 1} 82V22Q${x + 1} 1 ${x + 22} 1H${-x - 22}Q${-x - 1} 1 ${-x - 1} 22V82Z" fill="${use('head')}"/><circle cx="${x + 70}" cy="38" r="55" fill="#fff"/><image href="${k.face}" x="${x + 20}" y="-12" width="100" height="100" clip-path="url(#as-round)" preserveAspectRatio="xMidYMid slice"/>${text(x + 138, 53, k.dept, 29, '#0F1114', 700, 'start')}${text(-x - 22, 52, 'Desk', 23, '#1F5FD6', 700, 'end')}${k.agents.map((one, n) => { const ry = 108 + n * 74, my = ry + 31; return `<g class="pf-row" data-of="${i}-${n}"><rect class="pf-cell" x="${x + 20}" y="${ry}" width="${W - 40}" height="62" rx="14" fill="#F0F5FF"/><g transform="translate(${x + 54} ${my})"><path d="${rounded(ring(21), 4)}" fill="url(#as-lead)"/>${sign(one.icon, 23, '#fff')}</g>${text(x + 88, my + 8, one.name, 24, '#0F1114', 600, 'start')}<g class="pf-done" transform="translate(${-x - 48} ${my})"><circle r="15" fill="#0E8F63"/><path d="m-6.500 .5 4.500 4.700 8.700-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g>`; }).join('')}</g></g></g>`;
  };
  const blend = (id: string, from: string, to: string) => `<linearGradient id="pf-${id}-${w}" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`, blur = (id: string, by: number) => `<filter id="pf-${id}-${w}" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="${by}"/></filter>`;
  const defs = `<defs>${blend('top', '#5E98FF', '#2263DC')}${blend('side', '#C9DCFF', '#86ACF3')}${blend('head', '#E3EDFF', '#F3F7FF')}${blur('soft', phone ? 12 : 20)}${blur('near', phone ? 6 : 9)}<linearGradient id="pf-wire-${w}" gradientUnits="userSpaceOnUse" x1="0" y1="${phone ? 230 : 370}" x2="0" y2="${back[2] + 20}"><stop offset="0" stop-color="#3F7DF0"/><stop offset=".85" stop-color="#6EA0F8"/><stop offset="1" stop-color="#fff"/></linearGradient><clipPath id="pf-clip-${w}"><path d="${face}"/></clipPath></defs>`;
  return `<svg class="as-draw as-levels as-draw-${phone ? 'phone' : 'wide'}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${defs}${ground}${wires}${agents}${sparks}${desk(0)}${desk(2)}${desk(1)}</svg>`;
}
/** One piece of work, passed on: from a person at their Desk to an agent on the platform, to the next person, and so on. A stop of kind "who" is a person.
 * Played by desk-scene.ts: rl-stop (in order) and rl-wire (from a stop to the next). */
export interface Stop { who?: string; face?: string; agent?: string; icon?: string; line: string; act?: string; did?: string }
export function relay(stops: Stop[], plate: string, phone: boolean): string {
  const w = phone ? 460 : 1400, h = phone ? 1236 : 632, id = phone ? 'p' : 'w', r = phone ? 40 : 54, deep = phone ? 15 : 20, W = phone ? 244 : 284, H = phone ? 156 : 186;
  const text = (x: number, y: number, words: string, size: number, fill: string, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${safe(words)}</text>`;
  const at = (i: number): Point => phone ? [stops[i].who ? 4 + W / 2 : 364, 96 + i * 174] : [146 + i * 184.700, stops[i].who ? 104 : 432];
  const wires = stops.slice(1).map((next, i) => {
    const [x, y] = at(i), [X, Y] = at(i + 1);
    const path = phone ? (next.agent ? `M${x + W / 2} ${y}C${X - 30} ${y} ${X} ${y + 26} ${X} ${Y - r * .6}` : `M${x} ${y + 96}C${x} ${Y - 14} ${x - 24} ${Y} ${X + W / 2} ${Y}`) : (next.agent ? `M${x} ${y + H / 2}C${x} ${Y - 40} ${x + 34} ${Y} ${X - r} ${Y}` : `M${x + r} ${y}C${X - 34} ${y} ${X} ${y - 40} ${X} ${Y + H / 2}`);
    return `<g class="rl-wire"><path d="${path}" fill="none" stroke="#6E9FF5" stroke-opacity=".5" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><path class="rl-run" d="${path}" fill="none" stroke="#CFE0FF" stroke-width="4" pathLength="1"/></g>`;
  }).join('');
  const top = ring(r, 6, 0, .6), p = (q: Point, down = 0) => `${q[0].toFixed(1)} ${(q[1] + down).toFixed(1)}`, side = [top[3], top[2], top[1], top[0]];
  const units = stops.map((one, i) => {
    const [x, y] = at(i);
    if (one.agent) return `<g class="rl-stop is-agent" data-stop="${i}"><g transform="translate(${x} ${y})"><ellipse cy="${deep + 6}" rx="${r * 1.300}" ry="${r * .74}" fill="#0A2C74" opacity=".5" filter="url(#rl-soft-${id})"/><g class="rl-body"><path d="M${side.map((q) => p(q)).join('L')}L${[...side].reverse().map((q) => p(q, deep)).join('L')}Z" fill="#9DBDF8" stroke="#9DBDF8" stroke-width="3" stroke-linejoin="round"/><path d="${rounded(top, r * .1)}" fill="#fff" stroke="#fff" stroke-width="2"/>${sign(one.icon!, r * .92, '#1F5FD6', .74)}</g>${text(0, r * .6 + deep + (phone ? 25 : 34), one.agent, phone ? 18 : 24, '#fff', 700, 'middle')}${text(0, r * .6 + deep + (phone ? 45 : 60), one.line, phone ? 14.500 : 18.500, '#DCE8FF', 500, 'middle')}</g></g>`;
    const l = -W / 2, t = -H / 2, f = phone ? 24 : 30, act = one.act ?? '', did = one.did ?? '', wide = act.length * (phone ? 9.500 : 11) + (phone ? 28 : 36), broad = did.length * (phone ? 9.500 : 11) + (phone ? 50 : 60), last = i === stops.length - 1, by = H / 2 - (phone ? 48 : 58);
    return `<g class="rl-stop is-person" data-stop="${i}"><g transform="translate(${x} ${y})"><rect class="rl-card" x="${l}" y="${t}" width="${W}" height="${H}" rx="18" fill="#fff"/><path d="M${l} ${t + f * 2 + 6}V${t + 18}Q${l} ${t} ${l + 18} ${t}H${-l - 18}Q${-l} ${t} ${-l} ${t + 18}V${t + f * 2 + 6}Z" fill="#E6EFFF"/><circle cx="${l + f + 14}" cy="${t + f + 3}" r="${f + 4}" fill="#fff"/><image href="${one.face}" x="${l + 14}" y="${t + 3}" width="${f * 2}" height="${f * 2}" clip-path="url(#as-round)" preserveAspectRatio="xMidYMid slice"/>${text(l + f * 2 + 28, t + f + 10, one.who!, phone ? 19 : 23, '#0F1114')}${text(-l - 16, t + f + 10, 'Desk', phone ? 15 : 18, '#1F5FD6', 700, 'end')}${text(l + 18, t + f * 2 + (phone ? 32 : 40), one.line, phone ? 17 : 20.500, '#0F1114', 600)}<g transform="translate(${l + 18} ${by})">${last ? '' : `<g class="rl-ask"><rect width="${wide}" height="${phone ? 34 : 40}" rx="8" fill="#0F1114"/>${text(wide / 2, phone ? 23 : 27, act, phone ? 15.500 : 18, '#fff', 600, 'middle')}</g>`}<g class="rl-yes"><rect width="${broad}" height="${phone ? 34 : 40}" rx="8" fill="#0E8F63"/><path transform="translate(${phone ? 22 : 25} ${phone ? 17 : 20})" d="m-6 .5 4 4.200 8-9" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>${text(broad / 2 + 12, phone ? 23 : 27, did, phone ? 15.500 : 18, '#fff', 600, 'middle')}</g></g></g></g>`;
  }).join('');
  const floor = phone ? `<rect x="274" y="150" width="182" height="1014" rx="26" fill="url(#rl-plate-${id})"/>${text(365, 1140, plate, 17, '#fff', 700, 'middle')}` : `<rect x="4" y="330" width="1392" height="292" rx="30" fill="#123F9E"/><rect x="4" y="330" width="1392" height="276" rx="30" fill="url(#rl-plate-${id})"/>${text(38, 582, plate, 21, '#fff')}`;
  return `<svg class="as-draw as-draw-${phone ? 'phone' : 'wide'} dk-relay" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="rl-plate-${id}" x2="${phone ? 0 : 1}" y2="1"><stop offset="0" stop-color="#3F7DF0"/><stop offset="1" stop-color="#1A4FC0"/></linearGradient><filter id="rl-soft-${id}" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="8"/></filter></defs>${floor}${wires}<circle class="pf-spark" r="${phone ? 7 : 10}" fill="#fff" stroke="#4D8DFF" stroke-width="4"/>${units}</svg>`;
}
/** The same platform, small: a plate with AI teams on it. */
export const plateau = () => `<svg class="dk-plateau" viewBox="-70 -52 140 118" aria-hidden="true">${slab(0, 0, 64, 12)}${prism(-26, -5, 13, 7, 'pen')}${prism(0, -20, 13, 7, 'tag')}${prism(26, -5, 13, 7, 'file')}${prism(0, 9, 13, 7, 'people')}</svg>`;
