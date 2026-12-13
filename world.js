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
  { id: "echo-peak", name: "ECHO PEAK", keeper: "SHERPA ANG", line: "Shout at the mountain. Bounce your echo off the cliffs to ring every gong.", at: [-34, -150], color: "#93c5fd", region: "SNOW PEAK", build: "peak" },
  { id: "dhau-stack", name: "JUJU DHAU", keeper: "SAHUJI", line: "King curd for the feast! Stack my pots high, but don't let them topple.", at: ring(160), color: "#fef3c7", region: "OLD TOWN", build: "curd", isNew: true },
  { id: "ping-swing", name: "LINGE PING", keeper: "LITTLE HARI", line: "Dashain is here! Swing so high your feet ring the bell!", at: [20, 128], color: "#fb923c", region: "DASHAIN FIELD", build: "swing", isNew: true },
  { id: "clay-wheel", name: "CLAY WHEEL", keeper: "PRAJAPATI BA", line: "Wet hands, steady heart. Shape the pot the market asked for.", at: [-104, 122], color: "#d97706", region: "POTTERS' SQUARE", build: "pottery", isNew: true },
  { id: "dhaka-loom", name: "DHAKA LOOM", keeper: "AAMA SITA", line: "Every topi tells a story. Pick the right thread before the shuttle passes.", at: [-160, 62], color: "#f43f5e", region: "WEAVERS' HAMLET", build: "loom", isNew: true },
  { id: "safari-snap", name: "JUNGLE SNAP", keeper: "GUIDE RAMESH", line: "Shh! A one-horned rhino just went by. Grab the camera, quick!", at: [150, 70], color: "#a3e635", region: "THE JUNGLE", build: "jungle", isNew: true },
  { id: "chiya-pasal", name: "CHIYA PASAL", keeper: "SAILI DIDI", line: "Trekkers everywhere and only me to serve them! Will you run my tea house?", at: [125, -98], color: "#fbbf24", region: "TREK TRAIL", build: "teahouse", big: true },
  { id: "thangka-tiles", name: "THANGKA TILES", keeper: "LAMA KARMA", line: "Thirty paintings, eight lucky symbols. Line them up and the colours come alive.", at: [-165, -78], color: "#f472b6", region: "PAINTERS' GOMPA", build: "gompa", big: true },
  { id: "mountain-guardians", name: "MOUNTAIN GUARDIANS", keeper: "CAPTAIN GURUNG", line: "Spirits march on the villages tonight. Build towers, hold the passes, soldier!", at: [-150, 158], color: "#ef4444", region: "GORKHA FORT", build: "fort", big: true },
  { id: "summit-fever", name: "SUMMIT FEVER", keeper: "PASANG SHERPA", line: "Five great peaks. Bounce from ledge to ledge, mind your oxygen. Ready to climb?", at: [150, -168], color: "#e0f2fe", region: "BASE CAMP", build: "basecamp", big: true },
  { id: "tempo-rush", name: "TEMPO RUSH", keeper: "DAI BIKRAM", line: "Ratna Park, Patan, Boudha! Drive my electric tempo and mind the cows!", at: [108, 0], color: "#22c55e", region: "TEMPO STAND", build: "tempostand", big: true },
];
PLACES.forEach(p => { if (p.isNew === true && !["dhau-stack", "ping-swing", "clay-wheel", "dhaka-loom", "safari-snap"].includes(p.id)) p.isNew = false; });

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
PLACES.forEach(p => { p.x = p.at[0]; p.z = p.at[1]; p.pad = p.region === "OLD TOWN" ? 0 : Math.max(-.2, baseH(p.x, p.z)); p.flat = p.big ? 22 : 16; });
export function heightAt(x, z) {
  let h = baseH(x, z);
  for (const p of PLACES) { if (p.region === "OLD TOWN") continue; const d = Math.hypot(x - p.x, z - p.z); if (d < p.flat) h = lerp(h, p.pad, 1 - sm(p.flat - 7, p.flat, d)); }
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
const SKY = {};
{
  const g = new THREE.SphereGeometry(600, 32, 16);
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color("#3f7fd6") }, mid: { value: new THREE.Color("#9fd0f5") }, bot: { value: FOG } },
    vertexShader: "varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = normalize(vP).y; vec3 c = h>0.15? mix(mid, top, smoothstep(.15,.7,h)) : mix(bot, mid, smoothstep(-.05,.15,h)); gl_FragColor = vec4(c,1.); }" });
  scene.add(new THREE.Mesh(g, m)); SKY.mat = m;
  const sun = new THREE.Mesh(new THREE.CircleGeometry(26, 32), new THREE.MeshBasicMaterial({ color: "#fff3c4", fog: false }));
  sun.position.set(-260, 150, -380); sun.lookAt(0, 0, 0); scene.add(sun); SKY.sun = sun;
}
const hemi = new THREE.HemisphereLight("#cfe8ff", "#8a6a44", 1.1); scene.add(hemi);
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
  "dhau-stack": () => person({ body: "#f5f0e1", skin: "#c99668", sash: "#b91c1c", legs: "#3f3a36", hat: h => ADD(h, cyl(.5, .56, .45, 10), "#111", 0, .4, 0), prop: (g, A) => ADD(A, cyl(.4, .3, .5, 10), "#b45309", 0, -1.25, .3) }),
  "ping-swing": () => person({ body: "#f97316", skin: "#e0aa80", legs: "#1e3a8a", scale: .75, hair: h => ADD(h, sph(.55, 10), "#111", 0, .15, -.05, { s: [1, .7, 1] }) }),
  "clay-wheel": () => person({ body: "#a16207", skin: "#b9835a", sash: "#78350f", legs: "#57534e", hat: h => ADD(h, cyl(.5, .56, .45, 10), "#e7e5e4", 0, .4, 0), arms: "#b9825a" }),
  "dhaka-loom": () => person({ body: "#be123c", skin: "#c99668", robe: 1, legs: "#be123c", sash: "#111", hair: h => { ADD(h, sph(.56, 12), "#333", 0, .1, -.08); ADD(h, sph(.2, 8), "#333", 0, .05, -.6); } }),
  "safari-snap": () => person({ body: "#a3a36a", skin: "#b9835a", legs: "#57534e", hat: h => { ADD(h, cyl(.9, .9, .08, 14), "#a3a36a", 0, .38, 0); ADD(h, sph(.5, 10), "#a3a36a", 0, .45, 0, { s: [1, .55, 1] }); }, prop: (g, A) => ADD(A, box(.5, .35, .3), "#111", 0, -1.15, .3) }),
  "chiya-pasal": () => person({ body: "#7c3aed", skin: "#e0aa80", robe: 1, legs: "#5b21b6", sash: "#facc15", hair: h => ADD(h, sph(.56, 12), "#111", 0, .1, -.08), prop: (g, A) => { ADD(A, cyl(.25, .3, .5, 10), "#a16207", 0, -1.25, .3); } }),
  "thangka-tiles": () => person({ body: "#8b1e1e", skin: "#d9a374", sash: "#f59e0b", robe: 1, legs: "#8b1e1e", prop: (g, A) => ADD(A, cyl(.04, .04, .9, 4), "#78350f", 0, -1.2, .3, { rx: 1 }) }),
  "mountain-guardians": () => person({ body: "#3f6212", skin: "#c58a5a", sash: "#111", legs: "#365314", hat: h => { ADD(h, sph(.6, 12), "#3f6212", 0, .3, 0, { s: [1.4, .35, 1.4] }); }, prop: g => ADD(g, box(.12, .2, 1.1), "#cbd5e1", .7, 1.6, .5, { rx: .4 }) }),
  "summit-fever": () => person({ body: "#dc2626", skin: "#b9835a", legs: "#1f2937", arms: "#dc2626", hat: h => { ADD(h, sph(.58, 12), "#facc15", 0, .2, 0, { s: [1, .8, 1] }); ADD(h, box(.8, .22, .1), "#111", 0, .12, .5, { outline: false }); } }),
  "tempo-rush": () => person({ body: "#0e7490", skin: "#c58a5a", legs: "#1f2937", hat: h => { ADD(h, sph(.55, 12), "#1d4ed8", 0, .25, 0, { s: [1, .6, 1] }); ADD(h, box(.7, .08, .5), "#1d4ed8", 0, .2, .5); } }),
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
  curd(g) {
    ADD(g, box(10, 9, 7), "#b4532a", 0, 4.5, 0); ADD(g, box(10.4, .5, 7.4), "#5b2c12", 0, 3.8, 0); ADD(g, roofG(14, 3), "#3f1d0b", 0, 10.4, 0, { s: [1, 1, .8] });
    ADD(g, box(6, 3.2, .3), "#2a1206", 0, 1.6, 3.55); ADD(g, box(7, .6, 2.4), "#7c4a1e", 0, 1, 4.6);
    for (const [x, z] of [[-2, 0], [0, 0], [2, 0], [-1, 0], [1, 0]].map((v, i) => [v[0], i])) { const lv = x === -1 || x === 1 ? 1 : 0; const pt = ADD(g, cyl(.75, .55, .8, 12), "#b45309", x * 1.1, 1.7 + lv * .8, 4.6); ADD(g, cyl(.72, .72, .05, 12), "#fffdf5", x * 1.1, 2.12 + lv * .8, 4.6, { outline: false }); }
    for (let i = -2; i <= 2; i++) { ADD(g, box(1.5, 1.7, .2), "#5a2a0e", i * 2.1, 6.2, 3.55); ADD(g, box(1.1, 1.2, .2), "#ffcf7a", i * 2.1, 6.2, 3.68, { outline: false, mat: GLOW("#a35a10") }); }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: tex(256, 64, (x, w, h) => { x.fillStyle = "#fef3c7"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b91c1c"; x.lineWidth = 8; x.strokeRect(0, 0, w, h); x.fillStyle = "#b91c1c"; x.font = "bold 36px Georgia"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("JUJU DHAU", w / 2, h / 2 + 2); }) })); sign.position.set(0, 3.9, 3.9); g.add(sign);
  },
  swing(g) {
    for (const s of [-1, 1]) for (const f of [-1, 1]) ADD(g, cyl(.22, .3, 18, 6), "#a3a24a", s * 4.2, 8.4, f * 2.2, { rz: s * .22, rx: -f * .12 });
    ADD(g, cyl(.3, .3, 6, 6), "#7a5a2a", 0, 16.6, 0, { rz: Math.PI / 2 });
    const piv = new THREE.Group(); piv.position.set(0, 16.6, 0); g.add(piv);
    for (const s of [-1, 1]) ADD(piv, cyl(.06, .06, 13, 4), "#d6b36a", s * 1, -6.5, 0, { outline: false });
    ADD(piv, box(2.6, .25, .9), "#7a5a2a", 0, -13, 0); const kid = person({ body: "#16a34a", skin: "#e0aa80", legs: "#1e3a8a", scale: .6 }); kid.position.set(0, -14.2, 0); kid.rotation.x = -.2; piv.add(kid);
    anims.push(t => { piv.rotation.x = Math.sin(t * 1.3) * .7; });
    ADD(g, cyl(.15, .15, 12, 6), "#7a5a2a", 0, 6, -11); ADD(g, box(3, .3, .3), "#7a5a2a", 0, 12, -10); ADD(g, new THREE.ConeGeometry(.8, 1.6, 10), "#eab308", 0, 10.8, -9, { mat: GOLD });
    for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 6 + (i * 37 % 7); ADD(g, sph(.35, 6), i % 2 ? "#f97316" : "#facc15", Math.cos(a) * r, .3, Math.sin(a) * r, { outline: false }); }
    flags(g, [-4.2, 17, 0], [-10, 1, 8], 1.5, 12); flags(g, [4.2, 17, 0], [10, 1, 8], 1.5, 12);
  },
  pottery(g) {
    ADD(g, box(16, .5, 14), "#b4532a", 0, .25, 0, { outline: false });
    const kiln = ADD(g, new THREE.SphereGeometry(3, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), "#9a3412", -4.5, .5, -3); ADD(g, box(1.4, 1.4, .3), "#1a0a04", -4.5, 1.2, -.05, { outline: false }); ADD(g, box(1.1, 1.1, .2), "#ff8a1f", -4.5, 1.1, .05, { outline: false, mat: GLOW("#ff5a00") });
    smokeSources.push([g, new THREE.Vector3(-4.5, 3.6, -3), "#a8a29e"]);
    const pts = [[.05, 0], [.6, 0], [.85, .5], [.95, 1.1], [.7, 1.6], [.45, 1.8], [.5, 2]].map(([r, y]) => new THREE.Vector2(r, y)); const potG = new THREE.LatheGeometry(pts, 12);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) ADD(g, potG, ["#c2410c", "#b45309", "#a16207"][(r + c) % 3], 1 + c * 1.6, .5, -4 + r * 1.8, { s: .8 + ((r * c) % 3) * .15 });
    const wheel = ADD(g, cyl(1.4, 1.4, .3, 16), "#57534e", -2, 1.2, 4); const clay = ADD(g, cyl(.5, .7, 1, 12), "#b9825a", 0, .6, 0); wheel.add(clay); anims.push((t, dt) => wheel.rotation.y += dt * 6);
    for (const [x, z] of [[-7, -6], [7, -6], [-7, 6], [7, 6]]) ADD(g, cyl(.15, .15, 5, 6), "#5a3a1a", x, 2.7, z); ADD(g, box(15, .3, 13), "#d6b36a", 0, 5.2, 0, { rx: .05 });
  },
  loom(g) {
    ADD(g, box(10, 4, 7), "#f5f0e1", 0, 2, -2); ADD(g, box(10, 4, 7), "#c08a4a", 0, 6, -2); ADD(g, roofG(14, 2.6), "#57534e", 0, 9.3, -2, { s: [1, 1, .8] });
    for (const x of [-3, 0, 3]) { ADD(g, box(1.4, 1.6, .2), "#3b2412", x, 6, 1.55); }
    const dk = tex(64, 64, (x) => { const C = ["#b91c1c", "#111827", "#f8fafc", "#f59e0b"]; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const d = Math.abs(c - 3.5) + Math.abs(r - 3.5); x.fillStyle = C[d < 1.5 ? 3 : d < 2.5 ? 0 : d < 3.5 ? 1 : 2]; x.fillRect(c * 8, r * 8, 8, 8); } }); dk.magFilter = THREE.NearestFilter;
    const lg = new THREE.Group(); lg.position.set(-1, 0, 4); g.add(lg); for (const x of [-2, 2]) ADD(lg, box(.3, 3.4, .3), "#7c4a1e", x, 1.7, 0); ADD(lg, box(4.6, .3, .3), "#7c4a1e", 0, 3.3, 0); ADD(lg, box(4.6, .3, .3), "#7c4a1e", 0, .9, 1.2);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.2), new THREE.MeshToonMaterial({ map: dk, gradientMap: toneTex, side: THREE.DoubleSide })); cloth.position.set(0, 2.1, .1); lg.add(cloth);
    ADD(g, cyl(.08, .08, 9, 4), "#5a3a1a", 4, 2, 4, { rz: Math.PI / 2, outline: false });
    for (let i = 0; i < 4; i++) { const cl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2), new THREE.MeshToonMaterial({ map: dk, gradientMap: toneTex, side: THREE.DoubleSide })); cl.position.set(1 + i * 1.7 - 1, 3, 4); g.add(cl); anims.push(t => cl.rotation.y = Math.sin(t * 2 + i) * .3); }
    for (const x of [-4, 4]) ADD(g, cyl(.1, .1, 4, 6), "#5a3a1a", x + 4, 2, 4, { outline: false });
  },
  jungle(g) {
    for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) ADD(g, cyl(.2, .25, 8, 6), "#6b4423", x, 4, z - 2);
    ADD(g, box(5, .4, 5), "#8a5a2a", 0, 8, -2); ADD(g, new THREE.ConeGeometry(4.4, 3, 4), "#d6b36a", 0, 10.2, -2, { ry: Math.PI / 4 }); ADD(g, box(.4, 8, .3), "#6b4423", 3, 4, 1, { rz: -.25 });
    const rh = new THREE.Group(); g.add(rh); ADD(rh, box(3.4, 2, 1.8), "#6b7280", 0, 1.8, 0); ADD(rh, box(1.4, 1.2, 1.2), "#6b7280", 2.2, 1.6, 0); ADD(rh, new THREE.ConeGeometry(.22, .9, 6), "#e5e7eb", 2.9, 2.4, 0); for (const [x, z] of [[-1.2, -.6], [-1.2, .6], [1.1, -.6], [1.1, .6]]) ADD(rh, box(.5, 1, .5), "#4b5563", x, .5, z, { outline: false });
    anims.push(t => { const a = t * .12; rh.position.set(Math.cos(a) * 7, 0, Math.sin(a) * 5 + 3); rh.rotation.y = -a - Math.PI / 2; });
    for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 6 + (i * 13 % 6); ADD(g, new THREE.ConeGeometry(.6, 3.5 + (i % 3), 4), i % 2 ? "#a3a36a" : "#84cc16", Math.cos(a) * r, 1.7, Math.sin(a) * r, { outline: false }); }
    for (const [x, z] of [[-8, -8], [8, -9], [-9, 4], [9, 6]]) { ADD(g, cyl(.6, .8, 12, 7), "#5b3a1a", x, 6, z); ADD(g, new THREE.IcosahedronGeometry(4, 0), "#2f6b2a", x, 13, z); }
  },
  teahouse(g) {
    ADD(g, box(16, 1, 12), "#a8a29e", 0, .5, 0); ADD(g, box(13, 5, 9), "#f5f0e1", 0, 3.5, -1); ADD(g, box(13.2, 4.5, 9.2), "#e7d8bf", 0, 8.2, -1);
    for (const y of [3.5, 8.2]) for (const x of [-4.5, -1.5, 1.5, 4.5]) { ADD(g, box(1.8, 1.8, .2), "#1d4ed8", x, y, 3.55); ADD(g, box(1.3, 1.3, .2), y > 5 ? "#fde68a" : "#7dd3fc", x, y, 3.65, { outline: false, mat: y > 5 ? GLOW("#a35a10") : {} }); }
    ADD(g, box(14.5, .6, 10.5), "#15803d", 0, 10.9, -1, { rx: -.12 }); ADD(g, box(2.4, 3.2, .3), "#7c2d12", 0, 2.6, 3.6);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.2), new THREE.MeshBasicMaterial({ map: tex(320, 64, (x, w, h) => { x.fillStyle = "#fef3c7"; x.fillRect(0, 0, w, h); x.strokeStyle = "#1d4ed8"; x.lineWidth = 8; x.strokeRect(0, 0, w, h); x.fillStyle = "#b91c1c"; x.font = "bold 34px Georgia"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("TEA HOUSE · CHIYA", w / 2, h / 2 + 2); }) })); sign.position.set(0, 6.1, 3.62); g.add(sign);
    for (const x of [-5, 5]) { ADD(g, box(3.4, .3, 1.4), "#7c4a1e", x, 1.9, 5.2); ADD(g, box(3.4, .25, .7), "#5b3a1a", x, 1.4, 6.4); ADD(g, cyl(.3, .25, .5, 8), "#fef3c7", x - .6, 2.3, 5.2, { outline: false }); }
    smokeSources.push([g, new THREE.Vector3(5, 12, -4), "#e7e5e4"]); ADD(g, box(1, 2.4, 1), "#78716c", 5, 11.5, -4);
    flags(g, [-8, 12, -1], [8, 12, -1], 1.5, 16);
  },
  gompa(g) {
    ADD(g, box(20, 1.4, 15), "#a8a29e", 0, .7, -1); ADD(g, box(18, 9, 11), "#f5f0e1", 0, 6, -2); ADD(g, box(18.2, 2, 11.2), "#8b1e1e", 0, 11.2, -2);
    ADD(g, box(12, 5, 8), "#f5f0e1", 0, 14.6, -3); ADD(g, box(12.2, 1.4, 8.2), "#8b1e1e", 0, 17.6, -3); ADD(g, roofG(15, 3), "#d4a017", 0, 19.8, -3, { mat: GOLD, s: [1, 1, .7] });
    const th = tex(200, 280, (x, w, h) => { x.fillStyle = "#7f1d1d"; x.fillRect(0, 0, w, h); x.fillStyle = "#1d4ed8"; x.fillRect(12, 12, w - 24, h - 24); x.fillStyle = "#fde68a"; x.fillRect(22, 22, w - 44, h - 44); const C = ["#b91c1c", "#f59e0b", "#0f766e", "#1d4ed8", "#fde68a"]; for (let r = 80; r > 6; r -= 10) { x.fillStyle = C[(r / 10 | 0) % 5]; x.beginPath(); x.arc(w / 2, h / 2 - 10, r, 0, 7); x.fill(); } x.fillStyle = "#e8b04a"; x.beginPath(); x.ellipse(w / 2, h / 2 - 2, 16, 22, 0, 0, 7); x.fill(); x.beginPath(); x.arc(w / 2, h / 2 - 30, 11, 0, 7); x.fill(); for (let i = 0; i < 8; i++) { x.fillStyle = C[i % 5]; x.beginPath(); x.arc(30 + (i % 4) * 46, i < 4 ? 40 : h - 40, 10, 0, 7); x.fill(); } });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 9), new THREE.MeshToonMaterial({ map: th, gradientMap: toneTex })); banner.position.set(0, 7.4, 3.56); g.add(banner); ADD(g, box(7.2, .4, .4), "#7c2d12", 0, 12.1, 3.6);
    for (const x of [-6.5, 6.5]) for (const y of [4, 8]) { ADD(g, box(2, 2.2, .2), "#151010", x, y, 3.52); ADD(g, box(2.4, .4, .25), "#dc2626", x, y + 1.3, 3.56, { outline: false }); }
    for (const x of [-9, 9]) { ADD(g, cyl(.15, .15, 9, 6), "#5a3a1a", x, 4.5, 6); flags(g, [x, 9, 6], [x * .3, 1, 12], 1, 10); }
    for (let i = 0; i < 6; i++) ADD(g, cyl(.35, .35, 1.1, 10), "#e8b04a", -6 + i * 2.4, 2, 6.5, { mat: GOLD });
  },
  fort(g) {
    const stone = "#9c9488", dark = "#7c756c";
    for (const [x, z, w, d] of [[0, -9, 22, 2], [-10, -1, 2, 16], [10, -1, 2, 16], [-6.5, 7, 9, 2], [6.5, 7, 9, 2]]) { ADD(g, box(w, 6, d), stone, x, 3, z); const n = Math.max(w, d) / 2 | 0; for (let i = 0; i < n; i++) ADD(g, box(1, 1, 1), dark, w > d ? x - w / 2 + 1 + i * 2 : x, 6.5, w > d ? z : z - d / 2 + 1 + i * 2, { outline: false }); }
    for (const [x, z] of [[-10, -9], [10, -9], [-10, 7], [10, 7]]) { ADD(g, cyl(2.2, 2.4, 9, 10), stone, x, 4.5, z); ADD(g, new THREE.ConeGeometry(3, 3, 4), "#7f1d1d", x, 10.5, z, { ry: Math.PI / 4 }); }
    ADD(g, box(4.4, 6.8, 1.6), dark, 0, 3.4, 7); ADD(g, box(2.8, 4.4, .3), "#5b2c0b", 0, 2.2, 7.9);
    const emb = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ transparent: true, map: tex(96, 96, (x) => { x.strokeStyle = "#e5e7eb"; x.lineWidth = 9; x.lineCap = "round"; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(48 - s * 34, 80); x.quadraticCurveTo(48 + s * 6, 44, 48 + s * 34, 14); x.stroke(); } x.fillStyle = "#facc15"; x.beginPath(); x.arc(48, 70, 8, 0, 7); x.fill(); }) })); emb.position.set(0, 5.6, 7.82); g.add(emb);
    const nf = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3), new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, map: tex(80, 100, (x) => { x.fillStyle = "#1e40af"; x.beginPath(); x.moveTo(4, 2); x.lineTo(76, 46); x.lineTo(30, 46); x.lineTo(76, 98); x.lineTo(4, 98); x.closePath(); x.fill(); x.fillStyle = "#dc2626"; x.beginPath(); x.moveTo(10, 12); x.lineTo(62, 42); x.lineTo(20, 42); x.lineTo(64, 93); x.lineTo(10, 93); x.closePath(); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(22, 36, 5, 0, 7); x.fill(); x.beginPath(); x.arc(24, 74, 7, 0, 7); x.fill(); }) }));
    ADD(g, cyl(.1, .1, 8, 6), "#e5e7eb", 10, 13, -9); nf.position.set(11.2, 15.4, -9); g.add(nf); anims.push(t => nf.rotation.y = Math.sin(t * 2) * .25);
    for (const x of [-3, 3]) { ADD(g, cyl(.35, .45, 3, 10), "#27272a", x, 1, 9.4, { rx: Math.PI / 2 - .3 }); ADD(g, cyl(.7, .7, .3, 10), "#5b2c0b", x, .7, 8.6, { rz: Math.PI / 2 }); }
  },
  basecamp(g) {
    ADD(g, cyl(14, 15, .4, 20), "#f1f5f9", 0, .1, 0, { outline: false });
    for (const [x, z, c] of [[-7, -3, "#f97316"], [-3, -6, "#facc15"], [3, -6, "#dc2626"], [7, -3, "#2563eb"], [-6, 4, "#16a34a"]]) { ADD(g, new THREE.ConeGeometry(2.2, 2.6, 4), c, x, 1.3, z, { ry: Math.PI / 4 }); ADD(g, box(.8, 1.2, .1), "#1f2937", x, .7, z + 1.5, { outline: false }); }
    ADD(g, box(2.4, 1.6, 2.4), "#f8fafc", 2, .8, 3); ADD(g, sph(.9, 10), "#f8fafc", 2, 2, 3); ADD(g, cyl(.08, .08, 6, 4), "#5a3a1a", 2, 5, 3);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; flags(g, [2, 7.6, 3], [2 + Math.cos(a) * 11, .3, 3 + Math.sin(a) * 11], 1.4, 12); }
    for (let i = 0; i < 4; i++) ADD(g, cyl(.25, .25, 1.4, 8), "#0ea5e9", 7.5 + i * .6, .7, 3);
    const peak = ADD(g, new THREE.ConeGeometry(16, 40, 5), "#94a3b8", 0, 18, -26); ADD(g, new THREE.ConeGeometry(8, 14, 5), "#f8fafc", 0, 32, -26, { outline: false });
  },
  tempostand(g) {
    ADD(g, box(14, .2, 8), "#4b5563", 0, .1, 0, { outline: false }); for (let i = -5; i <= 5; i += 2.5) ADD(g, box(1.4, .05, .3), "#f8fafc", i, .22, 0, { outline: false });
    for (const [x, c] of [[-3, "#16a34a"], [3, "#16a34a"]]) { const t = new THREE.Group(); t.position.set(x, 0, -1.5); g.add(t); ADD(t, box(2, 1.6, 3.2), c, 0, 1.4, .2); ADD(t, box(2.1, .3, 3.4), "#f8fafc", 0, 2.35, .2); ADD(t, box(1.3, 1.2, 1), c, 0, 1.2, -1.8); for (const [wx, wz] of [[0, -2.2], [-.95, 1.2], [.95, 1.2]]) ADD(t, cyl(.48, .48, .35, 12), "#111", wx, .48, wz, { rz: Math.PI / 2, outline: false }); }
    ADD(g, box(1.2, 2.6, .9), "#22c55e", 6, 1.3, -3); ADD(g, box(3, .3, 3), "#15803d", 6, 3.4, -3);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.2), new THREE.MeshBasicMaterial({ map: tex(256, 64, (x, w, h) => { x.fillStyle = "#16a34a"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.font = "bold 32px Georgia"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("SAFA TEMPO", w / 2, h / 2 + 2); }) }));
    ADD(g, cyl(.1, .1, 5, 6), "#57534e", -6, 2.5, 3); sign.position.set(-6, 5.2, 3.1); g.add(sign);
    for (let i = 0; i < 3; i++) { const p = person({ body: ["#f43f5e", "#0ea5e9", "#a16207"][i], skin: "#d9a374", legs: "#3a2a1a", scale: .8 }); p.position.set(-4 + i * 1.4, 0, 3.4); g.add(p); }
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
  const front = { monastery: 9, bhatti: 8, pagoda: 11, bell: 8, palace: 8, chariot: 9, tree: 10, glider: 7, terraces: 13, tea: 12, stupa: 11, ferry: 6, cliff: 7, pasture: 12, peak: 7, curd: 8, swing: 10, pottery: 10, loom: 9, jungle: 11, teahouse: 10, gompa: 11, fort: 13, basecamp: 11, tempostand: 8 }[p.build];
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
// ---- bridges wherever a path crosses the river (with prayer flags)
const BRIDGES = [];
PATHS.forEach(([[ax, az], [bx, bz]]) => { let prev = null; for (let i = 0; i <= 400; i++) { const t = i / 400, x = ax + (bx - ax) * t, z = az + (bz - az) * t, sg = Math.sign(x - riverX(z)); if (prev !== null && sg !== prev) { if (!BRIDGES.some(b => Math.hypot(b.x - x, b.z - z) < 14)) BRIDGES.push({ x, z, ang: Math.atan2(-(bz - az), bx - ax) }); break; } prev = sg; } });
const deck = a => .9 + 1.4 * Math.cos(Math.min(1, Math.abs(a) / 14) * Math.PI / 2);
BRIDGES.forEach(b => { const br = new THREE.Group(); br.position.set(b.x, 0, b.z); br.rotation.y = b.ang; scene.add(br);
  for (let i = -9; i <= 9; i++) ADD(br, box(1.5, .35, 4), i % 2 ? "#8a5a2a" : "#9a6a3a", i * 1.5, deck(i * 1.5) - .2, 0, { outline: false, rz: -Math.sign(i) * .05 });
  [-1, 1].forEach(s => { for (let i = -9; i <= 9; i += 3) ADD(br, cyl(.12, .12, 1.4, 6), "#5a3a1a", i * 1.5, deck(i * 1.5) + .5, s * 1.9, { outline: false });
    for (const e of [-1, 1]) ADD(br, cyl(.18, .22, 5, 6), "#5a3a1a", e * 14.5, 2.5, s * 2.2); flags(br, [-14.5, 4.8, s * 2.2], [14.5, 4.8, s * 2.2], 1.6, 16); }); });
// ---- Newari houses fill the ring around the old town
function newariHouse(x, y, z, ry, k) { const h = new THREE.Group(); h.position.set(x, y, z); h.rotation.y = ry; scene.add(h); const r = n => ((Math.sin(k * 12.9 + n * 7.7) * 43758.5) % 1 + 1) % 1;
  const w = 7 + r(1) * 3, ht = 7 + r(2) * 5, d = 6; const brick = ["#b4532a", "#a8492a", "#c0603a", "#9a4a2a"][k % 4];
  ADD(h, box(w, ht, d), brick, 0, ht / 2, 0); ADD(h, box(w + .3, .4, d + .3), "#5b2c12", 0, 3.2, 0, { outline: false });
  ADD(h, box(w * .7, 2.4, .25), ["#2563eb", "#16a34a", "#b91c1c", "#a16207"][k % 4], 0, 1.3, d / 2 + .05, { outline: false });
  for (let fy = 4.6; fy < ht - 1.2; fy += 2.8) for (let i = -1; i <= 1; i++) { if (fy > ht - 3 && i) continue; const ww = fy > ht - 3 ? w * .55 : 1.3; ADD(h, box(ww + .5, 1.9, .2), "#3b1d0b", i * w * .3, fy, d / 2 + .05, { outline: false }); ADD(h, box(ww, 1.3, .2), r(fy + i) < .35 ? "#fde68a" : "#1a0a04", i * w * .3, fy, d / 2 + .12, { outline: false, mat: r(fy + i) < .35 ? GLOW("#a35a10") : {} }); }
  ADD(h, roofG(w * 1.42, 2.2), "#3f1d0b", 0, ht + 1.1, 0, { s: [1, 1, .9] }); if (r(5) < .4) ADD(h, sph(.6, 8), ["#f97316", "#ec4899", "#22c55e"][k % 3], w / 2 - .5, .6, d / 2 + 1, { outline: false }); }
{ const pathAng = PLACES.filter(p => p.region !== "OLD TOWN").map(p => Math.atan2(p.z, p.x)); let k = 0;
  for (let deg = 0; deg < 360; deg += 9.5) { const a = deg * Math.PI / 180, r = 63 + (k % 3) * 2.2, x = Math.cos(a) * r, z = Math.sin(a) * r; k++;
    if (pathAng.some(pa => Math.abs(Math.atan2(Math.sin(a - pa), Math.cos(a - pa))) < .16)) continue; if (PLACES.some(p => Math.hypot(x - p.x, z - p.z) < (p.r || 8) + 10)) continue; if (Math.abs(x - riverX(z)) < 17) continue;
    newariHouse(x, heightAt(x, z), z, Math.atan2(-x, -z), k); } }
// ---- chortens and mani stones along the trails, grass tufts and flowers everywhere
{ const ch = [], tufts = [], flw = [[], [], []]; let side = 1;
  PATHS.forEach(([[ax, az], [bx, bz]]) => { const L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L; for (let d = 14; d < L - 16; d += 24) { side = -side; const x = ax + (bx - ax) * d / L + nx * 3.4 * side, z = az + (bz - az) * d / L + nz * 3.4 * side; if (Math.abs(x - riverX(z)) < 15) continue; if (PLACES.some(p => Math.hypot(x - p.x, z - p.z) < 16)) continue; ch.push([x, heightAt(x, z), z, .9]); } });
  const inst = (geo, mat, list, yOff, outline) => { const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach(([x, y, z, s], i) => { o.position.set(x, y + yOff * s, z); o.scale.setScalar(s); o.rotation.y = x * 3; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; };
  inst(box(1.8, 1.2, 1.8), M("#f8fafc"), ch, .6); inst(box(1.3, .6, 1.3), M("#e5e7eb"), ch, 1.5); inst(sph(.8, 10), M("#f8fafc"), ch, 2.3); inst(new THREE.ConeGeometry(.35, 1.6, 8), M("#e8b04a", GOLD), ch, 3.6);
  const rnd = (() => { let s = 9; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  for (let i = 0; i < 9000 && tufts.length < 2600; i++) { const x = rnd() * 400 - 200, z = rnd() * 400 - 200, h = heightAt(x, z); if (Math.hypot(x, z) < 58 || h < .1 || h > 34 || Math.abs(x - riverX(z)) < 13) continue; if (PATHS.some(p => segDist(x, z, p) < 2.6)) continue; if (rnd() < .82) tufts.push([x, h, z, .6 + rnd() * .7]); else flw[i % 3].push([x, h, z, .5 + rnd() * .5]); }
  inst(new THREE.ConeGeometry(.35, 1.4, 4), M("#4f9a3a"), tufts, .5); ["#f97316", "#f472b6", "#fde047"].forEach((c, i) => inst(sph(.32, 6), M(c), flw[i], .45)); }
// ---- the Himalayan skyline far beyond the valley
{ const mat = new THREE.MeshToonMaterial({ color: "#8ea4c4", gradientMap: toneTex, fog: false }), snow = new THREE.MeshToonMaterial({ color: "#f3f6fb", gradientMap: toneTex, fog: false });
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + .1, north = Math.max(0, -Math.sin(a)), r = 330 + (i * 53 % 70), hgt = 60 + north * 120 + (i * 37 % 50);
    const m = new THREE.Mesh(new THREE.ConeGeometry(55 + (i * 29 % 30), hgt, 5 + i % 3), mat); m.position.set(Math.cos(a) * r, hgt / 2 - 12, Math.sin(a) * r); m.rotation.y = i; scene.add(m);
    if (hgt > 85) { const c = new THREE.Mesh(new THREE.ConeGeometry((55 + (i * 29 % 30)) * .42, hgt * .42, 5 + i % 3), snow); c.position.set(m.position.x, hgt - 12 - hgt * .21 + .5, m.position.z); c.rotation.y = i; scene.add(c); } } }
// ---- trees, rocks and flowers
{
  const rnd = (() => { let s = 4; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const spots = { pine: [], round: [], bloom: [], rock: [] };
  for (let i = 0; i < 2600 && spots.pine.length + spots.round.length + spots.bloom.length < 900; i++) {
    const x = rnd() * 400 - 200, z = rnd() * 400 - 200, h = heightAt(x, z);
    if (Math.hypot(x, z) < 66 || h < .2 || Math.abs(x - riverX(z)) < 15 || h > 44) continue;
    if (PLACES.some(p => Math.hypot(x - p.x, z - p.z) < p.flat + 4)) continue;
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
// ---------------------------------------------------------------- things to do in the valley
const INTER = []; let boostT = 0, drumT = 0, kiteT = 0, bellSwing = 0, wheelBoost = 0, feedT = 0, scatterT = 0, bowlRings = [];
const JLIST = [["bell", "Ring the temple bell"], ["wheels", "Spin the prayer wheels"], ["dhara", "Drink from the stone water spout"], ["pigeons", "Feed the pigeons of the square"], ["lamps", "Light all nine butter lamps"], ["cow", "Greet the sacred cow"], ["drum", "Play the madal with the musician"], ["talk", "Chat with three villagers"], ["bowl", "Ring the singing bowl at the White Stupa"], ["kite", "Fly a kite on Wind Hill"], ["marigold", "Find all ten marigold garlands"], ["night", "See the valley at night"]];
let JR = {}; try { JR = JSON.parse(localStorage.getItem("valley-journal") || "{}"); } catch (e) {} JR.mg = JR.mg || []; JR.talked = JR.talked || [];
const saveJ = () => { try { localStorage.setItem("valley-journal", JSON.stringify(JR)); } catch (e) {} };
const blessCount = () => JLIST.filter(([k]) => JR[k] === true).length;
const floats = [];
function floatText(pos, text, color = "#fde68a") { const d = document.createElement("div"); d.className = "float"; d.textContent = text; d.style.color = color; document.getElementById("ui").appendChild(d); floats.push({ d, p: pos.clone(), t: 0 }); }
function bless(id) { if (JR[id] === true) return; JR[id] = true; saveJ(); const n = blessCount(); showToast(`BLESSING ${n}/12: ${JLIST.find(j => j[0] === id)[1]}`); [523, 659, 784, 1046].forEach((f, i) => sfx([f], .4, "triangle", .04, i * .09)); updateBless(); if (n === 12) addGarland(); }
let toastT = 0; function showToast(s) { const t = document.getElementById("toast"); t.textContent = s; t.classList.add("on"); toastT = 3.2; }
function updateBless() { document.getElementById("blessHud").textContent = `BLESSINGS ${blessCount()}/12`; document.querySelector("#journal .jl").innerHTML = JLIST.map(([k, n]) => `<div class="${JR[k] === true ? "done" : ""}">${JR[k] === true ? "✦" : "·"} ${n}${k === "marigold" ? ` (${JR.mg.length}/10)` : k === "talk" ? ` (${Math.min(3, JR.talked.length)}/3)` : ""}</div>`).join(""); }
function sfx(fs, d = 1, type = "sine", v = .05, delay = 0) { try { ac = ac || new AudioContext(); const t0 = ac.currentTime + delay; fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v / (i + 1), t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + d + .05); }); } catch (e) {} }
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// temple bell by the pagoda
const bellPiv = new THREE.Group();
{ const g = new THREE.Group(); g.position.set(11, 0, -30); g.rotation.y = .3; scene.add(g); for (const s of [-1, 1]) ADD(g, box(.5, 6, .5), "#7a4b22", s * 2, 3, 0); ADD(g, box(5, .6, .8), "#5b2c12", 0, 6.2, 0); ADD(g, roofG(6.4, 1.6), "#3a1a0a", 0, 7.3, 0, { s: [1, 1, .5] });
  bellPiv.position.set(0, 5.9, 0); g.add(bellPiv); const pts = [[.2, 0], [.6, -.1], [.8, -.7], [1.1, -1.8], [1.4, -2.3]].map(([r, y]) => new THREE.Vector2(r, y)); ADD(bellPiv, new THREE.LatheGeometry(pts, 16), "#d4a23a", 0, 0, 0, { mat: { emissive: "#4a2a00", side: THREE.DoubleSide } });
  INTER.push({ id: "bell", x: 11, z: -27, r: 4.5, label: "RING THE TEMPLE BELL", act() { bellSwing = 1; sfx([196, 196 * 2.76, 196 * 5.4], 4, "sine", .09); scatterT = 6; floatText(V(11, 8, -30), "DONGGG!"); bless("bell"); } }); }
// prayer wheel wall by the monastery
const maniWheels = [];
{ const g = new THREE.Group(); g.position.set(-29, 0, 10); scene.add(g); ADD(g, box(1.6, 2.2, 12), "#a8a29e", 0, 1.1, 0); ADD(g, box(2.2, .4, 12.6), "#7f1d1d", 0, 3.7, 0); ADD(g, box(.3, 1.6, 12), "#7f1d1d", .8, 3, 0, { outline: false });
  for (let i = 0; i < 8; i++) { const w = ADD(g, cyl(.45, .45, 1.2, 12), i % 2 ? "#dc2626" : "#e8b04a", 1.3, 2.9, -5.2 + i * 1.5, { mat: GOLD }); ADD(w, box(.92, .18, .92), "#facc15", 0, 0, 0, { outline: false }); maniWheels.push(w); }
  INTER.push({ id: "wheels", x: -26.5, z: 10, r: 5.5, label: "SPIN THE PRAYER WHEELS", act() { wheelBoost = 5; for (let i = 0; i < 8; i++) sfx([880 + i * 40], .6, "sine", .02, i * .12); floatText(V(-28, 6, 10), "OM MANI PADME HUM"); bless("wheels"); } }); }
// dhunge dhara, the old stone water spout
const spoutWater = [];
{ const g = new THREE.Group(); g.position.set(-16, 0, 14); g.rotation.y = 2.2; scene.add(g); ADD(g, cyl(3.4, 3.6, .7, 18), "#8a8078", 0, .35, 0); ADD(g, cyl(3, 3, .1, 18), "#3fa7d6", 0, .72, 0, { outline: false, mat: { emissive: "#0a3a5a", emissiveIntensity: .4 } });
  ADD(g, box(5, 3.4, .9), "#9c948a", 0, 1.7, -3.2); ADD(g, box(1, .6, 1.6), "#d4a23a", 0, 2.4, -2.3, { mat: GOLD }); ADD(g, new THREE.ConeGeometry(.35, .8, 6), "#d4a23a", 0, 2.4, -1.4, { rx: Math.PI / 2, mat: GOLD });
  const st = new THREE.Mesh(cyl(.16, .2, 1.7, 8), new THREE.MeshBasicMaterial({ color: "#9bdcf7", transparent: true, opacity: .75 })); st.position.set(0, 1.5, -1.1); g.add(st);
  INTER.push({ id: "dhara", x: -16, z: 14, r: 5, label: "DRINK FROM THE DHUNGE DHARA", act() { boostT = 20; sfx([660, 990], .5, "sine", .03); floatText(V(-16, 5, 14), "REFRESHED! YOU RUN FASTER", "#7dd3fc"); bless("dhara"); } }); }
// pigeons of the square
const pigeons = [];
for (let i = 0; i < 16; i++) { const pg = new THREE.Group(); ADD(pg, sph(.35, 8), "#9ca3af", 0, .4, 0, { s: [1, .8, 1.4], outline: false }); ADD(pg, sph(.2, 6), "#6b7280", 0, .7, .4, { outline: false }); const wl = ADD(pg, box(.6, .05, .35), "#d1d5db", -.3, .5, 0, { outline: false }), wr = ADD(pg, box(.6, .05, .35), "#d1d5db", .3, .5, 0, { outline: false });
  const home = V(8 + Math.cos(i) * (2 + i % 4), 0, 9 + Math.sin(i * 1.7) * (2 + i % 3)); pg.position.copy(home); pg.userData = { home, wl, wr, ph: i, fly: 0 }; scene.add(pg); pigeons.push(pg); }
INTER.push({ id: "pigeons", x: 8, z: 9, r: 6, label: "FEED THE PIGEONS", act() { feedT = 8; sfx([1200, 1500], .2, "square", .01); floatText(V(8, 4, 9), "GURR GURR!"); bless("pigeons"); } });
// butter lamps
const lampFlames = []; let lampsLit = 0;
{ const g = new THREE.Group(); g.position.set(-25, 0, 33); g.rotation.y = 2.6; scene.add(g); ADD(g, box(6, 1, 2.4), "#8a8078", 0, .5, 0); ADD(g, box(5, .8, 1.6), "#a39a90", 0, 1.4, -.3); ADD(g, box(3.8, 3, .6), "#7f1d1d", 0, 3.2, -1); ADD(g, roofG(5, 1.2), "#3a1a0a", 0, 5.2, -.8, { s: [1, 1, .4] });
  for (let i = 0; i < 9; i++) { const x = -2.4 + (i % 5) * 1.2 + (i >= 5 ? .6 : 0), y = i >= 5 ? 1.9 : 1.1, z = i >= 5 ? -.3 : .7; ADD(g, cyl(.28, .18, .25, 8), "#d4a23a", x, y, z, { mat: GOLD, outline: false }); const f = ADD(g, new THREE.ConeGeometry(.12, .45, 6), "#ffb02e", x, y + .35, z, { mat: GLOW("#ff8a00"), outline: false }); f.visible = false; lampFlames.push(f); }
  INTER.push({ id: "lamps", x: -25, z: 33, r: 4.5, get label() { return lampsLit >= 9 ? "THE LAMPS GLOW FOR YOU" : `LIGHT A BUTTER LAMP (${lampsLit}/9)`; }, act() { if (lampsLit >= 9) return; lampFlames[lampsLit++].visible = true; sfx([440 + lampsLit * 30], .3, "triangle", .03); if (lampsLit === 9) { floatText(V(-25, 6, 33), "NINE LAMPS, NINE WISHES"); bless("lamps"); } } }); }
// a sacred cow resting in the street
let cowTail;
{ const g = new THREE.Group(); g.position.set(27, 0, 29); g.rotation.y = -.8; scene.add(g); ADD(g, box(2.2, 1.3, 3.6), "#f5f5f4", 0, .75, 0); ADD(g, box(1.1, 1, 1.3), "#f5f5f4", 0, 1.5, 2.2); for (const s of [-1, 1]) ADD(g, new THREE.ConeGeometry(.12, .7, 5), "#d6d3d1", s * .4, 2.2, 2.2, { rz: -s * .6, outline: false }); ADD(g, box(.8, .7, .8), "#d6d3d1", 0, 1.7, .9, { outline: false });
  ADD(g, sph(.25, 6), "#f97316", 0, 1.2, 2.9, { outline: false }); cowTail = new THREE.Group(); cowTail.position.set(0, 1.2, -1.8); g.add(cowTail); ADD(cowTail, box(.12, 1.2, .12), "#d6d3d1", 0, -.6, 0, { outline: false });
  INTER.push({ id: "cow", x: 27, z: 29, r: 5, label: "GREET THE SACRED COW", act() { const t0 = ac ? ac.currentTime : 0; sfx([110, 100], 1.2, "sawtooth", .03); floatText(V(27, 4, 29), "MOOOO ♥", "#fda4af"); bless("cow"); } }); }
// madal drummer
const drummer = person({ body: "#b91c1c", skin: "#b9835a", legs: "#f5f0e1", sash: "#facc15", hat: h => ADD(h, cyl(.5, .56, .45, 10), "#16a34a", 0, .4, 0) });
drummer.position.set(14, 0, -18); drummer.rotation.y = Math.atan2(-14, 18); scene.add(drummer); ADD(drummer, cyl(.45, .45, 1.6, 12), "#7c2d12", 0, 1.9, .6, { rz: Math.PI / 2 });
INTER.push({ id: "drum", x: 14, z: -18, r: 4.5, label: "PLAY THE MADAL", act() { drumT = 5; let k = 0; const pat = [1, 0, 1, 1, 0, 1, 1, 0]; for (let i = 0; i < 16; i++) if (pat[i % 8]) sfx([i % 4 ? 180 : 110], .25, "sine", .12, i * .16); floatText(V(14, 5, -18), "DHIN TA DHIN!"); bless("drum"); } });
const VLINES = ["Namaste! The momos at Maya Didi's are the best in the valley.", "They say the Lakhey dances at the tree when the moon is full.", "Dashain is near. Every child in town wants a new kite!", "Have you rung the temple bell? It wakes the gods, they say.", "The river ferryman has crossed it ten thousand times.", "My grandfather carried salt over the high pass with his yaks.", "Light a butter lamp and make a wish. All nine, for luck!"];
// singing bowl at the stupa and a kite spot on Wind Hill
const spotNear = (id, back, sideOff) => { const p = PLACES.find(q => q.id === id), dir = V(p.door.x - p.x, 0, p.door.z - p.z).normalize(), side = V(dir.z, 0, -dir.x); return p.door.clone().addScaledVector(dir, back).addScaledVector(side, sideOff); };
{ const s = spotNear("wheel-walker", 1, -5); s.y = heightAt(s.x, s.z); const g = new THREE.Group(); g.position.copy(s); scene.add(g); ADD(g, cyl(.6, .8, 1.2, 10), "#7c2d12", 0, .6, 0); const pts = [[0, 0], [.7, .05], [1, .35], [1.1, .7]].map(([r, y]) => new THREE.Vector2(r, y)); ADD(g, new THREE.LatheGeometry(pts, 18), "#c08a2a", 0, 1.2, 0, { mat: { ...GOLD, side: THREE.DoubleSide } });
  INTER.push({ id: "bowl", x: s.x, z: s.z, r: 4, label: "RING THE SINGING BOWL", act() { sfx([432, 436], 6, "sine", .06); sfx([864, 1297], 4, "sine", .02); for (let i = 0; i < 3; i++) bowlRings.push({ t: -i * .5, x: s.x, y: s.y + 1.8, z: s.z }); floatText(V(s.x, s.y + 4, s.z), "MMMMMMM…", "#fde68a"); bless("bowl"); } }); }
const kite = new THREE.Group(); { const k = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), M("#ec4899", { side: THREE.DoubleSide })); k.rotation.z = Math.PI / 4; kite.add(k); const tail = new THREE.Mesh(new THREE.PlaneGeometry(.3, 2.4), M("#facc15", { side: THREE.DoubleSide })); tail.position.y = -2.4; kite.add(tail); kite.visible = false; scene.add(kite); }
const kiteLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 1, 0)]), new THREE.LineBasicMaterial({ color: "#f5f5f4" })); kiteLine.visible = false; scene.add(kiteLine);
{ const s = spotNear("thermal-rider", 2, 6); s.y = heightAt(s.x, s.z); const g = new THREE.Group(); g.position.copy(s); scene.add(g); ADD(g, cyl(.1, .1, 2.5, 6), "#7a5a2a", 0, 1.25, 0); const k = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), M("#22c55e", { side: THREE.DoubleSide })); k.position.y = 2.6; k.rotation.z = Math.PI / 4; g.add(k);
  INTER.push({ id: "kite", x: s.x, z: s.z, r: 4, label: "FLY A KITE", act() { kiteT = 30; kite.visible = kiteLine.visible = true; sfx([523, 659, 784], .5, "triangle", .03); floatText(V(s.x, s.y + 5, s.z), "CHANGA CHET!"); bless("kite"); } }); }
// marigold garlands hidden around the valley
const garlands = [];
PATHS.slice(0, 22).forEach(([[ax, az], [bx, bz]], i) => { if (garlands.length >= 10 || i % 2) return; const t = .45 + (i % 3) * .1, x = ax + (bx - ax) * t + 3, z = az + (bz - az) * t; if (Math.abs(x - riverX(z)) < 15) return; const m = ADD(scene, new THREE.TorusGeometry(.8, .28, 8, 16), "#f97316", x, heightAt(x, z) + 2, z, { mat: GLOW("#7a3000") }); m.userData.i = garlands.length; m.visible = !JR.mg.includes(m.userData.i); garlands.push(m); });
while (garlands.length < 10) { const i = garlands.length, a = i * 2.3, x = Math.cos(a) * (90 + i * 6), z = Math.sin(a) * (90 + i * 6); const m = ADD(scene, new THREE.TorusGeometry(.8, .28, 8, 16), "#f97316", x, heightAt(x, z) + 2, z, { mat: GLOW("#7a3000") }); m.userData.i = i; m.visible = !JR.mg.includes(i); garlands.push(m); }
function addGarland() { if (hero.userData.garland) return; hero.userData.garland = ADD(hero, new THREE.TorusGeometry(.62, .16, 8, 18), "#f97316", 0, 2.55, 0, { rx: Math.PI / 2, mat: GLOW("#7a3000"), outline: false }); }
// ---- night: stars, sky lanterns and fireflies
let nightK = 0, nightOn = false;
const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: 900 * 3 }, (_, i) => { const k = i % 3, n = Math.floor(i / 3), a = n * 2.39996, y = .08 + (n * 7919 % 1000) / 1000 * .9, r = Math.sqrt(1 - y * y); return 560 * (k === 0 ? Math.cos(a) * r : k === 1 ? y : Math.sin(a) * r); }), 3)), new THREE.PointsMaterial({ color: "#ffffff", size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
scene.add(stars);
const flies = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: 160 * 3 }, (_, i) => { const k = i % 3, n = Math.floor(i / 3), a = n * 1.7, r = 20 + (n * 37 % 140); return k === 0 ? Math.cos(a) * r : k === 1 ? 2 + (n % 5) : Math.sin(a) * r; }), 3)), new THREE.PointsMaterial({ color: "#d9f99d", size: 5, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false }));
scene.add(flies); const fliesBase = flies.geometry.attributes.position.array.slice();
const lanterns = []; for (let i = 0; i < 26; i++) { const l = new THREE.Mesh(box(.8, 1, .8), new THREE.MeshBasicMaterial({ color: "#ffb347", transparent: true, opacity: 0 })); l.userData = { a: i * 2.4, r: 10 + (i * 13 % 50), y: (i * 7) % 60, sp: 1.5 + (i % 4) * .5 }; scene.add(l); lanterns.push(l); }
const DAY = { top: new THREE.Color("#3f7fd6"), mid: new THREE.Color("#9fd0f5"), fog: new THREE.Color("#f6c99a") }, NIGHT = { top: new THREE.Color("#060a24"), mid: new THREE.Color("#1c2456"), fog: new THREE.Color("#262347") };
function setNight(on) { nightOn = on; document.getElementById("nightBtn").textContent = on ? "☀ DAY [N]" : "☾ NIGHT [N]"; blip(on ? 330 : 660, .1); }
function updateInter(dt) {
  if (boostT > 0) boostT -= dt; drumT = Math.max(0, drumT - dt); kiteT = Math.max(0, kiteT - dt); bellSwing = Math.max(0, bellSwing - dt * .25); wheelBoost = Math.max(0, wheelBoost - dt); feedT = Math.max(0, feedT - dt); scatterT = Math.max(0, scatterT - dt); toastT -= dt; if (toastT < 0) document.getElementById("toast").classList.remove("on");
  bellPiv.rotation.x = Math.sin(T * 3.4) * .35 * bellSwing; maniWheels.forEach(w => w.rotation.y += dt * (wheelBoost ? 9 : .6) + (Math.hypot(H.x + 27.7, H.z - 10) < 3 && H.speed > .2 ? dt * 6 : 0));
  if (cowTail) cowTail.rotation.z = Math.sin(T * 2) * .4;
  drummer.userData.A1.rotation.x = drumT ? -1.2 + Math.sin(T * 18) * .5 : -.8; drummer.userData.A2.rotation.x = drumT ? -1.2 + Math.cos(T * 18) * .5 : -.8; drummer.userData.head.rotation.z = drumT ? Math.sin(T * 9) * .15 : 0;
  // pigeons: scatter when you run through or the bell rings, gather when fed
  pigeons.forEach((pg, i) => { const u = pg.userData, dh = Math.hypot(pg.position.x - H.x, pg.position.z - H.z); if ((dh < 3.5 && H.speed > .6 && !feedT) || scatterT > 0) u.fly = Math.max(u.fly, 3);
    let tx = u.home.x, tz = u.home.z; if (feedT) { const a = i / 16 * Math.PI * 2; tx = H.x + Math.cos(a) * (1.8 + i % 3 * .6); tz = H.z + Math.sin(a) * (1.8 + i % 3 * .6); }
    if (u.fly > 0) { u.fly -= dt; const a = T * 1.2 + i; pg.position.set(8 + Math.cos(a) * (8 + i % 4), 7 + Math.sin(T * 2 + i) * 2, 9 + Math.sin(a) * (8 + i % 4)); pg.rotation.y = -a; u.wl.rotation.z = Math.sin(T * 24 + i) * .8; u.wr.rotation.z = -u.wl.rotation.z; }
    else { pg.position.x += (tx - pg.position.x) * Math.min(1, dt * 2); pg.position.z += (tz - pg.position.z) * Math.min(1, dt * 2); pg.position.y += (0 - pg.position.y) * Math.min(1, dt * 4); pg.rotation.x = Math.max(0, Math.sin(T * 6 + i)) * .5; u.wl.rotation.z = u.wr.rotation.z = 0; } });
  bowlRings.forEach(r => r.t += dt); bowlRings = bowlRings.filter(r => r.t < 2.5);
  if (kiteT) { kite.position.set(H.x + Math.sin(T * .7) * 6, hero.position.y + 18 + Math.sin(T * 1.3) * 2, H.z + Math.cos(T * .5) * 6); kite.lookAt(camera.position); kiteLine.geometry.setFromPoints([hero.position.clone().add(V(0, 2.5, 0)), kite.position]); } else kite.visible = kiteLine.visible = false;
  garlands.forEach(m => { if (!m.visible) return; m.rotation.y += dt * 2; m.position.y = heightAt(m.position.x, m.position.z) + 2 + Math.sin(T * 2 + m.userData.i) * .3; if (Math.hypot(m.position.x - H.x, m.position.z - H.z) < 2.6) { m.visible = false; JR.mg.push(m.userData.i); saveJ(); updateBless(); floatText(m.position.clone(), `MARIGOLD ${JR.mg.length}/10`, "#fdba74"); sfx([784, 988], .3, "triangle", .04); if (JR.mg.length >= 10) bless("marigold"); } });
  // night blend
  nightK += ((nightOn ? 1 : 0) - nightK) * Math.min(1, dt * 1.2); if (nightK > .95) bless("night");
  if (SKY.mat) { SKY.mat.uniforms.top.value.copy(DAY.top).lerp(NIGHT.top, nightK); SKY.mat.uniforms.mid.value.copy(DAY.mid).lerp(NIGHT.mid, nightK); SKY.mat.uniforms.bot.value.copy(DAY.fog).lerp(NIGHT.fog, nightK); scene.fog.color.copy(SKY.mat.uniforms.bot.value); SKY.sun.material.color.set(nightK > .5 ? "#e8ecff" : "#fff3c4"); }
  hemi.intensity = 1.1 - nightK * .6; hemi.color.set(nightK > .5 ? "#7f8cff" : "#cfe8ff"); sunL.intensity = 2.3 - nightK * 2; sunL.color.set(nightK > .5 ? "#9fb0ff" : "#fff0d0");
  stars.material.opacity = nightK; flies.material.opacity = nightK; const fp = flies.geometry.attributes.position.array; for (let i = 0; i < fp.length; i += 3) { fp[i] = fliesBase[i] + Math.sin(T * .8 + i) * 1.5; fp[i + 1] = fliesBase[i + 1] + Math.sin(T * 1.3 + i * .7) * .8; fp[i + 2] = fliesBase[i + 2] + Math.cos(T * .7 + i) * 1.5; } flies.geometry.attributes.position.needsUpdate = true;
  lanterns.forEach(l => { const u = l.userData; u.y += dt * u.sp; if (u.y > 70) u.y = 0; l.position.set(Math.cos(u.a + T * .02) * u.r, 6 + u.y, Math.sin(u.a + T * .02) * u.r); l.material.opacity = nightK * Math.min(1, (70 - u.y) / 20); });
  floats.forEach(f => { f.t += dt; const v = f.p.clone(); v.y += f.t * 1.5; v.project(camera); f.d.style.transform = `translate(-50%,-50%) translate(${(v.x * .5 + .5) * canvas.clientWidth}px,${(-v.y * .5 + .5) * canvas.clientHeight}px)`; f.d.style.opacity = Math.max(0, 1 - f.t / 2); if (f.t > 2) f.d.remove(); });
  for (let i = floats.length - 1; i >= 0; i--) if (floats[i].t > 2) floats.splice(i, 1);
}
let nearI = null, talkV = null, talkT = 0;
function findInter() { if (near) return null; let best = null, bd = 1e9; INTER.forEach(it => { const d = Math.hypot(H.x - it.x, H.z - it.z); if (d < it.r && d < bd) { bd = d; best = it; } });
  if (!best) { let vb = null, vd = 3.6; villagers.forEach((v, i) => { const d = Math.hypot(H.x - v.position.x, H.z - v.position.z); if (d < vd) { vd = d; vb = v; vb.userData.idx = i; } }); if (vb) best = { id: "talk", v: vb, label: "SAY NAMASTE", act() { talkV = vb; talkT = 5; const i = vb.userData.idx; if (!JR.talked.includes(i)) { JR.talked.push(i); saveJ(); updateBless(); } if (JR.talked.length >= 3) bless("talk"); sfx([520, 620], .15, "triangle", .03); } }; }
  return best; }
function useInter() { if (nearI) nearI.act(); }
const params = new URLSearchParams(location.search);
const fromP = PLACES.find(p => p.id === params.get("from")); if (fromP) history.replaceState(null, "", location.pathname);
const H = { x: 0, z: 26, yaw: Math.PI, vx: 0, vz: 0, walk: 0, speed: 0 };
let camYaw = -.55, camDist = 40, camPitch = .36, camPitchEff = .36;
if (fromP) { const d = fromP.door; const out = new THREE.Vector3(d.x - fromP.x, 0, d.z - fromP.z).normalize(); H.x = d.x + out.x * 2; H.z = d.z + out.z * 2; H.yaw = Math.atan2(out.x, out.z); camYaw = H.yaw; }

// ---------------------------------------------------------------- UI (retro)
const ui = document.getElementById("ui");
const labels = PLACES.map(p => { const d = document.createElement("div"); d.className = "label" + (p.big ? " big" : p.isNew ? " new" : ""); d.innerHTML = `<b style="color:${p.color}">${p.name}</b><i>${p.region}</i>`; d.onclick = () => travel(p); ui.appendChild(d); return d; });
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
mapEl.querySelector(".list").innerHTML = PLACES.map((p, i) => `<button data-i="${i}"><span style="color:${p.color}">■</span> ${p.name}<small>${p.region}${p.big ? " · ★ BIG GAME" : p.isNew ? " · NEW" : ""}</small></button>`).join("");
mapEl.querySelectorAll("[data-i]").forEach(b => b.onclick = () => travel(PLACES[+b.dataset.i]));
function openMap() { mapEl.classList.add("on"); } function closeMap() { mapEl.classList.remove("on"); }
document.getElementById("mapBtn").onclick = () => mapEl.classList.contains("on") ? closeMap() : openMap();
mapEl.querySelector(".close").onclick = closeMap;
dlg.querySelector("button").onclick = () => near && enter(near);

// ---------------------------------------------------------------- input
const keys = {}; let joy = null, drag = null;
addEventListener("keydown", e => { keys[e.key.toLowerCase()] = true; if (e.key.startsWith("Arrow") || e.key === " ") e.preventDefault();
  if ((e.key === "Enter" || e.key === " " || e.key === "e" || e.key === "E") && !e.repeat && !mapEl.classList.contains("on")) { if (near) enter(near); else useInter(); }
  if (e.key === "n" || e.key === "N") setNight(!nightOn); if (e.key === "j" || e.key === "J") document.getElementById("journal").classList.toggle("on");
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
document.getElementById("goBtn").onclick = () => near ? enter(near) : useInter();
document.getElementById("prompt").onclick = () => useInter();
document.getElementById("nightBtn").onclick = () => setNight(!nightOn);
document.getElementById("jBtn").onclick = () => document.getElementById("journal").classList.toggle("on");
document.querySelector("#journal .close").onclick = () => document.getElementById("journal").classList.remove("on");
updateBless(); if (blessCount() === 12) addGarland();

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
    const sp = (inWater ? 7 : 15) * mag * (boostT > 0 ? 1.45 : 1);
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
  let hy = gy; for (const b of BRIDGES) { const dx = H.x - b.x, dz = H.z - b.z, al = dx * Math.cos(b.ang) - dz * Math.sin(b.ang), pe = dx * Math.sin(b.ang) + dz * Math.cos(b.ang); if (Math.abs(pe) < 2.2 && Math.abs(al) < 14) hy = Math.max(hy, deck(al)); }
  hero.position.set(H.x, hero.position.y + (hy - hero.position.y) * Math.min(1, dt * 12), H.z); hero.rotation.y = H.yaw;
  walkPose(hero, H.walk, Math.min(1, H.speed * 1.4));
  hairTail.rotation.x = -.15 - H.speed * .5 + Math.sin(T * 2) * .05; hair2.rotation.x = -.1 - H.speed * .3 + Math.sin(T * 3 + 1) * .08;
  if (entering) { enterT += dt; hero.position.addScaledVector(new THREE.Vector3(entering.x - H.x, 0, entering.z - H.z).normalize(), dt * 4); }
  // keepers idle / dance
  PLACES.forEach(p => { const k = p.keeperObj, u = k.userData; if (u.dance) { k.position.y = heightAt(k.position.x, k.position.z) + Math.abs(Math.sin(T * 5)) * .6; walkPose(k, T * 6, 1); } else { u.head.rotation.y = Math.sin(T * .8 + u.phase) * .4; u.A2.rotation.x = Math.sin(T * 1.5 + u.phase) * .15; }
    if (near === p) { const dx = H.x - k.position.x, dz = H.z - k.position.z; k.rotation.y += (Math.atan2(dx, dz) - k.rotation.y) * .1; } });
  villagers.forEach(v => { const u = v.userData; if (talkV === v && talkT > 0) { v.rotation.y = Math.atan2(H.x - v.position.x, H.z - v.position.z); walkPose(v, 0, 0); return; } u.a += u.sp * dt * (drumT ? 0 : 1); const x = Math.cos(u.a) * u.r, z = Math.sin(u.a) * u.r; v.position.set(x, 0, z); v.rotation.y = Math.atan2(-Math.sin(u.a) * Math.sign(u.sp), Math.cos(u.a) * Math.sign(u.sp)); walkPose(v, T * 7 + u.a, .8); if (drumT) { v.position.y = Math.abs(Math.sin(T * 8 + u.a * 3)) * .9; v.rotation.y += T * 3; } });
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
  updateInter(dt); talkT = Math.max(0, talkT - dt); nearI = entering ? null : findInter(); const pr = document.getElementById("prompt");
  if (talkV && talkT > 0 && !near) { pr.innerHTML = `<b>VILLAGER</b>${VLINES[talkV.userData.idx % VLINES.length]}`; pr.classList.add("on", "talk"); }
  else if (nearI) { pr.innerHTML = `<b>[E]</b>${nearI.label}`; pr.classList.add("on"); pr.classList.remove("talk"); } else pr.classList.remove("on", "talk");
  // labels
  const W = canvas.clientWidth, Hh = canvas.clientHeight;
  PLACES.forEach((p, i) => { const l = labels[i]; v3.set(p.x, (p.region === "OLD TOWN" ? 0 : p.pad) + ({ pagoda: 12, chariot: 11, tree: 11, cliff: 12, stupa: 11, terraces: 8, tea: 6, pasture: 6, glider: 6, ferry: 5, peak: 9, curd: 10, swing: 16, pottery: 7, loom: 9, jungle: 12, teahouse: 12, gompa: 15, fort: 12, basecamp: 9, tempostand: 6 }[p.build] || 10), p.z).project(camera);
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
