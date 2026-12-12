// Mini Arcade: a painted medieval Nepali town square at dusk. Walk to a place, meet its keeper, step in to play.
(() => {
const W = 1280, H = 720, BASE = 470;
const cv = document.getElementById("world"), ctx = cv.getContext("2d");
const DPR = Math.min(2, window.devicePixelRatio || 1);
cv.width = W * DPR; cv.height = H * DPR;
const SERIF = "Cinzel, 'Trajan Pro', Georgia, serif";
const TAU = Math.PI * 2;

// ---------- tiny drawing helpers ----------
const layer = (w = W, h = H) => { const c = document.createElement("canvas"); c.width = w * DPR; c.height = h * DPR; const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0); return [c, x]; };
let g = ctx; // current target
const fill = c => { g.fillStyle = c; g.fill(); };
const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const poly = (pts, c) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); fill(c); };
const circ = (x, y, r, c) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); fill(c); };
const ell = (x, y, rx, ry, c, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); fill(c); };
const line = (x1, y1, x2, y2, c, w = 1) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
const lin = (x1, y1, x2, y2, stops) => { const gr = g.createLinearGradient(x1, y1, x2, y2); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const rad = (x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const glow = (x, y, r, c, a = 1) => { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = a; g.fillStyle = rad(x, y, 0, r, [[0, c], [1, "rgba(0,0,0,0)"]]); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const brick = (() => { const [c, x] = layer(24, 12); x.fillStyle = "#8f3b1f"; x.fillRect(0, 0, 24, 12); x.fillStyle = "#a54a26"; x.fillRect(0, 0, 11, 5); x.fillRect(12, 0, 11, 5); x.fillRect(-6, 6, 11, 5); x.fillRect(6, 6, 11, 5); x.fillRect(18, 6, 11, 5); x.fillStyle = "rgba(255,190,140,.12)"; x.fillRect(0, 0, 11, 1); x.fillRect(12, 0, 11, 1); return c; })();
const brickPat = () => { const p = g.createPattern(brick, "repeat"); p.setTransform && p.setTransform(new DOMMatrix().scale(1 / DPR)); return p; };

// ---------- places ----------
const PLACES = [
  { id: "sand-mandala", name: "Sand Mandala", cx: 104, w: 176, color: "#f59e0b", keeper: "Lama Tenzin", line: "Pour the sacred sand before the wheel turns. Breathe, young one.", blurb: "Pour coloured sand onto a spinning mandala" },
  { id: "momo-steam", name: "Momo Steam", cx: 282, w: 150, color: "#fbbf24", keeper: "Maya Didi", line: "The whole town is hungry! Help me steam the momos just right.", blurb: "Steam momos to perfection for hungry customers" },
  { id: "changa-chet", name: "Changa Chet", cx: 456, w: 150, color: "#f472b6", keeper: "Bikash", line: "Dashain kites, dai! Cut their strings before they cut yours!", blurb: "Kite fight over the rooftops" },
  { id: "bell-guardian", name: "Bell Guardian", cx: 632, w: 150, color: "#eab308", keeper: "Baje Hari", line: "Spirits come at dusk. Swing the great bell and drive them away.", blurb: "Swing the great bell to banish spirits" },
  { id: "royal-mint", name: "Royal Mint", cx: 812, w: 176, color: "#e5e7eb", keeper: "Guard Bhim", line: "Strike the king's silver coins. Let the fakes pass, or off with your topi!", blurb: "Stamp silver coins, spot the fakes" },
  { id: "ratha-rush", name: "Ratha Rush", cx: 992, w: 150, color: "#38bdf8", keeper: "Kancha Dai", line: "Help me pull the god's chariot! Keep the tower straight!", blurb: "Balance a towering festival chariot" },
  { id: "lantern-tree", name: "Lantern Tree", cx: 1170, w: 190, color: "#c084fc", keeper: "Lakhey", line: "Light my tree with your fireflies... if you can dodge me. Hehehe!", blurb: "Lead fireflies to light the lanterns" },
];
PLACES.forEach(p => { p.door = p.cx; p.npcX = p.cx + ({ "changa-chet": -46, "lantern-tree": -58, "ratha-rush": -62 }[p.id] || 48); });
const SIGN_Y = { "sand-mandala": 200, "momo-steam": 214, "changa-chet": 250, "bell-guardian": 196, "royal-mint": 226, "ratha-rush": 372, "lantern-tree": 392 };

function best(p) {
  const b = localStorage.getItem("arcade-best-" + p.id);
  return b ? "Best " + b : "No score yet";
}

// ---------- static background: sky, mountains, valley ----------
const [bgC, bgX] = layer();
(function paintBackground() {
  g = bgX;
  g.fillStyle = lin(0, 0, 0, BASE, [[0, "#140a30"], [.35, "#3d1c5c"], [.62, "#a23e5a"], [.82, "#f07a3e"], [1, "#ffc46b"]]); g.fillRect(0, 0, W, BASE);
  // sun
  g.fillStyle = rad(250, 360, 0, 420, [[0, "rgba(255,226,150,.9)"], [.1, "rgba(255,190,100,.55)"], [.4, "rgba(255,120,60,.18)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, W, BASE);
  circ(250, 360, 38, "#fff1c4");
  // high stars
  seed = 3; for (let i = 0; i < 160; i++) { const y = rnd() * 200; g.globalAlpha = (1 - y / 200) * (.3 + rnd() * .7); circ(rnd() * W, y, rnd() * 1.2 + .3, "#fff"); } g.globalAlpha = 1;
  // mountains, three layers
  const ridge = (base, amp, rough, c, snow, s) => {
    seed = s; const pts = [[0, H]]; let y = base;
    for (let x = 0; x <= W; x += 8) { y += (rnd() - .5) * rough; y = Math.max(base - amp, Math.min(base + amp * .2, y)); pts.push([x, y]); }
    pts.push([W, H]); poly(pts, c);
    if (snow) { g.save(); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip();
      g.fillStyle = lin(0, base - amp, 0, base - amp * .35, [[0, snow], [1, "rgba(255,255,255,0)"]]); g.fillRect(0, 0, W, base);
      g.fillStyle = lin(0, 0, W, 0, [[0, "rgba(255,170,120,.35)"], [.4, "rgba(255,170,120,0)"]]); g.fillRect(0, 0, W, H); g.restore(); }
  };
  ridge(250, 120, 26, "#8d6fae", "rgba(255,232,245,.95)", 21);
  g.fillStyle = lin(0, 200, 0, 380, [[0, "rgba(255,170,110,0)"], [1, "rgba(255,170,110,.35)"]]); g.fillRect(0, 200, W, 180);
  ridge(320, 60, 14, "#5b3f7c", null, 5);
  ridge(370, 30, 9, "#3d2756", null, 9);
  // valley haze
  g.fillStyle = lin(0, 330, 0, BASE, [[0, "rgba(255,150,90,0)"], [1, "rgba(255,150,90,.28)"]]); g.fillRect(0, 330, W, BASE - 330);
  // distant city with temples
  seed = 41;
  for (let x = -20; x < W; x += 34 + rnd() * 20) {
    const h = 30 + rnd() * 40, w = 26 + rnd() * 18, y = BASE - 60;
    rect(x, y - h, w, h + 60, "#2c1840");
    poly([[x - 6, y - h], [x + w / 2, y - h - 12 - rnd() * 6], [x + w + 6, y - h]], "#22102f");
    for (let k = 0; k < 3; k++) if (rnd() < .45) { rect(x + 5 + k * 7, y - h + 10 + rnd() * 20, 3, 5, "#ffb867"); }
    if (rnd() < .12) { const tx = x + w / 2; for (let k = 0; k < 3; k++) poly([[tx - 22 + k * 5, y - h - 14 - k * 16], [tx, y - h - 30 - k * 16], [tx + 22 - k * 5, y - h - 14 - k * 16]], "#1d0d29"); rect(tx - 1, y - h - 66, 2, 16, "#e8b04a"); }
  }
  g.fillStyle = lin(0, BASE - 90, 0, BASE, [[0, "rgba(60,20,60,0)"], [1, "rgba(60,20,60,.55)"]]); g.fillRect(0, BASE - 90, W, 90);
  g = ctx;
})();

// ---------- static plaza with stone paving and shadows ----------
const [plC, plX] = layer();
(function paintPlaza() {
  g = plX;
  g.fillStyle = lin(0, BASE, 0, H, [[0, "#7a3c26"], [1, "#4a2016"]]); g.fillRect(0, BASE, W, H - BASE);
  seed = 99;
  for (let y = BASE; y < H;) {
    const h = 9 + (y - BASE) * 0.07, sw = h * 2.8, off = rnd() * sw;
    for (let x = -off; x < W; x += sw) {
      const v = rnd() * 26 - 13;
      g.fillStyle = `rgb(${158 + v},${84 + v * .6},${58 + v * .4})`; g.fillRect(x + 1, y + 1, sw - 2, h - 2);
      g.fillStyle = "rgba(255,210,160,.14)"; g.fillRect(x + 1, y + 1, sw - 2, 1.5);
      g.fillStyle = "rgba(40,10,0,.25)"; g.fillRect(x + 1, y + h - 2.5, sw - 2, 1.5);
    }
    y += h;
  }
  // stone curb along the building line
  rect(0, BASE - 4, W, 10, "#8a8078"); rect(0, BASE - 4, W, 2, "#c4b8ab"); rect(0, BASE + 6, W, 3, "rgba(0,0,0,.3)");
  // soft shadows cast toward the viewer (sun low behind-left)
  PLACES.forEach(p => { g.fillStyle = "rgba(30,8,20,.25)"; g.beginPath(); g.moveTo(p.cx - p.w / 2 + 6, BASE + 6); g.lineTo(p.cx + p.w / 2 - 6, BASE + 6); g.lineTo(p.cx + p.w / 2 + 50, BASE + 70); g.lineTo(p.cx - p.w / 2 + 50, BASE + 70); g.closePath(); g.fill(); });
  g.fillStyle = lin(0, BASE, 0, BASE + 70, [[0, "rgba(0,0,0,0)"], [1, "rgba(122,60,38,.35)"]]); g.fillRect(0, BASE, W, 70);
  // warm light falling across the square
  g.fillStyle = rad(250, BASE - 40, 0, 900, [[0, "rgba(255,190,110,.22)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, BASE, W, H - BASE);
  g = ctx;
})();

// ---------- architecture helpers ----------
function roof(cx, y, w, depth, opts = {}) {
  // a Newari pagoda roof tier: dark tiles, upturned corners, gold trim, little bells
  const lift = opts.lift ?? 8, c = opts.c || "#2a1209";
  g.beginPath(); g.moveTo(cx - w / 2 - 4, y - lift); g.quadraticCurveTo(cx - w / 2 + 10, y + 2, cx - w / 2 + 22, y + 2); g.lineTo(cx + w / 2 - 22, y + 2);
  g.quadraticCurveTo(cx + w / 2 - 10, y + 2, cx + w / 2 + 4, y - lift); g.lineTo(cx + w * .2, y - depth); g.lineTo(cx - w * .2, y - depth); g.closePath();
  g.fillStyle = lin(0, y - depth, 0, y, [[0, "#140804"], [.7, c], [1, "#4a2412"]]); g.fill();
  g.save(); g.clip(); for (let x = cx - w / 2; x < cx + w / 2; x += 5) line(x, y + 2, cx + (x - cx) * .4, y - depth, "rgba(255,170,90,.08)", 1); g.restore();
  g.strokeStyle = "#d4a017"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - w / 2 - 4, y - lift); g.quadraticCurveTo(cx - w / 2 + 10, y + 2, cx - w / 2 + 22, y + 2); g.lineTo(cx + w / 2 - 22, y + 2); g.quadraticCurveTo(cx + w / 2 - 10, y + 2, cx + w / 2 + 4, y - lift); g.stroke();
  if (opts.bells !== false) for (let x = cx - w / 2 + 18; x <= cx + w / 2 - 18; x += 14) { line(x, y + 2, x, y + 7, "#8a6a2a", 1); circ(x, y + 9, 2.2, "#e8b04a"); }
  // carved struts below
  if (opts.struts) for (let x = cx - w / 2 + 26; x <= cx + w / 2 - 26; x += 16) line(x, y + 3, cx + (x - cx) * .8, y + 16, "#5b2c12", 3);
}
function lattice(x, y, w, h, lit) {
  rect(x - 4, y - 4, w + 8, h + 8, "#2b1206"); rect(x - 2, y - 2, w + 4, h + 4, "#6b3416");
  rect(x, y, w, h, lit ? "#ffb85c" : "#3a1a0a");
  g.strokeStyle = "#3a1608"; g.lineWidth = 1.6; g.beginPath();
  for (let i = -h; i < w; i += 6) { g.moveTo(x + i, y); g.lineTo(x + i + h, y + h); g.moveTo(x + i + h, y); g.lineTo(x + i, y + h); }
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = "#4a1e0a"; g.lineWidth = 1.6; for (let i = -h; i < w; i += 6) { g.beginPath(); g.moveTo(x + i, y); g.lineTo(x + i + h, y + h); g.moveTo(x + i + h, y); g.lineTo(x + i, y + h); g.stroke(); } g.restore();
  rect(x - 6, y - 8, w + 12, 4, "#7a3a14");
}
function flags(x1, y1, x2, y2, t, sag = 30) {
  const C = ["#2563eb", "#f8fafc", "#dc2626", "#16a34a", "#facc15"];
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
  line(x1, y1, x1, y1, "#000"); g.strokeStyle = "rgba(255,240,220,.5)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(mx, my, x2, y2); g.stroke();
  const n = Math.max(6, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 13));
  for (let i = 1; i < n; i++) { const s = i / n, x = (1 - s) ** 2 * x1 + 2 * (1 - s) * s * mx + s * s * x2, y = (1 - s) ** 2 * y1 + 2 * (1 - s) * s * my + s * s * y2;
    const wv = Math.sin(t * 3 + i * .9) * 2.5; poly([[x - 4, y], [x + 4, y], [x + 4 + wv, y + 11], [x - 4 + wv, y + 11]], C[i % 5]); }
}

// ---------- 1. Monastery (gompa) ----------
function monastery(p, t) {
  const cx = p.cx, top = BASE - 150;
  // stone steps
  rect(cx - 82, BASE - 14, 164, 14, "#9b928a"); rect(cx - 74, BASE - 24, 148, 10, "#b3aaa1");
  // whitewashed tapering walls
  g.beginPath(); g.moveTo(cx - 76, BASE - 24); g.lineTo(cx + 76, BASE - 24); g.lineTo(cx + 64, top); g.lineTo(cx - 64, top); g.closePath();
  g.fillStyle = lin(cx - 76, 0, cx + 76, 0, [[0, "#fff6e6"], [.6, "#efe3cf"], [1, "#c9b9a2"]]); g.fill();
  // maroon penbe band with gold mirrors
  rect(cx - 66, top, 132, 22, "#6d1414"); rect(cx - 66, top + 20, 132, 3, "#3d0a0a");
  for (let x = cx - 52; x <= cx + 52; x += 26) { circ(x, top + 11, 5, "#e8b04a"); circ(x - 1.5, top + 9.5, 1.8, "#fff4c8"); }
  // golden roof
  roof(cx, top, 172, 34, { c: "#8a5a12", lift: 12, bells: true });
  // dharma wheel and deer on top
  const wy = top - 50; circ(cx, wy, 13, "#e8b04a"); circ(cx, wy, 9, "#7a4b0a"); circ(cx, wy, 3, "#ffe08a");
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + t * .2; line(cx, wy, cx + Math.cos(a) * 9, wy + Math.sin(a) * 9, "#ffd76a", 1.5); }
  [-1, 1].forEach(s => { ell(cx + s * 22, wy + 8, 8, 5, "#e8b04a"); circ(cx + s * 16, wy + 1, 3.5, "#e8b04a"); line(cx + s * 18, wy - 2, cx + s * 20, wy - 8, "#e8b04a", 1.5); });
  // windows with painted lintels
  [[cx - 46, top + 42], [cx + 28, top + 42], [cx - 46, top + 86], [cx + 28, top + 86]].forEach(([x, y]) => {
    poly([[x - 3, y + 26], [x + 21, y + 26], [x + 18, y - 2], [x, y - 2]], "#151010");
    rect(x + 3, y + 4, 12, 18, "#ffcf7a"); rect(x + 8, y + 4, 2, 18, "#151010"); rect(x - 4, y - 7, 26, 5, "#1d4ed8"); rect(x - 4, y - 4, 26, 2, "#dc2626"); rect(x - 4, y - 9, 26, 2, "#16a34a");
  });
  // door
  rect(cx - 18, BASE - 76, 36, 52, "#7a1010"); rect(cx - 22, BASE - 82, 44, 7, "#1d4ed8"); rect(cx - 22, BASE - 78, 44, 3, "#e8b04a");
  rect(cx - 1, BASE - 76, 2, 52, "#3d0a0a"); circ(cx - 6, BASE - 50, 2.5, "#e8b04a"); circ(cx + 6, BASE - 50, 2.5, "#e8b04a");
  // row of spinning prayer wheels
  for (let k = 0; k < 3; k++) { const x = cx - 74 + k * 10;
    rect(x, BASE - 44, 8, 20, "#b7791f"); const s = (t * 30 + k * 7) % 20; rect(x, BASE - 44 + s, 8, 2, "#ffe08a"); rect(x, BASE - 46, 8, 2, "#7a4b0a"); }
  for (let k = 0; k < 3; k++) { const x = cx + 46 + k * 10; rect(x, BASE - 44, 8, 20, "#b7791f"); const s = (t * 30 + k * 5) % 20; rect(x, BASE - 44 + s, 8, 2, "#ffe08a"); rect(x, BASE - 46, 8, 2, "#7a4b0a"); }
  flags(cx, top - 62, cx - 104, BASE - 120, t, 20); flags(cx, top - 62, cx + 96, top + 30, t, 16);
}

// ---------- 2. Momo bhatti: Newari brick house ----------
function bhatti(p, t) {
  const cx = p.cx, x = cx - 72, w = 144, top = BASE - 178;
  g.fillStyle = brickPat(); g.fillRect(x, top, w, 178);
  g.fillStyle = lin(x, 0, x + w, 0, [[0, "rgba(255,180,120,.12)"], [1, "rgba(0,0,0,.28)"]]); g.fillRect(x, top, w, 178);
  rect(x, top + 58, w, 6, "#4a1f0c"); rect(x, top + 118, w, 6, "#4a1f0c");
  // peacock window (center) and side lattices
  lattice(cx - 22, top + 14, 44, 34, true); circ(cx, top + 31, 8, "#1f6f8b"); ell(cx, top + 26, 4, 6, "#0f766e"); circ(cx, top + 22, 2, "#e8b04a");
  lattice(x + 12, top + 72, 26, 34, true); lattice(x + w - 38, top + 72, 26, 34, false); lattice(x + 12, top + 18, 22, 26, false); lattice(x + w - 34, top + 18, 22, 26, true);
  roof(cx, top + 2, w + 34, 34, { struts: true });
  // chimney smoke
  rect(x + w - 30, top - 34, 12, 22, "#5b524a");
  // open door with warm kitchen light
  rect(cx - 20, BASE - 56, 40, 56, "#2a1206"); g.fillStyle = rad(cx, BASE - 20, 4, 46, [[0, "#ffd18a"], [1, "#a14a14"]]); g.fillRect(cx - 16, BASE - 52, 32, 52);
  circ(cx + 4, BASE - 18, 7, "#9ca3af"); rect(cx - 3, BASE - 30, 14, 10, "#b0b5bd"); rect(cx - 4, BASE - 32, 16, 3, "#6b7280");
  rect(cx - 24, BASE - 62, 48, 6, "#5b2c12");
  // hanging sign "momo"
  rect(x + 6, BASE - 92, 40, 22, "#fef3c7"); rect(x + 6, BASE - 92, 40, 3, "#b91c1c"); g.fillStyle = "#991b1b"; g.font = `700 11px ${SERIF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MOMO", x + 26, BASE - 79);
  // clay pots & chilli string
  [[x + 112, BASE - 10, 10], [x + 128, BASE - 8, 8]].forEach(([px, py, r]) => { ell(px, py, r, r * .9, "#9a4a1f"); rect(px - r * .5, py - r - 2, r, 4, "#7a3a14"); });
  for (let k = 0; k < 7; k++) ell(x + 54 + Math.sin(t * 1.5) * 1, BASE - 110 + k * 6, 2, 3.4, "#dc2626");
}

// ---------- 3. Nyatapola, five-tier temple ----------
function nyatapola(p, t) {
  const cx = p.cx;
  for (let k = 0; k < 5; k++) { const w = 148 - k * 18, y = BASE - 10 - k * 12;
    rect(cx - w / 2, y, w, 12, k % 2 ? "#a89f96" : "#c6bdb2"); rect(cx - w / 2, y, w, 2, "#e4dbd0"); rect(cx - w / 2 + w * .8, y, w * .2, 12, "rgba(0,0,0,.12)");
    // guardian pairs
    [-1, 1].forEach(s => { const gx = cx + s * (w / 2 - 14); ell(gx, y - 6, 5, 6, k < 2 ? "#5a524b" : "#6a625a"); circ(gx, y - 13, 3.5, "#5a524b"); circ(gx + s, y - 14, .9, "#dc2626"); }); }
  rect(cx - 10, BASE - 70, 20, 60, "#8a817a"); for (let k = 0; k < 15; k++) rect(cx - 10, BASE - 14 - k * 4, 20, 1.5, "#6d655e");
  const body = BASE - 70;
  rect(cx - 30, body - 46, 60, 46, "#6d1a12"); rect(cx - 8, body - 34, 16, 34, "#2a1006"); rect(cx - 30, body - 46, 60, 3, "#e8b04a");
  rect(cx - 20, body - 46 - 220, 40, 220, "#5a1510");
  for (let k = 0; k < 5; k++) { const y = body - 46 - k * 46, w = 120 - k * 18; roof(cx, y, w, 30, { struts: true }); if (k < 4) { rect(cx - w * .28, y - 46 + 14, w * .56, 18, "#7a1d14"); for (let i = 0; i < 4; i++) rect(cx - w * .24 + i * w * .14, y - 46 + 18, w * .06, 10, "#2a1006"); } }
  const tip = body - 46 - 4 * 46 - 30; rect(cx - 2, tip - 30, 4, 30, "#e8b04a"); circ(cx, tip - 6, 6, "#e8b04a"); circ(cx, tip - 18, 4.5, "#e8b04a"); circ(cx, tip - 30, 3, "#ffe08a");
  glow(cx, tip - 20, 30, "rgba(255,200,90,.5)", .6 + Math.sin(t * 2) * .2);
}

// ---------- 4. Giant bell pavilion ----------
let bellA = 0, bellV = 0, bellWaves = [], nextRing = 4;
function bellHouse(p, t) {
  const cx = p.cx, top = BASE - 196;
  rect(cx - 72, BASE - 20, 144, 20, "#a39a90"); rect(cx - 72, BASE - 20, 144, 3, "#d6cec4"); rect(cx - 62, BASE - 30, 124, 10, "#b8afa5");
  [-1, 1].forEach(s => { const x = cx + s * 54; g.fillStyle = lin(x - 7, 0, x + 7, 0, [[0, "#8a6a4a"], [.5, "#6a4a2a"], [1, "#3e2612"]]); g.fillRect(x - 7, top + 20, 14, BASE - 30 - top - 20);
    rect(x - 10, BASE - 40, 20, 10, "#57534e"); rect(x - 10, top + 20, 20, 8, "#e8b04a"); });
  rect(cx - 66, top + 14, 132, 12, "#6a2c12"); rect(cx - 66, top + 24, 132, 3, "#e8b04a");
  roof(cx, top + 14, 170, 40, { struts: false }); circ(cx, top - 32, 5, "#e8b04a"); rect(cx - 1.5, top - 44, 3, 12, "#e8b04a");
  // the bell itself swings from the beam
  g.save(); g.translate(cx, top + 26); g.rotate(bellA);
  line(0, 0, 0, 14, "#3f3f46", 4);
  g.beginPath(); g.moveTo(-20, 16); g.bezierCurveTo(-24, 40, -30, 70, -42, 92); g.lineTo(42, 92); g.bezierCurveTo(30, 70, 24, 40, 20, 16); g.closePath();
  g.fillStyle = lin(-42, 0, 42, 0, [[0, "#6b4512"], [.25, "#d9a640"], [.45, "#fbe3a0"], [.7, "#b7791f"], [1, "#4f310c"]]); g.fill();
  ell(0, 16, 20, 5, "#8a5a14"); rect(-44, 88, 88, 7, "#6b4512");
  line(-28, 60, 28, 60, "rgba(80,40,0,.5)", 2); line(-24, 44, 24, 44, "rgba(80,40,0,.4)", 1.5);
  for (let k = -2; k <= 2; k++) circ(k * 10, 52, 2, "#ffe7a3");
  circ(0, 100, 5, "#4a2c0a");
  g.restore();
}

// ---------- 5. Royal palace gate ----------
function palace(p, t) {
  const cx = p.cx, x = cx - 86, w = 172, top = BASE - 164;
  g.fillStyle = brickPat(); g.fillRect(x, top, w, 164);
  g.fillStyle = lin(x, 0, x + w, 0, [[0, "rgba(255,180,120,.1)"], [1, "rgba(0,0,0,.3)"]]); g.fillRect(x, top, w, 164);
  for (let i = 0; i < 5; i++) lattice(x + 12 + i * 32, top + 18, 20, 28, i % 2 === 0);
  rect(x, top + 60, w, 6, "#4a1f0c");
  roof(cx, top + 2, w + 30, 36, { struts: true });
  // golden gate with torana and Garuda
  const gy = BASE - 98;
  g.beginPath(); g.moveTo(cx - 48, gy + 18); g.quadraticCurveTo(cx - 46, gy - 30, cx, gy - 44); g.quadraticCurveTo(cx + 46, gy - 30, cx + 48, gy + 18); g.closePath();
  g.fillStyle = lin(cx - 48, 0, cx + 48, 0, [[0, "#8a5a12"], [.35, "#f6d061"], [.5, "#fff2b0"], [.65, "#e8b04a"], [1, "#7a4b0a"]]); g.fill();
  circ(cx, gy - 12, 12, "#8a5a12"); circ(cx, gy - 12, 9, "#f6d061"); poly([[cx - 22, gy - 18], [cx, gy - 6], [cx + 22, gy - 18], [cx, gy - 28]], "#c08a1f");
  rect(cx - 34, gy + 14, 68, 84, "#c08a1f");
  g.fillStyle = lin(cx - 30, 0, cx + 30, 0, [[0, "#7a4b0a"], [.4, "#e8b04a"], [.55, "#ffe9a0"], [1, "#8a5a12"]]); g.fillRect(cx - 30, gy + 18, 60, 80);
  rect(cx - 1, gy + 18, 2, 80, "#5a3608");
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) circ(cx - 22 + c * 14 + (c > 1 ? 2 : -2), gy + 30 + r * 18, 2, "#fff2b0");
  const sh = (t * 80) % 260; if (sh < 70) { g.save(); g.beginPath(); g.rect(cx - 30, gy - 44, 60, 142); g.clip(); g.globalAlpha = .45; poly([[cx - 40 + sh, gy - 44], [cx - 28 + sh, gy - 44], [cx - 58 + sh, gy + 98], [cx - 70 + sh, gy + 98]], "#fff"); g.restore(); }
  // stone lions
  [-1, 1].forEach(s => { const lx = cx + s * 64; rect(lx - 13, BASE - 16, 26, 16, "#8a8078"); rect(lx - 13, BASE - 16, 26, 3, "#b3aaa1");
    ell(lx, BASE - 26, 11, 10, "#b9a58a"); circ(lx + s * 4, BASE - 40, 9, "#c9b493"); circ(lx + s * 4, BASE - 40, 9.5, "rgba(0,0,0,0)"); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; circ(lx + s * 4 + Math.cos(a) * 9, BASE - 40 + Math.sin(a) * 9, 3, "#a8946f"); }
    circ(lx + s * 4, BASE - 40, 6, "#d6c3a0"); circ(lx + s * 6, BASE - 42, 1.2, "#222"); rect(lx + s * 3 - 3, BASE - 36, 6, 2, "#b91c1c"); });
  // torches
  [x + 6, x + w - 6].forEach(tx => { rect(tx - 2, BASE - 120, 4, 22, "#3a1a0a"); const f = Math.sin(t * 14 + tx) * 2; poly([[tx - 5, BASE - 120], [tx + 5, BASE - 120], [tx + f, BASE - 136]], "#ff8c1a"); poly([[tx - 2.5, BASE - 120], [tx + 2.5, BASE - 120], [tx + f * .5, BASE - 129]], "#ffe08a"); });
}

// ---------- 6. Festival chariot ----------
function ratha(p, t) {
  const cx = p.cx, sway = Math.sin(t * 1.1) * .025;
  line(cx - 70, BASE - 32, cx - 120, BASE + 8, "#a16207", 3); line(cx - 66, BASE - 26, cx - 130, BASE + 22, "#a16207", 3);
  rect(cx - 70, BASE - 48, 140, 18, "#6b3a14"); rect(cx - 74, BASE - 52, 148, 6, "#a16207"); for (let k = 0; k < 9; k++) circ(cx - 64 + k * 16, BASE - 39, 3, "#e8b04a");
  g.save(); g.translate(cx, BASE - 52); g.rotate(sway);
  rect(-38, -50, 76, 50, "#9a3412"); rect(-30, -44, 60, 40, "#5b0f0f"); rect(-12, -40, 24, 36, "#ffd36b"); circ(0, -26, 8, "#dc2626"); circ(0, -26, 3, "#fff2b0");
  [-34, 30].forEach(x => rect(x, -50, 4, 50, "#e8b04a"));
  roof(0, -50, 110, 26, { bells: true });
  // tall spire of evergreen branches
  for (let k = 0; k < 20; k++) { const y = -80 - k * 11, w = 66 - k * 2.9;
    g.beginPath(); g.ellipse(0, y, w / 2, 8, 0, 0, TAU); g.fillStyle = k % 2 ? "#14532d" : "#166534"; g.fill(); ell(-w / 6, y - 2, w / 5, 3, "rgba(120,220,120,.25)");
    if (k % 4 === 2) { for (let i = -2; i <= 2; i++) circ(i * w / 6, y + 6, 2, ["#dc2626", "#facc15", "#f8fafc"][Math.abs(i) % 3]); } }
  rect(-2, -320, 4, 40, "#e8b04a"); circ(0, -300, 6, "#e8b04a"); circ(0, -318, 4, "#ffe08a");
  const fl = Math.sin(t * 4) * 4; poly([[2, -318], [34, -312 + fl], [2, -304]], "#dc2626"); poly([[2, -308], [26, -304 + fl * .8], [2, -300]], "#facc15");
  g.restore();
  // wheels with painted eyes (Bhairab's eyes)
  [cx - 46, cx + 46].forEach(wx => { const wy = BASE - 26;
    circ(wx, wy, 26, "#2a1708"); circ(wx, wy, 22, "#6b3a14"); circ(wx, wy, 22, "rgba(0,0,0,0)");
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; line(wx, wy, wx + Math.cos(a) * 21, wy + Math.sin(a) * 21, "#3e2210", 3); }
    circ(wx, wy, 9, "#e9e2d0"); ell(wx - 4, wy, 3.5, 2.6, "#fff"); ell(wx + 4, wy, 3.5, 2.6, "#fff"); circ(wx - 4, wy, 1.6, "#111"); circ(wx + 4, wy, 1.6, "#111"); line(wx - 7, wy - 4, wx + 7, wy - 4, "#111", 1.4); });
}

// ---------- 7. Mythical tree ----------
seed = 77;
const LEAVES = Array.from({ length: 120 }, () => { const a = rnd() * TAU, r = Math.sqrt(rnd()); return [Math.cos(a) * r * 108, -250 + Math.sin(a) * r * 82 * (a > Math.PI ? 1 : .8), 12 + rnd() * 16, rnd()]; });
const LANTERNS = [[-84, -206], [-40, -176], [10, -196], [60, -182], [96, -214], [-64, -250], [40, -246]];
function tree(p, t) {
  const cx = p.cx;
  glow(cx, BASE - 250, 190, "rgba(170,110,255,.45)", .55 + Math.sin(t) * .1);
  // stone chautari platform
  rect(cx - 90, BASE - 20, 180, 20, "#8d847b"); rect(cx - 90, BASE - 20, 180, 3, "#c4b8ab"); rect(cx - 80, BASE - 32, 160, 12, "#a39a90");
  // twisting trunk and roots
  g.fillStyle = lin(cx - 40, 0, cx + 40, 0, [[0, "#2a1a0e"], [.4, "#5a3a22"], [1, "#1e120a"]]);
  g.beginPath(); g.moveTo(cx - 52, BASE - 30); g.bezierCurveTo(cx - 20, BASE - 60, cx - 40, BASE - 110, cx - 18, BASE - 160); g.bezierCurveTo(cx - 60, BASE - 200, cx - 90, BASE - 210, cx - 100, BASE - 240);
  g.lineTo(cx - 86, BASE - 246); g.bezierCurveTo(cx - 60, BASE - 220, cx - 20, BASE - 200, cx, BASE - 190); g.bezierCurveTo(cx + 20, BASE - 220, cx + 60, BASE - 236, cx + 90, BASE - 250); g.lineTo(cx + 96, BASE - 240);
  g.bezierCurveTo(cx + 60, BASE - 210, cx + 30, BASE - 190, cx + 20, BASE - 150); g.bezierCurveTo(cx + 34, BASE - 100, cx + 20, BASE - 60, cx + 56, BASE - 30); g.closePath(); g.fill();
  line(cx - 6, BASE - 40, cx - 2, BASE - 150, "rgba(255,220,180,.1)", 3);
  for (let k = 0; k < 6; k++) { const rx = cx - 70 + k * 28; line(rx, BASE - 200 + (k % 2) * 10, rx + Math.sin(t * .8 + k) * 2, BASE - 120 + (k % 3) * 20, "rgba(60,36,20,.85)", 2); }
  // canopy
  LEAVES.forEach(([x, y, r, s]) => { circ(cx + x, BASE + y, r, s < .33 ? "#0f3d2a" : s < .66 ? "#14532d" : "#1b6b3a"); });
  LEAVES.forEach(([x, y, r, s]) => { if (s > .55) circ(cx + x - r * .3, BASE + y - r * .35, r * .45, `rgba(${120 + s * 60},${200},${170 + s * 60},.22)`); });
  // shimmering magic leaves
  for (let k = 0; k < 14; k++) { const a = t * .5 + k * 1.9, x = cx + Math.cos(a) * (40 + k * 5), y = BASE - 250 + Math.sin(a * 1.3) * (30 + k * 2); circ(x, y, 1.6, k % 2 ? "#e9d5ff" : "#99f6e4"); }
  // lanterns
  LANTERNS.forEach(([lx, ly], k) => { const x = cx + lx + Math.sin(t * 1.2 + k) * 1.5, y = BASE + ly; line(x, y - 14, x, y, "#3a2a1a", 1);
    g.beginPath(); g.ellipse(x, y + 8, 6, 9, 0, 0, TAU); fill(k % 2 ? "#f97316" : "#c084fc"); rect(x - 4, y - 1, 8, 2, "#5a3a10"); rect(x - 4, y + 16, 8, 2, "#5a3a10"); });
  // little shrine with red tika
  rect(cx - 10, BASE - 58, 20, 26, "#7d746c"); circ(cx, BASE - 58, 10, "#7d746c"); circ(cx, BASE - 52, 4, "#dc2626"); for (let k = 0; k < 5; k++) circ(cx - 12 + k * 6, BASE - 33, 2.2, ["#facc15", "#f97316"][k % 2]);
}
const DRAW = { "sand-mandala": monastery, "momo-steam": bhatti, "changa-chet": nyatapola, "bell-guardian": bellHouse, "royal-mint": palace, "ratha-rush": ratha, "lantern-tree": tree };

// ---------- people ----------
function shadow(x, y, s) { ell(x, y, 18 * s, 5 * s, "rgba(20,5,10,.35)"); }
let hairLag = 0;
function drawHero(x, y, s, face, walk, moving, alpha = 1) {
  g.save(); g.globalAlpha = alpha; shadow(x, y, s); g.translate(x, y); g.scale(s, s);
  const sw = moving ? Math.sin(walk) : 0, bob = moving ? -Math.abs(Math.cos(walk)) * 2 : Math.sin(T * 2) * .6;
  const leg = (hx, a, c) => { const fx = hx + Math.sin(a) * 26, fy = -30 + Math.cos(a) * 30; line(hx, -30, fx, fy, c, 7); ell(fx + (face === "l" ? -3 : face === "r" ? 3 : 0), fy - 1, 6, 3, "#050507"); };
  const skin = "#e0aa80", black = "#121218", hi = "#2c2c3c";
  if (face === "l") g.scale(-1, 1);
  const side = face === "l" || face === "r";
  g.translate(0, bob);
  if (side) {
    // far leg, far arm
    leg(0, -sw * .55, "#0a0a0e");
    line(-1, -50, -1 - Math.sin(-sw * .6) * 20, -50 + Math.cos(-sw * .6) * 20, "#0d0d12", 6); circ(-1 - Math.sin(-sw * .6) * 21, -50 + Math.cos(-sw * .6) * 21, 3.4, skin);
    // flowing hair behind
    const lag = hairLag;
    g.beginPath(); g.moveTo(4, -73); g.bezierCurveTo(-10, -76, -14, -62, -12 - lag * .4, -48); g.bezierCurveTo(-12 - lag, -36, -16 - lag * 1.4, -28, -10 - lag * 1.6 + Math.sin(T * 5) * 1.5, -22);
    g.bezierCurveTo(-6, -30, -4, -44, -2, -56); g.closePath(); fill("#08080b");
    line(-8, -66, -10 - lag, -34, "rgba(120,120,160,.25)", 1);
    // body: black kurta
    g.beginPath(); g.moveTo(-9, -55); g.lineTo(9, -55); g.lineTo(11, -24); g.lineTo(-11, -24); g.closePath(); g.fillStyle = lin(-10, 0, 10, 0, [[0, black], [.7, hi], [1, black]]); g.fill();
    rect(-11, -32, 22, 3, "#24242f");
    leg(0, sw * .55, "#16161c");
    // head
    rect(-1, -60, 5, 6, skin); circ(2, -66, 8, skin); circ(7.5, -66, 1.2, "#1a0e08"); line(6, -61, 8, -61, "#9a5a40", 1);
    g.beginPath(); g.moveTo(-6, -64); g.bezierCurveTo(-6, -78, 10, -80, 10, -68); g.quadraticCurveTo(4, -73, -2, -70); g.lineTo(-4, -58); g.closePath(); fill("#0a0a0e");
    line(-2, -74, 6, -75, "rgba(150,150,200,.3)", 1);
    // near arm
    const a = sw * .6; line(1, -50, 1 + Math.sin(a) * 20, -50 + Math.cos(a) * 20, "#1a1a22", 6); circ(1 + Math.sin(a) * 21, -50 + Math.cos(a) * 21, 3.4, skin);
  } else {
    const back = face === "u";
    if (!back) { g.beginPath(); g.moveTo(-10, -70); g.bezierCurveTo(-16, -50, -14, -38, -12, -30); g.lineTo(12, -30); g.bezierCurveTo(14, -38, 16, -50, 10, -70); g.closePath(); fill("#08080b"); }
    leg(-5, 0, "#0a0a0e"); leg(5, 0, "#16161c");
    if (moving) { const k = Math.sin(walk) * 3; ell(-5, -1 + Math.min(0, k), 6, 3, "#050507"); ell(5, -1 + Math.min(0, -k), 6, 3, "#050507"); }
    g.beginPath(); g.moveTo(-11, -55); g.lineTo(11, -55); g.lineTo(13, -24); g.lineTo(-13, -24); g.closePath(); g.fillStyle = lin(-12, 0, 12, 0, [[0, black], [.5, hi], [1, black]]); g.fill();
    [-1, 1].forEach(sd => { const a = sd * (moving ? Math.sin(walk) * .25 : .05); line(sd * 12, -52, sd * 14 + Math.sin(a) * 4, -32, "#15151c", 6); circ(sd * 14.5, -31, 3.4, skin); });
    rect(-3, -60, 6, 6, skin); circ(0, -67, 8.5, skin);
    if (back) { g.beginPath(); g.moveTo(-9, -70); g.bezierCurveTo(-10, -82, 10, -82, 9, -70); g.bezierCurveTo(13, -55, 12 + hairLag * .3, -36, 8, -28); g.lineTo(-8, -28); g.bezierCurveTo(-12 - hairLag * .3, -36, -13, -55, -9, -70); g.closePath(); fill("#0a0a0e"); line(-3, -74, -4, -34, "rgba(150,150,200,.22)", 1); }
    else { circ(-3, -67, 1.3, "#1a0e08"); circ(3, -67, 1.3, "#1a0e08"); line(-2, -62, 2, -62, "#9a5a40", 1);
      g.beginPath(); g.moveTo(-9.5, -64); g.bezierCurveTo(-11, -80, 11, -80, 9.5, -64); g.quadraticCurveTo(6, -72, 0, -71); g.quadraticCurveTo(-6, -72, -9.5, -64); fill("#0a0a0e"); }
  }
  g.restore();
}
function robeFigure(x, y, s, o) {
  // generic keeper: o = {robe, robe2, skin, sash, hat(head x,y), props(), tall}
  g.save(); shadow(x, y, s); g.translate(x, y); g.scale(s, s);
  const b = Math.sin(T * 2 + x) * .8, h = o.tall || 62;
  if (o.back) o.back();
  g.beginPath(); g.moveTo(-10, -h + 12); g.lineTo(10, -h + 12); g.lineTo(15, 0); g.lineTo(-15, 0); g.closePath(); g.fillStyle = lin(-15, 0, 15, 0, [[0, o.robe], [.6, o.robe2 || o.robe], [1, o.robe]]); g.fill();
  if (o.sash) poly([[-10, -h + 14], [-6, -h + 12], [12, -h * .45], [8, -h * .42]], o.sash);
  rect(-3, -h + 6 + b, 6, 7, o.skin); circ(0, -h + 2 + b, 8, o.skin);
  circ(-3, -h + 2 + b, 1.1, "#1a0e08"); circ(3, -h + 2 + b, 1.1, "#1a0e08"); line(-2, -h + 7 + b, 2, -h + 7 + b, "#8a4a30", 1);
  if (o.hat) o.hat(0, -h + 2 + b);
  if (o.props) o.props(b);
  g.restore();
}
const KEEPERS = {
  "sand-mandala": (x, y, s) => robeFigure(x, y, s, { robe: "#7f1d1d", robe2: "#a12a2a", skin: "#d9a374", sash: "#f59e0b",
    hat: (hx, hy) => { g.beginPath(); g.arc(hx, hy - 1, 8.4, Math.PI, 0); fill("rgba(40,20,10,.35)"); },
    props: b => { for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI + .2 + T * .5; circ(Math.cos(a) * 7 + 10, -34 + Math.sin(a) * 5, 1.6, "#6b3a14"); } } }),
  "momo-steam": (x, y, s) => robeFigure(x, y, s, { robe: "#b91c1c", robe2: "#dc2626", skin: "#e2b089", sash: "#fde68a", tall: 58,
    hat: (hx, hy) => { g.beginPath(); g.arc(hx, hy - 1, 8.6, Math.PI * .9, Math.PI * 2.1); fill("#111"); ell(hx - 7, hy + 4, 3, 5, "#111"); circ(hx, hy - 6, 1.5, "#dc2626"); },
    props: b => { ell(16, -30, 13, 4, "#cbd5e1"); for (let k = 0; k < 4; k++) ell(8 + k * 5.5, -34, 3, 2.6, "#fdf4e3");
      for (let k = 0; k < 3; k++) { const s2 = (T * 18 + k * 10) % 30; g.globalAlpha = .5 * (1 - s2 / 30); circ(10 + k * 6 + Math.sin(T * 3 + k) * 2, -38 - s2, 3 + s2 / 8, "#fff"); g.globalAlpha = 1; } } }),
  "changa-chet": (x, y, s) => robeFigure(x, y, s, { robe: "#1d4ed8", robe2: "#3b82f6", skin: "#e0aa80", tall: 50,
    hat: (hx, hy) => { g.beginPath(); g.arc(hx, hy - 2, 8.5, Math.PI, 0); fill("#111"); },
    props: b => { const kx = 70 + Math.sin(T * 1.3) * 16, ky = -250 + Math.cos(T * 1.7) * 12;
      g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = .8; g.beginPath(); g.moveTo(10, -30); g.quadraticCurveTo(50, -60, kx, ky + 10); g.stroke();
      rect(6, -34, 10, 8, "#c08a43");
      poly([[kx, ky - 16], [kx + 14, ky], [kx, ky + 16], [kx - 14, ky]], "#ec4899"); poly([[kx, ky - 16], [kx + 14, ky], [kx, ky]], "#fde047"); line(kx, ky - 16, kx, ky + 16, "#831843", 1);
      for (let i = 0; i < 4; i++) ell(kx + Math.sin(T * 3 + i) * 3, ky + 20 + i * 7, 2.5, 1.5, "#22d3ee"); } }),
  "bell-guardian": (x, y, s) => robeFigure(x, y, s, { robe: "#f5f0e1", robe2: "#fffaf0", skin: "#c99668", sash: "#b91c1c", tall: 60,
    hat: (hx, hy) => { g.beginPath(); g.arc(hx, hy - 2, 8.5, Math.PI, 0); fill("#e5e5e5"); rect(hx - 1.2, hy - 6, 2.4, 4, "#dc2626"); ell(hx, hy + 9, 5, 4, "#e5e5e5"); },
    props: b => { const a = Math.sin(T * 2.4) * .3; g.save(); g.translate(14, -34); g.rotate(a); line(0, 0, 0, -26, "#6b3e1f", 3); ell(0, -28, 6, 4, "#8b5a2b"); g.restore(); } }),
  "royal-mint": (x, y, s) => robeFigure(x, y, s, { robe: "#14532d", robe2: "#166534", skin: "#d9a374", sash: "#e8b04a", tall: 66,
    hat: (hx, hy) => { ell(hx, hy - 7, 10, 6, "#f5f0e1"); circ(hx, hy - 10, 2.5, "#e8b04a"); poly([[hx - 1, hy - 12], [hx + 1, hy - 12], [hx + 4, hy - 22], [hx + 2, hy - 22]], "#f8fafc"); line(hx - 6, hy + 6, hx + 6, hy + 6, "#111", 1.6); },
    props: b => { line(16, 0, 16, -96, "#7a5230", 2.5); poly([[16, -108], [20, -96], [12, -96]], "#cbd5e1"); rect(12, -96, 8, 3, "#e8b04a"); } }),
  "ratha-rush": (x, y, s) => robeFigure(x, y, s, { robe: "#7c2d12", robe2: "#9a3412", skin: "#c58a5a", sash: "#fde047", tall: 62,
    hat: (hx, hy) => { rect(hx - 9, hy - 6, 18, 4, "#dc2626"); poly([[hx + 8, hy - 6], [hx + 15, hy - 2 + Math.sin(T * 5) * 2], [hx + 8, hy - 2]], "#dc2626"); },
    props: b => { g.strokeStyle = "#a16207"; g.lineWidth = 3; g.beginPath(); g.moveTo(-8, -36); g.quadraticCurveTo(30, -10 + Math.sin(T * 3) * 2, 60, -30); g.stroke(); } }),
  "lantern-tree": (x, y, s) => { // Lakhey: dancing red-masked demon with a wild mane
    g.save(); shadow(x, y, s); g.translate(x, y); g.scale(s, s);
    const d = Math.sin(T * 5) * 4, hop = -Math.abs(Math.sin(T * 5)) * 4; g.translate(0, hop);
    line(-6, -28, -10 - d, 0, "#1a1a1a", 7); line(6, -28, 10 - d, 0, "#1a1a1a", 7);
    g.beginPath(); g.moveTo(-12, -56); g.lineTo(12, -56); g.lineTo(16, -24); g.lineTo(-16, -24); g.closePath(); fill("#1f1f22");
    rect(-16, -30, 32, 4, "#b91c1c"); for (let k = -14; k <= 14; k += 7) poly([[k - 3, -26], [k + 3, -26], [k, -18]], "#facc15");
    line(-12, -52, -26 + d, -40 - d, "#1f1f22", 6); line(12, -52, 26 + d, -40 + d, "#1f1f22", 6); circ(-27 + d, -40 - d, 3.5, "#b91c1c"); circ(27 + d, -40 + d, 3.5, "#b91c1c");
    for (let k = 0; k < 16; k++) { const a = Math.PI + k / 15 * Math.PI, r = 22 + Math.sin(T * 8 + k) * 3; line(0, -72, Math.cos(a) * r, -72 + Math.sin(a) * r * 1.2, "#3b2416", 5); }
    for (let k = 0; k < 6; k++) line(-12 + k * 5, -60, -14 + k * 5.6 + Math.sin(T * 6 + k) * 3, -44, "#3b2416", 4);
    g.beginPath(); g.ellipse(0, -68, 13, 15, 0, 0, TAU); fill("#dc2626");
    ell(-5, -72, 4, 3.2, "#fff"); ell(5, -72, 4, 3.2, "#fff"); circ(-5, -72, 1.8, "#111"); circ(5, -72, 1.8, "#111");
    line(-10, -78, -2, -75, "#111", 2); line(10, -78, 2, -75, "#111", 2);
    rect(-7, -62, 14, 5, "#fff"); poly([[-7, -62], [-5, -62], [-6, -55]], "#fff"); poly([[7, -62], [5, -62], [6, -55]], "#fff");
    poly([[-9, -82], [-5, -92], [-3, -80]], "#facc15"); poly([[9, -82], [5, -92], [3, -80]], "#facc15");
    g.restore(); },
};

// ---------- ambient life ----------
seed = 5;
const PIGEONS = Array.from({ length: 9 }, () => ({ x: 120 + rnd() * 1040, y: BASE + 70 + rnd() * 170, vx: 0, vy: 0, fly: 0, p: rnd() * 6, f: rnd() < .5 ? 1 : -1 }));
const LANTERN_SKY = Array.from({ length: 7 }, (_, i) => ({ x: rnd() * W, y: 200 + rnd() * 260, s: .6 + rnd() * .6, p: rnd() * 6 }));
const PETALS = Array.from({ length: 26 }, () => ({ x: rnd() * W, y: rnd() * H, p: rnd() * 6, c: rnd() < .5 ? "#fb923c" : "#fde047" }));
const FLIES = Array.from({ length: 22 }, () => ({ x: 1060 + rnd() * 220, y: 180 + rnd() * 260, p: rnd() * 6 }));
const SMOKE = [];
const CLOUDS = Array.from({ length: 5 }, (_, i) => ({ x: i * 300 + rnd() * 100, y: 70 + rnd() * 110, s: .7 + rnd() * .6 }));
const LIGHTS = [[104, BASE - 100, 70], [282, BASE - 40, 80], [456, BASE - 70, 60], [812, BASE - 60, 90], [812 - 80, BASE - 128, 40], [812 + 80, BASE - 128, 40], [992, BASE - 76, 60], [1170, BASE - 200, 130], [282, BASE - 140, 40], [210, BASE + 170, 70], [740, BASE + 170, 70]];

function cloud(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  [[0, 0, 60, 16], [40, -8, 40, 14], [-40, -4, 44, 12], [10, -16, 30, 12]].forEach(([cx, cy, rx, ry]) => { ell(cx, cy, rx, ry, "rgba(120,60,110,.55)"); ell(cx - 4, cy + 4, rx * .9, ry * .6, "rgba(255,150,100,.35)"); });
  g.restore();
}
function skyLantern(l, t) {
  const x = l.x + Math.sin(t * .6 + l.p) * 10, y = l.y;
  glow(x, y, 26 * l.s, "rgba(255,170,80,.8)", .7);
  g.beginPath(); g.moveTo(x - 6 * l.s, y - 8 * l.s); g.lineTo(x + 6 * l.s, y - 8 * l.s); g.lineTo(x + 4 * l.s, y + 6 * l.s); g.lineTo(x - 4 * l.s, y + 6 * l.s); g.closePath(); fill("#ffb45c");
  circ(x, y + 4 * l.s, 2 * l.s, "#fff4c8");
}
// stone hiti (water spout) and a small chaitya as props on the square
function hiti(x, y, t) {
  ell(x, y - 8, 64, 16, "#6d655e"); ell(x, y - 10, 58, 13, "#8d847b"); ell(x, y - 10, 46, 9, "#1e3a5f"); ell(x - 10, y - 12, 20, 3, "rgba(150,200,255,.35)");
  rect(x - 8, y - 46, 16, 30, "#7d746c"); poly([[x - 6, y - 32], [x + 6, y - 32], [x + 4, y - 24], [x - 4, y - 24]], "#e8b04a");
  for (let k = 0; k < 4; k++) { const s = (t * 60 + k * 9) % 20; circ(x, y - 24 + s, 1.6, "rgba(180,220,255,.8)"); }
  const r = (t * 20) % 30; g.strokeStyle = `rgba(200,230,255,${.5 - r / 60})`; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y - 10, r, r * .25, 0, 0, TAU); g.stroke();
}
function chaitya(x, y) {
  rect(x - 30, y - 10, 60, 10, "#b3aaa1"); rect(x - 24, y - 18, 48, 8, "#c9c0b6");
  g.beginPath(); g.arc(x, y - 18, 22, Math.PI, 0); g.fillStyle = lin(x - 22, 0, x + 22, 0, [[0, "#fffaf0"], [1, "#cfc6ba"]]); g.fill();
  rect(x - 9, y - 52, 18, 12, "#e8b04a");
  ell(x - 4, y - 47, 3, 1.6, "#fff"); ell(x + 4, y - 47, 3, 1.6, "#fff"); circ(x - 4, y - 47, 1, "#1d4ed8"); circ(x + 4, y - 47, 1, "#1d4ed8"); line(x, y - 45, x, y - 42, "#111", 1);
  for (let k = 0; k < 6; k++) rect(x - 7 + k, y - 56 - k * 4, 14 - k * 2, 3, "#e8b04a");
  poly([[x - 6, y - 80], [x + 6, y - 80], [x, y - 90]], "#e8b04a");
}
function lampPost(x, y, t) {
  rect(x - 4, y - 70, 8, 70, "#6d655e"); rect(x - 10, y - 76, 20, 6, "#8d847b"); rect(x - 14, y - 6, 28, 6, "#8d847b");
  for (let k = -1; k <= 1; k++) { const f = Math.sin(t * 12 + k + x) * 1.5; poly([[x + k * 7 - 3, y - 78], [x + k * 7 + 3, y - 78], [x + k * 7 + f, y - 88]], "#ffb02e"); circ(x + k * 7, y - 80, 1.5, "#fff2b0"); }
}
const DOG = { x: 360, y: BASE + 190 };
function dog(t) { const { x, y } = DOG; ell(x, y, 22, 6, "rgba(20,5,10,.3)"); ell(x, y - 8, 20, 9, "#b07a4a"); circ(x + 16, y - 12, 7, "#b07a4a"); poly([[x + 14, y - 18], [x + 18, y - 24], [x + 20, y - 17]], "#8a5a30"); line(x + 18, y - 12, x + 21, y - 12, "#3a2010", 1); ell(x - 18, y - 4, 7, 3, "#9a6a3a", Math.sin(t * 2) * .2);
  const z = (t * 12) % 30; g.globalAlpha = 1 - z / 30; g.fillStyle = "#fff"; g.font = `600 ${10 + z / 4}px ${SERIF}`; g.fillText("z", x + 24 + z / 3, y - 26 - z); g.globalAlpha = 1; }

// ---------- state ----------
const params = new URLSearchParams(location.search);
const from = PLACES.find(p => p.id === params.get("from"));
if (from) history.replaceState(null, "", location.pathname);
const hero = { x: from ? from.door : 640, y: from ? BASE + 40 : 610, face: "d", walk: 0, moving: false, target: null, then: null, vx: 0 };
let T = 0, entering = null, enterT = 0, fadeIn = 1, keys = {}, talk = null, started = !!from, hover = null;
const DOOR_Y = BASE + 36, MIN_Y = BASE + 30, MAX_Y = H - 50;
const scaleAt = y => 1.05 + (y - BASE) / (H - BASE) * 0.5;
const nearPlace = () => PLACES.find(p => Math.abs(hero.x - p.door) < 34 && hero.y < BASE + 74);

function enter(p) {
  if (entering) return;
  if (Math.abs(hero.x - p.door) > 3 || hero.y > DOOR_Y + 4) { hero.target = [p.door, DOOR_Y]; hero.then = p; return; }
  entering = p; enterT = 0; hero.target = null; hero.face = "u";
  chime([523, 659, 784]);
}
let actx = null;
function tone(f, d, type = "sine", v = .05, when = 0) { try { actx = actx || new AudioContext(); const o = actx.createOscillator(), gn = actx.createGain(), t0 = actx.currentTime + when; o.type = type; o.frequency.value = f; gn.gain.setValueAtTime(0, t0); gn.gain.linearRampToValueAtTime(v, t0 + .01); gn.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(gn).connect(actx.destination); o.start(t0); o.stop(t0 + d); } catch (e) {} }
const chime = fs => fs.forEach((f, i) => tone(f, .6, "triangle", .05, i * .09));
const bellSound = () => [1, 2.76, 5.4, 8.9].forEach((m, i) => tone(98 * m, 3.5 - i * .7, "sine", .06 / (i + 1)));

function update(dt) {
  T += dt;
  if (fadeIn > 0) fadeIn -= dt * 1.6;
  // the great bell rings now and then
  nextRing -= dt; if (nextRing < 0) { nextRing = 9 + Math.random() * 6; bellV += .55; if (started) bellSound(); }
  bellV += -bellA * 9 * dt; bellV *= Math.pow(.6, dt); bellA += bellV * dt;
  if (Math.abs(bellA) > .1 && bellWaves.length < 3 && Math.random() < dt * 2) bellWaves.push(0);
  bellWaves = bellWaves.map(r => r + dt * 160).filter(r => r < 360);
  CLOUDS.forEach(c => { c.x += dt * 6 * c.s; if (c.x > W + 120) c.x = -120; });
  LANTERN_SKY.forEach(l => { l.y -= dt * 8 * l.s; if (l.y < -20) { l.y = BASE - 40; l.x = Math.random() * W; } });
  PETALS.forEach(pt => { pt.y += dt * 18; pt.x += Math.sin(T + pt.p) * dt * 14; if (pt.y > H) { pt.y = -10; pt.x = Math.random() * W; } });
  if (Math.random() < dt * 6) SMOKE.push({ x: 104 - 60 + Math.random() * 6, y: BASE - 40, a: 0, k: "incense" });
  if (Math.random() < dt * 5) SMOKE.push({ x: 282 + 50, y: BASE - 214, a: 0, k: "chimney" });
  if (Math.random() < dt * 5) SMOKE.push({ x: 282 + Math.random() * 10, y: BASE - 40, a: 0, k: "steam" });
  for (let i = SMOKE.length - 1; i >= 0; i--) { const s = SMOKE[i]; s.a += dt; s.y -= dt * (s.k === "steam" ? 22 : 16); s.x += Math.sin(s.a * 2 + i) * dt * 8 + dt * 4; if (s.a > 4) SMOKE.splice(i, 1); }
  PIGEONS.forEach(pg => {
    const d = Math.hypot(pg.x - hero.x, pg.y - hero.y);
    if (d < 60 && !pg.fly) { pg.fly = .01; pg.vx = (pg.x - hero.x) / (d || 1) * 120 + (Math.random() - .5) * 40; pg.vy = -110; if (started) tone(1400 + Math.random() * 300, .05, "sine", .02); }
    if (pg.fly) { pg.x += pg.vx * dt; pg.y += pg.vy * dt; pg.vy += 20 * dt; pg.fly += dt; if (pg.fly > 3.5) { pg.fly = 0; pg.x = 100 + Math.random() * 1080; pg.y = BASE + 80 + Math.random() * 150; } }
    else if (Math.random() < dt * .4) pg.f *= -1;
  });
  hairLag += ((hero.moving ? 6 : 0) - hairLag) * Math.min(1, dt * 6);
  if (entering) { enterT += dt; if (enterT > 1.5 && !entering.gone) { entering.gone = true; location.href = entering.id + "/"; } return; }
  let dx = 0, dy = 0;
  if (keys.ArrowLeft || keys.a || keys.A || keys.left) dx--; if (keys.ArrowRight || keys.d || keys.D || keys.right) dx++;
  if (keys.ArrowUp || keys.w || keys.W || keys.up) dy--; if (keys.ArrowDown || keys.s || keys.S || keys.down) dy++;
  if (dx || dy) { hero.target = null; hero.then = null; started = true; }
  else if (hero.target) {
    const [tx, ty] = hero.target, ddx = tx - hero.x, ddy = ty - hero.y, dist = Math.hypot(ddx, ddy);
    if (dist < 3) { hero.x = tx; hero.y = ty; hero.target = null; if (hero.then) { const p = hero.then; hero.then = null; enter(p); } }
    else { dx = ddx / dist; dy = ddy / dist; }
  }
  hero.moving = !!(dx || dy);
  if (hero.moving) {
    const n = Math.hypot(dx, dy); dx /= n; dy /= n;
    hero.x = Math.max(20, Math.min(W - 20, hero.x + dx * 190 * dt)); hero.y = Math.max(MIN_Y, Math.min(MAX_Y, hero.y + dy * 140 * dt));
    hero.face = Math.abs(dx) >= Math.abs(dy) * .8 ? (dx > 0 ? "r" : "l") : (dy > 0 ? "d" : "u");
    hero.walk += dt * 10;
  }
  const np = nearPlace();
  if (np !== talk) { talk = np; if (np && started) tone(880, .12, "triangle", .04); }
}

function signboard(p, active) {
  g.font = `700 15px ${SERIF}`; const tw = g.measureText(p.name.toUpperCase()).width + 30, y = SIGN_Y[p.id], x = p.cx - tw / 2;
  line(x + 10, y - 16, x + 10, y, "#3a2a1a", 1.5); line(x + tw - 10, y - 16, x + tw - 10, y, "#3a2a1a", 1.5);
  if (active) { glow(p.cx, y + 14, tw * .8, p.color, .55); }
  g.fillStyle = lin(0, y, 0, y + 28, [[0, "#6b3416"], [1, "#3a1a0a"]]); g.beginPath(); g.roundRect ? g.roundRect(x, y, tw, 28, 4) : g.rect(x, y, tw, 28); g.fill();
  g.strokeStyle = active ? p.color : "#c08a2a"; g.lineWidth = 2; g.stroke();
  g.fillStyle = active ? "#fff7d6" : "#f3c969"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(p.name.toUpperCase(), p.cx, y + 15);
  if (p.isNew) { }
}

function draw() {
  g = ctx; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.drawImage(bgC, 0, 0, W, H);
  CLOUDS.forEach(c => cloud(c.x, c.y, c.s));
  for (let i = 0; i < 40; i++) { const x = (i * 97) % W, y = (i * 53) % 170; g.globalAlpha = .4 * (.5 + .5 * Math.sin(T * 1.5 + i)) * (1 - y / 170); circ(x, y, 1, "#fff"); } g.globalAlpha = 1;
  // birds
  for (let k = 0; k < 5; k++) { const bx = (T * 28 + k * 260) % (W + 80) - 40, by = 120 + k * 22 + Math.sin(T * 1.6 + k) * 8, f = Math.sin(T * 9 + k) * 4; g.strokeStyle = "#2a1030"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(bx - 7, by - f); g.quadraticCurveTo(bx - 3, by - 2, bx, by); g.quadraticCurveTo(bx + 3, by - 2, bx + 7, by - f); g.stroke(); }
  LANTERN_SKY.forEach(l => skyLantern(l, T));
  ctx.drawImage(plC, 0, 0, W, H);
  // bell waves behind the structures
  bellWaves.forEach(r => { g.strokeStyle = `rgba(255,210,120,${.35 * (1 - r / 360)})`; g.lineWidth = 2; g.beginPath(); g.arc(632, BASE - 120, r, 0, TAU); g.stroke(); });
  PLACES.forEach(p => DRAW[p.id](p, T));
  // smoke and steam
  SMOKE.forEach(s => { g.globalAlpha = Math.max(0, (s.k === "chimney" ? .35 : .28) * (1 - s.a / 4)); circ(s.x, s.y, 3 + s.a * 4, s.k === "chimney" ? "#a8a29e" : "#f5f5f4"); }); g.globalAlpha = 1;
  const near = nearPlace();
  // depth-sorted actors on the square
  const actors = [];
  PLACES.forEach(p => actors.push({ y: BASE + 30, d: () => KEEPERS[p.id](p.npcX, BASE + 30, scaleAt(BASE + 30) * .95) }));
  actors.push({ y: H - 150, d: () => chaitya(545, H - 150) });
  actors.push({ y: H - 96, d: () => hiti(1085, H - 96, T) });
  actors.push({ y: BASE + 160, d: () => lampPost(210, BASE + 160, T) }, { y: BASE + 160, d: () => lampPost(740, BASE + 160, T) });
  actors.push({ y: DOG.y, d: () => dog(T) });
  PIGEONS.forEach(pg => actors.push({ y: pg.y, d: () => { const s = scaleAt(pg.y) * .9; g.save(); g.translate(pg.x, pg.y); g.scale(s * (pg.fly ? Math.sign(pg.vx) || 1 : pg.f), s);
    if (!pg.fly) ell(0, 0, 7, 2, "rgba(20,5,10,.3)");
    ell(0, -6, 7, 4.5, "#9ca3af"); circ(6, -10, 3.2, "#6b7280"); poly([[9, -10], [12, -9], [9, -8]], "#e8b04a"); ell(-7, -6, 4, 2, "#4b5563");
    if (pg.fly) { const f = Math.sin(T * 30) * 7; poly([[-2, -8], [3, -8], [0, -8 - 6 - f]], "#d1d5db"); } g.restore(); } }));
  if (!entering) actors.push({ y: hero.y, d: () => drawHero(hero.x, hero.y, scaleAt(hero.y), hero.face, hero.walk, hero.moving) });
  actors.sort((a, b) => a.y - b.y).forEach(a => a.d());
  if (entering) { const k = Math.min(1, enterT / .9); drawHero(hero.x, hero.y - k * 26, scaleAt(hero.y) * (1 - k * .25), "u", enterT * 10, true, 1 - Math.max(0, (enterT - .5) / .5)); }
  PETALS.forEach(pt => { g.save(); g.translate(pt.x, pt.y); g.rotate(T + pt.p); ell(0, 0, 3, 1.6, pt.c); g.restore(); });
  FLIES.forEach(f => { const a = (Math.sin(T * 2 + f.p) + 1) / 2; glow(f.x + Math.sin(T * .7 + f.p) * 14, f.y + Math.cos(T * .5 + f.p) * 10, 8, "rgba(200,255,170,.9)", a); });
  // lighting pass: warm lamp glows
  LIGHTS.forEach(([x, y, r], i) => glow(x, y, r, "rgba(255,170,80,.55)", .55 + Math.sin(T * 7 + i * 3) * .05));
  glow(1170, BASE - 220, 160, "rgba(170,110,255,.4)", .4);
  // vignette
  g.fillStyle = rad(W / 2, H / 2, H * .45, H * .95, [[0, "rgba(0,0,0,0)"], [1, "rgba(10,0,20,.55)"]]); g.fillRect(0, 0, W, H);
  PLACES.forEach(p => signboard(p, p === near || p === hover));
  // keeper speech scroll
  if (near && !entering) {
    g.font = `600 15px ${SERIF}`;
    const w = 330, x = Math.max(10, Math.min(W - w - 10, near.npcX - w / 2)), y = BASE - 92, lines = wrap(near.line, w - 32);
    const h = 40 + lines.length * 20;
    g.fillStyle = lin(0, y, 0, y + h, [[0, "#fdf3d7"], [1, "#efd9a6"]]); g.beginPath(); g.roundRect ? g.roundRect(x, y - h + 40, w, h, 8) : g.rect(x, y - h + 40, w, h); g.fill();
    g.strokeStyle = "#8a5a12"; g.lineWidth = 2; g.stroke();
    poly([[near.npcX - 8, y + 40], [near.npcX + 8, y + 40], [near.npcX, y + 54]], "#efd9a6");
    g.fillStyle = "#7c2d12"; g.font = `700 13px ${SERIF}`; g.textAlign = "left"; g.textBaseline = "top"; g.fillText(near.keeper.toUpperCase(), x + 16, y - h + 52);
    g.fillStyle = "#2a1408"; g.font = `500 15px Georgia, serif`; lines.forEach((l, i) => g.fillText(l, x + 16, y - h + 72 + i * 20));
  }
  // bottom scroll bar
  g.fillStyle = lin(0, H - 46, 0, H, [[0, "rgba(20,8,10,.0)"], [.4, "rgba(20,8,10,.82)"], [1, "rgba(20,8,10,.95)"]]); g.fillRect(0, H - 60, W, 60);
  g.textAlign = "center"; g.textBaseline = "middle";
  if (near) { g.fillStyle = near.color; g.font = `700 20px ${SERIF}`; g.fillText(`${near.name.toUpperCase()}   ·   ${near.blurb}   ·   ${best(near)}`, W / 2, H - 30);
    g.fillStyle = "#fde68a"; g.font = `600 12px ${SERIF}`; g.fillText("PRESS ↑ OR ENTER TO STEP INSIDE", W / 2, H - 10); }
  else { g.fillStyle = "#fde68a"; g.font = `700 18px ${SERIF}`; g.fillText(started ? "Walk up to a place and meet its keeper" : "Welcome to the old town  ·  Arrow keys or WASD to walk  ·  or tap a place", W / 2, H - 26); }
  // title cartouche
  if (!started || T < 4) { const a = started ? Math.max(0, 1 - (T - 3)) : 1; g.globalAlpha = a; g.fillStyle = "#fff3c4"; g.font = `900 40px ${SERIF}`; g.textAlign = "center"; g.shadowColor = "rgba(255,160,60,.9)"; g.shadowBlur = 24; g.fillText("MINI ARCADE", W / 2, 54); g.shadowBlur = 0; g.font = `600 15px ${SERIF}`; g.fillStyle = "#fcd9a8"; g.fillText("SEVEN GAMES OF THE OLD VALLEY", W / 2, 86); g.globalAlpha = 1; }
  if (entering) {
    const f = Math.max(0, (enterT - .55) / .7), R = Math.hypot(W, H) * (1 - Math.min(1, f));
    g.save(); g.beginPath(); g.rect(0, 0, W, H); g.arc(hero.x, hero.y - 40, Math.max(0, R), 0, TAU, true); g.fillStyle = "#0b0507"; g.fill("evenodd"); g.restore();
    if (f > .5) { g.globalAlpha = Math.min(1, (f - .5) * 3); g.save(); g.translate(W / 2, H / 2 - 20); g.rotate(T * .6); for (let k = 0; k < 16; k++) { g.rotate(TAU / 16); ell(0, -70, 8, 22, entering.color); } g.restore(); circ(W / 2, H / 2 - 20, 40, "#0b0507");
      g.fillStyle = entering.color; g.font = `900 46px ${SERIF}`; g.textAlign = "center"; g.fillText(entering.name.toUpperCase(), W / 2, H / 2 + 100); g.globalAlpha = 1; }
  }
  if (fadeIn > 0) rect(0, 0, W, H, `rgba(11,5,7,${Math.min(1, fadeIn)})`);
}
function wrap(text, maxW) { const out = []; let ln = ""; text.split(" ").forEach(w => { const t2 = ln ? ln + " " + w : w; if (g.measureText(t2).width > maxW && ln) { out.push(ln); ln = w; } else ln = t2; }); out.push(ln); return out; }

let last = performance.now();
function frame(now) { const dt = Math.max(0, Math.min((now - last) / 1000, .05)); last = now; update(dt); draw(); requestAnimationFrame(frame); }

const toWorld = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
const placeAt = (x, y) => y < BASE + 40 && y > 120 ? PLACES.find(p => Math.abs(x - p.cx) < p.w / 2) : null;
addEventListener("keydown", e => {
  keys[e.key] = true;
  if (e.key.startsWith("Arrow") || e.key === " ") e.preventDefault();
  if (["Enter", " ", "e", "E"].includes(e.key) || ((e.key === "ArrowUp" || e.key === "w" || e.key === "W") && nearPlace() && hero.y <= DOOR_Y + 6)) { started = true; const p = nearPlace(); if (p) enter(p); }
});
addEventListener("keyup", e => keys[e.key] = false);
cv.addEventListener("pointermove", e => { const [x, y] = toWorld(e); hover = placeAt(x, y); cv.style.cursor = hover ? "pointer" : "default"; });
cv.addEventListener("pointerdown", e => {
  started = true; const [x, y] = toWorld(e), p = placeAt(x, y);
  if (p) { hero.target = [p.door, DOOR_Y]; hero.then = p; }
  else { hero.target = [Math.max(20, Math.min(W - 20, x)), Math.max(MIN_Y, Math.min(MAX_Y, y))]; hero.then = null; }
});
document.querySelectorAll("[data-k]").forEach(b => {
  const k = b.dataset.k;
  const on = e => { e.preventDefault(); started = true; if (k === "go") { const p = nearPlace(); if (p) enter(p); } else keys[k] = true; };
  const off = () => keys[k] = false;
  b.addEventListener("pointerdown", on); ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, off));
});
const quick = document.getElementById("quick");
if (quick) { quick.innerHTML = PLACES.map(p => `<button style="border-color:${p.color};color:${p.color}" data-go="${p.id}">${p.name}</button>`).join("");
  quick.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { started = true; const p = PLACES.find(q => q.id === b.dataset.go); hero.target = [p.door, DOOR_Y]; hero.then = p; }); }
requestAnimationFrame(frame);
})();
