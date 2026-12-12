// Mini Arcade street world: walk the character to a house and step inside to play.
(() => {
const VW = 480, VH = 270, GROUND = 222;
const cv = document.getElementById("world"), ctx = cv.getContext("2d");
cv.width = VW; cv.height = VH; ctx.imageSmoothingEnabled = false;
const PX = "'Press Start 2P', monospace";

const GAMES = [
  { id: "momo-maze", name: "MOMO MAZE", sign: "MOMO", color: "#ffd23f", wall: "#7f1d1d", roof: "#3f0d0d", kind: "momo" },
  { id: "pool", name: "8-BALL POOL", sign: "POOL", color: "#22ff88", wall: "#14532d", roof: "#052e16", kind: "pool" },
  { id: "brick-breaker", name: "BRICK BREAKER", sign: "BRICKS", color: "#ff8a1f", wall: "#9a3412", roof: "#431407", kind: "brick" },
  { id: "paddle-duel", name: "PADDLE DUEL", sign: "DUEL", color: "#22e4ff", wall: "#164e63", roof: "#082f49", kind: "duel" },
  { id: "kite-run", name: "KITE RUN", sign: "KITES", color: "#ff2e88", wall: "#831843", roof: "#3b0a24", kind: "kite" },
  { id: "minefield", name: "MINEFIELD", sign: "MINES", color: "#b46bff", wall: "#3b2563", roof: "#1e1038", kind: "mine" },
];
const HOUSE_W = 112, GAP = 178, START = 210;
GAMES.forEach((g, i) => { g.x = START + i * GAP; g.door = g.x + HOUSE_W / 2; });
const WORLD_W = START + GAMES.length * GAP + 120;

function best(g) {
  if (g.id === "minefield") { const t = [0, 1, 2].map(l => localStorage.getItem("arcade-best-minefield-" + l)).filter(Boolean); return t.length ? "BEST " + Math.min(...t) + "S" : ""; }
  const b = localStorage.getItem("arcade-best-" + g.id);
  return b ? (g.id === "pool" || g.id === "paddle-duel" ? "WINS " : "HI ") + b : "";
}

// ---------------- the main character ----------------
// Upper body, facing right. H hair, h hair shine, S skin, s skin shade, E eye, J jacket, j jacket shine
const SIDE = [
  ".....HHHHH......",
  "....HHHHHHH.....",
  "...HHHhHHHHH....",
  "...HHHHHHSSSH...",
  "...HHHHHSSESS...",
  "..HHHHHHSSSSS...",
  "..HHHHHHHSSs....",
  "..HHHHHHHJJ.....",
  "..HHHHJJJJJJ....",
  "..HHHJJJJJjJ....",
  "...HHJJJJJjJ....",
  "...HHJJJJJjJ....",
  "....HJJJJJJJ....",
  ".....JJJJJJJ....",
  ".....PPPPPPP....",
];
const BACK = [
  ".....HHHHHH.....",
  "....HHHHHHHH....",
  "...HHHHhHHHHH...",
  "...HHHHHHHHHH...",
  "...HHHHHHHHHH...",
  "...HHHHHHHHHH...",
  "...HHHHHHHHHH...",
  "..JHHHHHHHHHHJ..",
  "..JHHHHHHHHHHJ..",
  "..JJHHHHHHHHJJ..",
  "..JJHHHHHHHHJJ..",
  "..SJJHHHHHHJJS..",
  "...JJJJHHJJJJ...",
  "....JJJJJJJJ....",
  "....PPPPPPPP....",
];
const PAL = { H: "#0b0b10", h: "#34344a", S: "#e2ad80", s: "#b9835a", E: "#111", J: "#141419", j: "#2c2c38", P: "#0a0a0d" };
function px(x, y, c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); }
function drawRows(rows, ox, oy, flip) {
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (PAL[ch]) px(flip ? ox + 15 - x : ox + x, oy + y, PAL[ch]); }));
}
function leg(ox, oy, hipX, footDX, liftY, flip, shade) {
  const X = v => (flip ? ox + 15 - v : ox + v);
  for (let t = 0; t < 8; t++) {
    const x = Math.round(hipX + footDX * t / 7);
    px(X(x), oy + t, shade); px(X(x + 1), oy + t, shade);
  }
  const fx = Math.round(hipX + footDX), fy = oy + 8 - liftY;
  for (let k = 0; k < 4; k++) { px(X(fx + k - 1), fy, "#0a0a0a"); px(X(fx + k - 1), fy + 1, "#e5e5e5"); }
}
function arm(ox, oy, swing, flip) {
  const X = v => (flip ? ox + 15 - v : ox + v);
  for (let t = 0; t < 5; t++) { const x = Math.round(9 + swing * t / 4); px(X(x), oy + 9 + t, t === 4 ? "#2c2c38" : "#1d1d26"); }
  const hx = Math.round(9 + swing); px(X(hx), oy + 14, PAL.S);
}
function drawMC(x, y, frame, facing, back, bob) {
  // x = centre of feet, y = ground
  ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.scale(2, 2);
  const ox = -8, oy = -25 + (bob || 0), flip = facing < 0;
  ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(ox + 3, 0, 10, 1);
  if (back) {
    drawRows(BACK, ox, oy, false);
    leg(ox, oy + 15, 5, 0, frame % 2, false, "#0a0a0d"); leg(ox, oy + 15, 9, 0, (frame + 1) % 2, false, "#121216");
    ctx.restore(); return;
  }
  const stride = [0, 3, 0, -3][frame % 4];
  leg(ox, oy + 15, 6, -stride, stride < 0 ? 1 : 0, flip, "#050507");  // back leg
  arm(ox, oy, stride * 0.6, flip);
  drawRows(SIDE, ox, oy, flip);
  // hair sways while walking
  if (stride) { const hx = flip ? ox + 15 - 2 : ox + 2; px(hx + (stride > 0 ? 0 : flip ? 1 : -1), oy + 11, PAL.H); }
  leg(ox, oy + 15, 7, stride, stride > 0 ? 1 : 0, flip, "#101014");    // front leg
  ctx.restore();
}

// ---------------- scenery ----------------
const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
const STARS = Array.from({ length: 90 }, () => [rnd() * VW, rnd() * 140, rnd()]);
const CITY = Array.from({ length: 40 }, (_, i) => ({ x: i * 42, w: 26 + rnd() * 20, h: 30 + rnd() * 50, lit: Array.from({ length: 12 }, () => rnd() < .35) }));
const FIREFLIES = Array.from({ length: 22 }, () => ({ x: rnd() * WORLD_W, y: 120 + rnd() * 90, p: rnd() * 6 }));
const FLAG_COLORS = ["#2563eb", "#f5f5f5", "#dc2626", "#16a34a", "#facc15"];

function sky(t) {
  const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, "#0a0322"); g.addColorStop(0.55, "#2a0b4a"); g.addColorStop(0.85, "#7a1d5a"); g.addColorStop(1, "#ff6a3d");
  ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  STARS.forEach(([x, y, b]) => { ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + b) + b * 9)); px(x, y, "#fff"); }); ctx.globalAlpha = 1;
  // moon
  ctx.fillStyle = "#fff4d6"; ctx.beginPath(); ctx.arc(400, 40, 16, 0, 7); ctx.fill();
  ctx.fillStyle = "#e8dcb8"; ctx.fillRect(394, 34, 4, 3); ctx.fillRect(404, 44, 3, 3);
}
function mountains(cam) {
  const off = -(cam * 0.12) % 480;
  for (let k = -1; k < 2; k++) {
    const b = off + k * 480;
    ctx.fillStyle = "#3b2a6b";
    ctx.beginPath(); ctx.moveTo(b, 170);
    [[40, 120], [80, 150], [130, 95], [190, 145], [240, 110], [300, 150], [350, 88], [420, 140], [480, 170]].forEach(([x, y]) => ctx.lineTo(b + x, y));
    ctx.lineTo(b + 480, 200); ctx.lineTo(b, 200); ctx.fill();
    ctx.fillStyle = "#e9e4ff";
    [[130, 95], [350, 88], [240, 110]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(b + x - 12, y + 12); ctx.lineTo(b + x, y); ctx.lineTo(b + x + 12, y + 12); ctx.lineTo(b + x + 5, y + 9); ctx.lineTo(b + x, y + 13); ctx.lineTo(b + x - 5, y + 9); ctx.fill(); });
  }
}
function city(cam) {
  const off = -(cam * 0.3);
  CITY.forEach(c => {
    let x = ((c.x + off) % 1680 + 1680) % 1680 - 100; if (x > VW) return;
    ctx.fillStyle = "#1a0d33"; ctx.fillRect(x, 200 - c.h, c.w, c.h);
    c.lit.forEach((on, i) => { if (on) { const wx = x + 4 + (i % 3) * 7, wy = 204 - c.h + Math.floor(i / 3) * 9; if (wy < 196) { ctx.fillStyle = "#ffcf6b"; ctx.fillRect(wx, wy, 3, 4); } } });
  });
}
function ground(cam) {
  ctx.fillStyle = "#140c26"; ctx.fillRect(0, 198, VW, GROUND - 198);
  ctx.fillStyle = "#1d1236"; for (let x = -((cam * 0.6) % 24); x < VW; x += 24) ctx.fillRect(x, 198, 22, 2);
  ctx.fillStyle = "#1c1430"; ctx.fillRect(0, GROUND, VW, VH - GROUND);
  ctx.fillStyle = "#2a1f45"; ctx.fillRect(0, GROUND, VW, 3);
  for (let x = -((cam) % 16); x < VW; x += 16) { ctx.fillStyle = "#251a3d"; ctx.fillRect(x, GROUND + 8, 14, 5); ctx.fillRect(x + 8, GROUND + 16, 14, 5); ctx.fillRect(x, GROUND + 24, 14, 5); }
  ctx.fillStyle = "#3a2e5c"; for (let x = -((cam * 1) % 40); x < VW; x += 40) ctx.fillRect(x, GROUND + 34, 20, 2);
}
function lamp(x, t) {
  ctx.fillStyle = "#0e0a1c"; ctx.fillRect(x, GROUND - 60, 3, 60); ctx.fillRect(x - 6, GROUND - 60, 15, 3);
  const flick = 0.85 + Math.sin(t * 13 + x) * 0.05;
  const g = ctx.createRadialGradient(x - 4, GROUND - 54, 1, x - 4, GROUND - 54, 46); g.addColorStop(0, `rgba(255,207,107,${0.45 * flick})`); g.addColorStop(1, "rgba(255,207,107,0)");
  ctx.fillStyle = g; ctx.fillRect(x - 50, GROUND - 100, 92, 100);
  ctx.fillStyle = "#ffe8a3"; ctx.fillRect(x - 6, GROUND - 57, 5, 4);
}
function flags(x1, x2, t) {
  const y = GROUND - 118;
  ctx.strokeStyle = "#555"; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = x1; x <= x2; x += 2) { const sag = Math.sin((x - x1) / (x2 - x1) * Math.PI) * 14; x === x1 ? ctx.moveTo(x, y + sag) : ctx.lineTo(x, y + sag); }
  ctx.stroke();
  for (let x = x1 + 6, i = 0; x < x2 - 4; x += 9, i++) {
    const sag = Math.sin((x - x1) / (x2 - x1) * Math.PI) * 14, w = Math.sin(t * 3 + i) * 1.5;
    ctx.fillStyle = FLAG_COLORS[i % 5]; ctx.fillRect(x, y + sag + 1, 6, 7 + w);
  }
}

// ---------------- houses ----------------
function neon(text, x, y, color, size, t) {
  ctx.font = `${size}px ${PX}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const flick = Math.sin(t * 20 + x) > 0.97 ? 0.4 : 1;
  ctx.globalAlpha = flick; ctx.shadowColor = color; ctx.shadowBlur = 8; ctx.fillStyle = color; ctx.fillText(text, x, y); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
}
function windowLight(x, y, w, h, color) { ctx.fillStyle = "#120a22"; ctx.fillRect(x - 1, y - 1, w + 2, h + 2); ctx.fillStyle = color; ctx.globalAlpha = .85; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; ctx.fillStyle = "#120a22"; ctx.fillRect(x + w / 2, y, 1, h); ctx.fillRect(x, y + h / 2, w, 1); }

function house(g, sx, t, open, near) {
  const W = HOUSE_W, H = g.kind === "kite" ? 130 : 104, top = GROUND - H, cx = sx + W / 2;
  // walls
  ctx.fillStyle = g.wall; ctx.fillRect(sx, top, W, H);
  ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(sx, top, 4, H); ctx.fillRect(sx + W - 4, top, 4, H);
  if (g.kind === "brick") for (let y = top + 2; y < GROUND; y += 6) for (let x = sx + ((y / 6) % 2 ? 0 : 6); x < sx + W - 4; x += 12) { ctx.fillStyle = "#7c2d12"; ctx.fillRect(x, y, 11, 5); }
  if (g.kind === "pool") { ctx.fillStyle = "#166534"; for (let y = top; y < GROUND; y += 8) ctx.fillRect(sx, y, W, 1); }
  if (g.kind === "mine") { for (let x = sx; x < sx + W; x += 10) { ctx.fillStyle = "#facc15"; ctx.fillRect(x, GROUND - 10, 5, 10); ctx.fillStyle = "#111"; ctx.fillRect(x + 5, GROUND - 10, 5, 10); } }
  // roofs
  ctx.fillStyle = g.roof;
  if (g.kind === "momo" || g.kind === "kite") { // pagoda tiers
    const tiers = g.kind === "kite" ? 3 : 2;
    for (let k = 0; k < tiers; k++) {
      const ty = top - k * 18, inset = k * 14;
      ctx.beginPath(); ctx.moveTo(sx - 10 + inset, ty + 4); ctx.lineTo(sx + W + 10 - inset, ty + 4); ctx.lineTo(sx + W - 14 - inset, ty - 14); ctx.lineTo(sx + 14 + inset, ty - 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#facc15"; ctx.fillRect(sx - 10 + inset, ty + 3, W + 20 - inset * 2, 2); ctx.fillStyle = g.roof;
    }
    ctx.fillStyle = "#facc15"; ctx.fillRect(cx - 1, top - tiers * 18 - 10, 3, 10);
  } else if (g.kind === "duel" || g.kind === "pool") { // flat roof with rail
    ctx.fillRect(sx - 6, top - 6, W + 12, 8); ctx.fillStyle = "#000"; for (let x = sx - 4; x < sx + W + 6; x += 8) ctx.fillRect(x, top - 14, 2, 8); ctx.fillRect(sx - 6, top - 14, W + 12, 2);
  } else { // pitched roof
    ctx.beginPath(); ctx.moveTo(sx - 10, top + 2); ctx.lineTo(cx, top - 34); ctx.lineTo(sx + W + 10, top + 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.beginPath(); ctx.moveTo(sx - 10, top + 2); ctx.lineTo(cx, top - 34); ctx.lineTo(cx, top + 2); ctx.fill();
  }
  // windows
  const wl = g.kind === "mine" ? "#b46bff" : "#ffcf6b";
  windowLight(sx + 12, top + 34, 18, 16, wl); windowLight(sx + W - 30, top + 34, 18, 16, wl);
  if (g.kind === "kite") { windowLight(cx - 8, top + 8, 16, 14, wl); }
  // door
  const dw = 28, dh = 54, dx = cx - dw / 2, dy = GROUND - dh;
  ctx.fillStyle = "#0b0614"; ctx.fillRect(dx - 2, dy - 2, dw + 4, dh + 2);
  if (open > 0) {
    const gl = ctx.createLinearGradient(0, dy, 0, GROUND); gl.addColorStop(0, g.color); gl.addColorStop(1, "#000");
    ctx.fillStyle = gl; ctx.globalAlpha = Math.min(1, open); ctx.fillRect(dx, dy, dw, dh); ctx.globalAlpha = 1;
    ctx.fillStyle = "#3b2418"; ctx.fillRect(dx, dy, Math.max(2, dw * (1 - open)), dh);
  } else {
    ctx.fillStyle = "#5b3a24"; ctx.fillRect(dx, dy, dw, dh); ctx.fillStyle = "#4a2e1c"; ctx.fillRect(dx + 3, dy + 4, 10, 20); ctx.fillRect(dx + 15, dy + 4, 10, 20); ctx.fillRect(dx + 3, dy + 28, 10, 22); ctx.fillRect(dx + 15, dy + 28, 10, 22);
    ctx.fillStyle = "#facc15"; ctx.fillRect(dx + dw - 6, dy + 27, 3, 3);
  }
  // decorations per game
  if (g.kind === "momo") { // steamer basket + steam
    ctx.fillStyle = "#d6a35c"; ctx.fillRect(sx + W - 20, GROUND - 12, 14, 12); ctx.fillStyle = "#b07d3a"; ctx.fillRect(sx + W - 20, GROUND - 7, 14, 1);
    for (let k = 0; k < 3; k++) { const s = (t * 14 + k * 9) % 26; ctx.globalAlpha = 1 - s / 26; ctx.fillStyle = "#fff"; ctx.fillRect(sx + W - 16 + k * 4 + Math.sin(t * 3 + k) * 2, GROUND - 14 - s, 2, 2); } ctx.globalAlpha = 1;
  }
  if (g.kind === "pool") { ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(cx, top + 18, 9, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, top + 18, 4, 0, 7); ctx.fill(); ctx.fillStyle = "#111"; ctx.font = `6px ${PX}`; ctx.textAlign = "center"; ctx.fillText("8", cx + .5, top + 19); }
  if (g.kind === "duel") { ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(cx - 6, top + 18, 7, 0, 7); ctx.fill(); ctx.fillStyle = "#a16207"; ctx.fillRect(cx - 3, top + 22, 3, 8); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx + 9, top + 14, 3, 0, 7); ctx.fill(); }
  if (g.kind === "kite") { // kites flying from the roof
    [[-78, -18, "#ff2e88"], [80, -28, "#22e4ff"]].forEach(([kx, ky, c], k) => {
      const bx = cx + kx + Math.sin(t * 1.5 + k) * 6, by = top + ky + Math.cos(t * 2 + k) * 4;
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.moveTo(cx + (bx > cx ? 40 : -40), GROUND - 60); ctx.lineTo(bx, by + 8); ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 7, by + 7); ctx.lineTo(bx, by + 14); ctx.lineTo(bx - 7, by + 7); ctx.fill();
    });
  }
  if (g.kind === "mine") { ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(cx, top + 14, 7, 0, 7); ctx.fill(); ctx.fillStyle = "#f97316"; ctx.fillRect(cx + 4, top + 4, 2, 4); if (Math.sin(t * 12) > 0) px(cx + 5, top + 3, "#ffd23f"); }
  if (g.kind === "brick") { ["#ef4444", "#facc15", "#22c55e", "#3b82f6"].forEach((c, k) => { ctx.fillStyle = c; ctx.fillRect(cx - 20 + k * 10, top + 12, 9, 5); }); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx + Math.sin(t * 2) * 16, top + 24 + Math.abs(Math.cos(t * 4)) * -4, 2, 0, 7); ctx.fill(); }
  // neon sign + score
  const signY = g.kind === "kite" ? top - 66 : g.kind === "momo" ? top - 46 : g.kind === "duel" || g.kind === "pool" ? top - 24 : top - 44;
  ctx.fillStyle = "rgba(5,2,15,.85)"; const sw = g.sign.length * 8 + 12; ctx.fillRect(cx - sw / 2, signY - 8, sw, 15);
  ctx.strokeStyle = g.color; ctx.strokeRect(cx - sw / 2 + .5, signY - 7.5, sw - 1, 14);
  neon(g.sign, cx, signY, g.color, 8, t);
  const b = best(g); if (b) neon(b, cx, top + 26, "#ffffff", 5, t);
  // door glow + prompt
  if (near) {
    const gg = ctx.createRadialGradient(cx, GROUND - 16, 2, cx, GROUND - 16, 40); gg.addColorStop(0, g.color + "66"); gg.addColorStop(1, g.color + "00");
    ctx.fillStyle = gg; ctx.fillRect(cx - 40, GROUND - 56, 80, 56);
  }
}

// ---------------- state ----------------
const params = new URLSearchParams(location.search);
const from = GAMES.find(g => g.id === params.get("from"));
const mc = { x: from ? from.door : 70, facing: 1, frame: 0, ft: 0, moving: false, target: null };
let cam = 0, t = 0, entering = null, enterT = 0, exiting = from ? 1 : 0, keys = {}, started = !!from;
if (from) history.replaceState(null, "", location.pathname);

const nearHouse = () => GAMES.find(g => Math.abs(mc.x - g.door) < 14);

function enter(g) {
  if (entering) return;
  if (Math.abs(mc.x - g.door) > 3) { mc.target = g.door; mc.enterAfter = g; return; }
  entering = g; enterT = 0; mc.target = null; beep(660, .08); setTimeout(() => beep(880, .1), 90);
}

// tiny sound effects
let actx = null;
function beep(f, d) {
  try { actx = actx || new AudioContext(); const o = actx.createOscillator(), gn = actx.createGain(); o.type = "square"; o.frequency.value = f;
    gn.gain.setValueAtTime(.06, actx.currentTime); gn.gain.exponentialRampToValueAtTime(.001, actx.currentTime + d); o.connect(gn).connect(actx.destination); o.start(); o.stop(actx.currentTime + d); } catch (e) {}
}

function update(dt) {
  t += dt;
  if (exiting > 0) { exiting -= dt * 1.4; mc.facing = 1; }
  if (entering) {
    enterT += dt;
    if (enterT > 1.5 && !entering.gone) { entering.gone = true; location.href = entering.id + "/"; }
    return;
  }
  let dir = 0;
  if (keys.ArrowLeft || keys.a || keys.A || keys.left) dir -= 1;
  if (keys.ArrowRight || keys.d || keys.D || keys.right) dir += 1;
  if (dir) { mc.target = null; mc.enterAfter = null; started = true; }
  else if (mc.target !== null) {
    const d = mc.target - mc.x; dir = Math.abs(d) < 2 ? 0 : Math.sign(d);
    if (!dir) { mc.x = mc.target; mc.target = null; if (mc.enterAfter) { const g = mc.enterAfter; mc.enterAfter = null; enter(g); } }
  }
  mc.moving = !!dir;
  if (dir) { mc.facing = dir; mc.x = Math.max(20, Math.min(WORLD_W - 20, mc.x + dir * 72 * dt)); mc.ft += dt; if (mc.ft > 0.11) { mc.ft = 0; mc.frame = (mc.frame + 1) % 4; if (mc.frame % 2) beep(90 + Math.random() * 20, .02); } }
  else { mc.frame = 0; }
  const want = Math.max(0, Math.min(WORLD_W - VW, mc.x - VW / 2));
  cam += (want - cam) * Math.min(1, dt * 5);
}

function draw() {
  sky(t); mountains(cam); city(cam);
  ctx.save(); ctx.translate(-Math.round(cam), 0);
  // flags between houses and lamps
  for (let i = 0; i < GAMES.length - 1; i++) flags(GAMES[i].x + HOUSE_W - 4, GAMES[i + 1].x + 4, t);
  ctx.restore();
  ground(cam);
  ctx.save(); ctx.translate(-Math.round(cam), 0);
  for (let i = 0; i <= GAMES.length; i++) lamp(START - 34 + i * GAP, t);
  const near = nearHouse();
  GAMES.forEach(g => {
    if (g.x - cam > VW + 40 || g.x + HOUSE_W - cam < -40) return;
    const open = entering === g ? Math.min(1, enterT * 2.5) : from === g && exiting > 0 ? exiting : 0;
    house(g, g.x, t, open, near === g && !entering);
  });
  // welcome post at the start of the street
  ctx.fillStyle = "#3b2418"; ctx.fillRect(34, GROUND - 46, 4, 46);
  ctx.fillStyle = "#0b0614"; ctx.fillRect(14, GROUND - 62, 70, 22); ctx.strokeStyle = "#22e4ff"; ctx.strokeRect(14.5, GROUND - 61.5, 69, 21);
  neon("ARCADE", 49, GROUND - 55, "#22e4ff", 6, t); neon("STREET", 49, GROUND - 46, "#ff2e88", 5, t);
  // fireflies
  FIREFLIES.forEach(f => { const a = (Math.sin(t * 2 + f.p) + 1) / 2; ctx.globalAlpha = a; px(f.x + Math.sin(t + f.p) * 6, f.y + Math.cos(t * .7 + f.p) * 4, "#d9f99d"); }); ctx.globalAlpha = 1;
  // character
  if (entering) {
    const k = Math.min(1, enterT / 0.9), alpha = 1 - Math.max(0, (enterT - 0.5) / 0.5);
    ctx.globalAlpha = Math.max(0, alpha); drawMC(mc.x, GROUND - k * 4, Math.floor(enterT * 8), 1, true, 0); ctx.globalAlpha = 1;
  } else {
    const bob = 0;
    if (exiting > 0) ctx.globalAlpha = 1 - exiting;
    drawMC(mc.x, GROUND, mc.frame, mc.facing, false, bob); ctx.globalAlpha = 1;
    if (near) { // prompt bubble
      const by = GROUND - 64 + Math.sin(t * 6) * 2;
      ctx.fillStyle = "#fff"; ctx.fillRect(mc.x - 22, by - 8, 44, 12); ctx.fillRect(mc.x - 2, by + 4, 4, 3);
      ctx.fillStyle = "#111"; ctx.font = `5px ${PX}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("ENTER", mc.x + 4, by - 1.5); ctx.beginPath(); ctx.moveTo(mc.x - 17, by + 1); ctx.lineTo(mc.x - 13, by - 5); ctx.lineTo(mc.x - 9, by + 1); ctx.fill();
    }
  }
  ctx.restore();
  // HUD
  if (!started) {
    neon("MINI ARCADE", VW / 2, 34, "#ffd23f", 16, t);
    if (Math.floor(t * 2) % 2) neon("ARROWS TO WALK - UP TO ENTER", VW / 2, 58, "#22e4ff", 6, t);
  } else {
    const g = nearHouse();
    if (g && !entering) { ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(0, VH - 22, VW, 22); neon(g.name + "  -  PRESS UP", VW / 2, VH - 11, g.color, 7, t); }
  }
  if (entering) {
    const f = Math.max(0, (enterT - 0.7) / 0.6);
    ctx.fillStyle = `rgba(0,0,0,${Math.min(1, f)})`; ctx.fillRect(0, 0, VW, VH);
    if (f > 0.4) { neon(entering.name, VW / 2, VH / 2 - 6, entering.color, 12, t); neon("LOADING" + ".".repeat(Math.floor(t * 4) % 4), VW / 2, VH / 2 + 14, "#ffffff", 6, t); }
  }
}

let last = performance.now();
function frame(now) { const dt = Math.min((now - last) / 1000, 0.05); last = now; update(dt); draw(); requestAnimationFrame(frame); }

// input: keyboard
addEventListener("keydown", e => {
  keys[e.key] = true;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)) e.preventDefault();
  if (["ArrowUp", "w", "W", "Enter", " ", "e", "E"].includes(e.key)) { started = true; const g = nearHouse(); if (g) enter(g); }
});
addEventListener("keyup", e => keys[e.key] = false);
// input: click/tap a house to walk there and go in, or tap the ground to walk
cv.addEventListener("pointerdown", e => {
  started = true;
  const r = cv.getBoundingClientRect(), wx = (e.clientX - r.left) * VW / r.width + cam, wy = (e.clientY - r.top) * VH / r.height;
  const g = GAMES.find(g => wx > g.x - 8 && wx < g.x + HOUSE_W + 8 && wy > GROUND - 150 && wy < GROUND);
  if (g) { mc.target = g.door; mc.enterAfter = g; } else { mc.target = Math.max(20, Math.min(WORLD_W - 20, wx)); mc.enterAfter = null; }
});
// on-screen buttons
document.querySelectorAll("[data-k]").forEach(b => {
  const k = b.dataset.k;
  const on = e => { e.preventDefault(); started = true; if (k === "up") { const g = nearHouse(); if (g) enter(g); } else keys[k] = true; };
  const off = () => { keys[k] = false; };
  b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
});
// game list under the world (also a quick way in)
const list = document.getElementById("quick");
if (list) list.innerHTML = GAMES.map(g => `<button style="border-color:${g.color};color:${g.color}" data-go="${g.id}">${g.sign}</button>`).join("");
list && list.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { started = true; const g = GAMES.find(x => x.id === b.dataset.go); mc.target = g.door; mc.enterAfter = g; });

document.fonts && document.fonts.load(`8px ${PX}`);
requestAnimationFrame(frame);
})();
