// The phone of the VibeApps page: a real 3D body drawn with WebGL, and the live screen (HTML) laid on it with the same camera, one unit being one pixel.
import { CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Scene, Shape, ShapeGeometry, DirectionalLight, ACESFilmicToneMapping, WebGLRenderer } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const FAR = 2000, W = 416, H = 870, DEPTH = 42;
const round = (w: number, h: number, r: number) => { const s = new Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false); return s; };
const slab = (w: number, h: number, r: number, depth: number, bevel: number) => { const g = new ExtrudeGeometry(round(w - bevel * 2, h - bevel * 2, r - bevel), { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 36 }); g.translate(0, 0, -(depth - bevel * 2) / 2); return g; };

function body() {
  const g = new Group(), metal = new MeshStandardMaterial({ color: '#D5D8DE', metalness: 1, roughness: .2 }), glass = new MeshPhysicalMaterial({ color: '#05060A', roughness: .08, clearcoat: 1 }), back = new MeshPhysicalMaterial({ color: '#2A3140', metalness: .35, roughness: .42, clearcoat: .5 }), lens = new MeshPhysicalMaterial({ color: '#06070B', roughness: .04, clearcoat: 1, metalness: .4 });
  const add = (geometry: any, material: any, x = 0, y = 0, z = 0) => { const m = new Mesh(geometry, material); m.position.set(x, y, z); g.add(m); return m; };
  add(slab(W, H, 66, DEPTH, 8), metal);
  add(new ShapeGeometry(round(W - 14, H - 14, 59), 36), glass, 0, 0, DEPTH / 2 + .3);
  add(new ShapeGeometry(round(W - 12, H - 12, 60), 36), back, 0, 0, -DEPTH / 2 - .3).rotation.y = Math.PI;
  add(slab(176, 176, 46, 12, 4), back, W / 2 - 108, H / 2 - 108, -DEPTH / 2 - 5);
  for (const [x, y] of [[-40, 40], [-40, -40], [40, 0]]) { const a = add(new CylinderGeometry(35, 35, 12, 48), metal, W / 2 - 108 + x, H / 2 - 108 + y, -DEPTH / 2 - 14); a.rotation.x = Math.PI / 2; const b = add(new CylinderGeometry(29, 29, 13, 48), lens, a.position.x, a.position.y, a.position.z - 1); b.rotation.x = Math.PI / 2; }
  for (const [x, y, h] of [[-W / 2, 236, 34], [-W / 2, 158, 62], [-W / 2, 80, 62], [W / 2, 130, 100]]) add(slab(8, h, 4, 13, 1.5), metal, x, y, 0);
  return g;
}

/** Puts the phone in the stage. `flip` turns it once around, and calls `swap` while its back is shown. */
export function phone(stage: HTMLElement, el: HTMLElement, calm: boolean) {
  let renderer: WebGLRenderer | null = null;
  try { renderer = new WebGLRenderer({ antialias: true, alpha: true }); } catch { /* No WebGL: the frame drawn in CSS stays. */ }
  const scene = new Scene(), camera = new PerspectiveCamera(30, 1, 100, 5000), device = body();
  camera.position.z = FAR; scene.add(device);
  if (renderer) {
    renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    const room = new PMREMGenerator(renderer); scene.environment = room.fromScene(new RoomEnvironment(), .03).texture; room.dispose();
    const key = new DirectionalLight('#FFFFFF', 2.2); key.position.set(-700, 900, 900); const rim = new DirectionalLight('#7FA4FF', 3); rim.position.set(900, 200, -500); scene.add(key, rim);
    renderer.domElement.setAttribute('aria-hidden', 'true'); stage.prepend(renderer.domElement); stage.classList.add('has-3d');
  }
  let scale = 1, w = 0, h = 0, near = 0, mouse = { x: 0, y: 0 }, seen = true, spin = 0, lean = 0, tip = 0, last = performance.now(), leaving: { from: number; swap: () => void; done: () => void; swapped: boolean } | null = null;
  const fit = () => {
    w = stage.clientWidth; h = stage.clientHeight; scale = Math.min((w - 14) / W, (h - 40) / H, .97);
    camera.fov = 2 * Math.atan(h / 2 / FAR) * 180 / Math.PI; camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer?.setPixelRatio(Math.min(2, devicePixelRatio)); renderer?.setSize(w, h);
  };
  const draw = (now: number) => {
    const delta = Math.min(.05, (now - last) / 1000), t = now / 1000, wide = w > 520; last = now;
    let turn = 0;
    if (leaving) { const k = Math.min(1, (now - leaving.from) / 950), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; turn = -e * 360; if (k > .5 && !leaving.swapped) { leaving.swapped = true; leaving.swap(); } if (k === 1) { const { done } = leaving; leaving = null; turn = 0; done(); } }
    const pull = 1 - Math.exp(-delta * 4), rest = calm ? 0 : 1;
    lean += ((wide ? -25 + near * 13 : -11 + near * 6) + rest * (Math.sin(t * .55) * 2.2 + mouse.x * 5) - lean) * pull; tip += ((wide ? 7 - near * 3 : 3) + rest * (Math.sin(t * .4) * 1.1 - mouse.y * 3) - tip) * pull; spin = lean + turn;
    el.style.transform = `translate(-50%, -50%) scale3d(${scale}, ${scale}, ${scale}) rotateX(${tip}deg) rotateY(${spin}deg)`; el.style.setProperty('--shine', `${(lean * 4).toFixed(1)}px`);
    el.classList.toggle('is-away', Math.cos(spin * Math.PI / 180) < .02);
    device.scale.setScalar(scale); device.rotation.set(-tip * Math.PI / 180, spin * Math.PI / 180, 0); renderer?.render(scene, camera);
  };
  const loop = (now: number) => { if (seen) draw(now); requestAnimationFrame(loop); };
  new ResizeObserver(fit).observe(stage); fit(); lean = w > 520 ? -25 : -11; new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(stage);
  if (!calm) stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { const b = stage.getBoundingClientRect(); mouse = { x: (e.clientX - b.left) / b.width - .5, y: (e.clientY - b.top) / b.height - .5 }; } });
  stage.addEventListener('pointerleave', () => { mouse = { x: 0, y: 0 }; });
  requestAnimationFrame(loop);
  return { /** 1 when the person is about to answer: the phone faces them. */ face: (k: number) => { near = k; }, flip: (swap: () => void) => new Promise<void>((done) => { if (calm) { swap(); done(); return; } leaving = { from: performance.now(), swap, done, swapped: false }; }) };
}
