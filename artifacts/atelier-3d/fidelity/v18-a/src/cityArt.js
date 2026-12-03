// Artistic layer of the data city (REF-3D-17). Nothing in this file carries data:
// plinth, globe, low-rise carpet, lower plaza cubes and particles are decoration only.
// Data towers live in sceneFactory.js and are instanced from the Blender templates.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const LAYOUT = {
  slab: { x: 1.2, z: 1.6, w: 13.7, d: 12.4, h: 2.6 },
  dome: { x: -2.33, z: 4.735, r: 2.45, ys: .85, sink: .32 }, // partially embedded (review P1-4); size held by contract F-GLO
  district: { x0: 2.29, z0: -.963, span: 10.7, step: .823, laneGap: .885 },
  well: { x0: -3.3, x1: 7.69, z0: -4.25, z1: 2.0 },
};

// Asymmetric plinth outline (ChatGPT review 7, P0-1): rounded around the globe (front-left), chamfered front-right and
// back-left; the glass well stays a rectangular hole. Points are (x, z), counter-clockwise seen from above.
export const OUTLINE = (() => {
  const { dome } = LAYOUT, pts = [[-3.9, -4.6], [8.05, -4.6], [8.05, 2.75], [7.45, 3.25], [.9, 7.25]];
  for (let a = 75; a <= 190; a += 5) { const r = a * Math.PI / 180; pts.push([dome.x + 3.4 * Math.cos(r), dome.z + 3.4 * Math.sin(r)]); }
  pts.push([-5.2, 2.4], [-5.2, -3.3]);
  return pts.reverse(); // reversed so the order is counter-clockwise in the (x, -z) shape plane used by ExtrudeGeometry
})();
export function insideOutline(x, z, pts = OUTLINE) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i], [xj, zj] = pts[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
function edgeDistance(x, z) {
  let d = Infinity;
  for (let i = 0, j = OUTLINE.length - 1; i < OUTLINE.length; j = i++) {
    const [ax, az] = OUTLINE[j], [bx, bz] = OUTLINE[i], vx = bx - ax, vz = bz - az;
    const t = Math.min(1, Math.max(0, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)));
    d = Math.min(d, Math.hypot(x - ax - vx * t, z - az - vz * t));
  }
  return d;
}
export function offsetOutline(pts, k) { // miter offset, k > 0 grows the outline
  const n = pts.length, area = pts.reduce((s, [x, z], i) => { const [x2, z2] = pts[(i + 1) % n]; return s + x * z2 - x2 * z; }, 0), sgn = area > 0 ? 1 : -1;
  return pts.map((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
    const n1 = [(p[1] - a[1]) * sgn, -(p[0] - a[0]) * sgn], n2 = [(b[1] - p[1]) * sgn, -(b[0] - p[0]) * sgn];
    const l1 = Math.hypot(...n1), l2 = Math.hypot(...n2), m = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2], ml = Math.hypot(...m) || 1;
    const cos = (m[0] / ml) * (n1[0] / l1) + (m[1] / ml) * (n1[1] / l1);
    return [p[0] + m[0] / ml * k / Math.max(.5, cos), p[1] + m[1] / ml * k / Math.max(.5, cos)];
  });
}
export function terrainY(x, z) {
  // Sculpted relief: rises from the outline edge toward the glass district and the globe in one continuous slope, broad
  // low-frequency undulation; falls to 0 on the outline so the top meets the plinth sides without a lip. Peak ≤ .6 u (D1).
  const { well } = LAYOUT, dx = Math.max(0, well.x0 - x), dz = Math.max(0, z - well.z1);
  // Wider, gentler fall-off on the right: a steep slope there faces the cyan rim light and glints into the camera (v7-a/b).
  const t = Math.min(1, Math.max(0, (x - 2.5) / 4)), fade = Math.min(1, Math.max(0, edgeDistance(x, z) / (1.0 + .9 * t * t * (3 - 2 * t))));
  const rise = .5 * Math.exp(-Math.hypot(dx, dz) / 2.6);
  // One relief from the globe to the skyline (ChatGPT q18, P0): a rim swelling around the bowl, then a dune crest with a soft back and
  // a steeper front. Both stay in front of the well (z > 2.6), so they never cover Net or losses; peak unchanged (≤ .58 u).
  const { dome } = LAYOUT, dR = Math.hypot(x - dome.x, z - dome.z), swell = .26 * Math.exp(-(((dR - 3.2) / .34) ** 2));
  const crest = Math.max(3.15, 6.1 - .58 * x) + .25 * Math.sin(x * .9 + .4), side = z - crest;
  const dune = .56 * Math.max(0, 1 - Math.abs(side) / (side > 0 ? .75 : 1.5)) ** 1.15 * Math.min(1, Math.max(0, (x - .2) / 1.4)) * (.72 + .28 * Math.sin(x * 1.1 + 1)) * Math.min(1, Math.max(0, (z - 2.6) / .8));
  return Math.min(.58, Math.max(0, (rise * (1 - .75 * Math.min(1, dz / 1.6)) + swell + dune + .05 * Math.sin(x * 1.7) * Math.cos(z * 1.3) + .04 * Math.sin(x * .6 - z * .8)) * fade));
}
export function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// --- Blender templates -> unit-space parts merged per material (few draw calls on a GTX 1050) ---
export function bakeTemplate(root) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
  const s = Math.max(size.x, size.z);
  const norm = new THREE.Matrix4().makeScale(1 / s, 1 / size.y, 1 / s).multiply(new THREE.Matrix4().makeTranslation(-center.x, -center.y, -center.z));
  const groups = new Map();
  root.traverse(c => {
    if (!c.isMesh) return;
    const name = (c.material?.name || 'Facade_Paint').replace(/\.\d+$/, '');
    let g = c.geometry.clone(); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(norm, c.matrixWorld));
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (g.index) g = g.toNonIndexed();
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(g);
  });
  return { parts: [...groups].map(([name, list]) => ({ name, geometry: mergeGeometries(list) })) };
}
export function proceduralTemplate() {
  const f = new THREE.Shape(); f.moveTo(-.5, -.5); f.lineTo(.5, -.5); f.lineTo(.5, .3); f.lineTo(.3, .3); f.lineTo(.3, .5); f.lineTo(-.5, .5); f.closePath();
  const g = new THREE.ExtrudeGeometry(f, { depth: 1, bevelEnabled: true, bevelSize: .025, bevelThickness: .012, bevelSegments: 2 });
  g.rotateX(-Math.PI / 2); g.center(); g.computeBoundingBox(); const s = new THREE.Vector3(); g.boundingBox.getSize(s); g.scale(1 / s.x, 1 / s.y, 1 / s.z);
  g.deleteAttribute('uv'); return { parts: [{ name: 'Facade_Paint', geometry: g.toNonIndexed() }] };
}

// Smooth monolith variant (ChatGPT review 5, P0-2): full faces, bevels, no grooves; a thin luminous cap reads as the lit
// summit of REF-17. Blender templates stay the default fallback set; the variant is chosen by comparison evidence.
export function smoothTemplates() {
  const shapes = [
    [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]],                                   // plain slab
    [[-.5, -.5], [.5, -.5], [.5, .25], [.25, .5], [-.5, .5]],                       // chamfered corner
    [[-.5, -.5], [.5, -.5], [.5, .3], [.2, .3], [.2, .5], [-.5, .5]],               // notched
  ];
  return shapes.map(pts => {
    const make = (scale, depth) => {
      const f = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x * scale, z * scale)));
      const g = new THREE.ExtrudeGeometry(f, { depth, bevelEnabled: true, bevelSize: .012 * scale, bevelThickness: .008, bevelSegments: 1, curveSegments: 1 });
      g.rotateX(-Math.PI / 2); g.deleteAttribute('uv'); return g; };
    const body = make(1, .97), cap = make(.9, .03); cap.translate(0, .97, 0);
    const box = new THREE.Box3().setFromBufferAttribute(body.attributes.position).union(new THREE.Box3().setFromBufferAttribute(cap.attributes.position));
    const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const norm = new THREE.Matrix4().makeScale(1 / Math.max(size.x, size.z), 1 / size.y, 1 / Math.max(size.x, size.z)).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
    return { widthScale: .86, parts: [{ name: 'Facade_Paint', geometry: body.applyMatrix4(norm) }, { name: 'Roof_Coping', geometry: cap.applyMatrix4(norm) }] }; // slender (review 6: −20–30 %)
  });
}

// --- Materials: vertical luminous gradient + cool Fresnel rim, injected into the standard PBR shader ---
function patchGradient(m, rim, glow, rimK = .2) {
  m.onBeforeCompile = s => {
    s.uniforms.uRim = { value: new THREE.Color(rim) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y + .5;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;\nuniform vec3 uRim;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec3 baseTint = diffuseColor.rgb;\ndiffuseColor.rgb *= mix(.36, 1.26, smoothstep(0., 1., vH));')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float rimF = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
totalEmissiveRadiance += baseTint * smoothstep(.7, 1., vH) * ${glow.toFixed(2)} + uRim * rimF * ${rimK.toFixed(2)};`);
  };
  m.customProgramCacheKey = () => `bas-gradient-${glow}-${rimK}`;
}
export function towerMaterial(name) {
  const spec = {
    Facade_Paint: { color: '#ffffff', roughness: .34, metalness: .16, grad: .9 },
    Facade_Shoulder: { color: '#c9c9c9', roughness: .4, metalness: .16, grad: .7 },
    Roof_Coping: { color: '#ffffff', roughness: .3, metalness: .35, tinted: true },
    Recess_Shadow: { color: '#9a9a9a', roughness: .5, metalness: .2, grad: .5, shade: .62 }, // tinted relief, no wire lines (review 2, P0-2)
    Glazing: { color: '#7a7a7a', roughness: .18, metalness: .55, grad: .55, shade: .5 },
    Metal_Trim: { color: '#c49a5c', roughness: .3, metalness: .8 },
  }[name] || { color: '#9aa', roughness: .5, metalness: .2 };
  const m = new THREE.MeshStandardMaterial({ color: spec.color, roughness: spec.roughness, metalness: spec.metalness,
    emissive: spec.emissive || '#000000', emissiveIntensity: spec.ei || 0 });
  if (spec.grad) patchGradient(m, '#7fd8ff', spec.grad);
  m.userData.role = spec.grad ? 'facade' : spec.tinted ? 'roof' : 'fixed';
  m.userData.shade = spec.shade ?? (name === 'Facade_Shoulder' ? .8 : 1);
  return m;
}

// --- ACES compensation: OutputPass tone-maps the background too; solve for the linear value that lands on the CSS colour ---
function acesChannel(rgb, exposure) {
  const c = rgb.map(v => v * exposure / .6);
  const i = [.59719 * c[0] + .35458 * c[1] + .04823 * c[2], .076 * c[0] + .90834 * c[1] + .01566 * c[2], .0284 * c[0] + .13383 * c[1] + .83777 * c[2]];
  const f = i.map(v => (v * (v + .0245786) - .000090537) / (v * (.983729 * v + .432951) + .238081));
  return [1.60475 * f[0] - .53108 * f[1] - .07367 * f[2], -.10208 * f[0] + 1.10813 * f[1] - .00605 * f[2], -.00327 * f[0] - .07276 * f[1] + 1.07602 * f[2]].map(v => Math.min(1, Math.max(0, v)));
}
export function precompensate(hex, exposure) {
  const target = new THREE.Color(hex); const t = [target.r, target.g, target.b]; // linear
  let l = t.slice();
  for (let k = 0; k < 60; k++) { const o = acesChannel(l, exposure); l = l.map((v, j) => Math.max(1e-5, v * Math.pow((t[j] + 1e-5) / (o[j] + 1e-5), .8))); }
  return new THREE.Color(l[0], l[1], l[2]); // linear working colour
}
export function vignetteTexture(inner, outer, exposure) {
  const [a, b] = [precompensate(inner, exposure), precompensate(outer, exposure)].map(c => '#' + c.getHexString()); // getHexString() encodes linear -> sRGB itself
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 150, 8, 128, 128, 185); g.addColorStop(0, a); g.addColorStop(1, b);
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// --- Decor ---
// Terrain mineral material (ChatGPT review 8, P0): its own detail texture (grain, fine survey strokes) instead of the globe
// map, and a GLSL blend ochre → sand → gold by altitude and slope, warming toward the glass district and the globe rim.
function mineralTexture() {
  // 512 px, each blob painted only inside its own box: generation must stay cheap on software rasterisers (Playwright).
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), r = rng(4242);
  x.fillStyle = '#d9d9d9'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 130; i++) { const cx = r() * S, cy = r() * S, rad = 15 + r() * 60, v = 170 + Math.floor(r() * 80), g = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, `rgba(${v},${v},${v},.35)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`); x.fillStyle = g; x.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); }
  x.strokeStyle = 'rgba(90,90,90,.35)'; x.lineWidth = .6;
  for (let k = 0; k < 18; k++) { x.beginPath(); let px = r() * S, py = r() * S; x.moveTo(px, py); for (let j = 0; j < 12; j++) { px += (r() - .5) * 60; py += (r() - .5) * 60; x.lineTo(px, py); } x.stroke(); }
  x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = .5;
  for (let i = 0; i < 450; i++) x.strokeRect(r() * S, r() * S, 1 + r() * 5, 1 + r() * 4);
  const img = x.getImageData(0, 0, S, S), d = img.data; // fine grain written directly (no per-pixel draw calls)
  for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * 26; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); t.anisotropy = 4; return t;
}
function mineralMaterial() {
  const detail = mineralTexture(), { well: W, dome } = LAYOUT;
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', map: detail, roughnessMap: detail, bumpMap: detail, bumpScale: .025, roughness: .66, metalness: .6, envMapIntensity: .2 }); // tinted (metallic) reflections keep the ochre saturated
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
varying vec3 vLocal;
varying float vUp;
varying float vFront;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vLocal = position;
vUp = normalize(normal).y;
vFront = normalize(normal).z;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vLocal;
varying float vUp;
varying float vFront;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float alt = clamp(vLocal.y / .5, 0., 1.), slope = 1. - clamp(vUp, 0., 1.);
// Linear-space values (REF-17 terrain median ≈ sRGB 128,75,41: hue 23°, saturation .65): saturated ochre-bronze, not pale sand.
vec3 ochre = vec3(.21, .045, .001), sand = vec3(.32, .085, .002), gold = vec3(.44, .16, .003);
vec3 mineral = mix(ochre, sand, smoothstep(.02, .7, alt));
mineral = mix(mineral, gold, smoothstep(.04, .3, slope) * .55);
vec2 q = vLocal.xz;
float dW = length(vec2(max(max(${W.x0.toFixed(2)} - q.x, q.x - ${W.x1.toFixed(2)}), 0.), max(max(${W.z0.toFixed(2)} - q.y, q.y - ${W.z1.toFixed(2)}), 0.)));
float dG = abs(length((q - vec2(${dome.x.toFixed(2)}, ${dome.z.toFixed(2)})) * vec2(1., 1.11)) - ${(dome.r * 1.1).toFixed(2)});
float warm = exp(-dW / 1.3) * .8 + exp(-dG / .7) * .5;
mineral = mix(mineral, vec3(.78, .34, .03), clamp(warm, 0., 1.) * .4);
// Shaded cliff (front flank) and darker hollows: the relief must read under a frontal key light.
mineral *= mix(.92, 1.75, smoothstep(.1, .85, alt)) * mix(1., .3, smoothstep(.16, .5, vFront));
diffuseColor.rgb *= mineral;
vec3 terrainGlow = mineral * .3 + vec3(1., .5, .12) * clamp(warm, 0., 1.) * .05; // tinted self-light keeps the ochre saturated under the cool rim light`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += terrainGlow;`);
  };
  m.customProgramCacheKey = () => 'bas-mineral-v10';
  return m;
}
export function buildDecor(terrain, atlas, glow, register) {
  const { slab, dome } = LAYOUT, rand = rng(1717);
  const add = (geo, mat, parent = terrain) => { register(geo, mat); const m = new THREE.Mesh(geo, mat); parent.add(m); return m; };

  // Plinth: an L-shaped solid mass (front + left, carrying the globe) around a glass showcase well where the data
  // district stands. Zero = the well's glass lid; losses hang into the well and stay visible through glass.
  const W = LAYOUT.well, sx0 = slab.x - slab.w / 2, sx1 = slab.x + slab.w / 2, sz0 = slab.z - slab.d / 2, sz1 = slab.z + slab.d / 2;
  const solidMat = new THREE.MeshStandardMaterial({ color: '#1a2429', metalness: .45, roughness: .68, envMapIntensity: .25 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#b5864a', metalness: .8, roughness: .55, envMapIntensity: .35 });
  const block = (x0, x1, z0, z1, mat = solidMat, y0 = -slab.h - .03, y1 = -.03, r = .012) => {
    const m = add(new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 2, r), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; return m; };
  // Extruded asymmetric body with the well as a hole; shape plane (x, -z) so rotateX(-π/2)... maps back to (x, z).
  const hole = [[W.x0, W.z0], [W.x1, W.z0], [W.x1, W.z1], [W.x0, W.z1]];
  const toShape = (pts, holePts) => {
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    if (holePts) sh.holes.push(new THREE.Path(holePts.map(([x, z]) => new THREE.Vector2(x, -z))));
    return sh; };
  const slabOf = (pts, holePts, y0, y1, mat, bevel = 0) => {
    const g = new THREE.ExtrudeGeometry(toShape(pts, holePts), { depth: y1 - y0, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 1 });
    g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); const m = add(g, mat); m.receiveShadow = true; return m; };
  slabOf(OUTLINE, hole, -slab.h - .03, -.06, solidMat, .03);
  // Triangulated top: a fine grid kept inside the outline and outside the well, displaced by terrainY (globe → skyline).
  {
    const xs = OUTLINE.map(p => p[0]), zs = OUTLINE.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    const NX = 110, NZ = 110, hx = (x1 - x0) / NX, hz = (z1 - z0) / NZ, pos = new Float32Array((NX + 1) * (NZ + 1) * 3), uv = new Float32Array((NX + 1) * (NZ + 1) * 2), index = [];
    const inWell = (x, z) => x > W.x0 - .02 && x < W.x1 + .02 && z > W.z0 - .02 && z < W.z1 + .02;
    const keep = (x, z) => insideOutline(x, z) && !inWell(x, z), id = (i, j) => i * (NZ + 1) + j;
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NZ; j++) { // shared vertices → smooth normals (no faceted glints)
      const x = x0 + i * hx, z = z0 + j * hz, k = id(i, j);
      pos.set([x, terrainY(x, z) - .022, z], k * 3); uv.set([i / NX, 1 - j / NZ], k * 2);
    }
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      const ax = x0 + i * hx, az = z0 + j * hz;
      if (keep(ax + hx * .67, az + hz * .33)) index.push(id(i, j), id(i + 1, j + 1), id(i + 1, j));
      if (keep(ax + hx * .33, az + hz * .67)) index.push(id(i, j), id(i, j + 1), id(i + 1, j + 1));
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(index); g.computeVertexNormals(); add(g, mineralMaterial()).receiveShadow = true;
  }
  // Gold lip following the outline, and the well opening bars (the well stays open).
  slabOf(offsetOutline(OUTLINE, .04), offsetOutline(OUTLINE, -.06), -.1, -.015, goldMat);
  const bar = (x0, x1, z0, z1) => block(x0, x1, z0, z1, goldMat, -.1, -.015, .02);
  bar(W.x0, W.x1, W.z0 - .04, W.z0 + .04); bar(W.x0, W.x1, W.z1 - .04, W.z1 + .04); bar(W.x0 - .04, W.x0 + .04, W.z0, W.z1); bar(W.x1 - .04, W.x1 + .04, W.z0, W.z1);
  // Strata following the contour: gold, smoked glass, gold (layered base).
  const glassBand = new THREE.MeshStandardMaterial({ color: '#2a6f7a', metalness: .6, roughness: .25, emissive: '#0f3c44', emissiveIntensity: .5 });
  for (const [y0, y1, mat] of [[-.95, -.88, goldMat], [-1.55, -1.38, glassBand], [-2.2, -2.13, goldMat]]) slabOf(offsetOutline(OUTLINE, .05), offsetOutline(OUTLINE, -.04), y0, y1, mat);
  // Showcase interior: dark smoked glass walls and floor, faint cyan edge glow.
  const wellMat = new THREE.MeshStandardMaterial({ color: '#0d2a33', transparent: true, opacity: .42, roughness: .25, metalness: .3, envMapIntensity: .3, side: THREE.DoubleSide, depthWrite: false });
  const wellFloor = add(new THREE.PlaneGeometry(W.x1 - W.x0, W.z1 - W.z0), new THREE.MeshStandardMaterial({ color: '#06141a', roughness: .8, metalness: .1, envMapIntensity: .1 }));
  wellFloor.rotation.x = -Math.PI / 2; wellFloor.position.set((W.x0 + W.x1) / 2, -slab.h + .02, (W.z0 + W.z1) / 2); wellFloor.receiveShadow = true;
  const wellWalls = [];
  // Decorative well-floor grid removed (review 7, step 3): only the zero-plane grid remains.
  for (const [x, z, w, d] of [[(W.x0 + W.x1) / 2, W.z0, W.x1 - W.x0, 0], [(W.x0 + W.x1) / 2, W.z1, W.x1 - W.x0, 0], [W.x0, (W.z0 + W.z1) / 2, 0, W.z1 - W.z0], [W.x1, (W.z0 + W.z1) / 2, 0, W.z1 - W.z0]]) {
    const g = add(new THREE.PlaneGeometry(w || d, slab.h), wellMat); g.position.set(x, -slab.h / 2, z); if (!w) g.rotation.y = Math.PI / 2; wellWalls.push(g);
  }

  // Globe: tall hemisphere sunk in the plinth, glass shell, gold bowl rim (REF-3D-17 left mass).
  const globeMat = new THREE.MeshStandardMaterial({ map: atlas, bumpMap: atlas, bumpScale: 1.4, metalness: .1, roughness: .8, envMapIntensity: .22, color: new THREE.Color(.42, .3, .03) }); // linear: REF-17 globe median sRGB 148,90,34
  globeMat.onBeforeCompile = sh => { // limb darkening gives the hemisphere volume without another light
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `float limb = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.);
outgoingLight *= mix(.38, 1.08, smoothstep(.12, .95, limb));
#include <opaque_fragment>`); };
  globeMat.customProgramCacheKey = () => 'bas-globe-v1';
  const globe = add(new THREE.SphereGeometry(dome.r, 128, 48, 0, Math.PI * 2, 0, Math.PI / 2), globeMat);
  globe.scale.y = dome.ys; globe.position.set(dome.x, -.02 - dome.sink, dome.z); globe.receiveShadow = true; globe.castShadow = true;
  const shell = add(new THREE.SphereGeometry(dome.r * 1.035, 96, 32, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshPhysicalMaterial({ color: '#ffd9a0', transparent: true, opacity: .05, roughness: .25, metalness: 0, clearcoat: .25, envMapIntensity: .2, depthWrite: false }));
  shell.scale.y = dome.ys; shell.position.copy(globe.position);
  const rimMat = new THREE.MeshStandardMaterial({ color: '#c99a55', metalness: .92, roughness: .24 });
  const ring = add(new THREE.TorusGeometry(dome.r * 1.05, .075, 14, 160), rimMat); ring.rotation.x = Math.PI / 2; ring.position.set(dome.x, .02, dome.z); ring.scale.setScalar(Math.sqrt(1 - Math.pow(dome.sink / (dome.r * dome.ys), 2)));
  const bowl = add(new THREE.CylinderGeometry(dome.r * 1.09, dome.r * 1.02, .22, 128, 1, true), new THREE.MeshStandardMaterial({ color: '#2a3238', metalness: .85, roughness: .3, side: THREE.DoubleSide }));
  bowl.position.set(dome.x, -.07, dome.z);
  const arc = add(new THREE.TorusGeometry(dome.r * 1.12, .03, 8, 120, Math.PI * .9), rimMat);
  arc.rotation.set(Math.PI / 2 - .35, 0, Math.PI * .55); arc.position.set(dome.x, .25, dome.z);

  // Low-rise carpet on the plinth and on the globe's shoulder: decoration, short, matte, never pinned or labelled.
  const N = 380, carpetGeo = new RoundedBoxGeometry(1, 1, 1, 1, .06);
  const carpetMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .7, metalness: .1, envMapIntensity: .4 });
  patchGradient(carpetMat, '#5fbfe6', .08, .05);
  register(carpetGeo, carpetMat);
  const carpet = new THREE.InstancedMesh(carpetGeo, carpetMat, N); carpet.name = 'carpet'; carpet.receiveShadow = true; carpet.castShadow = true; terrain.add(carpet);
  const warm = ['#e0661c', '#c8381f', '#ee9a1e', '#b8243e', '#d9561a'].map(c => new THREE.Color(c)); // saturated like REF-17's small spikes
  const cool = ['#3aa7c4', '#2f86b8', '#4cc3c0', '#5a72c8'].map(c => new THREE.Color(c));
  const carpetSpots = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  // Density and height rise toward the data district, so the skyline grows out of the globe (REF-3D-17 silhouette).
  const D = { xMin: LAYOUT.well.x0, xMax: LAYOUT.well.x1 - .85, zMin: -4.4, zMax: LAYOUT.well.z1 };
  const near = (x, z) => Math.hypot(Math.max(D.xMin - x, 0, x - D.xMax), Math.max(D.zMin - z, 0, z - D.zMax));
  const used = new Set();
  for (let i = 0, guard = 0; i < N && guard < 40000; guard++) {
    let x, z, y = 0; const onDome = i < 90;
    if (onDome) { // right shoulder of the globe, facing the district
      const a = -Math.PI * .95 + rand() * Math.PI * 1.05, rr = dome.r * (.45 + rand() * .55);
      x = dome.x + Math.cos(a) * rr; z = dome.z + Math.sin(a) * rr * .9;
      const dx = x - dome.x, dz = z - dome.z; y = dome.ys * Math.sqrt(Math.max(0, dome.r * dome.r - dx * dx - dz * dz)) - .03;
      if (rand() > (dx / dome.r - dz / dome.r + 1.2) / 2.6) continue;
    } else {
      x = slab.x - slab.w / 2 + .3 + rand() * (slab.w - .6); z = slab.z - slab.d / 2 + .3 + rand() * (slab.d - .6);
      if (!insideOutline(x, z) || Math.hypot(x - dome.x, (z - dome.z) / .9) < dome.r * 1.12) continue;
      if (x > LAYOUT.well.x0 - .15 && z < LAYOUT.well.z1 + .15) continue; // glass well: data only
      if (rand() > Math.exp(-near(x, z) / 1.1)) continue;
      // Organic quarters (ChatGPT q18, P2): away from the showcase, blocks only survive inside low-frequency clusters.
      if (near(x, z) > .75 && Math.sin(x * 1.7 + 1.1) * Math.cos(z * 1.9 - .4) + .35 * Math.sin(x * 3.1 + z * 2.3) < .38) continue;
      if (rand() < .25) continue; // breathing room between blocks
      x = Math.round(x / .3) * .3 + (rand() - .5) * .08; z = Math.round(z / .3) * .3 + (rand() - .5) * .08; // street grid, irregular blocks
      const cell = `${x.toFixed(1)}:${z.toFixed(1)}`; if (used.has(cell)) continue; used.add(cell);
    }
    const k = onDome ? Math.min(1, Math.max(0, (x - dome.x - (z - dome.z)) / (2.4 * dome.r))) : Math.exp(-near(x, z) / 1.4);
    const front = !onDome && z - LAYOUT.well.z1 < 1.1 && x > LAYOUT.well.x0; // low blocks in front of the showcase: Net and losses stay visible
    const h = (onDome ? .05 : .12) + Math.pow(rand(), 1.4) * (onDome ? .1 + .26 * k : front ? .1 : .1 + .36 * k), w = onDome ? .08 + rand() * .12 : .13 + rand() * .15, d = onDome ? .08 + rand() * .12 : .13 + rand() * .15;
    // REF-17: warm plinth and globe; cool only next to the net (aqua/blue) district.
    const palette = x > LAYOUT.district.x0 + 1.5 && z < 2.4 && rand() < .6 ? cool : warm;
    const color = palette[Math.floor(rand() * palette.length)].clone().multiplyScalar(onDome ? .7 + rand() * .25 : .55 + rand() * .25);
    if (!onDome) y = terrainY(x, z) - .02;
    carpetSpots.push({ x, y, z, w, h, d, color }); i++;
  }
  carpet.count = carpetSpots.length; // unplaced instances would render as a unit cube at the origin
  carpetSpots.forEach((s, i) => { carpet.setColorAt(i, s.color); });

  // Lower plaza: reflective floor, clusters of rounded cubes (REF-3D-17 foreground).
  const floorY = -slab.h - .03;
  const floor = add(new THREE.PlaneGeometry(90, 70), new THREE.MeshStandardMaterial({ color: '#09191c', metalness: .1, roughness: .85, envMapIntensity: .08 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(1, floorY, 3); floor.receiveShadow = true;
  // Plaza grid removed (review 7, step 3).
  const cubeGeo = new RoundedBoxGeometry(1, 1, 1, 2, .08), cubeMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .5, metalness: .15, envMapIntensity: .45 });
  patchGradient(cubeMat, '#9fd8ff', .14, .06); register(cubeGeo, cubeMat);
  const plaza = ['#8a52c4', '#c2508f', '#2fa7aa', '#e47f3a', '#f2ab62', '#5bb8e6', '#6c4fd0', '#d8607a'].map(c => new THREE.Color(c));
  const centers = [[9.1, 1.2], [8.9, 3.2], [8.2, 5.0], [10.2, 2.4], [9.8, 4.8], [7.3, 5.6], [9.2, -1.8], [6.4, 6.6], [11.2, .6], [8.9, 6.4]];
  // Redistribution of ~70 % of plateau blocks to the flanks (ChatGPT review 9) tested in v8-i and rejected on its own
  // validation: palette .496, terrain palette .53. Kept: height cap (D1) and outline-based exclusion.
  const plazaGuard = offsetOutline(OUTLINE, .45);
  const M = 210, cubes = new THREE.InstancedMesh(cubeGeo, cubeMat, M); cubes.receiveShadow = true; cubes.castShadow = true; terrain.add(cubes);
  for (let i = 0; i < M; i++) {
    const [cx, cz] = centers[i % centers.length], s = .14 + Math.pow(rand(), 1.7) * .42;
    const ang = rand() * Math.PI * 2, rad = Math.pow(rand(), 1.4) * 1.25; let x = cx + Math.cos(ang) * rad, z = cz + Math.sin(ang) * rad * .8; // irregular heaps
    if (insideOutline(x, z, plazaGuard)) x = slab.x + slab.w / 2 + .6 + rand() * 2;
    const hgt = Math.min(.6, s * (.8 + rand() * .5)); // single low cubes, ≤ .6 u (D1): never read as data bars
    m4.compose(v.set(x, floorY + hgt / 2, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (rand() - .5) * .3), sc.set(s, hgt, s * (.8 + rand() * .4)));
    cubes.setMatrixAt(i, m4); cubes.setColorAt(i, plaza[Math.floor(rand() * plaza.length)].clone().multiplyScalar(.85 + rand() * .3));
  }

  // Particles: drifting luminous dust, animated only by the ambient loop.
  const P = 360, pos = new Float32Array(P * 3), col = new Float32Array(P * 3), speed = new Float32Array(P);
  for (let i = 0; i < P; i++) {
    pos.set([slab.x + (rand() - .5) * 15, rand() * 5.5 - .5, slab.z + (rand() - .5) * 10], i * 3);
    const c = (rand() < .6 ? warm : cool)[Math.floor(rand() * 4)].clone().multiplyScalar(1.6); col.set([c.r, c.g, c.b], i * 3); speed[i] = .08 + rand() * .22;
  }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pMat = new THREE.PointsMaterial({ size: .09, map: glow, vertexColors: true, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  register(pGeo, pMat); const points = new THREE.Points(pGeo, pMat); terrain.add(points);

  return {
    // The well deepens to hold the losses, so the plinth hardly sinks and the globe stays in frame (ChatGPT q16, step 1).
    setWellDepth(depth) { const h = Math.max(slab.h, depth); wellFloor.position.y = -h + .02; for (const g of wellWalls) { g.scale.y = h / slab.h; g.position.y = -h / 2; } },
    // Hide carpet buildings that would stand inside the data district, so decoration never mingles with data.
    fitDistrict(b) {
      carpetSpots.forEach((s, i) => {
        const inside = s.x > b.xMin - .2 && s.x < b.xMax + .2 && s.z > b.zMin - .2 && s.z < b.zMax + .2;
        m4.compose(v.set(s.x, s.y + s.h / 2, s.z), q.identity(), inside ? sc.set(0, 0, 0) : sc.set(s.w, s.h, s.d)); carpet.setMatrixAt(i, m4);
      });
      carpet.instanceMatrix.needsUpdate = true; carpet.computeBoundingSphere();
    },
    tick(dt) {
      const a = pGeo.attributes.position;
      for (let i = 0; i < P; i++) { let y = a.array[i * 3 + 1] + speed[i] * dt; if (y > 5) y = -.4; a.array[i * 3 + 1] = y; }
      a.needsUpdate = true;
    },
  };
}
