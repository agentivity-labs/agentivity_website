// The live map of the VibeApps page: a city at night in 3D, its traffic, a closed bridge, and the two ways round it for a delivery truck.
// The streets are a grid bent by `bend`: a place is given by its two street numbers, and the river runs between the streets 6 and 7.
import { BoxGeometry, BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Points, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer } from 'three';

type Place = [number, number];
const NIGHT = '#0A1022', STREETS = 15, SOUTH = 6, BRIDGES = [3, 5, 7], CLOSED = 5;
export const WAYS: Place[][] = [[[5, 4.200], [5, 6], [7, 6], [7, 8], [5, 8], [5, 10]], [[5, 4.200], [5, 5], [3, 5], [3, 10], [5, 10], [5, 8], [7, 8]]];
export const STOPS: Place[] = [[7, 8], [5, 8], [5, 10]];

/** A colour as it is seen, for the shaders that write it straight to the screen. */
const raw = (c: string) => new Color().setStyle(c, 'srgb-linear');
let seed = 7; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const steps = (wide: (i: number) => number) => { const at = [0]; for (let i = 0; i < STREETS - 1; i++) at.push(at[i] + wide(i)); return at; };
const across = steps((i) => 1.35 + ((i * 7) % 5) * .11), along = steps((i) => i === SOUTH ? 1.9 : 1.3 + ((i * 3) % 4) * .13), middle = { x: across[5], y: along[7] };
const read = (list: number[], i: number) => { const a = Math.max(0, Math.min(STREETS - 2, Math.floor(i))); return list[a] + (list[a + 1] - list[a]) * (i - a); };
const bend = (u: number, v: number) => { const x = read(across, u) - middle.x, y = read(along, v) - middle.y, a = x + .55 * Math.sin(y * .33) + .12 * y, b = y + .5 * Math.sin(x * .36 + .8); return { x: a, z: -b }; };

const common = 'float fog(vec3 p){return smoothstep(7.500,14.500,length(p.xz));}';
const paint = (vertex: string, fragment: string, uniforms: Record<string, any>, more: Record<string, any> = {}) => new ShaderMaterial({ uniforms, vertexShader: `varying vec3 w;${common}${vertex}`, fragmentShader: `varying vec3 w;uniform vec3 night;${common}${fragment}`, ...more });

/** Flat pieces of the map: blocks, parks, quays and bridges. */
function flat(pieces: { at: Place[]; y: number; color: string }[], night: Color) {
  const p: number[] = [], c: number[] = [];
  for (const { at, y, color } of pieces) { const k = raw(color), q = at.map(([u, v]) => bend(u, v)); for (const i of [0, 1, 2, 0, 2, 3]) { p.push(q[i].x, y, q[i].z); c.push(k.r, k.g, k.b); } }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('tint', new Float32BufferAttribute(c, 3));
  return new Mesh(g, paint('attribute vec3 tint;varying vec3 t;void main(){t=tint;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', 'varying vec3 t;void main(){gl_FragColor=vec4(mix(t,night,fog(w)),1.);}', { night: { value: night } }, { side: 2 }));
}

function buildings(time: { value: number }, night: Color) {
  const pos: number[] = [], nor: number[] = [], wall: number[] = [], info: number[] = [], ground: { at: Place[]; y: number; color: string }[] = [], trees: number[] = [];
  const park = new Set(['3,3', '7,9', '6,4', '1,8', '3,8', '9,3']);
  for (let i = 0; i < STREETS - 1; i++) for (let j = 0; j < STREETS - 1; j++) {
    if (j === SOUTH) continue;
    const e = .075, box: Place[] = [[i + e, j + e], [i + 1 - e, j + e], [i + 1 - e, j + 1 - e], [i + e, j + 1 - e]], green = park.has(`${i},${j}`);
    ground.push({ at: box, y: .015, color: green ? '#17402F' : '#121A2E' });
    if (green) { for (let k = 0; k < 26; k++) { const q = bend(i + .14 + rand() * .72, j + .14 + rand() * .72); trees.push(q.x, .09, q.z); } continue; }
    const nx = 2 + Math.floor(rand() * 2), ny = 2 + Math.floor(rand() * 2);
    for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) {
      if (nx === 3 && ny === 3 && a === 1 && b === 1) continue;
      const g = .02, s = 1 - e * 2 - .04, u0 = i + e + .02 + a / nx * s, v0 = j + e + .02 + b / ny * s, q = ([[u0 + g, v0 + g], [u0 + s / nx - g, v0 + g], [u0 + s / nx - g, v0 + s / ny - g], [u0 + g, v0 + s / ny - g]] as Place[]).map(([u, v]) => bend(u, v));
      const down = Math.exp(-((i - 9.500) ** 2 + (j - 10) ** 2) / 4) + Math.exp(-((i - 1.500) ** 2 + (j - 11) ** 2) / 5), h = .2 + rand() ** 2 * .95 + down * (.7 + rand() * 2.800), mid = bend(i + .5, j + .5), wait = .1 + Math.hypot(mid.x, mid.z) * .075 + rand() * .22, id = rand() * 100;
      const push = (p: number[][], n: number[], w: number[][]) => { for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(...p[k]); nor.push(...n); wall.push(...w[k]); info.push(wait, id, h); } };
      push(q.map((c) => [c.x, h, c.z]), [0, 1, 0], [[-1, 0], [-1, 0], [-1, 0], [-1, 0]]);
      for (let k = 0; k < 4; k++) { const c = q[k], d = q[(k + 1) % 4], l = Math.hypot(d.x - c.x, d.z - c.z), n = [(c.z - d.z) / l * -1, 0, (d.x - c.x) / l * -1]; push([[c.x, 0, c.z], [d.x, 0, d.z], [d.x, h, d.z], [c.x, h, c.z]], n, [[0, 0], [l, 0], [l, h], [0, h]]); }
    }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setAttribute('wall', new Float32BufferAttribute(wall, 2)); g.setAttribute('info', new Float32BufferAttribute(info, 3));
  const mesh = new Mesh(g, paint(`attribute vec2 wall;attribute vec3 info;uniform float time;varying vec2 a;varying vec3 n;varying vec2 k;
    void main(){float s=clamp((time-info.x)/.55,0.,1.);float e=1.+2.2*pow(s-1.,3.)+1.2*pow(s-1.,2.);vec3 p=position;p.y*=e;a=wall;n=normal;k=info.yz;w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  `varying vec2 a;varying vec3 n;varying vec2 k;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){float roof=step(.5,n.y);float l=.5+.5*max(0.,dot(normalize(n),normalize(vec3(-.6,.5,.62))));vec3 c=mix(vec3(.05,.075,.15),vec3(.17,.24,.42),pow(l*1.05,2.2));c=mix(c,mix(vec3(.13,.18,.32),vec3(.27,.35,.54),r(vec2(k.x,3.))*.6+min(.4,k.y*.16)),roof);c*=.6+.4*smoothstep(0.,.45,w.y);c+=vec3(.2,.12,.05)*(1.-roof)*smoothstep(.22,0.,w.y);
    if(roof<.5){vec2 s=a/vec2(.085,.1),f=fract(s),q=floor(s);float on=step(.6,r(q+k.x)),d=clamp(1.5-max(fwidth(s.x),fwidth(s.y))*1.500,0.,1.);float pane=step(.22,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.78);vec3 light=mix(vec3(1.,.74,.4),vec3(.72,.86,1.),step(.8,r(q*1.7+k.x)));c+=light*mix(.11,on*pane*.95,d)*step(.06,a.y)*step(a.y,k.y-.04);}
    gl_FragColor=vec4(mix(c,night,fog(w)),1.);}`, { time, night: { value: night } }, { side: 2 }));
  return { mesh, ground, trees };
}

/** A way through the streets, its corners rounded, every `gap` units. */
function trace(way: Place[], gap = .05, side = 0) {
  const raw: Vector2[] = []; way.slice(1).forEach((b, i) => { const a = way[i], n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 24); for (let k = i ? 1 : 0; k <= n; k++) { const q = bend(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); raw.push(new Vector2(q.x, q.z)); } });
  for (let turn = 0; turn < 26; turn++) for (let i = 1; i < raw.length - 1; i++) raw[i].set((raw[i - 1].x + raw[i].x * 2 + raw[i + 1].x) / 4, (raw[i - 1].y + raw[i].y * 2 + raw[i + 1].y) / 4);
  const out: Vector2[] = [raw[0].clone()]; let left = gap;
  for (let i = 1; i < raw.length; i++) { let a = raw[i - 1].clone(); for (let d = a.distanceTo(raw[i]); d >= left; d = a.distanceTo(raw[i])) { a = a.lerp(raw[i], left / d); out.push(a.clone()); left = gap; } left -= a.distanceTo(raw[i]); }
  if (side) return out.map((p, i) => { const d = out[Math.min(i + 1, out.length - 1)].clone().sub(out[Math.max(0, i - 1)]).normalize(); return new Vector2(p.x - d.y * side, p.y + d.x * side); });
  return out;
}

function ribbon(points: Vector2[], wide: number, color: string, time: { value: number }) {
  const p: number[] = [], t: number[] = [], index: number[] = [], n = points.length;
  points.forEach((a, i) => { const d = points[Math.min(n - 1, i + 1)].clone().sub(points[Math.max(0, i - 1)]).normalize(); for (const s of [-1, 1]) { p.push(a.x - d.y * s * wide, .05, a.y + d.x * s * wide); t.push(i / (n - 1), s); } if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2); });
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('way', new Float32BufferAttribute(t, 2)); g.setIndex(index);
  const u = { time, color: { value: raw(color) }, drawn: { value: 0 }, power: { value: 1 }, size: { value: n * .05 }, ghost: { value: 0 } };
  const make = (ghost: number) => { const m = new Mesh(g, new ShaderMaterial({ uniforms: { ...u, ghost: { value: ghost } }, transparent: true, depthWrite: false, depthTest: !ghost, side: 2, vertexShader: 'attribute vec2 way;varying vec2 v;void main(){v=way;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 color;uniform float time,drawn,power,size,ghost;varying vec2 v;void main(){if(v.x>drawn)discard;float e=abs(v.y),core=smoothstep(.5,.36,e),halo=pow(1.-e,2.)*.55,flow=smoothstep(.55,1.,fract(v.x*size*.45-time*.8));vec3 c=mix(color,vec3(1.),core*flow*.75);gl_FragColor=vec4(c,(max(core,halo))*power*mix(1.,.34,ghost));}' })); m.renderOrder = ghost ? 3 : 2; return m; };
  const group = new Group(); group.add(make(1), make(0)); return { group, u };
}

export interface City { stop(): void; /** The finished map at once, without its arrival. */ whole(): void; choose(way: number): void; drive(): void }
/** `place` is called at each frame with where each label is on the map, and `pass` when the truck reaches a stop. */
export function city(host: HTMLElement, running: () => boolean, place: (at: Record<string, { x: number; y: number }>) => void, pass: (stop: number) => void): City {
  const renderer = new WebGLRenderer({ antialias: true }), scene = new Scene(), camera = new PerspectiveCamera(34, 1, .1, 80), night = raw(NIGHT), time = { value: 0 }, canvas = renderer.domElement;
  renderer.setClearColor(NIGHT); host.append(canvas); seed = 7;
  const { mesh, ground, trees } = buildings(time, night), N = STREETS - 1;
  const floor = new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), paint('void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', 'void main(){gl_FragColor=vec4(mix(vec3(.12,.155,.27),night,fog(w)),1.);}', { night: { value: night } }));
  const strip = (v0: number, v1: number, y: number, color: string) => Array.from({ length: N * 4 }, (_, i) => ({ at: [[i / 4, v0], [(i + 1) / 4, v0], [(i + 1) / 4, v1], [i / 4, v1]] as Place[], y, color }));
  const water = flat(strip(SOUTH + .12, SOUTH + .88, .02, '#10305C'), night), wave = water.material as ShaderMaterial; wave.uniforms.time = time;
  wave.fragmentShader = `varying vec3 w;varying vec3 t;uniform vec3 night;uniform float time;${common}void main(){float s=sin(w.x*9.+sin(w.z*14.+time*1.300)*1.200)*sin(w.z*26.+time*2.+w.x*3.);vec3 c=t+vec3(.35,.5,.75)*smoothstep(.72,1.,s)*.55+vec3(.02,.05,.1)*sin(w.x*1.500+time*.4);gl_FragColor=vec4(mix(c,night,fog(w)),1.);}`;
  const decks = flat(BRIDGES.flatMap((b) => [{ at: [[b - .1, SOUTH], [b + .1, SOUTH], [b + .1, SOUTH + 1], [b - .1, SOUTH + 1]] as Place[], y: .035, color: b === CLOSED ? '#A3243A' : '#5A6B94' }, { at: [[b - .07, SOUTH], [b + .07, SOUTH], [b + .07, SOUTH + 1], [b - .07, SOUTH + 1]] as Place[], y: .04, color: b === CLOSED ? '#3A1524' : '#26304E' }]), night);
  scene.add(floor, flat(ground, night), water, decks, mesh);
  const dots = (size: number, soft: boolean) => paint(`attribute vec3 tint;uniform float time,ratio;varying vec3 t;void main(){t=tint;w=position;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=${size.toFixed(3)}*ratio/-p.z;}`, `varying vec3 t;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(${soft ? 't,(1.-d)*(1.-d)' : 'mix(t*(1.2-d*.6),night,fog(w)),1.'}${soft ? '*(1.-fog(w))' : ''});}`, { night: { value: night }, time, ratio: { value: 1 } }, soft ? { transparent: true, depthWrite: false, blending: 2 } : {});
  const cloud = (p: number[], c: number[], size: number, soft: boolean) => { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('tint', new Float32BufferAttribute(c, 3)); const m = new Points(g, dots(size, soft)); m.frustumCulled = false; scene.add(m); return m; };
  const woods = cloud(trees, trees.flatMap((_, i) => i % 3 ? [] : [.12 + rand() * .06, .36 + rand() * .12, .25]), .19, false);
  // The lamps along the streets.
  const lamp: number[] = []; for (let i = 0; i < STREETS; i++) for (let k = 0; k < N * 3; k++) { if (Math.floor(k / 3) !== SOUTH || BRIDGES.includes(i)) { const q = bend(i + .055, k / 3 + .1); lamp.push(q.x, .07, q.z); } const q = bend(k / 3 + .1, i + .055); lamp.push(q.x, .07, q.z); }
  const lamps = cloud(lamp, lamp.map((_, i) => [.62, .4, .17][i % 3]), .2, true);
  // Traffic: white lights one way, red the other. A street without an open bridge stops at the river.
  const cars = Array.from({ length: 340 }, () => { const up = rand() < .5, line = Math.floor(rand() * STREETS), way = rand() < .5 ? 1 : -1, open = !up || (BRIDGES.includes(line) && line !== CLOSED), north = rand() < .5; return { up, line, way, from: open ? 0 : north ? SOUTH + 1 : 0, to: open ? N : north ? N : SOUTH, at: rand() * N, pace: .35 + rand() * .45 }; });
  const traffic = cloud(cars.flatMap(() => [0, 0, 0]), cars.flatMap((c) => c.way > 0 ? [1, .3, .26] : [1, .93, .78]), .23, true), spots = traffic.geometry.attributes.position as any;
  const lines = WAYS.map((w, i) => trace(w, .05, i ? -.05 : .05)), ways = [ribbon(lines[0], .19, '#35D6FF', time), ribbon(lines[1], .17, '#B49BFF', time)], old = ribbon(trace([[5, 4.200], [5, 6.350]]), .1, '#FF4D61', time);
  scene.add(ways[1].group, old.group, ways[0].group);
  const truck = new Group(), add = (w: number, h: number, l: number, color: string, y: number, z: number) => { const m = new Mesh(new BoxGeometry(w, h, l), [.72, .72, 1, 1, .9, .9].map((k) => new MeshBasicMaterial({ color: new Color(color).multiplyScalar(k) }))); m.position.set(0, y, z); truck.add(m); };
  add(.17, .19, .3, '#F4F7FF', .15, -.06); add(.16, .13, .11, '#35D6FF', .115, .16); add(.14, .02, .02, '#FFF3C4', .08, .222); truck.scale.setScalar(1.350); scene.add(truck);

  let w = 0, h = 0, angle = .16, turn = 0, held: number | null = null, picked = -1, moving = false, gone = 0, last = performance.now(), frame = 0, labels = 0, zoom = 1; const look = new Vector3(0, 0, -.4), passed = new Set<number>();
  const stopsAt = STOPS.map(([u, v]) => bend(u, v)), project = (p: { x: number; z: number }, y = 0) => { const q = new Vector3(p.x, y, p.z).project(camera); return { x: (q.x + 1) / 2 * w, y: (1 - q.y) / 2 * h }; };
  const fit = () => { if (host.clientWidth === w && host.clientHeight === h) return; w = host.clientWidth; h = host.clientHeight; if (!w) return; const r = Math.min(2, devicePixelRatio); renderer.setPixelRatio(r); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); for (const m of [woods, traffic, lamps]) (m.material as ShaderMaterial).uniforms.ratio.value = h * r * 1.65; };
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw); const delta = Math.min(.05, (now - last) / 1000); last = now; fit(); if (!w) return;
    if (running()) time.value += delta; const t = time.value, pull = 1 - Math.exp(-delta * 2.600);
    cars.forEach((c, i) => { c.at += c.way * c.pace * delta; if (c.at > c.to) c.at = c.from; if (c.at < c.from) c.at = c.to; const lane = .035 * c.way, q = c.up ? bend(c.line + lane, c.at) : bend(c.at, c.line - lane); spots.setXYZ(i, q.x, t > .5 ? .06 : -1, q.z); }); spots.needsUpdate = true;
    old.u.drawn.value = Math.min(1, Math.max(0, (t - 1) / .3)); ways.forEach((r, i) => { r.u.drawn.value = Math.min(1, Math.max(0, (t - 1.200 - i * .25) / .55)); const goal = picked < 0 ? (i ? .85 : 1) : picked === i ? 1 : 0; r.u.power.value += (goal - r.u.power.value) * pull * 2; }); old.u.power.value += ((picked < 0 ? 1 : 0) - old.u.power.value) * pull * 2;
    if (moving) gone = Math.min(1, gone + delta * (.1 + Math.min(.12, gone * .5)));
    const road = lines[Math.max(0, picked)], at = gone * (road.length - 1), a = road[Math.floor(at)], b = road[Math.min(road.length - 1, Math.floor(at) + 3)], c = road[Math.max(0, Math.floor(at) - 3)]; truck.position.set(a.x, .04, a.y); truck.rotation.y = Math.atan2(b.x - c.x, b.y - c.y);
    if (moving) stopsAt.forEach((s, i) => { if (!passed.has(i) && Math.hypot(s.x - a.x, s.z - a.y) < .3) { passed.add(i); pass(i); } });
    look.lerp(moving ? new Vector3(a.x * .75, 0, a.y * .75 - .5) : new Vector3(.1, 0, -.35), pull * .7); zoom += ((moving ? .66 : 1) - zoom) * pull * .6;
    const start = 1 - Math.min(1, t / 1.700), ease = start ** 3, far = (17.800 + ease * 9) * zoom, tilt = .8 - ease * .5, side = angle + turn + Math.sin(t * .3) * .07 - ease * 1.100 + (moving ? gone * .5 : 0);
    camera.position.set(look.x + Math.sin(side) * Math.cos(tilt) * far, Math.sin(tilt) * far, look.z + Math.cos(side) * Math.cos(tilt) * far); camera.lookAt(look); renderer.render(scene, camera);
    labels = t > 1.300 ? 1 : 0; host.classList.toggle('is-named', !!labels);
    place({ truck: project({ x: a.x, z: a.y }, .42), closed: project(bend(CLOSED, SOUTH + .62), .1), way0: project(bend(7.150, SOUTH + .3), .1), way1: project(bend(2.850, SOUTH + .75), .1), ...Object.fromEntries(stopsAt.map((s, i) => [`stop${i}`, project(s, .12)])) });
  };
  canvas.addEventListener('pointerdown', (e) => { held = e.clientX; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', (e) => { if (held !== null) { turn += (held - e.clientX) * .006; turn = Math.max(-.9, Math.min(.9, turn)); held = e.clientX; } }); canvas.addEventListener('pointerup', () => { held = null; });
  frame = requestAnimationFrame(draw);
  return { stop() { cancelAnimationFrame(frame); scene.traverse((o: any) => { o.geometry?.dispose(); [o.material].flat().forEach((m: any) => m?.dispose()); }); renderer.dispose(); renderer.forceContextLoss(); }, whole: () => { time.value = 9; }, choose: (way) => { picked = way; }, drive: () => { moving = true; } };
}
