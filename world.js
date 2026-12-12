// Mini Arcade: The Old Valley — a cartoon 3D world with fifteen places to play.
import * as THREE from "./lib/three.min.js";

// ---------------------------------------------------------------- places
const R0 = 44; // radius of the old-town ring
const ring = (deg) => [Math.sin(deg * Math.PI / 180) * R0, -Math.cos(deg * Math.PI / 180) * R0];
const riverX = z => 62 + 22 * Math.sin(z / 45);
export const PLACES = [
  { id: "sand-mandala", name: "SAND MANDALA", keeper: "LAMA TENZIN", line: "Pour the sacred sand before the wheel turns. Breathe, young one.", at: ring(-80), color: "#f59e0b", region: "OLD TOWN", build: "monastery" },
  { id: "momo-steam", name: "MOMO STEAM", keeper: "MAYA DIDI", line: "The whole town is hungry! Help me steam the momos just right.", at: ring(-40), color: "#fbbf24", region: "OLD TOWN", build: "bhatti" },
  { id: "changa-chet", name: "CHANGA CHET", keeper: "BIKASH", line: "Dashain kites, dai! Cut their strings before they cut yours!", at: ring(0), color: "#f472b6", region: "OLD TOWN", build: "pagoda" },
  { id: "bell-guardian", name: "BELL GUARDIAN", keeper: "BAJE HARI", line: "Spirits come at dusk. Swing the great bell and drive them away.", at: ring(40), color: "#eab308", region: "OLD TOWN", build: "bell" },
  { id: "royal-mint", name: "ROYAL MINT", keeper: "GUARD BHIM", line: "Strike the king's silver. Let the fakes pass, or off with your topi!", at: ring(80), color: "#e5e7eb", region: "OLD TOWN", build: "palace" },
  { id: "ratha-rush", name: "RATHA RUSH", keeper: "KANCHA DAI", line: "Help me pull the god's chariot! Keep the tower straight!", at: ring(122), color: "#38bdf8", region: "OLD TOWN", build: "chariot" },
  { id: "lantern-tree", name: "LANTERN TREE", keeper: "LAKHEY", line: "Light my tree with your fireflies... if you can dodge me. Hehehe!", at: ring(-122), color: "#c084fc", region: "OLD TOWN", build: "tree" },
  { id: "thermal-rider", name: "THERMAL RIDER", keeper: "PILOT SUNITA", line: "The warm air rises off the hills. Ride it as high as you dare!", at: [-122, -18], color: "#fb7185", region: "WIND HILL", build: "glider", isNew: true },
  { id: "terrace-flow", name: "TERRACE FLOW", keeper: "AMA LAXMI", line: "Guide the water down the terraces. Fill each field, flood none.", at: [-84, 48], color: "#4ade80", region: "RICE TERRACES", build: "terraces", isNew: true },
  { id: "two-leaves", name: "TWO LEAVES", keeper: "DIDI PEMA", line: "Only two leaves and a bud, nani. Quick fingers!", at: [-80, -72], color: "#86efac", region: "TEA GARDEN", build: "tea", isNew: true },
  { id: "wheel-walker", name: "WHEEL WALKER", keeper: "ANI DOLMA", line: "Walk the kora and spin every wheel in rhythm. Om mani padme hum.", at: [-28, 96], color: "#fde68a", region: "WHITE STUPA", build: "stupa", isNew: true },
  { id: "ghat-ferry", name: "GHAT FERRY", keeper: "MAJHI RAM", line: "The river is angry today. Can you get my passengers across?", at: [riverX(78) - 15, 78], color: "#60a5fa", region: "RIVER GHAT", build: "ferry", isNew: true },
  { id: "honey-hunter", name: "HONEY HUNTER", keeper: "GURU TEK", line: "Wild honey on the cliff. Smoke the bees, cut the comb, don't look down.", at: [riverX(-62) + 22, -62], color: "#facc15", region: "BEE CLIFF", build: "cliff", isNew: true },
  { id: "yak-roundup", name: "YAK ROUND-UP", keeper: "DORJE", line: "My yaks wandered off again. Help my dog bring them home!", at: [8, -112], color: "#a3a3a3", region: "HIGH PASTURE", build: "pasture", isNew: true },
  { id: "echo-peak", name: "ECHO PEAK", keeper: "SHERPA ANG", line: "Shout at the mountain. Bounce your echo off the cliffs to ring every gong.", at: [-34, -150], color: "#93c5fd", region: "SNOW PEAK", build: "peak", isNew: true },
];

// ---------------------------------------------------------------- terrain
const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
function baseH(x, z) {
  let h = 2.4 * Math.sin(x / 17) * Math.cos(z / 21) + 1.8 * Math.sin((x - z) / 29) + .9 * Math.sin(x / 7 + z / 9);
  h += sm(-30, -150, x) * 26;
  const n = sm(-70, -190, z); h += Math.pow(n, 1.4) * 80 * (.72 + .28 * Math.sin(x / 13) + .14 * Math.cos(x / 5.3));
  h += sm(120, 200, Math.abs(x)) * 34 + sm(150, 200, z) * 10;
  h = lerp(0, h, sm(58, 86, Math.hypot(x, z)));
  const dr = Math.abs(x - riverX(z)), rk = 1 - sm(5, 15, dr); h = lerp(h, -3.6, rk);
  const dl = Math.hypot(x - 64, z - 150), lk = 1 - sm(22, 46, dl); h = lerp(h, -4, lk);
  return h;
}
PLACES.forEach(p => { p.x = p.at[0]; p.z = p.at[1]; p.pad = p.region === "OLD TOWN" ? 0 : Math.max(-.2, baseH(p.x, p.z)); });
export function heightAt(x, z) {
  let h = baseH(x, z);
  for (const p of PLACES) { if (p.region === "OLD TOWN") continue; const d = Math.hypot(x - p.x, z - p.z); if (d < 16) h = lerp(h, p.pad, 1 - sm(9, 16, d)); }
  return h;
}

// ---------------------------------------------------------------- setup
const canvas = document.getElementById("world");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(1.6, window.devicePixelRatio || 1));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const FOG = new THREE.Color("#f6c99a"); scene.fog = new THREE.Fog(FOG, 110, 330);
const camera = new THREE.PerspectiveCamera(42, 16 / 9, .5, 900);

// toon shading
const toneTex = (() => { const d = new Uint8Array([125, 185, 230, 255]); const t = new THREE.DataTexture(d, 4, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const MATS = {};
const M = (c, o = {}) => { const k = c + JSON.stringify(o); return MATS[k] || (MATS[k] = new THREE.MeshToonMaterial({ color: c, gradientMap: toneTex, ...o })); };
const OUT = new THREE.MeshBasicMaterial({ color: "#2a1a14", side: THREE.BackSide });

// sky dome
{
  const g = new THREE.SphereGeometry(600, 32, 16);
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color("#3f7fd6") }, mid: { value: new THREE.Color("#9fd0f5") }, bot: { value: FOG } },
    vertexShader: "varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = normalize(vP).y; vec3 c = h>0.15? mix(mid, top, smoothstep(.15,.7,h)) : mix(bot, mid, smoothstep(-.05,.15,h)); gl_FragColor = vec4(c,1.); }" });
  scene.add(new THREE.Mesh(g, m));
  const sun = new THREE.Mesh(new THREE.CircleGeometry(26, 32), new THREE.MeshBasicMaterial({ color: "#fff3c4", fog: false }));
  sun.position.set(-260, 150, -380); sun.lookAt(0, 0, 0); scene.add(sun);
}
scene.add(new THREE.HemisphereLight("#cfe8ff", "#8a6a44", 1.1));
const sunL = new THREE.DirectionalLight("#fff0d0", 2.3); sunL.position.set(-60, 90, -40); sunL.castShadow = true;
sunL.shadow.mapSize.set(2048, 2048); Object.assign(sunL.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 260 }); sunL.shadow.bias = -.0006; sunL.shadow.normalBias = .4;
scene.add(sunL, sunL.target);

// ---- terrain mesh with flat-shaded, painted faces
const PATHS = PLACES.filter(p => p.region !== "OLD TOWN").map(p => { const a = Math.atan2(p.z, p.x); return [[Math.cos(a) * 55, Math.sin(a) * 55], [p.x, p.z]]; });
const segDist = (x, z, [[ax, az], [bx, bz]]) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
{
  const S = 420, N = 170, geo = new THREE.PlaneGeometry(S, S, N, N).toNonIndexed(); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, heightAt(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  const col = new Float32Array(pos.count * 3), c = new THREE.Color(), nrm = geo.attributes.normal;
  const pick = (x, z, y, ny, k) => {
    const d = Math.hypot(x, z), r = (Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1;
    if (y < -1.3) return "#c2a46a";
    if (y < 0 && Math.abs(x - riverX(z)) < 18) return "#e0c98e";
    if (d < 56) return d > 52.5 ? "#a8a097" : (k % 2 ? "#cf7d55" : "#c7744c");
    if (PATHS.some(p => segDist(x, z, p) < 2.3) && y < 46) return "#c9a46a";
    if (y > 46 || (y > 40 && ny > .8)) return "#f6f8fc";
    if (ny < .72 || y > 36) return r > 0 ? "#8f8b86" : "#7d7975";
    if (y > 20) return r > 0 ? "#6e9e48" : "#648f42";
    return r > .3 ? "#86c95a" : r > -.3 ? "#7cbf52" : "#72b54b";
  };
  for (let i = 0; i < pos.count; i += 3) {
    const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3, z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3, y = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
    const ny = (nrm.getY(i) + nrm.getY(i + 1) + nrm.getY(i + 2)) / 3;
    c.set(pick(x, z, y, ny, Math.floor((x + 200) / 2.5) + Math.floor((z + 200) / 2.5)));
    for (let k = 0; k < 3; k++) { col[(i + k) * 3] = c.r; col[(i + k) * 3 + 1] = c.g; col[(i + k) * 3 + 2] = c.b; }
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: toneTex }));
  mesh.receiveShadow = true; scene.add(mesh);
}
// ---- water
const water = new THREE.Mesh(new THREE.PlaneGeometry(420, 420, 1, 1), new THREE.ShaderMaterial({
  transparent: true, fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 } }]),
  vertexShader: "#include <fog_pars_vertex>\nvarying vec2 vW; uniform float t; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;\n#include <fog_vertex>\n}",
  fragmentShader: "#include <fog_pars_fragment>\nvarying vec2 vW; uniform float t; void main(){ float s = sin(vW.x*.35 + t*1.3 + sin(vW.y*.2+t)*2.) * sin(vW.y*.45 - t*1.7); vec3 c = mix(vec3(.18,.55,.80), vec3(.45,.80,.95), smoothstep(.55,.9,s)); c = mix(c, vec3(1.), smoothstep(.9,.98,s)); gl_FragColor = vec4(c,.82);\n#include <fog_fragment>\n}" }));
water.rotation.x = -Math.PI / 2; water.position.y = -1.15; scene.add(water);

// ---------------------------------------------------------------- helpers to build things
const ADD = (parent, geo, color, x = 0, y = 0, z = 0, o = {}) => {
  const m = new THREE.Mesh(geo, typeof color === "string" ? M(color, o.mat || {}) : color);
  m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz; if (o.s) m.scale.set(...(Array.isArray(o.s) ? o.s : [o.s, o.s, o.s]));
  m.castShadow = o.shadow !== false; m.receiveShadow = true;
  if (o.outline !== false) { const ol = new THREE.Mesh(geo, OUT); ol.scale.setScalar(o.ol || 1.05); m.add(ol); }
  parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 12) => new THREE.CylinderGeometry(rt, rb, h, s);
const roofG = (w, h) => { const g = new THREE.ConeGeometry(w * .72, h, 4); g.rotateY(Math.PI / 4); return g; };
const sph = (r, s = 12) => new THREE.SphereGeometry(r, s, Math.max(6, s * .6 | 0));
const GOLD = { emissive: "#5a3a00" }, GLOW = c => ({ emissive: c, emissiveIntensity: 1.2 });
function tex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const eyesTex = tex(128, 64, (g, w, h) => { g.fillStyle = "#e8b04a"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; [[38, 30], [90, 30]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 18, 9, 0, 0, 7); g.fill(); }); g.fillStyle = "#1d4ed8"; [[40, 30], [92, 30]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }); g.fillStyle = "#111"; g.fillRect(62, 40, 4, 14); g.strokeStyle = "#111"; g.lineWidth = 3; g.beginPath(); g.moveTo(18, 18); g.quadraticCurveTo(38, 8, 58, 18); g.moveTo(70, 18); g.quadraticCurveTo(90, 8, 110, 18); g.stroke(); });
const wheelEyeTex = tex(64, 64, (g) => { g.fillStyle = "#6b3a14"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#f5f0e1"; g.beginPath(); g.ellipse(20, 32, 11, 7, 0, 0, 7); g.ellipse(44, 32, 11, 7, 0, 0, 7); g.fill(); g.fillStyle = "#111"; g.beginPath(); g.arc(20, 32, 4, 0, 7); g.arc(44, 32, 4, 0, 7); g.fill(); });
const FLAGC = ["#2563eb", "#f8fafc", "#dc2626", "#16a34a", "#facc15"];
const flagLines = [];
function flags(parent, a, b, sag = 1.5, n = 14) {
  const pts = []; for (let i = 0; i <= n; i++) { const t = i / n; pts.push(new THREE.Vector3(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * sag, lerp(a[2], b[2], t))); }
  parent.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#f5e6c8" })));
  for (let i = 1; i < n; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.55, .7), M(FLAGC[i % 5], { side: THREE.DoubleSide })); f.position.copy(pts[i]); f.position.y -= .38; f.lookAt(f.position.clone().add(new THREE.Vector3(b[2] - a[2], 0, a[0] - b[0]))); f.userData.p = i; parent.add(f); flagLines.push(f); }
}
const anims = []; // per-frame callbacks
const spin = (o, sp, axis = "y") => anims.push((t, dt) => o.rotation[axis] += sp * dt);

// ---------------------------------------------------------------- people
function person(o) {
  const g = new THREE.Group(), s = o.scale || 1;
  const legM = o.legs || "#1f1f24";
  const L1 = new THREE.Group(), L2 = new THREE.Group(); L1.position.set(-.28, 1.1, 0); L2.position.set(.28, 1.1, 0);
  ADD(L1, box(.34, 1.1, .38), legM, 0, -.55, 0); ADD(L2, box(.34, 1.1, .38), legM, 0, -.55, 0);
  ADD(L1, box(.38, .2, .55), "#18120e", 0, -1.05, .08); ADD(L2, box(.38, .2, .55), "#18120e", 0, -1.05, .08);
  g.add(L1, L2);
  const body = ADD(g, cyl(.5, o.robe ? .85 : .62, o.robe ? 1.9 : 1.4, 10), o.body, 0, o.robe ? 1.75 : 1.85, 0);
  if (o.sash) ADD(g, box(1.2, .22, .9), o.sash, 0, 1.65, 0, { rz: .5, outline: false });
  const A1 = new THREE.Group(), A2 = new THREE.Group(); A1.position.set(-.68, 2.4, 0); A2.position.set(.68, 2.4, 0);
  ADD(A1, box(.26, 1.05, .3), o.arms || o.body, 0, -.5, 0); ADD(A2, box(.26, 1.05, .3), o.arms || o.body, 0, -.5, 0);
  ADD(A1, sph(.17, 8), o.skin, 0, -1.05, 0, { outline: false }); ADD(A2, sph(.17, 8), o.skin, 0, -1.05, 0, { outline: false });
  g.add(A1, A2);
  const head = new THREE.Group(); head.position.y = 3.05; g.add(head);
  ADD(head, sph(.52, 14), o.skin, 0, 0, 0);
  ADD(head, sph(.07, 6), "#111", -.18, .06, .47, { outline: false }); ADD(head, sph(.07, 6), "#111", .18, .06, .47, { outline: false });
  if (o.hair) o.hair(head);
  if (o.hat) o.hat(head);
  if (o.prop) o.prop(g, A2);
  g.scale.setScalar(s);
  g.userData = { L1, L2, A1, A2, head, phase: Math.random() * 6 };
  return g;
}
function walkPose(p, t, amt) { const u = p.userData, a = Math.sin(t) * .6 * amt; u.L1.rotation.x = a; u.L2.rotation.x = -a; u.A1.rotation.x = -a * .8; u.A2.rotation.x = a * .8; }
const KEEPERS = {
  "sand-mandala": () => person({ body: "#8b1e1e", skin: "#d9a374", sash: "#f59e0b", robe: 1, legs: "#8b1e1e" }),
  "momo-steam": () => person({ body: "#c0262d", skin: "#e2b089", sash: "#fde68a", robe: 1, legs: "#c0262d", hair: h => { ADD(h, sph(.55, 12), "#111", 0, .12, -.08, { s: [1, .85, 1] }); ADD(h, sph(.22, 8), "#111", 0, .1, -.55); }, prop: (g, A) => { ADD(A, cyl(.6, .5, .12, 14), "#d1d5db", .2, -1.2, .4); for (let i = 0; i < 4; i++) ADD(A, sph(.15, 6), "#fdf4e3", -.1 + i * .15, -1.08, .4, { outline: false }); } }),
  "changa-chet": () => person({ body: "#2563eb", skin: "#e0aa80", legs: "#1e3a8a", scale: .8, hair: h => ADD(h, sph(.55, 10), "#111", 0, .15, -.05, { s: [1, .7, 1] }) }),
  "bell-guardian": () => person({ body: "#f5f0e1", skin: "#c99668", sash: "#b91c1c", robe: 1, legs: "#f5f0e1", hair: h => ADD(h, sph(.5, 10), "#e5e5e5", 0, -.2, .1, { s: [1, .7, .9] }) }),
  "royal-mint": () => person({ body: "#166534", skin: "#d9a374", sash: "#e8b04a", legs: "#14532d", hat: h => { ADD(h, sph(.6, 12), "#f5f0e1", 0, .35, 0, { s: [1, .6, 1] }); ADD(h, sph(.12, 6), "#e8b04a", 0, .55, .5); }, prop: (g) => { ADD(g, cyl(.06, .06, 5, 6), "#7a5230", 1.1, 2.5, .2); ADD(g, new THREE.ConeGeometry(.2, .6, 6), "#cbd5e1", 1.1, 5.2, .2); } }),
  "ratha-rush": () => person({ body: "#9a3412", skin: "#c58a5a", sash: "#fde047", legs: "#3a1a0a", hat: h => ADD(h, cyl(.56, .56, .2, 12), "#dc2626", 0, .3, 0) }),
  "lantern-tree": () => { const p = person({ body: "#1f1f22", skin: "#dc2626", legs: "#1a1a1a", sash: "#facc15", hat: h => { for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ADD(h, box(.16, .9, .16), "#3b2416", Math.cos(a) * .55, .2 + Math.sin(a) * .1, Math.sin(a) * .55 - .1, { rz: Math.cos(a) * .8, rx: -Math.sin(a) * .8, outline: false }); }
    ADD(h, sph(.12, 6), "#fff", -.2, .08, .5, { outline: false }); ADD(h, sph(.12, 6), "#fff", .2, .08, .5, { outline: false }); ADD(h, box(.4, .12, .1), "#fff", 0, -.25, .5, { outline: false }); ADD(h, new THREE.ConeGeometry(.08, .35, 5), "#facc15", -.3, .6, .2, { outline: false }); ADD(h, new THREE.ConeGeometry(.08, .35, 5), "#facc15", .3, .6, .2, { outline: false }); } }); p.userData.dance = 1; return p; },
  "thermal-rider": () => person({ body: "#f43f5e", skin: "#d9a374", legs: "#1f2937", hat: h => ADD(h, sph(.58, 12), "#fde047", 0, .15, 0, { s: [1, .75, 1] }) }),
  "terrace-flow": () => person({ body: "#15803d", skin: "#c99668", sash: "#dc2626", robe: 1, legs: "#15803d", hat: h => { const c = ADD(h, new THREE.ConeGeometry(1.1, .5, 16), "#d6b36a", 0, .55, 0); } }),
  "two-leaves": () => person({ body: "#7c3aed", skin: "#e0aa80", robe: 1, legs: "#5b21b6", hair: h => ADD(h, sph(.56, 12), "#111", 0, .1, -.08, { s: [1, .9, 1] }), prop: g => ADD(g, cyl(.6, .4, .8, 10), "#b08a50", 0, 2.4, -.7) }),
  "wheel-walker": () => person({ body: "#9f1239", skin: "#d9a374", sash: "#f59e0b", robe: 1, legs: "#9f1239", prop: (g, A) => ADD(A, cyl(.18, .18, .4, 10), "#e8b04a", 0, -1.2, .2, { mat: GOLD }) }),
  "ghat-ferry": () => person({ body: "#0e7490", skin: "#b9835a", legs: "#e7e5e4", hat: h => ADD(h, cyl(.5, .55, .25, 10), "#fef3c7", 0, .32, 0), prop: g => ADD(g, cyl(.07, .07, 6, 6), "#8a5a2a", .9, 2.8, .3, { rz: .25 }) }),
  "honey-hunter": () => person({ body: "#57534e", skin: "#b9835a", legs: "#3f3a36", hat: h => ADD(h, sph(.58, 10), "#e7e5e4", 0, .05, 0, { s: [1.05, 1.1, 1.05] }) }),
  "yak-roundup": () => person({ body: "#7f1d1d", skin: "#c58a5a", sash: "#2563eb", robe: 1, legs: "#3a1a0a", hat: h => ADD(h, cyl(.45, .6, .5, 10), "#facc15", 0, .5, 0) }),
  "echo-peak": () => person({ body: "#ea580c", skin: "#b9835a", legs: "#1f2937", hat: h => { ADD(h, sph(.56, 12), "#dc2626", 0, .25, 0, { s: [1, .8, 1] }); ADD(h, sph(.16, 6), "#fff", 0, .75, 0); } }),
};

// ---------------------------------------------------------------- landmark builders (front faces +Z)
const B = {
  monastery(g) {
    ADD(g, box(14, 1, 11), "#a8a29e", 0, .5, 0); ADD(g, box(12, 1, 9), "#c4bcb3", 0, 1.3, .4);
    ADD(g, cyl(5.2, 6.6, 7, 4), "#fbf6ec", 0, 5.3, 0, { ry: Math.PI / 4, s: [1.05, 1, .85] });
    ADD(g, box(9.2, 1.3, 7.8), "#7f1d1d", 0, 9.3, 0); for (let i = -3; i <= 3; i += 1.5) ADD(g, cyl(.3, .3, .1, 10), "#e8b04a", i, 9.3, 3.95, { rx: Math.PI / 2, mat: GOLD, outline: false });
    ADD(g, roofG(12.5, 3), "#d4a017", 0, 11.4, 0, { mat: GOLD });
    const wheel = ADD(g, new THREE.TorusGeometry(1, .22, 8, 16), "#f6c445", 0, 14, 0, { mat: GOLD }); ADD(wheel, cyl(.25, .25, .3, 8), "#f6c445", 0, 0, 0, { rx: Math.PI / 2, outline: false });
    [-1, 1].forEach(s => { const d = ADD(g, box(1.2, .8, .6), "#e8b04a", s * 1.9, 13.3, 0, { mat: GOLD }); ADD(d, sph(.3, 6), "#e8b04a", s * .6, .5, 0, { outline: false }); });
    ADD(g, box(2.6, 3.8, .3), "#7f1d1d", 0, 3.6, 4.1); ADD(g, box(3.4, .5, .4), "#1d4ed8", 0, 5.7, 4.15);
    [[-3, 4.6], [3, 4.6], [-3, 7.4], [3, 7.4]].forEach(([x, y]) => { ADD(g, box(1.3, 1.6, .2), "#151010", x, y, 4); ADD(g, box(1.7, .35, .25), "#dc2626", x, y + 1, 4.05, { outline: false }); });
    for (let i = 0; i < 6; i++) { const w = ADD(g, cyl(.35, .35, 1.1, 10), "#c98a2a", -5 + i * 2 * (i < 3 ? 1 : 1) + (i >= 3 ? 4 : 0), 2.4, 4.9, { mat: GOLD }); spin(w, 1.5 + i * .2); }
    flags(g, [0, 14.6, 0], [-9, 1, 7]); flags(g, [0, 14.6, 0], [9, 1, 7]);
  },
  bhatti(g) {
    const brick = "#b4532a";
    ADD(g, box(10, 10, 8), brick, 0, 5, 0); ADD(g, box(10.4, .5, 8.4), "#5b2c12", 0, 4, 0); ADD(g, box(10.4, .5, 8.4), "#5b2c12", 0, 7.4, 0);
    [[-2.8, 2.5], [2.8, 2.5], [-2.8, 5.8], [0, 5.8], [2.8, 5.8], [-2.8, 8.6], [2.8, 8.6]].forEach(([x, y], i) => { ADD(g, box(1.8, 1.7, .4), "#5a2a0e", x, y, 4); ADD(g, box(1.3, 1.2, .2), i % 3 ? "#3a1a0a" : "#ffcf7a", x, y, 4.15, { outline: false, mat: i % 3 ? {} : GLOW("#a35a10") }); });
    ADD(g, roofG(15, 3.4), "#3f1d0b", 0, 11.7, 0, { s: [1, 1, .85] });
    ADD(g, box(1.2, 3, 1.2), "#78716c", 3, 12.5, -1.5);
    ADD(g, box(2.4, 3.4, .3), "#ffcf7a", 0, 1.7, 4.05, { mat: GLOW("#c2600f"), outline: false });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.1), new THREE.MeshBasicMaterial({ map: tex(192, 72, (x, w, h) => { x.fillStyle = "#fef3c7"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b91c1c"; x.lineWidth = 8; x.strokeRect(0, 0, w, h); x.fillStyle = "#b91c1c"; x.font = "bold 44px Georgia"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MOMO", w / 2, h / 2 + 2); }) }));
    sign.position.set(-3.4, 3.9, 4.3); g.add(sign);
    for (let i = 0; i < 3; i++) ADD(g, sph(.7, 10), "#9a4a1f", 4.2 - i * 1.3, .6, 5, { s: [1, .9, 1] });
    smokeSources.push([g, new THREE.Vector3(3, 14.2, -1.5), "#cfcac4"]); smokeSources.push([g, new THREE.Vector3(0, 3.4, 4.5), "#ffffff"]);
  },
  pagoda(g) {
    for (let i = 0; i < 5; i++) { const w = 14 - i * 1.8; ADD(g, box(w, 1.2, w), i % 2 ? "#a8a29e" : "#cfc6bb", 0, .6 + i * 1.2, 0); [-1, 1].forEach(s => ADD(g, box(.7, 1, .7), "#6b625a", s * (w / 2 - .7), 1.7 + i * 1.2, w / 2 - .4)); }
    ADD(g, box(2.4, 6, 1), "#8a817a", 0, 3, 7.2, { rx: -.75 });
    let y = 6;
    for (let k = 0; k < 5; k++) { const w = 6.4 - k * .9; ADD(g, box(w * .62, 2.6, w * .62), "#7a1d14", 0, y + 1.3, 0); ADD(g, roofG(w * 1.35, 1.7), "#3a1a0a", 0, y + 3.3, 0); ADD(g, box(w * 1.0, .15, w * 1.0), "#e8b04a", 0, y + 2.5, 0, { outline: false, mat: GOLD }); y += 3; }
    ADD(g, cyl(.15, .3, 2.6, 8), "#f6c445", 0, y + 2.4, 0, { mat: GOLD }); ADD(g, sph(.45, 10), "#f6c445", 0, y + 1.6, 0, { mat: GOLD });
    const kites = new THREE.Group(); g.add(kites);
    ["#ec4899", "#f59e0b", "#22c55e"].forEach((c, i) => { const k = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), M(c, { side: THREE.DoubleSide })); k.rotation.z = Math.PI / 4; k.userData.i = i; kites.add(k); });
    anims.push(t => kites.children.forEach(k => { const i = k.userData.i; k.position.set(Math.sin(t * .5 + i * 2) * 10 + 4, 26 + Math.sin(t * .8 + i) * 2 + i * 3, Math.cos(t * .4 + i * 2) * 8); k.lookAt(camera.position); k.rotateZ(Math.PI / 4); }));
  },
  bell(g) {
    ADD(g, box(11, 1.2, 9), "#a39a90", 0, .6, 0); ADD(g, box(9, .6, 7), "#c4bcb3", 0, 1.5, 0);
    [-1, 1].forEach(s => { ADD(g, box(.9, 11, .9), "#7a4b22", s * 4, 6.8, 0); ADD(g, box(1.5, .8, 1.5), "#57534e", s * 4, 2, 0); });
    ADD(g, box(10, .9, 1.4), "#6a2c12", 0, 12.2, 0); ADD(g, roofG(13, 3.6), "#3a1a0a", 0, 14.5, 0, { s: [1, 1, .7] }); ADD(g, sph(.45, 8), "#f6c445", 0, 16.6, 0, { mat: GOLD });
    const pts = []; [[.3, 0], [1.2, -.2], [1.6, -1.5], [2.1, -3.6], [2.9, -4.8], [3.0, -5.1]].forEach(([r, y]) => pts.push(new THREE.Vector2(r, y)));
    const piv = new THREE.Group(); piv.position.set(0, 11.6, 0); g.add(piv);
    ADD(piv, new THREE.LatheGeometry(pts, 20), "#d4a23a", 0, 0, 0, { mat: { emissive: "#4a2a00", side: THREE.DoubleSide } });
    ADD(piv, sph(.5, 8), "#5a3a0c", 0, -5, 0, { outline: false });
    anims.push(t => { piv.rotation.z = Math.sin(t * 2) * .22 * Math.max(0, Math.sin(t * .4)); });
  },
  palace(g) {
    ADD(g, box(18, 9, 7), "#b4532a", 0, 4.5, 0); ADD(g, box(18.4, .5, 7.4), "#5b2c12", 0, 6.4, 0);
    for (let i = -3; i <= 3; i++) if (i) { ADD(g, box(1.6, 2, .3), "#5a2a0e", i * 2.4, 7.7, 3.55); ADD(g, box(1.1, 1.4, .2), i % 2 ? "#ffcf7a" : "#3a1a0a", i * 2.4, 7.7, 3.7, { outline: false, mat: i % 2 ? GLOW("#a35a10") : {} }); }
    ADD(g, roofG(23, 3.4), "#3a1a0a", 0, 10.7, 0, { s: [1, 1, .55] });
    ADD(g, box(5, 6.2, .8), "#f6c445", 0, 3.1, 3.7, { mat: { emissive: "#6a4a00", emissiveIntensity: .6 } });
    ADD(g, new THREE.TorusGeometry(2.9, .45, 8, 20, Math.PI), "#f6c445", 0, 6.1, 3.9, { mat: GOLD });
    ADD(g, box(4.2, 5.2, .3), "#c08a1f", 0, 2.6, 4.15, { outline: false });
    ADD(g, cyl(.9, .9, .2, 14), "#fde68a", 0, 7, 4.1, { rx: Math.PI / 2, mat: GOLD });
    [-1, 1].forEach(s => { ADD(g, box(2, 1.4, 2), "#8a8078", s * 5, .7, 5.4); ADD(g, sph(.9, 10), "#d6c3a0", s * 5, 2.2, 5.4); ADD(g, sph(.7, 10), "#c9b493", s * 5, 3.2, 5.9); const f = new THREE.PointLight("#ffa040", 6, 10); f.position.set(s * 8.4, 5.6, 4.4); g.add(f); ADD(g, cyl(.15, .15, 2, 6), "#3a1a0a", s * 8.4, 4.4, 4); ADD(g, new THREE.ConeGeometry(.35, .9, 6), "#ff9a2a", s * 8.4, 5.8, 4, { mat: GLOW("#ff7a00"), outline: false }); });
  },
  chariot(g) {
    ADD(g, box(9, 1.4, 6), "#7c4a1e", 0, 2.8, 0); ADD(g, box(9.6, .4, 6.6), "#e8b04a", 0, 3.6, 0, { mat: GOLD });
    [[-3.4, 3.3], [3.4, 3.3], [-3.4, -3.3], [3.4, -3.3]].forEach(([x, z]) => { const w = ADD(g, cyl(2, 2, .7, 16), [M("#6b3a14"), new THREE.MeshToonMaterial({ map: wheelEyeTex, gradientMap: toneTex }), new THREE.MeshToonMaterial({ map: wheelEyeTex, gradientMap: toneTex })], x, 2, z, { rx: Math.PI / 2 }); });
    const top = new THREE.Group(); top.position.y = 3.8; g.add(top);
    ADD(top, box(5, 3.4, 4), "#9a3412", 0, 1.7, 0); ADD(top, box(2, 2.4, .2), "#ffd36b", 0, 1.6, 2.05, { mat: GLOW("#a06a00"), outline: false }); ADD(top, roofG(7.4, 1.6), "#3a1a0a", 0, 4.2, 0);
    for (let k = 0; k < 9; k++) ADD(top, new THREE.ConeGeometry(3.4 - k * .3, 2.4, 10), k % 2 ? "#15803d" : "#166534", 0, 5.6 + k * 1.6, 0);
    ADD(top, cyl(.1, .1, 3, 6), "#e8b04a", 0, 21, 0); const fl = ADD(top, new THREE.PlaneGeometry(2, 1), "#dc2626", 1, 22, 0, { mat: { side: THREE.DoubleSide }, outline: false });
    anims.push(t => { top.rotation.z = Math.sin(t * 1.1) * .03; fl.rotation.y = Math.sin(t * 4) * .4; });
    for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(cyl(.08, .08, 10, 6), M("#a16207")); r.rotation.x = Math.PI / 2; r.position.set(-1.2 + i * 2.4, 2.5, 9); g.add(r); }
  },
  tree(g) {
    ADD(g, cyl(7, 7.6, 1.2, 16), "#a39a90", 0, .6, 0);
    for (let k = 0; k < 6; k++) ADD(g, cyl(1.6 - k * .15, 1.9 - k * .15, 2.4, 8), "#4a3020", Math.sin(k * 1.3) * .5, 2.2 + k * 2.1, Math.cos(k) * .4, { rz: Math.sin(k) * .15 });
    [[-4, 13, 1, 1.1], [4, 13.5, -1, -1.1], [0, 14, 3, 0]].forEach(([x, y, z, rz]) => ADD(g, cyl(.6, .9, 8, 6), "#4a3020", x * .55, y - 1.5, z * .5, { rz, rx: z * .2 }));
    [[0, 17, 0, 6], [-5, 15, 1, 4.5], [5, 15.5, -1, 4.6], [0, 15, 4, 4.2], [0, 15, -4, 4.4], [-3, 19, -2, 3.6], [3, 19, 2, 3.8]].forEach(([x, y, z, r]) => ADD(g, new THREE.IcosahedronGeometry(r, 1), "#1f6b45", x, y, z, { mat: { emissive: "#2a1060", emissiveIntensity: .35 } }));
    const lights = [];
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, x = Math.cos(a) * 6, z = Math.sin(a) * 6; ADD(g, cyl(.02, .02, 1.6, 4), "#222", x, 11.6, z, { outline: false });
      lights.push(ADD(g, sph(.45, 8), i % 2 ? "#fb923c" : "#c084fc", x, 10.5, z, { mat: GLOW(i % 2 ? "#fb923c" : "#a855f7"), outline: false })); }
    const pl = new THREE.PointLight("#b48cff", 18, 30); pl.position.set(0, 12, 0); g.add(pl);
    ADD(g, box(1.4, 2, 1.4), "#78716c", 0, 2.2, 5); ADD(g, sph(.3, 6), "#dc2626", 0, 2.4, 5.75, { outline: false });
    anims.push(t => { pl.intensity = 16 + Math.sin(t * 2) * 4; });
  },
  glider(g) {
    ADD(g, box(8, .5, 6), "#a16207", 0, .4, 0); ADD(g, box(8, 2, .3), "#7c4a1e", 0, 1.2, -3);
    const wing = new THREE.Mesh(new THREE.TorusGeometry(5, 1, 4, 16, Math.PI), M("#fb7185", { side: THREE.DoubleSide })); wing.scale.set(1, .4, .5); wing.position.set(0, 1.4, -1); wing.rotation.x = -Math.PI / 2 + .2; wing.castShadow = true; g.add(wing);
    ADD(g, cyl(.1, .1, 6, 6), "#78716c", 5, 3, 2); const sock = ADD(g, new THREE.ConeGeometry(.5, 2.4, 10, 1, true), "#f97316", 6.2, 5.6, 2, { rz: Math.PI / 2, mat: { side: THREE.DoubleSide } });
    anims.push(t => { sock.rotation.y = Math.sin(t * .7) * .4; });
    // a paraglider circling on the thermals
    const fly = new THREE.Group(); g.add(fly);
    const w2 = new THREE.Mesh(new THREE.TorusGeometry(3, .6, 4, 14, Math.PI), M("#38bdf8", { side: THREE.DoubleSide })); w2.scale.set(1, .4, .6); w2.rotation.x = -Math.PI / 2; fly.add(w2);
    ADD(fly, box(.6, 1, .6), "#111", 0, -3, 0); for (const s of [-1, 1]) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(s * 2.6, 0, 0), new THREE.Vector3(0, -2.6, 0)]), new THREE.LineBasicMaterial({ color: "#333" })); fly.add(l); }
    anims.push(t => { fly.position.set(Math.cos(t * .3) * 16, 22 + Math.sin(t * .2) * 6 + t % 1 * 0, Math.sin(t * .3) * 16); fly.rotation.y = -t * .3; fly.rotation.z = .25; });
  },
  terraces(g) {
    for (let i = 0; i < 6; i++) { const r = 11 - i * 1.7, y = i * 1.1; ADD(g, cyl(r, r + .3, 1.1, 24), "#6a8f3a", 0, y + .55, -2, { outline: false });
      ADD(g, cyl(r - .5, r - .5, .08, 24), i % 2 ? "#7ec8e3" : "#9fe07a", 0, y + 1.12, -2, { outline: false, shadow: false, mat: i % 2 ? { emissive: "#1a4a6a", emissiveIntensity: .3 } : {} }); }
    ADD(g, box(3, 2.4, 2.6), "#e7d8bf", 6, 1.2, 7); ADD(g, roofG(4.4, 1.6), "#d6b36a", 6, 3.2, 7);
    for (let i = 0; i < 5; i++) ADD(g, cyl(.08, .08, 1, 4), "#65a30d", -3 + i * 1.5, 7.2, -2 + (i % 2), { outline: false });
  },
  tea(g) {
    for (let row = 0; row < 6; row++) for (let i = 0; i < 9; i++) ADD(g, sph(.95, 8), row % 2 ? "#3f9d3a" : "#4caf50", -9 + i * 2.2, .7 + row * .3, -8 + row * 2.5, { s: [1.2, .8, 1], outline: false });
    ADD(g, box(4, 3, 3), "#c8a46a", 6, 1.5, 6); ADD(g, roofG(5.6, 1.8), "#7a5a2a", 6, 3.9, 6);
    for (let i = 0; i < 3; i++) ADD(g, cyl(.6, .4, .8, 10), "#b08a50", -4 + i * 1.6, .4, 6.5);
  },
  stupa(g) {
    ADD(g, box(16, 1, 16), "#e7e5e4", 0, .5, 0); ADD(g, box(13, 1, 13), "#f5f5f4", 0, 1.5, 0);
    ADD(g, new THREE.SphereGeometry(5.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), "#fbfbfa", 0, 2, 0);
    const harmika = new THREE.Mesh(box(3, 2.2, 3), [1, 2, 3, 4, 5, 6].map(() => new THREE.MeshToonMaterial({ map: eyesTex, gradientMap: toneTex }))); harmika.position.y = 8.6; harmika.castShadow = true; g.add(harmika);
    for (let k = 0; k < 9; k++) ADD(g, cyl(1.3 - k * .12, 1.35 - k * .12, .45, 12), "#e8b04a", 0, 10 + k * .45, 0, { mat: GOLD, outline: k === 0 });
    ADD(g, new THREE.ConeGeometry(.5, 1.6, 10), "#f6c445", 0, 14.6, 0, { mat: GOLD });
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; flags(g, [0, 15, 0], [Math.cos(a) * 12, .5, Math.sin(a) * 12], 2, 12); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const w = ADD(g, cyl(.35, .35, 1.1, 10), i % 2 ? "#dc2626" : "#e8b04a", Math.cos(a) * 7.2, 2.6, Math.sin(a) * 7.2, { mat: GOLD }); spin(w, 1.2); }
  },
  ferry(g) {
    for (let i = 0; i < 5; i++) ADD(g, box(8, .8, 2), "#a8a29e", 4 + i * .2, -.2 - i * .7 + .8, -2 + i * 0, { outline: false, s: [1, 1, 1] });
    ADD(g, box(3, .4, 10), "#8a5a2a", 9, -.2, 0); for (let i = 0; i < 4; i++) ADD(g, cyl(.2, .2, 3, 6), "#5a3a1a", 8 + (i % 2) * 2, -.8, -4 + Math.floor(i / 2) * 8);
    const boat = new THREE.Group(); g.add(boat); boat.position.set(14, -1, 0);
    ADD(boat, box(2.6, .9, 8), "#7c4a1e", 0, 0, 0); ADD(boat, box(2.2, .3, 7.4), "#a16207", 0, .45, 0, { outline: false }); ADD(boat, new THREE.ConeGeometry(1.3, 2, 4), "#7c4a1e", 0, 0, 4.8, { rx: Math.PI / 2, ry: Math.PI / 4, s: [1, 1, .5] });
    ADD(boat, box(2, 1.2, 2.4), "#f5e6c8", 0, 1.1, -1.5);
    anims.push(t => { boat.position.y = -1 + Math.sin(t * 1.6) * .15; boat.rotation.z = Math.sin(t * 1.3) * .05; });
    const rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(10, 3, 0), new THREE.Vector3(40, 3, 0)]), new THREE.LineBasicMaterial({ color: "#8a6a3a" })); g.add(rope);
    ADD(g, cyl(.25, .25, 5, 6), "#5a3a1a", 10, 1.5, 0);
  },
  cliff(g) {
    const rocks = [[0, 6, -4, 7], [-5, 4, -3, 5], [5, 5, -3, 5.5], [0, 13, -5, 6], [-3, 18, -6, 4.5], [3, 17, -5, 4.8], [0, 22, -6, 4]];
    rocks.forEach(([x, y, z, r], i) => ADD(g, new THREE.DodecahedronGeometry(r, 0), i % 2 ? "#8a7a68" : "#9c8b77", x, y, z, { ry: i }));
    [[-2, 15, 0], [1.5, 16, -.4], [3.5, 13, -.6]].forEach(([x, y, z]) => ADD(g, new THREE.SphereGeometry(1.4, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), "#f6b81e", x, y, z, { rx: Math.PI, mat: { emissive: "#6a4200", emissiveIntensity: .4 } }));
    const pts = []; for (let i = 0; i <= 10; i++) pts.push(new THREE.Vector3(-.5, 20 - i * 1.9, 1.6)); g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#7a5a2a" })));
    const pts2 = pts.map(p => p.clone().add(new THREE.Vector3(1, 0, 0))); g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts2), new THREE.LineBasicMaterial({ color: "#7a5a2a" })));
    for (let i = 1; i < 10; i++) ADD(g, box(1.1, .1, .1), "#7a5a2a", 0, 20 - i * 1.9, 1.6, { outline: false });
    const bees = new THREE.Group(); g.add(bees); for (let i = 0; i < 30; i++) { const b = new THREE.Mesh(sph(.12, 4), M("#111")); b.userData.p = Math.random() * 6; bees.add(b); }
    anims.push(t => bees.children.forEach((b, i) => { const p = b.userData.p; b.position.set(Math.sin(t * 2 + p * 3) * 3 + 1, 14 + Math.cos(t * 1.7 + p) * 2.5, 1 + Math.sin(t * 2.3 + p) * 1.5); }));
  },
  pasture(g) {
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; if (i > 17 && i < 23) continue; ADD(g, box(1.6, 1.1, .8), i % 2 ? "#9a948c" : "#a8a29e", Math.cos(a) * 9, .5, Math.sin(a) * 9 - 1, { ry: -a, outline: false }); }
    const yaks = [];
    for (let i = 0; i < 4; i++) { const y = new THREE.Group(); g.add(y); ADD(y, box(3, 1.8, 1.6), i % 2 ? "#2a1d14" : "#4a3020", 0, 1.9, 0); ADD(y, box(3.2, .8, 1.8), i % 2 ? "#2a1d14" : "#4a3020", 0, 1.1, 0, { outline: false });
      ADD(y, box(1, 1, 1), "#1a120c", 1.8, 2.2, 0); [-1, 1].forEach(s => ADD(y, new THREE.ConeGeometry(.15, .8, 5), "#f5f0e1", 2, 2.9, s * .4, { rx: s * .6 }));
      [[-1, -.5], [-1, .5], [1, -.5], [1, .5]].forEach(([x, z]) => ADD(y, box(.35, 1, .35), "#1a120c", x, .5, z, { outline: false }));
      y.userData = { a: i * 1.6, r: 3 + i }; yaks.push(y); }
    anims.push(t => yaks.forEach((y, i) => { const a = y.userData.a + t * .08 * (i % 2 ? 1 : -1); y.position.set(Math.cos(a) * y.userData.r, 0, Math.sin(a) * y.userData.r - 1); y.rotation.y = -a + (i % 2 ? -Math.PI / 2 : Math.PI / 2); }));
    ADD(g, box(4, 2.8, 3), "#57534e", -6, 1.4, 10); ADD(g, box(4.4, .4, 3.4), "#1c1917", -6, 3, 10);
  },
  peak(g) {
    for (let k = 0; k < 4; k++) ADD(g, box(5 - k * 1.1, 1, 5 - k * 1.1), "#f5f5f4", -6, .5 + k, -2); ADD(g, sph(1.3, 12), "#f5f5f4", -6, 5, -2); ADD(g, new THREE.ConeGeometry(.6, 2.4, 10), "#e8b04a", -6, 7, -2, { mat: GOLD });
    ADD(g, box(.4, 6, .4), "#5a3a1a", 2, 3, -2); ADD(g, box(.4, 6, .4), "#5a3a1a", 7, 3, -2); ADD(g, box(5.4, .4, .4), "#5a3a1a", 4.5, 6, -2);
    const gong = ADD(g, cyl(2, 2, .3, 24), "#d4a23a", 4.5, 3.3, -2, { rx: Math.PI / 2, mat: GOLD }); anims.push(t => gong.rotation.y = Math.sin(t * 1.5) * .15);
    for (let i = 0; i < 5; i++) flags(g, [-6, 7.6, -2], [-14 + i * 6, .3, 8 - (i % 2) * 4], 1.2, 12);
  },
};

// ---------------------------------------------------------------- place everything
const smokeSources = [];
const placeObjs = [];
PLACES.forEach(p => {
  const g = new THREE.Group(); scene.add(g);
  const y = p.region === "OLD TOWN" ? 0 : p.pad;
  g.position.set(p.x, y, p.z);
  // face toward the town centre (or toward the town for outer places)
  const face = Math.atan2(-p.x, -p.z); g.rotation.y = face;
  if (p.build === "ferry") g.rotation.y = -Math.PI / 2;
  B[p.build](g);
  const dir = new THREE.Vector3(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y));
  const front = { monastery: 9, bhatti: 8, pagoda: 11, bell: 8, palace: 8, chariot: 9, tree: 10, glider: 7, terraces: 13, tea: 12, stupa: 11, ferry: 6, cliff: 7, pasture: 12, peak: 7 }[p.build];
  p.door = new THREE.Vector3(p.x + dir.x * front, 0, p.z + dir.z * front); p.door.y = heightAt(p.door.x, p.door.z);
  p.r = front - 3.2;
  const k = KEEPERS[p.id](); const side = new THREE.Vector3(dir.z, 0, -dir.x);
  k.position.copy(p.door).addScaledVector(side, 3).addScaledVector(dir, -1); k.position.y = heightAt(k.position.x, k.position.z); k.rotation.y = g.rotation.y; scene.add(k); p.keeperObj = k;
  placeObjs.push(g);
});
// a plaza centrepiece: fountain-like hiti with a stone lotus
{ const c = new THREE.Group(); scene.add(c); ADD(c, cyl(6, 6.4, .8, 20), "#a8a097", 0, .4, 0); ADD(c, cyl(5.2, 5.2, .1, 20), "#3fa7d6", 0, .85, 0, { outline: false, mat: { emissive: "#0a3a5a", emissiveIntensity: .4 } });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ADD(c, sph(1, 8), "#f9a8d4", Math.cos(a) * 1.3, 2, Math.sin(a) * 1.3, { s: [.6, 1.3, .6], rz: Math.cos(a) * .6, rx: -Math.sin(a) * .6 }); }
  ADD(c, cyl(.8, 1, 1.4, 10), "#a8a097", 0, 1.2, 0); ADD(c, sph(.6, 10), "#fde047", 0, 2.5, 0, { mat: GLOW("#a07a00") });
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .3; const lp = new THREE.Group(); lp.position.set(Math.cos(a) * 24, 0, Math.sin(a) * 24); scene.add(lp); ADD(lp, cyl(.35, .45, 4.5, 8), "#8a8078", 0, 2.25, 0); ADD(lp, box(1.4, .4, 1.4), "#a8a29e", 0, 4.6, 0); ADD(lp, new THREE.ConeGeometry(.3, .7, 6), "#ffb02e", 0, 5.2, 0, { mat: GLOW("#ff8a00"), outline: false }); } }
// market stalls and wandering villagers fill the square
{ const AW = ["#dc2626", "#2563eb", "#16a34a", "#f59e0b", "#7c3aed", "#db2777"];
  [-150, -165, 150, 165, -60, 60, -20, 20, -100, 100].forEach((deg, i) => { const a = deg * Math.PI / 180, r = i < 4 ? 30 : 26, st = new THREE.Group(); st.position.set(Math.sin(a) * r, 0, -Math.cos(a) * r); st.rotation.y = Math.atan2(-st.position.x, -st.position.z); scene.add(st);
    if (i < 4) { ADD(st, box(4, 1.2, 2), "#8a5a2a", 0, .6, 0); [-1.8, 1.8].forEach(x => ADD(st, cyl(.1, .1, 3.2, 6), "#5a3a1a", x, 1.6, -.8)); ADD(st, box(4.6, .2, 2.8), AW[i], 0, 3.2, 0, { rx: .25 });
      for (let k = 0; k < 4; k++) ADD(st, sph(.32, 8), ["#f97316", "#facc15", "#ef4444", "#84cc16"][k], -1.4 + k * .9, 1.4, 0, { outline: false }); }
    else { ADD(st, cyl(.9, .7, 1.1, 10), "#9a4a1f", 0, .55, 0); ADD(st, sph(.9, 10), ["#ec4899", "#f97316", "#facc15", "#a855f7", "#ef4444", "#22c55e"][i % 6], 0, 1.5, 0, { s: [1, .6, 1] }); } }); }
const villagers = [];
{ const looks = [["#0e7490", "#e2b089"], ["#a21caf", "#c99668"], ["#ca8a04", "#d9a374"], ["#15803d", "#b9835a"], ["#be123c", "#e0aa80"], ["#1d4ed8", "#c58a5a"], ["#78350f", "#d9a374"]];
  looks.forEach(([c, sk], i) => { const v = person({ body: c, skin: sk, legs: "#3a2a1a", robe: i % 2, scale: .9, hat: i % 3 === 0 ? (h => ADD(h, cyl(.5, .56, .45, 10), ["#dc2626", "#16a34a", "#2563eb"][i % 3], 0, .4, 0)) : null });
    v.userData.r = 12 + (i % 4) * 3.5; v.userData.a = i * .9; v.userData.sp = (i % 2 ? 1 : -1) * (.12 + (i % 3) * .03); scene.add(v); villagers.push(v); }); }
// bridge over the river where the main path crosses
{ const z = 0, x = riverX(z); const br = new THREE.Group(); br.position.set(x, 0, z); scene.add(br);
  for (let i = -6; i <= 6; i++) ADD(br, box(1.6, .4, 4), "#8a5a2a", i * 1.5, 1.2 - Math.abs(i) * .12 + 1.2 * Math.cos(i / 6 * Math.PI / 2), 0, { outline: false, rz: -i * .03 });
  [-1, 1].forEach(s => { for (let i = -6; i <= 6; i += 2) ADD(br, cyl(.12, .12, 1.4, 6), "#5a3a1a", i * 1.5, 2.6 - Math.abs(i) * .12 + 1.2 * Math.cos(i / 6 * Math.PI / 2) - 1.2, s * 1.9, { outline: false }); }); }

// ---- trees, rocks and flowers
{
  const rnd = (() => { let s = 4; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const spots = { pine: [], round: [], bloom: [], rock: [] };
  for (let i = 0; i < 2600 && spots.pine.length + spots.round.length + spots.bloom.length < 900; i++) {
    const x = rnd() * 400 - 200, z = rnd() * 400 - 200, h = heightAt(x, z);
    if (Math.hypot(x, z) < 66 || h < .2 || Math.abs(x - riverX(z)) < 15 || h > 44) continue;
    if (PLACES.some(p => Math.hypot(x - p.x, z - p.z) < 20)) continue;
    if (PATHS.some(p => segDist(x, z, p) < 4)) continue;
    const r = rnd(); (h > 22 ? spots.pine : r < .45 ? spots.round : r < .62 ? spots.bloom : spots.pine).push([x, h, z, .7 + rnd() * .7]);
    if (rnd() < .15) spots.rock.push([x + 3, heightAt(x + 3, z + 2), z + 2, .5 + rnd()]);
  }
  const inst = (geo, mat, list, yOff, sy = 1) => { const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach(([x, y, z, s], i) => { o.position.set(x, y + yOff * s, z); o.scale.set(s, s * sy, s); o.rotation.y = x; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = true; m.receiveShadow = true; scene.add(m); };
  const all = [...spots.pine, ...spots.round, ...spots.bloom];
  inst(cyl(.35, .5, 3, 6), M("#6b4423"), all, 1.5);
  inst(new THREE.ConeGeometry(2.2, 5, 7), M("#2f7a3a"), spots.pine, 5); inst(new THREE.ConeGeometry(1.6, 3.6, 7), M("#3b8f45"), spots.pine, 7.4);
  inst(new THREE.IcosahedronGeometry(2.4, 1), M("#5cb85c"), spots.round, 4.6);
  inst(new THREE.IcosahedronGeometry(2.2, 1), M("#e2557a"), spots.bloom, 4.4);
  inst(new THREE.DodecahedronGeometry(1, 0), M("#9a958e"), spots.rock, .3);
}
// clouds
const clouds = new THREE.Group(); scene.add(clouds);
for (let i = 0; i < 16; i++) { const c = new THREE.Group(); for (let k = 0; k < 5; k++) ADD(c, sph(5 + Math.random() * 4, 8), "#ffffff", k * 5 - 10, Math.random() * 3, Math.random() * 4, { outline: false, shadow: false, mat: { emissive: "#ffffff", emissiveIntensity: .35 } }); c.position.set(Math.random() * 500 - 250, 70 + Math.random() * 40, Math.random() * 500 - 250); clouds.add(c); }
// birds
const birds = []; for (let i = 0; i < 8; i++) { const b = new THREE.Group(); [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .5), M("#1f2937", { side: THREE.DoubleSide })); w.position.x = s * .7; b.add(w); }); b.userData.p = Math.random() * 6; scene.add(b); birds.push(b); }
// smoke puffs
const puffs = []; const puffGeo = sph(.6, 6);
function puff() { if (!smokeSources.length) return; const [g, v, c] = smokeSources[Math.floor(Math.random() * smokeSources.length)]; const m = new THREE.Mesh(puffGeo, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .55, depthWrite: false })); m.position.copy(v); g.localToWorld(m.position); m.userData.t = 0; scene.add(m); puffs.push(m); }

// ---------------------------------------------------------------- the hero
const hero = person({ body: "#16161c", skin: "#e0aa80", legs: "#0c0c10", arms: "#1c1c24",
  hair: h => { ADD(h, sph(.58, 14), "#0a0a0e", 0, .14, -.06, { s: [1.02, .95, 1.05] }); } });
const hairTail = new THREE.Group(); hairTail.position.set(0, 3.2, -.35); hero.add(hairTail);
ADD(hairTail, box(1, 1.6, .3), "#0a0a0e", 0, -.8, 0); const hair2 = new THREE.Group(); hair2.position.y = -1.6; hairTail.add(hair2); ADD(hair2, box(.9, 1.1, .26), "#0a0a0e", 0, -.5, 0);
ADD(hero.userData.head, box(.2, 1.3, .5), "#0a0a0e", -.5, -.45, .05, { outline: false }); ADD(hero.userData.head, box(.2, 1.3, .5), "#0a0a0e", .5, -.45, .05, { outline: false });
scene.add(hero);
const params = new URLSearchParams(location.search);
const fromP = PLACES.find(p => p.id === params.get("from")); if (fromP) history.replaceState(null, "", location.pathname);
const H = { x: 0, z: 26, yaw: Math.PI, vx: 0, vz: 0, walk: 0, speed: 0 };
let camYaw = 0, camDist = 40, camPitch = .36, camPitchEff = .36;
if (fromP) { const d = fromP.door; const out = new THREE.Vector3(d.x - fromP.x, 0, d.z - fromP.z).normalize(); H.x = d.x + out.x * 2; H.z = d.z + out.z * 2; H.yaw = Math.atan2(out.x, out.z); camYaw = H.yaw; }

// ---------------------------------------------------------------- UI (retro)
const ui = document.getElementById("ui");
const labels = PLACES.map(p => { const d = document.createElement("div"); d.className = "label" + (p.isNew ? " new" : ""); d.innerHTML = `<b style="color:${p.color}">${p.name}</b><i>${p.region}</i>`; d.onclick = () => travel(p); ui.appendChild(d); return d; });
const dlg = document.getElementById("dialog"), dName = dlg.querySelector(".who"), dText = dlg.querySelector(".text"), dGame = dlg.querySelector(".game"), dBest = dlg.querySelector(".best");
const toast = document.getElementById("toast");
let near = null, typed = 0, entering = null, enterT = 0, fade = 1, T = 0;
function best(p) { const b = localStorage.getItem("arcade-best-" + p.id); return b ? "BEST " + b : "NO SCORE YET"; }
let ac = null; function blip(f, d = .06) { try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(); o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(.03, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) {} }
function enter(p) { if (entering) return; entering = p; enterT = 0; blip(523, .1); setTimeout(() => blip(784, .15), 110); document.getElementById("wipe").classList.add("on"); document.getElementById("wipe").querySelector("b").textContent = p.name; setTimeout(() => { location.href = p.id + "/"; }, 1300); }
function travel(p) { if (entering) return; fade = 1; const d = p.door, out = new THREE.Vector3(d.x - p.x, 0, d.z - p.z).normalize(); H.x = d.x + out.x * 1.5; H.z = d.z + out.z * 1.5; H.yaw = Math.atan2(-out.x, -out.z); camYaw = H.yaw + Math.PI; blip(660, .1); closeMap(); }
// map
const mapEl = document.getElementById("map"), mini = document.getElementById("mini"), mctx = mini.getContext("2d");
const mapBase = (() => { const c = document.createElement("canvas"); c.width = c.height = 200; const x = c.getContext("2d"); const img = x.createImageData(200, 200);
  for (let j = 0; j < 200; j++) for (let i = 0; i < 200; i++) { const wx = i * 2 - 200, wz = j * 2 - 200, h = heightAt(wx, wz); let r, g, b;
    if (h < -1.2) [r, g, b] = [70, 150, 210]; else if (Math.hypot(wx, wz) < 56) [r, g, b] = [190, 110, 70]; else if (h > 44) [r, g, b] = [240, 244, 250]; else if (h > 34) [r, g, b] = [140, 136, 130]; else [r, g, b] = [110 - h, 180 - h * 1.5, 80 - h];
    const k = (j * 200 + i) * 4; img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b; img.data[k + 3] = 255; }
  x.putImageData(img, 0, 0); return c; })();
mapEl.querySelector(".list").innerHTML = PLACES.map((p, i) => `<button data-i="${i}"><span style="color:${p.color}">■</span> ${p.name}<small>${p.region}${p.isNew ? " · NEW" : ""}</small></button>`).join("");
mapEl.querySelectorAll("[data-i]").forEach(b => b.onclick = () => travel(PLACES[+b.dataset.i]));
function openMap() { mapEl.classList.add("on"); } function closeMap() { mapEl.classList.remove("on"); }
document.getElementById("mapBtn").onclick = () => mapEl.classList.contains("on") ? closeMap() : openMap();
mapEl.querySelector(".close").onclick = closeMap;
dlg.querySelector("button").onclick = () => near && enter(near);

// ---------------------------------------------------------------- input
const keys = {}; let joy = null, drag = null;
addEventListener("keydown", e => { keys[e.key.toLowerCase()] = true; if (e.key.startsWith("Arrow") || e.key === " ") e.preventDefault();
  if ((e.key === "Enter" || e.key === " " || e.key === "e" || e.key === "E") && near && !mapEl.classList.contains("on")) enter(near);
  if (e.key === "m" || e.key === "M") mapEl.classList.contains("on") ? closeMap() : openMap(); if (e.key === "Escape") closeMap(); });
addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);
canvas.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, yaw: camYaw, pitch: camPitch }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove", e => { if (!drag) return; camYaw = drag.yaw - (e.clientX - drag.x) * .006; camPitch = Math.max(.15, Math.min(1.1, drag.pitch + (e.clientY - drag.y) * .004)); });
canvas.addEventListener("pointerup", () => drag = null);
canvas.addEventListener("wheel", e => { camDist = Math.max(12, Math.min(46, camDist + e.deltaY * .02)); e.preventDefault(); }, { passive: false });
const stick = document.getElementById("stick"), nub = stick.querySelector("i");
stick.addEventListener("pointerdown", e => { joy = { id: e.pointerId, x: 0, y: 0 }; stick.setPointerCapture(e.pointerId); moveJoy(e); });
stick.addEventListener("pointermove", e => joy && moveJoy(e));
["pointerup", "pointercancel"].forEach(ev => stick.addEventListener(ev, () => { joy = null; nub.style.transform = ""; }));
function moveJoy(e) { const r = stick.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.min(1, Math.hypot(dx, dy) / (r.width / 2)), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * d; joy.y = Math.sin(a) * d; nub.style.transform = `translate(${joy.x * 30}px,${joy.y * 30}px)`; }
document.getElementById("goBtn").onclick = () => near && enter(near);

// ---------------------------------------------------------------- loop
function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener("resize", resize); resize();
const v3 = new THREE.Vector3(); let lastT = performance.now();
let puffT = 0;
function frame() {
  const nowT = performance.now(), dt = Math.max(0, Math.min(.05, (nowT - lastT) / 1000)); lastT = nowT; T += dt;
  water.material.uniforms.t.value = T;
  anims.forEach(f => f(T, dt));
  flagLines.forEach(f => f.rotation.z = Math.sin(T * 3 + f.userData.p) * .25);
  clouds.children.forEach((c, i) => { c.position.x += dt * (2 + i % 3); if (c.position.x > 260) c.position.x = -260; });
  birds.forEach((b, i) => { const a = T * .15 + i; b.position.set(Math.cos(a) * (60 + i * 8), 40 + Math.sin(T + i) * 4, Math.sin(a) * (60 + i * 8)); b.rotation.y = -a; b.children.forEach((w, k) => w.rotation.z = (k ? -1 : 1) * Math.sin(T * 8 + i) * .5); });
  puffT -= dt; if (puffT < 0) { puffT = .25; puff(); }
  for (let i = puffs.length - 1; i >= 0; i--) { const m = puffs[i]; m.userData.t += dt; m.position.y += dt * 1.6; m.position.x += dt * .5; m.scale.setScalar(1 + m.userData.t * .8); m.material.opacity = .5 * (1 - m.userData.t / 4); if (m.userData.t > 4) { scene.remove(m); m.material.dispose(); puffs.splice(i, 1); } }
  // movement
  let ix = 0, iz = 0;
  if (!entering && !mapEl.classList.contains("on")) {
    if (keys.arrowup || keys.w) iz -= 1; if (keys.arrowdown || keys.s) iz += 1; if (keys.arrowleft || keys.a) ix -= 1; if (keys.arrowright || keys.d) ix += 1;
    if (joy) { ix += joy.x; iz += joy.y; }
    if (keys.q) camYaw += dt * 1.8; if (keys.e && !near) camYaw -= dt * 1.8;
  }
  const mag = Math.min(1, Math.hypot(ix, iz));
  const inWater = heightAt(H.x, H.z) < -1.4;
  if (mag > .05) {
    const sn = Math.sin(camYaw), cs = Math.cos(camYaw);
    let mx = sn * iz + cs * ix, mz = cs * iz - sn * ix; const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml;
    const sp = (inWater ? 7 : 15) * mag;
    H.x += mx * sp * dt; H.z += mz * sp * dt;
    let dy = Math.atan2(mx, mz) - H.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); H.yaw += dy * Math.min(1, dt * 10);
    H.walk += dt * sp * .7; H.speed = mag;
  } else H.speed *= .8;
  H.x = Math.max(-195, Math.min(195, H.x)); H.z = Math.max(-195, Math.min(195, H.z));
  // keep out of buildings
  PLACES.forEach(p => { const dx = H.x - p.x, dz = H.z - p.z, d = Math.hypot(dx, dz); if (d < p.r && d > .01) { H.x = p.x + dx / d * p.r; H.z = p.z + dz / d * p.r; } });
  { const d = Math.hypot(H.x, H.z); if (d < 6.6) { H.x *= 6.6 / d; H.z *= 6.6 / d; } }
  const gy = Math.max(heightAt(H.x, H.z), -2.6);
  // on the bridge
  const onBridge = Math.abs(H.z) < 2.2 && Math.abs(H.x - riverX(0)) < 10;
  const hy = onBridge ? Math.max(gy, 2.4 - Math.abs(H.x - riverX(0)) * .12 + .4 * Math.cos((H.x - riverX(0)) / 9 * Math.PI / 2)) : gy;
  hero.position.set(H.x, hero.position.y + (hy - hero.position.y) * Math.min(1, dt * 12), H.z); hero.rotation.y = H.yaw;
  walkPose(hero, H.walk, Math.min(1, H.speed * 1.4));
  hairTail.rotation.x = -.15 - H.speed * .5 + Math.sin(T * 2) * .05; hair2.rotation.x = -.1 - H.speed * .3 + Math.sin(T * 3 + 1) * .08;
  if (entering) { enterT += dt; hero.position.addScaledVector(new THREE.Vector3(entering.x - H.x, 0, entering.z - H.z).normalize(), dt * 4); }
  // keepers idle / dance
  PLACES.forEach(p => { const k = p.keeperObj, u = k.userData; if (u.dance) { k.position.y = heightAt(k.position.x, k.position.z) + Math.abs(Math.sin(T * 5)) * .6; walkPose(k, T * 6, 1); } else { u.head.rotation.y = Math.sin(T * .8 + u.phase) * .4; u.A2.rotation.x = Math.sin(T * 1.5 + u.phase) * .15; }
    if (near === p) { const dx = H.x - k.position.x, dz = H.z - k.position.z; k.rotation.y += (Math.atan2(dx, dz) - k.rotation.y) * .1; } });
  villagers.forEach(v => { const u = v.userData; u.a += u.sp * dt; const x = Math.cos(u.a) * u.r, z = Math.sin(u.a) * u.r; v.position.set(x, 0, z); v.rotation.y = Math.atan2(-Math.sin(u.a) * Math.sign(u.sp), Math.cos(u.a) * Math.sign(u.sp)); walkPose(v, T * 7 + u.a, .8); });
  // camera follow
  const tx = hero.position.x, ty = hero.position.y + 6, tz = hero.position.z;
  const blocked = (px, py, pz) => py < heightAt(px, pz) + 1.5 || PLACES.some(p => Math.hypot(px - p.x, pz - p.z) < p.r + 4 && py < (p.pad || 0) + 26);
  let cd = camDist, pit = camPitch;
  for (let k = 0; k < 16; k++) { let hit = false; for (const f of [.35, .6, .8, 1]) { const d = cd * f; if (blocked(tx + Math.sin(camYaw) * d * Math.cos(pit), ty + Math.sin(pit) * d, tz + Math.cos(camYaw) * d * Math.cos(pit))) { hit = true; break; } }
    if (!hit) break; if (pit < 1.05) pit += .08; else cd *= .88; }
  camPitchEff += (pit - camPitchEff) * Math.min(1, dt * 3);
  const cx = tx + Math.sin(camYaw) * cd * Math.cos(camPitchEff), cz = tz + Math.cos(camYaw) * cd * Math.cos(camPitchEff);
  let cy = ty + Math.sin(camPitchEff) * cd; cy = Math.max(cy, heightAt(cx, cz) + 2.5);
  camera.position.lerp(v3.set(cx, cy, cz), Math.min(1, dt * 6)); camera.lookAt(tx, ty, tz);
  sunL.position.set(tx - 60, ty + 90, tz - 40); sunL.target.position.set(tx, ty, tz);
  // nearest place
  let np = null, nd = 1e9; PLACES.forEach(p => { const d = Math.hypot(H.x - p.door.x, H.z - p.door.z); if (d < nd) { nd = d; np = p; } });
  if (nd > 7) np = null;
  if (np !== near) { near = np; typed = 0; if (np) blip(880, .05); }
  if (near) { dlg.classList.add("on"); dName.textContent = near.keeper; typed = Math.min(near.line.length, typed + dt * 40); dText.textContent = near.line.slice(0, Math.floor(typed)); dGame.textContent = near.name; dGame.style.color = near.color; dBest.textContent = best(near); }
  else dlg.classList.remove("on");
  // labels
  const W = canvas.clientWidth, Hh = canvas.clientHeight;
  PLACES.forEach((p, i) => { const l = labels[i]; v3.set(p.x, (p.region === "OLD TOWN" ? 0 : p.pad) + ({ pagoda: 12, chariot: 11, tree: 11, cliff: 12, stupa: 11, terraces: 8, tea: 6, pasture: 6, glider: 6, ferry: 5, peak: 9 }[p.build] || 10), p.z).project(camera);
    const dist = Math.hypot(H.x - p.x, H.z - p.z);
    if (v3.z > 1 || dist > 120) { l.style.display = "none"; return; }
    l.style.display = "block"; l.style.transform = `translate(-50%,-100%) translate(${(v3.x * .5 + .5) * W}px,${Math.max(70, (-v3.y * .5 + .5) * Hh)}px) scale(${Math.max(.8, Math.min(1.15, 60 / dist))})`; l.style.opacity = dist > 90 ? (120 - dist) / 30 : 1; l.classList.toggle("hot", near === p); });
  // minimap
  mctx.drawImage(mapBase, 0, 0, mini.width, mini.height); const sc = mini.width / 400;
  PLACES.forEach(p => { mctx.fillStyle = p.color; mctx.fillRect((p.x + 200) * sc - 3, (p.z + 200) * sc - 3, 6, 6); mctx.strokeStyle = "#000"; mctx.strokeRect((p.x + 200) * sc - 3, (p.z + 200) * sc - 3, 6, 6); });
  mctx.save(); mctx.translate((H.x + 200) * sc, (H.z + 200) * sc); mctx.rotate(-H.yaw + Math.PI); mctx.fillStyle = "#fff"; mctx.beginPath(); mctx.moveTo(0, -6); mctx.lineTo(4, 5); mctx.lineTo(-4, 5); mctx.closePath(); mctx.fill(); mctx.strokeStyle = "#000"; mctx.stroke(); mctx.restore();
  if (fade > 0) { fade -= dt * 1.5; document.getElementById("fade").style.opacity = Math.max(0, fade); }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
document.getElementById("loading").remove();
requestAnimationFrame(frame);
window.__world = { PLACES, H, travel, enter };
