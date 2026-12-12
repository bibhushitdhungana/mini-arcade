// Mini Arcade: a single-screen medieval Nepali town square. Walk to a place, meet its keeper, step in to play.
(() => {
const VW = 512, VH = 288, BASE = 178;
const cv = document.getElementById("world"), ctx = cv.getContext("2d");
cv.width = VW; cv.height = VH; ctx.imageSmoothingEnabled = false;
const PX = "'Press Start 2P', monospace";
const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const P = (x, y, c) => R(x, y, 1, 1, c);
const poly = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); };
const circ = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };

// ---------------- places ----------------
const PLACES = [
  { id: "paddle-duel", name: "MONK DUEL", x: 6, w: 70, color: "#ff9f1c", keeper: "LAMA TENZIN", line: "A duel of reflexes, young one?" },
  { id: "momo-maze", name: "MOMO MAZE", x: 80, w: 62, color: "#ffd23f", keeper: "MAYA DIDI", line: "My momos ran into the maze!" },
  { id: "kite-run", name: "KITE RUN", x: 146, w: 76, color: "#ff4f8b", keeper: "BIKASH", line: "Fly past the temples, dai!" },
  { id: "brick-breaker", name: "BELL BREAKER", x: 226, w: 66, color: "#e8b04a", keeper: "BAJE HARI", line: "Ring every bell in the temple." },
  { id: "pool", name: "ROYAL MARBLES", x: 296, w: 72, color: "#4ade80", keeper: "GUARD BHIM", line: "The king's marble table awaits." },
  { id: "ratha-rush", name: "RATHA RUSH", x: 372, w: 58, color: "#38e1ff", keeper: "KANCHA DAI", line: "Help me pull the god's chariot!", isNew: true },
  { id: "minefield", name: "LAKHEY'S FIELD", x: 434, w: 74, color: "#c084fc", keeper: "LAKHEY", line: "Find my hidden masks... hehehe." },
];
PLACES.forEach(p => { p.door = p.x + p.w / 2; p.npcX = p.door + (p.id === "kite-run" ? -24 : 16); });

function best(p) {
  if (p.id === "minefield") { const t = [0, 1, 2].map(l => localStorage.getItem("arcade-best-minefield-" + l)).filter(Boolean); return t.length ? "BEST " + Math.min(...t) + "S" : "NO SCORE YET"; }
  const b = localStorage.getItem("arcade-best-" + p.id);
  return b ? (p.id === "pool" || p.id === "paddle-duel" ? "WINS " : "HI-SCORE ") + b : "NO SCORE YET";
}

// ---------------- hero ----------------
const SIDE = [".....HHHHH......","....HHHHHHH.....","...HHHhHHHHH....","...HHHHHHSSSH...","...HHHHHSSESS...","..HHHHHHSSSSS...","..HHHHHHHSSs....","..HHHHHHHJJ.....","..HHHHJJJJJJ....","..HHHJJJJJjJ....","...HHJJJJJjJ....","...HHJJJJJjJ....","....HJJJJJJJ....",".....JJJJJJJ....",".....PPPPPPP...."];
const BACK = [".....HHHHHH.....","....HHHHHHHH....","...HHHHhHHHHH...","...HHHHHHHHHH...","...HHHHHHHHHH...","...HHHHHHHHHH...","...HHHHHHHHHH...","..JHHHHHHHHHHJ..","..JHHHHHHHHHHJ..","..JJHHHHHHHHJJ..","..JJHHHHHHHHJJ..","..SJJHHHHHHJJS..","...JJJJHHJJJJ...","....JJJJJJJJ....","....PPPPPPPP...."];
const FRONT = [".....HHHHHH.....","....HHHHHHHH....","...HHHhHHHHHH...","...HHSSSSSSHH...","...HHSESSESHH...","...HHSSSSSSHH...","...HHHSSssHHH...","..HHHHJSSJHHHH..","..HHJJJJJJJJHH..","..HHJJJjjJJJHH..","..HHJJJjjJJJHH..","..SHJJJJJJJJHS..","...JJJJJJJJJJ...","....JJJJJJJJ....","....PPPPPPPP...."];
const PAL = { H: "#0b0b10", h: "#3a3a52", S: "#e2ad80", s: "#b9835a", E: "#111", J: "#16161c", j: "#2e2e3a", P: "#0a0a0d" };
function rows(r, ox, oy, flip) { r.forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) P(flip ? ox + 15 - x : ox + x, oy + y, PAL[ch]); })); }
function leg(ox, oy, hip, dx, lift, flip, c) {
  const X = v => (flip ? ox + 15 - v : ox + v);
  for (let t = 0; t < 8; t++) { const x = Math.round(hip + dx * t / 7); P(X(x), oy + t, c); P(X(x + 1), oy + t, c); }
  const fx = Math.round(hip + dx), fy = oy + 8 - lift;
  for (let k = 0; k < 3; k++) { P(X(fx + k - 1), fy, "#050505"); P(X(fx + k - 1), fy + 1, "#e5e5e5"); }
}
function hero(x, y, frame, face, alpha) {
  // face: "r" | "l" | "u" | "d"
  ctx.save(); ctx.globalAlpha = alpha ?? 1;
  const ox = Math.round(x) - 8, oy = Math.round(y) - 25;
  R(ox + 3, Math.round(y), 10, 1, "rgba(0,0,0,.4)");
  if (face === "u" || face === "d") {
    rows(face === "u" ? BACK : FRONT, ox, oy, false);
    const a = frame % 2;
    leg(ox, oy + 15, 5, 0, a, false, "#0a0a0d"); leg(ox, oy + 15, 9, 0, 1 - a, false, "#121216");
  } else {
    const flip = face === "l", s = [0, 3, 0, -3][frame % 4];
    leg(ox, oy + 15, 6, -s, s < 0 ? 1 : 0, flip, "#050507");
    rows(SIDE, ox, oy, flip);
    leg(ox, oy + 15, 7, s, s > 0 ? 1 : 0, flip, "#101014");
  }
  ctx.restore();
}

// ---------------- keepers (NPCs) ----------------
function person(x, y, o, t) {
  // generic little figure: o = {robe, sash, skin, hair, hat, wide}
  const b = Math.round(Math.sin(t * 2 + x) * 0.6), w = o.wide || 8, h = o.tall || 20;
  R(x - w / 2 - 1, y, w + 2, 1, "rgba(0,0,0,.4)");
  R(x - w / 2, y - h + 8 + b, w, h - 8 - b, o.robe);                    // body/robe
  if (o.sash) R(x - w / 2, y - h + 11 + b, w, 2, o.sash);
  R(x - 3, y - h + 1 + b, 6, 7, o.skin);                                 // head
  P(x - 2, y - h + 4 + b, "#111"); P(x + 1, y - h + 4 + b, "#111");
  if (o.hair) R(x - 3, y - h + b, 6, 2, o.hair);
  if (o.hat) o.hat(x, y - h + b);
  if (o.extra) o.extra(x, y + b, b);
}
const KEEPERS = {
  "paddle-duel": (x, y, t) => person(x, y, { robe: "#8b1e2d", sash: "#f2a33a", skin: "#d9a374", hair: "#2a1a10", extra: (x, y) => { R(x + 4, y - 13, 2, 6, "#6b3e1f"); circ(x + 6, y - 14, 3, "#ff9f1c"); } }, t),
  "momo-maze": (x, y, t) => person(x, y, { robe: "#c2410c", sash: "#fde68a", skin: "#e8b48a", hair: "#111", wide: 10, hat: (x, y) => R(x - 4, y - 1, 8, 2, "#fff"),
    extra: (x, y) => { R(x + 5, y - 12, 7, 3, "#d6a35c"); R(x + 5, y - 9, 7, 3, "#c08a43"); for (let k = 0; k < 2; k++) { const s = (t * 10 + k * 6) % 12; ctx.globalAlpha = 1 - s / 12; P(x + 7 + k * 2, y - 13 - s, "#fff"); ctx.globalAlpha = 1; } } }, t),
  "kite-run": (x, y, t) => person(x, y, { robe: "#1d4ed8", sash: "#fff", skin: "#e2ad80", hair: "#111", tall: 16, extra: (x, y) => {
    const kx = x + 20 + Math.sin(t * 1.3) * 6, ky = y - 60 + Math.cos(t * 1.7) * 5;
    ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 4, y - 10); ctx.quadraticCurveTo(x + 18, y - 30, kx, ky + 6); ctx.stroke();
    poly([[kx, ky], [kx + 6, ky + 6], [kx, ky + 12], [kx - 6, ky + 6]], "#ff4f8b"); R(kx - 1, ky + 1, 2, 10, "#ffd23f"); } }, t),
  "brick-breaker": (x, y, t) => person(x, y, { robe: "#f5f0e1", sash: "#b91c1c", skin: "#c99668", hair: "#ddd", hat: (x, y) => { R(x - 3, y - 1, 6, 2, "#ddd"); P(x, y + 2, "#dc2626"); },
    extra: (x, y) => { const sw = Math.sin(t * 3) * 3; R(x + 5, y - 14 + sw, 2, 9, "#6b3e1f"); R(x + 3, y - 16 + sw, 6, 3, "#8b5a2b"); } }, t),
  "pool": (x, y, t) => person(x, y, { robe: "#14532d", sash: "#d4af37", skin: "#d9a374", hair: "#111", tall: 22, hat: (x, y) => { R(x - 4, y - 3, 8, 4, "#f5f0e1"); P(x, y - 4, "#d4af37"); },
    extra: (x, y) => { R(x + 6, y - 28, 1, 28, "#7a5230"); poly([[x + 6.5, y - 33], [x + 9, y - 27], [x + 4, y - 27]], "#cbd5e1"); } }, t),
  "ratha-rush": (x, y, t) => person(x, y, { robe: "#7c2d12", sash: "#fde047", skin: "#c58a5a", hair: "#111", wide: 11, tall: 21, hat: (x, y) => R(x - 4, y - 1, 8, 2, "#dc2626"),
    extra: (x, y) => { ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - 5, y - 10); ctx.lineTo(x - 22, y - 16 + Math.sin(t * 4)); ctx.stroke(); } }, t),
  "minefield": (x, y, t) => { // Lakhey: red demon mask, wild hair, dancing
    const d = Math.sin(t * 5) * 2, b = Math.abs(Math.sin(t * 5)) * -2;
    R(x - 6, y, 12, 1, "rgba(0,0,0,.4)");
    R(x - 4, y - 12 + b, 8, 12 - b, "#1f1f1f"); R(x - 5, y - 13 + b, 10, 2, "#dc2626");
    R(x - 7 + d, y - 12 + b, 3, 6, "#1f1f1f"); R(x + 4 + d, y - 12 + b, 3, 6, "#1f1f1f");
    for (let k = -7; k <= 7; k += 2) R(x + k, y - 27 + b + Math.abs(k) / 2 + Math.sin(t * 6 + k) , 2, 8, "#3b2a1a");   // wild hair
    R(x - 5, y - 24 + b, 10, 11, "#dc2626"); // mask
    R(x - 4, y - 21 + b, 3, 2, "#fff"); R(x + 1, y - 21 + b, 3, 2, "#fff"); P(x - 3, y - 21 + b, "#111"); P(x + 2, y - 21 + b, "#111");
    R(x - 3, y - 16 + b, 6, 2, "#fff"); P(x - 3, y - 15 + b, "#dc2626"); P(x + 2, y - 15 + b, "#dc2626");
    P(x - 5, y - 26 + b, "#fde047"); P(x + 4, y - 26 + b, "#fde047");
  },
};

// ---------------- scenery ----------------
const rnd = (() => { let s = 11; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
const STARS = Array.from({ length: 70 }, () => [rnd() * VW, rnd() * 90, rnd()]);
const PIGEONS = Array.from({ length: 6 }, () => ({ x: 60 + rnd() * 400, y: BASE + 30 + rnd() * 70, vx: 0, vy: 0, fly: 0, p: rnd() * 6 }));
const FLIES = Array.from({ length: 16 }, () => ({ x: 430 + rnd() * 80, y: 40 + rnd() * 120, p: rnd() * 6 }));
const FLAGC = ["#2563eb", "#f5f5f5", "#dc2626", "#16a34a", "#facc15"];

function sky(t) {
  const g = ctx.createLinearGradient(0, 0, 0, BASE); g.addColorStop(0, "#14082e"); g.addColorStop(.5, "#4a1a4f"); g.addColorStop(.85, "#c2410c"); g.addColorStop(1, "#f59e0b");
  ctx.fillStyle = g; ctx.fillRect(0, 0, VW, BASE);
  STARS.forEach(([x, y, b]) => { ctx.globalAlpha = (0.3 + 0.7 * Math.abs(Math.sin(t * (.4 + b) + b * 9))) * (1 - y / 100); P(x, y, "#fff"); }); ctx.globalAlpha = 1;
  circ(64, 34, 9, "#fff2cc"); circ(61, 32, 2, "#eadcb0");
  // Himalaya
  poly([[0, 120], [40, 86], [70, 104], [118, 62], [160, 98], [205, 70], [250, 104], [300, 58], [350, 96], [400, 66], [450, 100], [512, 78], [512, 140], [0, 140]], "#6b4a8a");
  [[118, 62], [300, 58], [400, 66], [205, 70]].forEach(([x, y]) => poly([[x - 13, y + 13], [x, y], [x + 13, y + 13], [x + 6, y + 10], [x, y + 14], [x - 6, y + 10]], "#fbe7ff"));
  poly([[0, 130], [60, 112], [130, 126], [200, 108], [280, 124], [360, 110], [440, 126], [512, 112], [512, 150], [0, 150]], "#3d2453");
  // birds
  for (let k = 0; k < 4; k++) { const bx = (t * 10 + k * 130) % 560 - 30, by = 44 + k * 9 + Math.sin(t * 2 + k) * 3, f = Math.sin(t * 8 + k) > 0 ? 1 : 0;
    P(bx, by, "#2a1030"); P(bx - 1, by - f, "#2a1030"); P(bx + 1, by - f, "#2a1030"); P(bx - 2, by - 1, "#2a1030"); P(bx + 2, by - 1, "#2a1030"); }
  // distant rooftops
  for (let x = -10; x < VW; x += 26) { const h = 10 + ((x * 7) % 13); R(x, BASE - 30 - h, 22, h + 30, "#2a1538"); poly([[x - 3, BASE - 30 - h], [x + 11, BASE - 40 - h], [x + 25, BASE - 30 - h]], "#1f0f2b"); if ((x / 26) % 3 < 1) R(x + 8, BASE - 22 - h, 3, 3, "#ffb347"); }
}

function plaza(t) {
  R(0, BASE, VW, VH - BASE, "#7a3b24");
  // herringbone brick pavement
  for (let y = BASE; y < VH; y += 4) for (let x = ((y / 4) % 2) * 4 - 8; x < VW; x += 8) {
    const shade = ((x * 13 + y * 7) % 5) / 40; ctx.fillStyle = `rgb(${150 - shade * 400},${74 - shade * 200},${46 - shade * 100})`; ctx.fillRect(x, y, 7, 3);
  }
  // stone path to each place
  PLACES.forEach(p => { for (let y = BASE; y < BASE + 18; y += 3) R(p.door - 6, y, 12, 2, "#a8a29e"); });
  // stone step line
  R(0, BASE, VW, 2, "#57534e");
  // dusk light on square
  const g = ctx.createLinearGradient(0, BASE, 0, VH); g.addColorStop(0, "rgba(245,158,11,.12)"); g.addColorStop(1, "rgba(20,8,46,.45)");
  ctx.fillStyle = g; ctx.fillRect(0, BASE, VW, VH - BASE);
  // stone water spout (hiti) and lamp pillar
  R(300, 236, 46, 18, "#57534e"); R(304, 238, 38, 12, "#1e3a5f"); R(304, 238, 38, 2, "#60a5fa");
  R(321, 226, 4, 10, "#78716c"); P(323, 236 + (t * 20 % 3), "#93c5fd");
  // small white stupa with Buddha eyes
  const sx = 200, sy = 252;
  R(sx - 22, sy - 6, 44, 6, "#d6d3d1"); R(sx - 18, sy - 10, 36, 4, "#e7e5e4");
  ctx.fillStyle = "#f5f5f4"; ctx.beginPath(); ctx.arc(sx, sy - 10, 15, Math.PI, 0); ctx.fill();
  R(sx - 6, sy - 32, 12, 7, "#d4af37"); R(sx - 4, sy - 30, 3, 2, "#111"); R(sx + 1, sy - 30, 3, 2, "#111"); P(sx - 3, sy - 30, "#2563eb"); P(sx + 2, sy - 30, "#2563eb"); P(sx, sy - 28, "#111");
  for (let k = 0; k < 5; k++) R(sx - 4 + k * 0.8, sy - 34 - k * 3, 8 - k * 1.6, 2, "#d4af37");
  circ(sx, sy - 50, 2, "#facc15");
  prayerFlags(sx, sy - 48, sx - 60, sy - 6, t); prayerFlags(sx, sy - 48, sx + 60, sy - 6, t);
  [[150, 248], [370, 248]].forEach(([x, y]) => { R(x - 2, y - 22, 5, 22, "#78716c"); R(x - 5, y - 26, 11, 4, "#a8a29e"); for (let k = -4; k <= 4; k += 4) { const f = Math.sin(t * 9 + k + x) > 0 ? 1 : 0; P(x + k, y - 28 - f, "#ffd23f"); P(x + k, y - 27, "#ff8c1a"); } });
}

function prayerFlags(x1, y1, x2, y2, t) {
  ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x1, y1);
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 10; ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke();
  for (let i = 1; i < 12; i++) { const s = i / 12, x = (1 - s) * (1 - s) * x1 + 2 * (1 - s) * s * mx + s * s * x2, y = (1 - s) * (1 - s) * y1 + 2 * (1 - s) * s * my + s * s * y2;
    R(x - 2, y + 1, 4, 5 + Math.sin(t * 3 + i), FLAGC[i % 5]); }
}
function tieredRoof(cx, y, w, color, gold) {
  poly([[cx - w / 2, y], [cx + w / 2, y], [cx + w / 2 - w * 0.22, y - w * 0.22], [cx - w / 2 + w * 0.22, y - w * 0.22]], color);
  R(cx - w / 2, y - 1, w, 2, gold);
  // little bells at the corners
  P(cx - w / 2, y + 2, gold); P(cx + w / 2 - 1, y + 2, gold);
}
function carvedWindow(x, y, w, h) { R(x - 1, y - 1, w + 2, h + 2, "#2b1408"); R(x, y, w, h, "#5a2d12"); for (let i = 1; i < w; i += 2) for (let j = 1; j < h; j += 2) P(x + i, y + j, "#ffb347"); }

// 1. Monastery (gompa)
function monastery(p, t) {
  const x = p.x, w = p.w, top = BASE - 70;
  poly([[x + 4, BASE], [x + w - 4, BASE], [x + w - 10, top], [x + 10, top]], "#efe6d6");
  R(x + 10, top, w - 20, 10, "#7f1d1d"); for (let k = x + 12; k < x + w - 12; k += 4) P(k, top + 5, "#d4af37");
  poly([[x + 6, top], [x + w - 6, top], [x + w / 2 + 12, top - 14], [x + w / 2 - 12, top - 14]], "#d4af37");
  circ(x + w / 2, top - 18, 4, "#facc15"); P(x + w / 2, top - 18, "#7f1d1d");
  [[x + 16, top + 18], [x + w - 26, top + 18], [x + 16, top + 40], [x + w - 26, top + 40]].forEach(([wx, wy]) => { poly([[wx - 1, wy + 12], [wx + 11, wy + 12], [wx + 9, wy - 1], [wx + 1, wy - 1]], "#111"); R(wx + 2, wy + 2, 6, 8, "#ffb347"); });
  R(p.door - 6, BASE - 22, 12, 22, "#7f1d1d"); R(p.door - 6, BASE - 24, 12, 2, "#d4af37"); P(p.door + 3, BASE - 11, "#d4af37");
  for (let k = 0; k < 5; k++) { const wx = x + 8 + k * 4; R(wx, BASE - 8, 3, 7, "#b45309"); R(wx, BASE - 8 + ((t * 8 + k) % 7), 3, 1, "#fde68a"); }
  prayerFlags(x + w / 2, top - 22, x - 6, BASE - 40, t);
}
// 2. Momo bhatti: Newari house
function bhatti(p, t) {
  const x = p.x, w = p.w, top = BASE - 64;
  R(x, top, w, 64, "#9a3412"); for (let y = top + 2; y < BASE; y += 4) for (let k = x + ((y / 4) % 2) * 3; k < x + w; k += 6) R(k, y, 5, 3, "#a8461d");
  carvedWindow(x + 8, top + 10, 14, 12); carvedWindow(x + w - 22, top + 10, 14, 12); carvedWindow(x + 6, top + 30, 14, 10);
  poly([[x - 8, top + 2], [x + w + 8, top + 2], [x + w - 6, top - 18], [x + 6, top - 18]], "#3f1d0b"); R(x - 8, top, w + 16, 2, "#5b2d14");
  for (let k = 0; k < 3; k++) { const s = (t * 9 + k * 7) % 22; ctx.globalAlpha = .6 - s / 40; circ(x + w - 14 + Math.sin(t + k) * 2, top - 20 - s, 2 + s / 8, "#e5e7eb"); } ctx.globalAlpha = 1;
  R(x + w - 18, top - 26, 6, 10, "#57534e");
  R(p.door - 7, BASE - 24, 14, 24, "#2b1408"); R(p.door - 6, BASE - 23, 12, 23, "#6b3a1c"); for (let k = 0; k < 4; k++) R(p.door - 6, BASE - 21 + k * 6, 12, 1, "#4a2510");
  R(x + 3, BASE - 22, 21, 8, "#fef3c7"); ctx.fillStyle = "#b91c1c"; ctx.font = `5px ${PX}`; ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("MOMO", x + 4, BASE - 20);
}
// 3. Nyatapola five-tier temple
function nyatapola(p, t) {
  const cx = p.door;
  for (let k = 0; k < 5; k++) { const ww = 76 - k * 9; R(cx - ww / 2, BASE - 6 - k * 6, ww, 6, k % 2 ? "#a8a29e" : "#d6d3d1"); }
  R(cx - 5, BASE - 30, 10, 30, "#78716c"); for (let k = 0; k < 10; k++) R(cx - 5, BASE - 3 - k * 3, 10, 1, "#57534e");
  [[cx - 14, BASE - 6], [cx + 12, BASE - 6], [cx - 12, BASE - 18], [cx + 10, BASE - 18]].forEach(([gx, gy]) => { R(gx, gy - 5, 3, 5, "#44403c"); P(gx + 1, gy - 6, "#dc2626"); });
  const body = BASE - 30;
  R(cx - 9, body - 22 - 4 * 20 - 14, 18, 4 * 20 + 14, "#6b1a1a"); for (let y = body - 100; y < body - 22; y += 5) R(cx - 9, y, 18, 1, "#5a1414");
  R(cx - 14, body - 22, 28, 22, "#7f1d1d"); R(cx - 4, body - 14, 8, 14, "#2b1408");
  for (let k = 0; k < 5; k++) { const y = body - 22 - k * 20, ww = 52 - k * 8; tieredRoof(cx, y, ww, "#2a1408", "#d4af37"); if (k < 4) R(cx - (ww - 18) / 2, y - 20 + 9, ww - 18, 9, "#7f1d1d"); }
  R(cx - 1, body - 22 - 4 * 20 - 26, 3, 16, "#facc15"); circ(cx, body - 22 - 4 * 20 - 26, 3, "#facc15");
}
// 4. Giant bell pavilion
let bellSwing = 0, bellRing = 0;
function bell(p, t) {
  const x = p.x, w = p.w, cx = p.door;
  R(x + 2, BASE - 8, w - 4, 8, "#a8a29e"); R(x + 2, BASE - 8, w - 4, 2, "#d6d3d1");
  R(x + 8, BASE - 74, 5, 66, "#57534e"); R(x + w - 13, BASE - 74, 5, 66, "#57534e");
  tieredRoof(cx, BASE - 74, w + 4, "#2a1408", "#d4af37"); R(x + 4, BASE - 74, w - 8, 4, "#7c2d12");
  const a = Math.sin(bellSwing) * 0.25 * Math.exp(-bellRing * 0.2);
  ctx.save(); ctx.translate(cx, BASE - 70); ctx.rotate(a);
  R(-1, 0, 2, 8, "#3f3f46");
  poly([[-8, 8], [8, 8], [12, 34], [-12, 34]], "#b7791f"); R(-13, 33, 26, 4, "#8a5a14"); R(-6, 12, 12, 2, "#e8b04a"); R(-9, 24, 18, 2, "#e8b04a");
  R(-1, 36, 3, 5, "#5b3a14");
  ctx.restore();
  if (bellRing < 3) { ctx.strokeStyle = `rgba(232,176,74,${0.6 - bellRing / 5})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, BASE - 48, 18 + bellRing * 14, 0, 7); ctx.stroke(); }
}
// 5. Palace golden gate
function palace(p, t) {
  const x = p.x, w = p.w, cx = p.door, top = BASE - 58;
  R(x, top, w, 58, "#8b3a1a"); for (let y = top + 2; y < BASE; y += 4) for (let k = x + ((y / 4) % 2) * 3; k < x + w; k += 6) R(k, y, 5, 3, "#9c4520");
  poly([[x - 6, top + 2], [x + w + 6, top + 2], [x + w - 4, top - 12], [x + 4, top - 12]], "#2a1408"); R(x - 6, top, w + 12, 2, "#d4af37");
  carvedWindow(x + 6, top + 8, 12, 10); carvedWindow(x + w - 18, top + 8, 12, 10);
  // golden torana and gate
  poly([[cx - 16, BASE - 30], [cx - 12, BASE - 42], [cx - 4, BASE - 48], [cx, BASE - 52], [cx + 4, BASE - 48], [cx + 12, BASE - 42], [cx + 16, BASE - 30]], "#d4af37");
  circ(cx, BASE - 40, 4, "#fde68a"); P(cx, BASE - 40, "#b45309");
  R(cx - 12, BASE - 30, 24, 30, "#d4af37"); R(cx - 10, BASE - 28, 9, 28, "#b8891f"); R(cx + 1, BASE - 28, 9, 28, "#b8891f");
  const glint = (t * 30) % 60; if (glint < 24) R(cx - 10 + glint * 0.8, BASE - 28, 1, 28, "#fff6d0");
  [[x + 6, BASE], [x + w - 12, BASE]].forEach(([lx, ly]) => { R(lx, ly - 6, 7, 6, "#a8a29e"); R(lx + 1, ly - 12, 5, 6, "#d6d3d1"); P(lx + 2, ly - 10, "#111"); });
}
// 6. Chariot (ratha)
let rathaSway = 0;
function ratha(p, t) {
  const cx = p.door, sway = Math.sin(t * 1.2) * 0.04;
  // wheels with painted eyes
  [cx - 20, cx + 20].forEach(wx => { circ(wx, BASE - 9, 9, "#3f2a14"); circ(wx, BASE - 9, 6, "#6b4423"); R(wx - 4, BASE - 11, 3, 2, "#fff"); R(wx + 1, BASE - 11, 3, 2, "#fff"); P(wx - 3, BASE - 11, "#111"); P(wx + 2, BASE - 11, "#111"); });
  R(cx - 28, BASE - 22, 56, 8, "#7c4a1e"); R(cx - 30, BASE - 24, 60, 3, "#a16207");
  ctx.save(); ctx.translate(cx, BASE - 24); ctx.rotate(sway);
  R(-14, -18, 28, 18, "#b45309"); R(-10, -14, 20, 12, "#7f1d1d"); R(-3, -12, 6, 10, "#fde047");
  tieredRoof(0, -18, 40, "#2a1408", "#d4af37");
  // tall green spire of pine branches
  for (let k = 0; k < 16; k++) { const y = -30 - k * 6, ww = 30 - k * 1.6; R(-ww / 2, y, ww, 6, k % 2 ? "#166534" : "#15803d"); R(-ww / 2, y, 2, 6, "#14532d"); }
  R(-1, -138, 3, 10, "#facc15"); poly([[1, -140], [12, -136], [1, -132]], "#dc2626");
  ctx.restore();
  ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - 28, BASE - 18); ctx.quadraticCurveTo(cx - 40, BASE - 6, cx - 48, BASE - 14); ctx.stroke();
}
// 7. Mythical tree
function tree(p, t) {
  const cx = p.door;
  const glow = ctx.createRadialGradient(cx, BASE - 90, 5, cx, BASE - 90, 70); glow.addColorStop(0, "rgba(192,132,252,.35)"); glow.addColorStop(1, "rgba(192,132,252,0)");
  ctx.fillStyle = glow; ctx.fillRect(cx - 80, BASE - 170, 160, 170);
  poly([[cx - 14, BASE], [cx + 14, BASE], [cx + 8, BASE - 50], [cx + 16, BASE - 80], [cx - 2, BASE - 60], [cx - 18, BASE - 84], [cx - 8, BASE - 50]], "#3b2a1a");
  poly([[cx - 22, BASE], [cx - 10, BASE - 14], [cx - 4, BASE]], "#3b2a1a"); poly([[cx + 22, BASE], [cx + 10, BASE - 14], [cx + 4, BASE]], "#3b2a1a");
  R(cx - 2, BASE - 46, 2, 30, "#2a1d10");
  [[cx - 26, BASE - 96, 26], [cx + 16, BASE - 100, 22], [cx - 6, BASE - 116, 28], [cx - 36, BASE - 74, 16], [cx + 28, BASE - 78, 14]].forEach(([x, y, r], k) => {
    circ(x, y, r, k % 2 ? "#14532d" : "#166534"); circ(x - r / 3, y - r / 3, r / 2, "#15803d"); });
  // hanging lanterns and bells
  [[cx - 30, BASE - 80], [cx + 26, BASE - 84], [cx - 6, BASE - 96], [cx + 40, BASE - 66], [cx - 44, BASE - 62]].forEach(([x, y], k) => {
    R(x, y, 1, 6, "#57534e"); const on = 0.6 + Math.sin(t * 3 + k) * 0.4; ctx.globalAlpha = on; R(x - 2, y + 6, 5, 6, k % 2 ? "#f97316" : "#c084fc"); ctx.globalAlpha = 1; });
  FLIES.forEach(f => { ctx.globalAlpha = (Math.sin(t * 2 + f.p) + 1) / 2; P(f.x + Math.sin(t + f.p) * 5, f.y + Math.cos(t * .7 + f.p) * 4 + 30, "#e9d5ff"); }); ctx.globalAlpha = 1;
  // shrine stone with red tika
  R(cx - 4, BASE - 10, 8, 10, "#78716c"); circ(cx, BASE - 10, 4, "#78716c"); R(cx - 1, BASE - 11, 2, 3, "#dc2626");
}
const DRAW = { "paddle-duel": monastery, "momo-maze": bhatti, "kite-run": nyatapola, "brick-breaker": bell, "pool": palace, "ratha-rush": ratha, "minefield": tree };

function banner(p, t, active) {
  const tw = p.name.length * 5 + 8, y = 6 + (PLACES.indexOf(p) % 2) * 0;
  const by = { "kite-run": BASE - 180 + 4, "ratha-rush": BASE - 176 + 8, "minefield": BASE - 158, "brick-breaker": BASE - 100, "paddle-duel": BASE - 108, "momo-maze": BASE - 98, "pool": BASE - 86 }[p.id];
  const bx = Math.max(2, Math.min(VW - tw - 2, p.door - tw / 2));
  R(bx, by, tw, 11, active ? p.color : "rgba(20,8,30,.85)"); R(bx, by + 11, tw, 1, "#000");
  ctx.strokeStyle = p.color; ctx.lineWidth = 1; ctx.strokeRect(bx + .5, by + .5, tw - 1, 10);
  ctx.font = `5px ${PX}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = active ? "#111" : p.color; ctx.fillText(p.name, bx + tw / 2, by + 6);
  if (p.isNew) { R(bx + tw - 12, by - 6, 16, 7, "#dc2626"); ctx.fillStyle = "#fff"; ctx.font = `4px ${PX}`; ctx.fillText("NEW", bx + tw - 4, by - 2); }
}

// ---------------- state ----------------
const params = new URLSearchParams(location.search);
const from = PLACES.find(p => p.id === params.get("from"));
if (from) history.replaceState(null, "", location.pathname);
const hero$ = { x: from ? from.door : VW / 2 - 30, y: from ? BASE + 14 : 236, face: "d", frame: 0, ft: 0, target: null, then: null };
let t = 0, entering = null, enterT = 0, fadeIn = from ? 1 : 0.6, keys = {}, talk = null, started = !!from;

const nearPlace = () => PLACES.find(p => Math.abs(hero$.x - p.door) < 11 && hero$.y < BASE + 24);
function enter(p) {
  if (entering) return;
  if (Math.abs(hero$.x - p.door) > 2 || hero$.y > BASE + 18) { hero$.target = [p.door, BASE + 14]; hero$.then = p; return; }
  entering = p; enterT = 0; hero$.target = null; hero$.face = "u";
  if (p.id === "brick-breaker") { bellSwing = 0; bellRing = 0; }
  sfx(523, .09); setTimeout(() => sfx(784, .14), 100);
}
let actx = null;
function sfx(f, d, type) { try { actx = actx || new AudioContext(); const o = actx.createOscillator(), g = actx.createGain(); o.type = type || "square"; o.frequency.value = f; g.gain.setValueAtTime(.05, actx.currentTime); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + d); o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + d); } catch (e) {} }

function update(dt) {
  t += dt; bellSwing += dt * 2.2; bellRing += dt;
  if (bellRing > 7 && Math.random() < dt * 0.3) { bellRing = 0; bellSwing = 0; }
  if (fadeIn > 0) fadeIn -= dt * 1.5;
  PIGEONS.forEach(pg => {
    const d = Math.hypot(pg.x - hero$.x, pg.y - hero$.y);
    if (d < 22 && !pg.fly) { pg.fly = 1; pg.vx = (pg.x - hero$.x) / d * 60 + (Math.random() - .5) * 20; pg.vy = -50; sfx(1200 + Math.random() * 300, .03, "sine"); }
    if (pg.fly) { pg.x += pg.vx * dt; pg.y += pg.vy * dt; pg.fly += dt; if (pg.fly > 3) { pg.fly = 0; pg.x = 40 + Math.random() * 430; pg.y = BASE + 40 + Math.random() * 60; } }
  });
  if (entering) { enterT += dt; if (enterT > 1.4 && !entering.gone) { entering.gone = true; location.href = entering.id + "/"; } return; }
  let dx = 0, dy = 0;
  if (keys.ArrowLeft || keys.a || keys.A || keys.left) dx--; if (keys.ArrowRight || keys.d || keys.D || keys.right) dx++;
  if (keys.ArrowUp || keys.w || keys.W || keys.up) dy--; if (keys.ArrowDown || keys.s || keys.S || keys.down) dy++;
  if (dx || dy) { hero$.target = null; hero$.then = null; started = true; }
  else if (hero$.target) {
    const [tx, ty] = hero$.target, ddx = tx - hero$.x, ddy = ty - hero$.y, dist = Math.hypot(ddx, ddy);
    if (dist < 1.5) { hero$.x = tx; hero$.y = ty; hero$.target = null; if (hero$.then) { const p = hero$.then; hero$.then = null; enter(p); } }
    else { dx = ddx / dist; dy = ddy / dist; }
  }
  if (dx || dy) {
    const n = Math.hypot(dx, dy); dx /= n; dy /= n;
    hero$.x = Math.max(8, Math.min(VW - 8, hero$.x + dx * 64 * dt)); hero$.y = Math.max(BASE + 12, Math.min(VH - 4, hero$.y + dy * 52 * dt));
    hero$.face = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? "r" : "l") : (dy > 0 ? "d" : "u");
    hero$.ft += dt; if (hero$.ft > 0.11) { hero$.ft = 0; hero$.frame = (hero$.frame + 1) % 4; }
  } else hero$.frame = 0;
  const np = nearPlace();
  if (np !== talk) { talk = np; if (np) sfx(660, .05); }
}

function draw() {
  sky(t);
  // back-to-front: tall structures first
  PLACES.forEach(p => DRAW[p.id](p, t));
  plaza(t);
  const near = nearPlace();
  // actors sorted by y
  const actors = PLACES.map(p => ({ y: BASE + 12, draw: () => KEEPERS[p.id](p.npcX, BASE + 12, t) }));
  PIGEONS.forEach(pg => actors.push({ y: pg.y, draw: () => { const f = pg.fly ? (Math.sin(t * 30) > 0 ? -1 : 1) : 0; R(pg.x - 2, pg.y - 3, 4, 3, "#9ca3af"); P(pg.x + 2, pg.y - 4, "#6b7280"); if (pg.fly) { R(pg.x - 4, pg.y - 3 + f, 2, 1, "#d1d5db"); R(pg.x + 2, pg.y - 3 + f, 2, 1, "#d1d5db"); } else if (Math.sin(t * 4 + pg.p) > .7) P(pg.x + 3, pg.y - 2, "#6b7280"); } }));
  if (!entering) actors.push({ y: hero$.y, draw: () => hero(hero$.x, hero$.y, hero$.frame, hero$.face) });
  actors.sort((a, b) => a.y - b.y).forEach(a => a.draw());
  if (entering) { const k = Math.min(1, enterT / .8); hero(hero$.x, hero$.y - k * 10, Math.floor(enterT * 8), "u", 1 - Math.max(0, (enterT - .4) / .5)); }
  PLACES.forEach(p => banner(p, t, p === near));
  // speech bubble from the keeper
  if (near && !entering) {
    const text = near.line, w = Math.min(160, text.length * 4 + 10), bx = Math.max(4, Math.min(VW - w - 4, near.npcX - w / 2)), by = BASE - 28;
    R(bx, by, w, 22, "#fffbeb"); R(bx, by + 22, w, 1, "#000"); poly([[near.npcX - 3, by + 22], [near.npcX + 3, by + 22], [near.npcX, by + 27]], "#fffbeb");
    ctx.fillStyle = "#7c2d12"; ctx.font = `4px ${PX}`; ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(near.keeper + ":", bx + 4, by + 3);
    ctx.fillStyle = "#111"; wrap(text, bx + 4, by + 10, w - 8, 5);
  }
  // bottom bar
  R(0, VH - 16, VW, 16, "rgba(10,4,20,.8)");
  ctx.font = `5px ${PX}`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
  if (near) { ctx.fillStyle = near.color; ctx.fillText(`${near.name}  -  ${best(near)}  -  PRESS UP TO ENTER`, VW / 2, VH - 8); }
  else { ctx.fillStyle = "#fde68a"; ctx.fillText(started ? "WALK TO A PLACE AND MEET ITS KEEPER" : "MINI ARCADE  -  ARROWS / WASD TO WALK  -  OR TAP A PLACE", VW / 2, VH - 8); }
  if (entering) {
    const f = Math.max(0, (enterT - .6) / .6); R(0, 0, VW, VH, `rgba(0,0,0,${Math.min(1, f)})`);
    if (f > .4) { ctx.fillStyle = entering.color; ctx.font = `10px ${PX}`; ctx.fillText(entering.name, VW / 2, VH / 2 - 6); ctx.fillStyle = "#fff"; ctx.font = `5px ${PX}`; ctx.fillText("LOADING" + ".".repeat(Math.floor(t * 4) % 4), VW / 2, VH / 2 + 10); }
  }
  if (fadeIn > 0) R(0, 0, VW, VH, `rgba(0,0,0,${Math.min(1, fadeIn)})`);
}
function wrap(text, x, y, maxW, lh) {
  const words = text.split(" "); let line = "";
  words.forEach(wd => { const test = line ? line + " " + wd : wd; if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, y); line = wd; y += lh; } else line = test; });
  ctx.fillText(line, x, y);
}

let last = performance.now();
function frame(now) { const dt = Math.min((now - last) / 1000, .05); last = now; update(dt); draw(); requestAnimationFrame(frame); }

addEventListener("keydown", e => {
  keys[e.key] = true;
  if (e.key.startsWith("Arrow") || e.key === " ") e.preventDefault();
  if (["Enter", " ", "e", "E"].includes(e.key) || ((e.key === "ArrowUp" || e.key === "w" || e.key === "W") && nearPlace() && hero$.y <= BASE + 16)) { started = true; const p = nearPlace(); if (p) enter(p); }
});
addEventListener("keyup", e => keys[e.key] = false);
cv.addEventListener("pointerdown", e => {
  started = true;
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * VW / r.width, y = (e.clientY - r.top) * VH / r.height;
  const p = y < BASE + 20 ? PLACES.find(p => x >= p.x && x <= p.x + p.w) : null;
  if (p) { hero$.target = [p.door, BASE + 14]; hero$.then = p; }
  else { hero$.target = [Math.max(8, Math.min(VW - 8, x)), Math.max(BASE + 12, Math.min(VH - 4, y))]; hero$.then = null; }
});
document.querySelectorAll("[data-k]").forEach(b => {
  const k = b.dataset.k;
  const on = e => { e.preventDefault(); started = true; if (k === "go") { const p = nearPlace(); if (p) enter(p); } else keys[k] = true; };
  const off = () => keys[k] = false;
  b.addEventListener("pointerdown", on); ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, off));
});
const quick = document.getElementById("quick");
if (quick) { quick.innerHTML = PLACES.map(p => `<button style="border-color:${p.color};color:${p.color}" data-go="${p.id}">${p.name}${p.isNew ? " (NEW)" : ""}</button>`).join("");
  quick.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { started = true; const p = PLACES.find(q => q.id === b.dataset.go); hero$.target = [p.door, BASE + 14]; hero$.then = p; }); }
document.fonts && document.fonts.load(`8px ${PX}`);
requestAnimationFrame(frame);
})();
