import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { formatMetric, RISE, sceneTicks } from '../../lib/visualModel.js';
import { LAYOUT, bakeTemplate, smoothTemplates, proceduralTemplate, towerMaterial, buildDecor, vignetteTexture as cityVignette, precompensate, rng } from './cityArt.js';
import land from '../../assets/land.geojson?raw';

const NEGATIVE = new THREE.Color('#ff8b76');
const CITY_EXPOSURE = 1.18;
const AXIS = { x: .966, z: -.259 }; // skyline axis in the ground plane (x, z): front-left → back-right
let templatePromise;
// Default towers: smooth bevelled monoliths (ChatGPT reviews 5–6, v6-g/h evidence). The user's Blender towers stay
// available as the alternative set with ?towers=blender.
export function loadTemplates() {
  if (!(typeof location !== 'undefined' && /[?&]towers=blender(&|$)/.test(location.search))) return Promise.resolve(smoothTemplates());
  if (!templatePromise) {
    const loader = new GLTFLoader();
    templatePromise = Promise.all(['monolith', 'terraced', 'crystal'].map(name => loader.loadAsync(`${import.meta.env.BASE_URL}models/${name}.glb`).then(g => bakeTemplate(g.scene))))
      .catch(error => { templatePromise = null; throw error; });
  }
  return templatePromise;
}

// Original procedural materials. No downloaded stock textures or image-to-3D claims.
function atlasTexture() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024;
  const x = c.getContext('2d');
  x.scale(2, 2);
  const sea = x.createLinearGradient(0, 0, 1024, 512); sea.addColorStop(0, '#e89a3a'); sea.addColorStop(.55, '#d97f2c'); sea.addColorStop(1, '#b96427');
  x.fillStyle = sea; x.fillRect(0, 0, 1024, 512);
  x.strokeStyle = '#6d5a35'; x.lineWidth = .8;
  for (let i = 0; i < 1024; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke(); }
  for (let i = 0; i < 512; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(1024, i); x.stroke(); }
  // Deterministic mineral mottling and fissures (REF-17 globe): broad stains, then dark broken lines under the land.
  for (let i = 0; i < 120; i++) { const cx = (i * 211.7) % 1024, cy = (i * 97.3) % 512, rad = 18 + (i * 37) % 60, g = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, i % 3 ? 'rgba(96,42,12,.34)' : 'rgba(255,190,96,.26)'); g.addColorStop(1, 'rgba(96,42,12,0)'); x.fillStyle = g; x.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); }
  x.strokeStyle = 'rgba(58,26,10,.6)'; x.lineWidth = .9;
  for (let k = 0; k < 70; k++) { let px = (k * 173.3) % 1024, py = 40 + (k * 61.7) % 400; x.beginPath(); x.moveTo(px, py);
    for (let j = 1; j < 9; j++) { px += Math.sin(k * 3.1 + j * 1.9) * 11; py += Math.cos(k * 1.7 + j * 2.3) * 9; x.lineTo(px, py); } x.stroke(); }
  x.fillStyle = '#5a6f3c'; x.strokeStyle = '#24301a'; x.lineWidth = 2.4; x.lineJoin = 'round'; // wide dark coast: reads as a carved edge
  JSON.parse(land).features.forEach(f => {
    const polygons = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    polygons.forEach(rings => { x.beginPath(); rings.forEach(points => points.forEach(([lon, lat], i) => { const a = (lon + 180) / 360 * 1024, b = (90 - lat) / 180 * 512; i ? x.lineTo(a, b) : x.moveTo(a, b); })); x.closePath(); x.fill('evenodd'); x.stroke(); });
  });
  // Fine, deterministic technical survey marks — ornament, never data bars.
  x.strokeStyle = '#ffd58a70'; x.lineWidth = .5;
  for (let i = 0; i < 1600; i++) { const a = (i * 127.31) % 1024, b = (i * 83.17) % 512; x.strokeRect(a, b, 2 + (i % 5) * 2, 2 + (i % 4) * 2); }
  x.fillStyle = '#241f1214'; for (let i = 0; i < 20000; i++) { x.fillRect((i * 93.971) % 1024, (i * 47.731) % 512, .65, .65); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, '#ffffff'); g.addColorStop(.12, '#ffffffcc'); g.addColorStop(.4, '#ffffff30'); g.addColorStop(1, '#ffffff00');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
// Bloom output is opaque, so the network paints the viewport's CSS vignette itself.
function vignetteTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 8, 128, 128, 181);
  g.addColorStop(0, '#13272e'); g.addColorStop(.55, '#0d1a23'); g.addColorStop(1, '#0b151f');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const hash = n => { const r = rng(n * 7919 + 13); r(); return r(); };

export function createScene(host, kind, initial, callbacks, reduced, templates) {
  const city = kind === 'city';
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.25), 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = city ? CITY_EXPOSURE : .95;
  renderer.shadowMap.enabled = city; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  const canvas = renderer.domElement; canvas.setAttribute('aria-label', city ? 'Ville de données 3D, flèches pour tourner, plus et moins pour zoomer, Origine pour réinitialiser' : 'Réseau des formules 3D, flèches pour tourner, plus et moins pour zoomer, Origine pour réinitialiser');
  canvas.tabIndex = 0; canvas.setAttribute('role', 'img');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(city ? 30 : 36, 1, .1, 120);
  // Framing found by a joint search (q16): whole towers, whole globe, elevation 31.3°, seen slightly from the left.
  const target = city ? new THREE.Vector3(2.88, .295, .668) : new THREE.Vector3();
  const viewOffset = city ? new THREE.Vector3().setFromSphericalCoords(21.425, THREE.MathUtils.degToRad(90 - 31.311), THREE.MathUtils.degToRad(-2.445)) : new THREE.Vector3(0, 1.3, 12.5);
  const initialPosition = target.clone().add(viewOffset);
  camera.position.copy(initialPosition);
  const controls = new OrbitControls(camera, canvas); controls.target.copy(target);
  controls.enableDamping = false; controls.enablePan = false; controls.minDistance = 7; controls.maxDistance = city ? 28 : 23;
  controls.maxPolarAngle = Math.PI * (city ? .47 : .77); controls.update();
  const world = new THREE.Group(); scene.add(world);
  const objects = new Map(), edges = [], labels = new Map(), textures = [];
  const allGeometries = new Set(), allMaterials = new Set();
  const register = (g, m) => { if (g) allGeometries.add(g); if (m) allMaterials.add(m); };
  const sphere = new THREE.SphereGeometry(1, 20, 14);
  const map = city ? atlasTexture() : glowTexture(); textures.push(map);
  const glow = city ? glowTexture() : map; if (city) textures.push(glow);
  let composer = null, bloom = null, ao = null;
  composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));

  // Lighting: warm key from front-left, strong cool rim from back-right, coral bounce (cinematic split of REF-3D-17).
  if (city) {
    scene.add(new THREE.HemisphereLight('#9cc8e0', '#140f12', .42));
    const key = new THREE.DirectionalLight('#ffd3a3', 3.1); key.position.set(-7, 12, 9); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 40 });
    key.shadow.normalBias = .02; key.shadow.bias = -.0003; scene.add(key);
    const rim = new THREE.DirectionalLight('#55c8ff', 2.6); rim.position.set(7, 9, -9); scene.add(rim);
    const bounce = new THREE.DirectionalLight('#ff6f5c', .9); bounce.position.set(-9, 2, -3); scene.add(bounce);
    const fogColor = precompensate('#0b151f', CITY_EXPOSURE);
    scene.fog = new THREE.FogExp2(fogColor, .03);
    scene.background = cityVignette('#152a31', '#0b151f', CITY_EXPOSURE); textures.push(scene.background);
    ao = new GTAOPass(scene, camera, 256, 256); ao.blendIntensity = 1; ao.updateGtaoMaterial({ radius: .85, distanceFallOff: .9, thickness: 1.2 }); // stronger contact shadows (review 2)
    composer.addPass(ao);
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .7, .5, .86); composer.addPass(bloom);
  } else {
    scene.fog = new THREE.FogExp2('#071624', .023);
    scene.add(new THREE.HemisphereLight('#b9deee', '#191416', .9));
    const key = new THREE.DirectionalLight('#ffe3bd', 3.3); key.position.set(-5, 12, 7); scene.add(key);
    const rim = new THREE.DirectionalLight('#59d9ff', 2.5); rim.position.set(6, 5, -4); scene.add(rim);
    // ACES crushed the dark vignette to near-black and exposed the canvas edge; neon nodes need no filmic curve.
    renderer.toneMapping = THREE.NoToneMapping;
    scene.background = vignetteTexture(); textures.push(scene.background);
    // REF-3D-23 glow: only emissive nodes and additive links exceed the threshold, labels stay DOM-crisp.
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .85, .55, .12); composer.addPass(bloom);
  }
  composer.addPass(new OutputPass());

  const terrain = new THREE.Group(); world.add(terrain);
  function mesh(geo, mat, parent = world) { register(geo, mat); const m = new THREE.Mesh(geo, mat); parent.add(m); return m; }
  let decor = null, towers = null, zeroDeck = null;
  if (city) {
    decor = buildDecor(terrain, map, glow, register);
    // Zero plane: a gold-ruled glass deck that stays at y=0 when the plinth sinks to reveal losses.
    zeroDeck = new THREE.Group(); world.add(zeroDeck);
    const WL = LAYOUT.well;
    const deck = mesh(new THREE.PlaneGeometry(WL.x1 - WL.x0, WL.z1 - WL.z0), new THREE.MeshStandardMaterial({ color: '#1b7f92', transparent: true, opacity: 0, metalness: 0, roughness: .9, envMapIntensity: 0, depthWrite: false, side: THREE.DoubleSide }), zeroDeck);
    deck.rotation.x = -Math.PI / 2; deck.position.set((WL.x0 + WL.x1) / 2, .004, (WL.z0 + WL.z1) / 2);
    const grid = new THREE.GridHelper(1, 26, '#e6c27e', '#8f7a4e'); grid.scale.set(WL.x1 - WL.x0, 1, WL.z1 - WL.z0); grid.position.set((WL.x0 + WL.x1) / 2, .006, (WL.z0 + WL.z1) / 2);
    grid.material.transparent = true; grid.material.opacity = 0; grid.material.depthWrite = false; register(grid.geometry, grid.material); zeroDeck.add(grid);
    zeroDeck.userData = { deck, grid };
    towers = createTowers(templates);
  } else {
    const shells = [new THREE.LineBasicMaterial({ color: '#2a7fd0', transparent: true, opacity: .22 }), new THREE.LineBasicMaterial({ color: '#2fbf86', transparent: true, opacity: .16 })];
    shells.forEach(m => allMaterials.add(m));
    // Decorative great circles echo the reference's spherical lattice; they carry no data.
    for (let i = 0; i < 7; i++) {
      const pts = []; for (let j = 0; j <= 128; j++) { const t = j / 128 * Math.PI * 2; pts.push(new THREE.Vector3(3.2 * Math.cos(t), 3.2 * Math.sin(t), 0)); }
      const g = new THREE.BufferGeometry().setFromPoints(pts); register(g); const ring = new THREE.LineLoop(g, shells[i % 2]); ring.rotation.set(i * Math.PI / 7, i * Math.PI * .61, 0); world.add(ring);
    }
    const grid = new THREE.GridHelper(12, 24, '#1d6777', '#163240'); grid.position.y = -3.7; grid.material.transparent = true; grid.material.opacity = .3; register(grid.geometry, grid.material); world.add(grid);
  }

  // --- Data towers: one InstancedMesh per (template, material part); identities live in `objects`, slots are reassigned each update ---
  function createTowers(source) {
    const list = source && source.length ? source : [proceduralTemplate()];
    const MAX = 130, materials = new Map(), meshes = [];
    const groups = list.map((tpl, t) => tpl.parts.map(part => {
      const key = `${part.name}:${t}`;
      if (!materials.has(key)) { const m = towerMaterial(part.name); if (m.userData.role === 'facade') { m.roughness = [.26, .36, .46][t % 3]; m.metalness = [.24, .14, .08][t % 3]; } materials.set(key, m); }
      const mat = materials.get(key); register(part.geometry, mat);
      const im = new THREE.InstancedMesh(part.geometry, mat, MAX); im.count = 0; im.castShadow = true; im.receiveShadow = true;
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.userData = { template: t, slots: [] };
      if (mat.userData.role !== 'fixed') im.setColorAt(0, new THREE.Color());
      world.add(im); meshes.push(im); return im;
    }));
    const masts = new THREE.InstancedMesh(new THREE.CylinderGeometry(.008, .008, 1, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .75 }), MAX);
    const pins = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: true }), MAX);
    // Foot halos (ChatGPT V9): one instanced additive quad per tower on the zero plane (positives) or at the hanging tip
    // (negatives); one extra draw call, no per-tower dynamic light. Kept under the bloom threshold except at the core.
    const haloGeo = new THREE.PlaneGeometry(1, 1); haloGeo.rotateX(-Math.PI / 2);
    const halos = new THREE.InstancedMesh(haloGeo, new THREE.MeshBasicMaterial({ map: glow, color: '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: true }), MAX);
    halos.renderOrder = 2; halos.frustumCulled = false;
    [masts, pins, halos].forEach(m => { register(m.geometry, m.material); m.count = 0; m.setColorAt(0, new THREE.Color()); world.add(m); });
    return { list, groups, meshes, masts, pins, halos, detailed: !!(source && source.length) };
  }

  let model = initial, selected = null, active = true, disposed = false, raf = 0, motionReduced = reduced, animationStart = performance.now();
  let environmentTarget = null, terrainFrom = terrain.position.y, terrainTarget = 0, quality = 'high', lastAmbient = 0, lastFrame = 0, chained = false;
  const intro = city && !reduced ? { start: performance.now(), from: initialPosition.clone().multiplyScalar(1.28).add(new THREE.Vector3(-3, 2.5, 0)) } : null;
  const frameTimes = [], createdAt = performance.now();
  // Software rasterisers queue GPU work off the main thread, so frame intervals cannot reveal their cost: start low.
  const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  if (/swiftshader|llvmpipe|software|basic render/i.test(gpuName)) {
    quality = 'low'; if (ao) ao.enabled = false; bloom.enabled = city ? false : bloom.enabled;
  }
  host.dataset.materials = city ? 'loading' : 'ready';
  host.dataset.quality = quality;
  if (city) new HDRLoader().load(`${import.meta.env.BASE_URL}materials/studio_small_09_1k.hdr`, hdr => {
    if (disposed) { hdr.dispose(); return; }
    const generator = new THREE.PMREMGenerator(renderer);
    environmentTarget = generator.fromEquirectangular(hdr); scene.environment = environmentTarget.texture; scene.environmentIntensity = .55;
    hdr.dispose(); generator.dispose(); host.dataset.materials = 'ready'; request();
  }, undefined, () => { host.dataset.materials = 'fallback'; request(); });
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
  const labelLayer = document.createElement('div'); labelLayer.className = 'scene-labels'; host.appendChild(labelLayer);
  // Floating annotations (REF-3D-17 text panels) with real values instead of the reference's illegible glyphs.
  const notes = city ? ['scene-note left', 'scene-note right'].map(c => { const n = document.createElement('div'); n.className = c; n.setAttribute('aria-hidden', 'true'); labelLayer.appendChild(n); return n; }) : [];
  // Axis marks (ChatGPT q17): months in front of the well, euros on its back-right corner. Positions come from the data scale.
  const ticks = [];
  function writeTicks() {
    if (!city) return; ticks.splice(0).forEach(t => t.el.remove());
    const add = (kind, text, point) => { const el = document.createElement('span'); el.className = `scene-tick ${kind}`; el.textContent = text; el.setAttribute('aria-hidden', 'true'); el.dataset.testid = `tick-${kind}`; labelLayer.appendChild(el); ticks.push({ el, point }); };
    const last = countLastMonth(), W = LAYOUT.well;
    for (const v of sceneTicks(model.scale)) add('euro', formatMetric(v, '€'), new THREE.Vector3(W.x1 + .1, v / model.scale * 4 * RISE, W.z0));
    const single = last < 13, months = single ? [...new Set([0, .25, .5, .75, 1].map(f => Math.round(f * last)))] : Array.from({ length: Math.floor(last / 13) + 1 }, (_, r) => r * 13); // several rows: first month of each row
    for (const m of months) { const o = objects.get(`net-${m}`); if (!o) continue; const p = o.positionTarget; add('month', `M${m}`, single ? new THREE.Vector3(p.x, 0, W.z1 + .95) : new THREE.Vector3(W.x0 + .15, 0, p.z)); }
  }
  function placeTicks() {
    const base = labelLayer.getBoundingClientRect(), taken = [...labels.values()].filter(e => !e.hidden).concat(notes).map(e => e.getBoundingClientRect()), legend = host.parentElement?.querySelector('.scene-legend.is-overlay')?.getBoundingClientRect();
    if (legend) taken.push(legend);
    for (const { el, point } of ticks) { const q = point.clone().project(camera); el.hidden = false; el.style.left = `${(q.x * .5 + .5) * base.width}px`; el.style.top = `${(-q.y * .5 + .5) * base.height}px`; }
    const rects = ticks.map(t => t.el.getBoundingClientRect()); // one layout read for all marks
    ticks.forEach(({ el }, i) => { const r = rects[i], hit = taken.some(t => r.left < t.right + 2 && r.right > t.left - 2 && r.top < t.bottom + 2 && r.bottom > t.top - 2);
      el.hidden = hit || r.left < base.left || r.right > base.right || r.top < base.top || r.bottom > base.bottom; if (!el.hidden) taken.push(r); });
  }
  function setSelected(id) { selected = id; request(); }
  function label(item) {
    const el = document.createElement('button'); el.className = 'scene-label'; el.type = 'button';
    el.addEventListener('click', () => callbacks.select(item.id));
    el.addEventListener('focus', () => callbacks.hover(item.id));
    el.addEventListener('blur', () => callbacks.hover(null));
    el.addEventListener('mouseenter', () => callbacks.hover(item.id));
    el.addEventListener('mouseleave', () => callbacks.hover(null));
    el.dataset.objectId = item.id; labelLayer.appendChild(el); labels.set(item.id, el); return el;
  }
  function writeNotes() {
    const last = model.buildings.length / 2 - 1, cap = model.buildings.find(b => b.id === `capacity-${last}`), net = model.buildings.find(b => b.id === `net-${last}`);
    const node = id => model.nodes?.find(n => n.id === id);
    const row = (k, v) => `<span>${k}</span><b>${v}</b>`;
    notes[0].innerHTML = `<h4>Projection · M${last}</h4>${row('Capacité valorisée', formatMetric(cap?.value, '€'))}${row('Cumul net', formatMetric(net?.value, '€'))}${row('Échelle', `± ${formatMetric(model.scale, '€')}`)}`;
    notes[1].innerHTML = `<h4>Scénario</h4>${row('Gain net mensuel', formatMetric(node('net')?.value, '€/mois'))}${row('ROI théorique', formatMetric(node('roi')?.value, '%'))}${row('Délai théorique', formatMetric(node('payback')?.value, 'mois'))}`;
  }
  function update(next) {
    model = next;
    animationStart = performance.now();
    terrainFrom = terrain.position.y; const loss = city ? Math.max(0, ...model.buildings.map(b => -b.height * RISE)) : 0;
    terrainTarget = city ? -Math.min(.262, .1 * loss) // decorative sink, bounded so the globe stays whole; the well depth carries the losses
      : Math.min(0, ...model.buildings.map(b => b.height)) - .12;
    if (city) decor.setWellDepth(loss + .08);
    const data = city ? model.buildings : model.nodes;
    const ids = new Set(data.map(d => d.id));
    for (const [id, o] of objects) {
      if (!ids.has(id)) {
        if (!city) { world.remove(o.group); o.group.traverse(c => { if (c.material) c.material.dispose(); }); }
        objects.delete(id); labels.get(id)?.remove(); labels.delete(id);
      }
    }
    const count = Math.floor(model.buildings.length / 2), cols = Math.min(13, count), rows = Math.ceil(count / cols);
    const step = Math.min(LAYOUT.district.step, LAYOUT.district.span / cols);
    // Diagonal skyline (REF-17 §3): months advance left → right, receding slightly toward the back; the two series
    // interlock in a zigzag (net lanes offset by half a step) instead of reading as two parallel rows.
    const lanes = rows * 2, laneGap = Math.min(LAYOUT.district.laneGap, 4.2 / lanes);
    // Depth offsets only use the free space between lanes (deepest tower = step × .94 × widthScale × 1.12 × 1.12): none when lanes are tight.
    const maxDepth = step * .94 * ((towers && towers.list[0].widthScale) || 1) * 1.12 * 1.12, depthSlack = Math.max(0, laneGap - maxDepth) * .9;
    let zShift = 0; // many lanes: slide back so the front lane stays inside the glass well
    const slot = (month, net) => {
      const column = month % cols, row = Math.floor(month / cols), seed = month * 2 + (net ? 1 : 0);
      // Forest of interlocked monoliths (ChatGPT q13): deterministic depth and lateral offsets per tower, bounded by the free
      // space so neighbours never overlap; never reshuffled by slider changes, month order and series lanes preserved.
      const u = (column - (cols - 1) / 2) * step + (net ? step / 2 : 0) - step / 4 + (hash(seed + 31) - .5) * .14 * step;
      const w = ((row * 2 + (net ? 0 : 1)) - (lanes - 1) / 2) * laneGap + (hash(seed + 57) - .5) * depthSlack; // shorter net lane in front
      return [LAYOUT.district.x0 + AXIS.x * u + AXIS.z * w, LAYOUT.district.z0 + AXIS.z * u - AXIS.x * w + zShift]; };
    if (city) {
      let front = -Infinity; for (let m = 0; m < count; m++) front = Math.max(front, slot(m, true)[1], slot(m, false)[1]);
      zShift = Math.min(0, LAYOUT.well.z1 - .1 - front - maxDepth / 2);
    }
    if (city) {
      let xMin = Infinity, xMax = -Infinity, zMin = Infinity, zMax = -Infinity;
      for (let m = 0; m < count; m++) for (const net of [false, true]) { const [x, z] = slot(m, net); xMin = Math.min(xMin, x); xMax = Math.max(xMax, x); zMin = Math.min(zMin, z); zMax = Math.max(zMax, z); }
      decor.fitDistrict({ xMin: xMin - step / 2, xMax: xMax + step / 2, zMin: zMin - step / 2, zMax: zMax + step / 2 });
      towers.groups.forEach(parts => parts.forEach(im => { im.userData.slots = []; }));
    }
    for (const d of data) {
      let o = objects.get(d.id);
      if (!o) {
        if (city) {
          const seed = d.month * 2 + (d.series === 'net' ? 1 : 0);
          o = { template: (d.month * 7 + (d.series === 'net' ? 1 : 0)) % towers.list.length, widthF: .82 + hash(seed) * .3, depthF: .78 + hash(seed + 99) * .34,
            jitter: (hash(seed + 7) - .5) * .16, position: new THREE.Vector3(), positionFrom: null, positionTarget: new THREE.Vector3(), current: 0, from: 0, target: 0, data: d };
        } else {
          const group = new THREE.Group(); world.add(group);
          const material = new THREE.MeshStandardMaterial({ color: d.color, metalness: .5, roughness: .22, emissive: d.color, emissiveIntensity: .75 });
          const body = mesh(sphere, material, group); body.userData.id = d.id;
          const accent = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: d.color, transparent: true, opacity: .6, depthWrite: false, blending: THREE.AdditiveBlending })); group.add(accent);
          o = { group, body, accent, current: 0, from: 0, target: 0, data: d };
        }
        objects.set(d.id, o); label(d);
      }
      o.data = d; o.from = o.current; o.target = city ? d.height * RISE : d.radius;
      if (city) {
        o.width = step * (d.series === 'capacity' ? .94 : .88) * o.widthF * (towers.list[0].widthScale || 1);
        // Never deeper than the real z spacing between adjacent lanes (axis tilted 15°, towers axis-aligned, half-step + lateral offset):
        // no overlap when 5 rows share the well (h ≥ 48).
        o.depth = Math.min(o.width * o.depthF, AXIS.x * laneGap - Math.abs(AXIS.z) * .57 * step - .03);
        o.positionFrom = o.positionFrom ? o.position.clone() : null;
        // Deterministic placement + small jitter across the axis: organic, never reshuffled by slider changes.
        const [px, pz] = slot(d.month, d.series === 'net');
        o.positionTarget.set(px, 0, pz); // offsets live in slot() so the district bounds match
        if (!o.positionFrom) { o.position.copy(o.positionTarget); o.positionFrom = o.positionTarget.clone(); }
        // Losses keep the series hue, darkened; only the roof at zero and the hanging mast turn coral.
        const base = new THREE.Color(d.color);
        o.facade = d.value < 0 ? base.clone().multiplyScalar(.56).lerp(new THREE.Color('#1c2a3a'), .2) : base;
        o.roof = d.value < 0 ? NEGATIVE.clone() : base.clone().lerp(new THREE.Color(d.series === 'net' ? '#c9fbff' : '#ffe2a0'), .6).multiplyScalar(1.35);
        o.pin = (d.value < 0 ? NEGATIVE.clone() : base.clone()).multiplyScalar(2.4);
      } else { o.body.material.color.set(d.color); o.body.material.emissive.set(d.color); o.group.position.fromArray(d.position); o.accent.material.color.set(d.color); }
      const el = labels.get(d.id); el.textContent = `${city ? `M${d.month} ${d.series === 'net' ? 'Net' : 'Capacité'}` : d.label} · ${formatMetric(d.value, d.unit)}`;
      el.setAttribute('aria-label', `${d.label} : ${formatMetric(d.value, d.unit)}`);
    }
    if (city) {
      writeNotes(); writeTicks();
      for (const o of objects.values()) { const parts = towers.groups[o.template]; o.slot = parts[0].userData.slots.length; parts.forEach(im => im.userData.slots.push(o.data.id)); }
      towers.groups.forEach(parts => parts.forEach(im => { im.count = im.userData.slots.length; }));
      towers.masts.count = towers.pins.count = towers.halos.count = objects.size;
    }
    if (!city && !edges.length) {
      model.links.forEach(l => {
        const a = new THREE.Vector3().fromArray(objects.get(l.source).data.position), b = new THREE.Vector3().fromArray(objects.get(l.target).data.position);
        const mid = a.clone().add(b).multiplyScalar(.5).normalize().multiplyScalar(3.65);
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        const line = mesh(new THREE.TubeGeometry(curve, 48, .009, 4, false), new THREE.MeshBasicMaterial({ color: '#3bd5c5', transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending }));
        const halo = mesh(new THREE.TubeGeometry(curve, 48, .034, 4, false), new THREE.MeshBasicMaterial({ color: '#3bd5c5', transparent: true, opacity: .08, depthWrite: false, blending: THREE.AdditiveBlending }));
        edges.push({ line, halo, ...l });
      });
    }
    request();
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), scl = new THREE.Vector3(), pos = new THREE.Vector3(), tint = new THREE.Color();
  function writeTowers(eased) {
    let i = 0;
    for (const [id, o] of objects) {
      o.position.lerpVectors(o.positionFrom, o.positionTarget, eased);
      const v = o.current, h = Math.max(.012, Math.abs(v)), boost = id === selected ? 1.4 : 1, side = v < 0 ? -1 : 1;
      // Anchored on the zero plane: positive grows up, negative hangs down; a zero value is a thin slab ON the plane, not across it.
      m4.compose(pos.set(o.position.x, side * h / 2, o.position.z), q, scl.set(o.width, h, o.depth));
      for (const im of towers.groups[o.template]) {
        im.setMatrixAt(o.slot, m4);
        const role = im.material.userData.role;
        if (role === 'facade') im.setColorAt(o.slot, tint.copy(o.facade).multiplyScalar(im.material.userData.shade * boost));
        else if (role === 'roof') im.setColorAt(o.slot, tint.copy(o.roof).multiplyScalar(boost));
      }
      const dir = v < 0 ? -1 : 1, mastLen = .42;
      m4.compose(pos.set(o.position.x, v + dir * mastLen / 2, o.position.z), q, scl.set(1, mastLen, 1)); towers.masts.setMatrixAt(i, m4);
      towers.masts.setColorAt(i, tint.copy(o.pin).multiplyScalar(.45));
      m4.compose(pos.set(o.position.x, v + dir * mastLen, o.position.z), q, scl.setScalar(id === selected ? .07 : .05)); towers.pins.setMatrixAt(i, m4);
      towers.pins.setColorAt(i, tint.copy(o.pin).multiplyScalar(boost));
      { // halo at the foot (on the zero plane) or under the hanging tip of a loss; size follows the tower footprint
        const r = o.width * (v < 0 ? 2.4 : 3.6), hy = v < 0 ? v - .01 : .012, k = Math.min(1, Math.abs(v) / .6) * (id === selected ? 1.25 : 1);
        m4.compose(pos.set(o.position.x, hy, o.position.z), q, scl.set(r, 1, r)); towers.halos.setMatrixAt(i, m4);
        towers.halos.setColorAt(i, tint.copy(v < 0 ? o.pin : o.facade).multiplyScalar(2.6 * k));
      }
      o.index = i; i++;
    }
    for (const im of [...towers.meshes, towers.masts, towers.pins, towers.halos]) { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }
  }
  function draw(time) {
    raf = 0; if (disposed || !active) return;
    const progress = Math.min(1, Math.max(0, (time - animationStart) / 750));
    const eased = motionReduced ? 1 : 1 - Math.pow(1 - progress, 3);
    let moving = false;
    if (intro) {
      const p = Math.min(1, (time - intro.start) / 1700), e = 1 - Math.pow(1 - p, 3);
      if (p < 1 && !motionReduced) { camera.position.lerpVectors(intro.from, initialPosition, e); controls.update(); moving = true; }
      else if (!intro.done) { intro.done = true; camera.position.copy(initialPosition); controls.update(); }
    }
    terrain.position.y = motionReduced ? terrainTarget : THREE.MathUtils.lerp(terrainFrom, terrainTarget, eased);
    for (const o of objects.values()) {
      const difference = o.target - o.current;
      if (Math.abs(difference) > .0005 && progress < 1 && !motionReduced) { moving = true; o.current = THREE.MathUtils.lerp(o.from, o.target, eased); } else o.current = o.target;
      if (!city) { o.body.scale.setScalar(o.current); o.accent.scale.setScalar(o.current * 6); }
    }
    if (city) {
      writeTowers(eased);
      const sunk = 1; // the glass lid is always the zero plane
      zeroDeck.userData.deck.material.opacity = .07 * sunk; zeroDeck.userData.deck.visible = sunk > .01; zeroDeck.userData.grid.material.opacity = .14; // discreet zero ruling (review P1-4), still readable
    }
    for (const [id, o] of objects) {
      const v = o.current, el = labels.get(id);
      const point = city ? new THREE.Vector3(o.position.x, v + (v < 0 ? -.75 : .75), o.position.z) : o.group.position.clone().add(new THREE.Vector3(0, .28, 0));
      if (!city) o.body.material.emissiveIntensity = id === selected ? .6 : .8;
      point.project(camera);
      const show = !city || id === selected || o.data.month === countLastMonth();
      if (city) point.y = Math.min(point.y, .86); // keep the tallest tower's label inside the frame
      const inFrame = point.z > -1 && point.z < 1 && Math.abs(point.x) < .94 && Math.abs(point.y) < .94;
      el.hidden = !(show && inFrame); el.classList.toggle('is-selected', id === selected);
      el.style.left = `${(point.x * .5 + .5) * host.clientWidth}px`; el.style.top = `${(-point.y * .5 + .5) * host.clientHeight}px`;
      el.style.zIndex = id === selected ? '25' : String(Math.round((1 - point.z) * 10));
    }
    edges.forEach(({ line, halo, source, target }) => {
      const a = objects.get(source).data, b = objects.get(target).data;
      line.material.color.set(a.value == null || b.value == null ? '#627686' : a.value < 0 || b.value < 0 ? '#eb8b78' : a.color);
      halo.material.color.copy(line.material.color);
      const intensity = .4 + .4 * Math.min(1, Math.abs(a.value ?? 0) / a.reference);
      line.material.opacity = selected ? (source === selected || target === selected ? .95 : intensity * .8) : intensity;
    });
    if (decor && ambientOn()) { decor.tick(lastAmbient ? Math.min(.1, (time - lastAmbient) / 1000) : 0); lastAmbient = time; }
    declutter(); placeTicks();
    composer.render();
    adapt(time);
    host.dataset.renderState = moving && !motionReduced ? 'animating' : 'idle';
    chained = (moving && !motionReduced) || ambientOn();
    if (moving && !motionReduced) request();
    else if (ambientOn()) raf = requestAnimationFrame(ambientTick);
  }
  // ~30 fps ambient cadence: skip vsync ticks until 33 ms have elapsed.
  function ambientTick(t) { raf = 0; if (disposed || !active) return; if (t - lastAmbient >= 33) draw(t); else raf = requestAnimationFrame(ambientTick); }
  // Ambient life (particles) only when visible, motion allowed and the GPU keeps up.
  const ambientOn = () => city && !motionReduced && quality !== 'low' && active && !disposed;
  // Adaptive quality for modest GPUs (GTX 1050 target): drop AO, then bloom + ambient, if frames run long.
  function adapt(time) {
    // Only intervals between chained frames measure render cost; gaps after idle periods are ignored.
    // Skip the first 2 s (shader compilation and texture upload hitches).
    if (chained && time - createdAt > 2000) frameTimes.push(time - lastFrame); lastFrame = time;
    if (frameTimes.length < 20) return;
    const avg = frameTimes.sort((a, b) => a - b)[frameTimes.length >> 1]; frameTimes.length = 0; // median: robust to isolated hitches
    if (avg > 40 && quality === 'high') { quality = 'medium'; if (ao) ao.enabled = false; }
    else if (avg > 45 && quality === 'medium') { quality = 'low'; bloom.enabled = false; renderer.shadowMap.autoUpdate = false; }
    host.dataset.quality = quality;
  }
  // Hide labels that would overlap a nearer or selected one. Hidden values stay in the selector and table.
  function declutter() {
    const shown = [...labels.entries()].filter(([, el]) => !el.hidden).map(([id, el]) => ({ id, el, z: Number(el.style.zIndex) }));
    shown.sort((a, b) => (b.id === selected) - (a.id === selected) || b.z - a.z);
    const placed = [];
    for (const s of shown) {
      const w = s.el.offsetWidth, h = s.el.offsetHeight, x = parseFloat(s.el.style.left) - w / 2, y = parseFloat(s.el.style.top) - h;
      const r = { x: x - 2, y: y - 2, w: w + 4, h: h + 4 };
      if (placed.some(p => r.x < p.x + p.w && p.x < r.x + r.w && r.y < p.y + p.h && p.y < r.y + r.h)) { s.el.hidden = true; continue; }
      placed.push(r);
    }
  }
  function countLastMonth() { return Math.max(0, model.buildings.length / 2 - 1); }
  function request() { if (!disposed && active && !raf) raf = requestAnimationFrame(draw); }
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h); composer.setSize(w, h); camera.aspect = w / h;
    // Narrow viewports pull the camera back so the globe and skyline stay framed.
    if (city) { const k = Math.max(1, 1.25 / Math.min(1.25, w / h)); initialPosition.copy(viewOffset).multiplyScalar(k).add(target); if (intro?.done || !intro) camera.position.copy(initialPosition), controls.update(); }
    camera.updateProjectionMatrix(); request();
  }); resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => { active = entry.isIntersecting && !document.hidden; if (active) { request(); } else { cancelAnimationFrame(raf); raf = 0; host.dataset.renderState = 'paused'; } }, { threshold: .01 }); observer.observe(host);
  const visibility = () => { active = !document.hidden && host.getBoundingClientRect().bottom > 0 && host.getBoundingClientRect().top < innerHeight; if (active) { request(); } else { cancelAnimationFrame(raf); raf = 0; } };
  document.addEventListener('visibilitychange', visibility);
  controls.addEventListener('change', request);
  function pick(e) {
    const r = canvas.getBoundingClientRect(); pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); raycaster.setFromCamera(pointer, camera);
    if (city) {
      towers.meshes.forEach(im => im.computeBoundingSphere());
      const hit = raycaster.intersectObjects(towers.meshes, false)[0];
      return hit ? hit.object.userData.slots[hit.instanceId] : undefined;
    }
    return raycaster.intersectObjects(Array.from(objects.values()).map(o => o.body), true)[0]?.object.userData.id;
  }
  const move = e => { const id = pick(e); canvas.style.cursor = id ? 'pointer' : 'grab'; callbacks.hover(id || null); };
  let start = null;
  const down = e => { start = [e.clientX, e.clientY]; };
  const up = e => { if (start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 5) { const id = pick(e); if (id) callbacks.select(id); } start = null; };
  const leave = () => callbacks.hover(null);
  canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointerleave', leave);
  function cameraAction(action) {
    if (intro) intro.done = true, intro.start = -1e9;
    if (action === 'reset') { camera.position.copy(initialPosition); controls.target.copy(target); }
    else if (action === 'in' || action === 'out') { camera.position.sub(controls.target).multiplyScalar(action === 'in' ? .88 : 1.13).clampLength(7, city ? 28 : 23).add(controls.target); }
    else { const v = camera.position.clone().sub(controls.target); v.applyAxisAngle(new THREE.Vector3(0, 1, 0), action === 'left' ? -.18 : .18); camera.position.copy(v.add(controls.target)); }
    controls.update(); request();
  }
  const keydown = e => { const action = { ArrowLeft: 'left', ArrowRight: 'right', '+': 'in', '=': 'in', '-': 'out', Home: 'reset' }[e.key]; if (action) { e.preventDefault(); cameraAction(action); } };
  canvas.addEventListener('keydown', keydown);
  const lost = e => { e.preventDefault(); callbacks.error('Le contexte graphique a été perdu. Les données restent disponibles dans le tableau.'); }; canvas.addEventListener('webglcontextlost', lost);
  // Dev-only inspection hook for art-direction diagnostics (stripped from production builds).
  if (import.meta.env.DEV) host.__scene = { scene, composer, bloom, ao, terrain, camera, objects, request: () => request() };
  update(initial);
  return {
    update, select: setSelected, camera: cameraAction, setReduced(value) { motionReduced = value; request(); }, dispose() {
      disposed = true; cancelAnimationFrame(raf); observer.disconnect(); resize.disconnect(); controls.dispose();
      document.removeEventListener('visibilitychange', visibility);
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('keydown', keydown); canvas.removeEventListener('webglcontextlost', lost);
      const geometries = allGeometries, materials = allMaterials; scene.traverse(o => { if (o.geometry) geometries.add(o.geometry); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => materials.add(m)); });
      geometries.add(sphere);
      // Shared Blender template geometries are cached across scenes; keep them alive.
      if (towers?.detailed) towers.list.forEach(t => t.parts.forEach(p => geometries.delete(p.geometry)));
      towers?.meshes.forEach(im => im.dispose());
      geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); textures.forEach(t => t.dispose()); environmentTarget?.dispose(); ao?.dispose(); bloom?.dispose(); composer?.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); labelLayer.remove();
    }
  };
}
