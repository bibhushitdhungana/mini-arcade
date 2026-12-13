// Ambience: paints the room around each game (temple, kitchen, rooftops...) and plays soft background sound.
// Purely decorative. If anything here fails, the game itself keeps running.
(() => { try {
const scene = document.body.dataset.scene || "monastery";
const cv = document.createElement("canvas"); cv.id = "ambience"; document.body.prepend(cv);
const g = cv.getContext("2d");
let W = 0, H = 0, T = 0, stat = null;
const TAU = Math.PI * 2;
let seed = 1; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const lin = (x1, y1, x2, y2, s) => { const r = g.createLinearGradient(x1, y1, x2, y2); s.forEach(([o, c]) => r.addColorStop(o, c)); return r; };
const rad = (x, y, r0, r1, s) => { const r = g.createRadialGradient(x, y, r0, x, y, r1); s.forEach(([o, c]) => r.addColorStop(o, c)); return r; };
const circ = (x, y, r, c) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fillStyle = c; g.fill(); };
const ell = (x, y, rx, ry, c) => { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, TAU); g.fillStyle = c; g.fill(); };
const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const poly = (p, c) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = c; g.fill(); };
const line = (x1, y1, x2, y2, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
const glow = (x, y, r, c, a = 1) => { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = Math.max(0, a); g.fillStyle = rad(x, y, 0, r, [[0, c], [1, "rgba(0,0,0,0)"]]); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
const flame = (x, y, s, t, k) => { const f = Math.sin(t * 13 + k * 7) * s * .25 + Math.sin(t * 7.3 + k) * s * .15;
  poly([[x - s * .35, y], [x + s * .35, y], [x + f, y - s * 1.3]], "#ff8a1f"); poly([[x - s * .18, y], [x + s * .18, y], [x + f * .6, y - s * .75]], "#ffe59a"); };
const P = []; // particles
const flameS = (x, y, s, t, k) => flame(x, y, s, t, k);

// ----- painters: each returns {base(), anim(t)} -----
const S = {
  monastery: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#2a0808"], [.6, "#4a1010"], [1, "#1a0505"]]); g.fillRect(0, 0, W, H);
      g.fillStyle = rad(W / 2, H * .35, 0, H * .8, [[0, "rgba(255,190,90,.28)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, W, H);
      // wall murals: faint repeating lotus
      seed = 4; g.globalAlpha = .12; for (let y = 40; y < H * .7; y += 90) for (let x = 40 + (y / 90 % 2) * 45; x < W; x += 90) { for (let k = 0; k < 8; k++) { g.save(); g.translate(x, y); g.rotate(k / 8 * TAU); ell(0, -12, 5, 12, "#f3c969"); g.restore(); } } g.globalAlpha = 1;
      // pillars with gold capitals
      const cols = Math.max(2, Math.round(W / 420)); for (let i = 0; i <= cols; i++) { const x = (i / cols) * W; if (Math.abs(x - W / 2) < 420) continue;
        g.fillStyle = lin(x - 22, 0, x + 22, 0, [[0, "#5a0c0c"], [.5, "#b4231f"], [1, "#4a0808"]]); g.fillRect(x - 22, 0, 44, H);
        rect(x - 34, H * .12, 68, 16, "#c08a2a"); rect(x - 28, H * .12 + 16, 56, 8, "#1d4ed8"); rect(x - 28, H * .12 + 24, 56, 5, "#16a34a"); }
      // thangka scrolls
      [[W * .12, H * .22], [W * .88, H * .22]].forEach(([x, y]) => { if (W < 900) return;
        rect(x - 70, y - 10, 140, 6, "#3a1a0a"); rect(x - 60, y, 120, 170, "#1d4ed8"); rect(x - 50, y + 10, 100, 140, "#f5e6c8");
        for (let r = 50; r > 4; r -= 9) circ(x, y + 78, r * .8, ["#b91c1c", "#f59e0b", "#0f766e", "#1d4ed8", "#f5e6c8"][(r / 9 | 0) % 5]);
        ell(x, y + 70, 9, 12, "#e8b04a"); circ(x, y + 56, 6, "#e8b04a"); rect(x - 60, y + 170, 120, 10, "#b91c1c"); });
      // altar shelf
      g.fillStyle = lin(0, H * .82, 0, H, [[0, "#5a2a0a"], [1, "#2a1206"]]); g.fillRect(0, H * .82, W, H * .18); rect(0, H * .82, W, 5, "#c08a2a");
    },
    anim(t) {
      const n = Math.floor(W / 60); for (let i = 0; i < n; i++) { const x = 30 + i * (W - 60) / (n - 1), y = H * .82;
        poly([[x - 12, y], [x + 12, y], [x + 8, y + 16], [x - 8, y + 16]], "#d4a23a"); rect(x - 3, y + 16, 6, 8, "#a87a1f"); flame(x, y - 1, 12, t, i); glow(x, y - 8, 60, "rgba(255,170,70,.35)", .6 + Math.sin(t * 9 + i) * .15); }
      if (Math.random() < .25) P.push({ x: W * (Math.random() < .5 ? .08 : .92), y: H * .8, a: 0, k: "smoke" });
    },
  },
  kitchen: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#3a1a0c"], [.5, "#7a4220"], [1, "#2a1206"]]); g.fillRect(0, 0, W, H);
      seed = 8; for (let i = 0; i < 600; i++) { g.globalAlpha = .08; circ(rnd() * W, rnd() * H, rnd() * 3, rnd() < .5 ? "#000" : "#ffd29a"); } g.globalAlpha = 1;
      for (let x = -40; x < W; x += 220) { rect(x, 0, 30, H, "#2a1206"); }
      rect(0, H * .08, W, 26, "#3a1a0a");
      // shelves with copper pots
      [H * .26, H * .5].forEach((y, r) => { rect(0, y, W, 10, "#4a220e"); seed = 20 + r;
        for (let x = 30; x < W; x += 70 + rnd() * 40) { if (Math.abs(x - W / 2) < 480) continue; const s = 16 + rnd() * 14;
          ell(x, y - s, s, s * .85, "#b45f2a"); ell(x - s * .3, y - s * 1.2, s * .3, s * .4, "rgba(255,210,160,.4)"); rect(x - s * .7, y - s * 1.9, s * 1.4, 4, "#7a3a14"); } });
      // garlic and chilli strings
      for (let x = 60; x < W; x += 160) { if (Math.abs(x - W / 2) < 460) continue; line(x, H * .08 + 26, x, H * .2, "#5a3a1a", 1); for (let k = 0; k < 6; k++) ell(x, H * .1 + 30 + k * 12, 4, 7, k % 2 ? "#dc2626" : "#f1e7d0"); }
      g.fillStyle = lin(0, H * .85, 0, H, [[0, "#2a1206"], [1, "#120804"]]); g.fillRect(0, H * .85, W, H * .15);
    },
    anim(t) {
      for (let i = 0; i < 3; i++) { const x = W * (i === 0 ? .06 : i === 1 ? .94 : .5), y = H; glow(x, y, 260, "rgba(255,120,30,.5)", .5 + Math.sin(t * 6 + i) * .08);
        if (i < 2) for (let k = 0; k < 5; k++) flame(x - 40 + k * 20, y, 30, t, k + i * 9); }
      if (Math.random() < .5) P.push({ x: Math.random() * W, y: H, a: 0, k: "ember" });
      if (Math.random() < .3) P.push({ x: W * (Math.random() < .5 ? .1 + Math.random() * .1 : .8 + Math.random() * .1), y: H * .8, a: 0, k: "steam" });
    },
  },
  rooftops: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#3b82c4"], [.6, "#93c5e8"], [1, "#fde2b0"]]); g.fillRect(0, 0, W, H);
      seed = 2; let y = H * .72; const pts = [[0, H]]; for (let x = 0; x <= W; x += 10) { y += (rnd() - .5) * 18; y = Math.max(H * .6, Math.min(H * .78, y)); pts.push([x, y]); } pts.push([W, H]); poly(pts, "#9fb6d0");
      // rooftops
      seed = 11; for (let x = -30; x < W; x += 60 + rnd() * 60) { const h = 50 + rnd() * 90, w = 50 + rnd() * 50, yy = H - h;
        rect(x, yy, w, h, rnd() < .5 ? "#9a3f22" : "#7f3218"); poly([[x - 10, yy], [x + w / 2, yy - 18], [x + w + 10, yy]], "#3a1a0a"); rect(x + 10, yy + 20, 10, 14, "#4a1f0c");
        if (rnd() < .2) { const cx = x + w / 2; for (let k = 0; k < 3; k++) poly([[cx - 40 + k * 10, yy - 20 - k * 26], [cx, yy - 46 - k * 26], [cx + 40 - k * 10, yy - 20 - k * 26]], "#2a1206"); } }
    },
    anim(t) {
      for (let i = 0; i < 4; i++) { const x = ((t * 8 + i * W / 3) % (W + 300)) - 150, y = 60 + i * 50; [[0, 0, 70, 18], [40, -10, 40, 16], [-40, -4, 46, 14]].forEach(([a, b, rx, ry]) => ell(x + a, y + b, rx, ry, "rgba(255,255,255,.7)")); }
      for (let i = 0; i < 9; i++) { const kx = (i * 0.11 + .04) * W + Math.sin(t * .6 + i) * 30, ky = H * (.12 + (i % 4) * .1) + Math.cos(t * .8 + i * 2) * 14, s = .6 + (i % 3) * .25;
        if (Math.abs(kx - W / 2) < 470 && ky > H * .05) continue;
        g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = .8; g.beginPath(); g.moveTo(kx, ky + 14 * s); g.quadraticCurveTo(kx + 30, H * .7, kx + 60, H); g.stroke();
        const c = ["#ec4899", "#f59e0b", "#22c55e", "#3b82f6", "#ef4444"][i % 5];
        poly([[kx, ky - 16 * s], [kx + 13 * s, ky], [kx, ky + 16 * s], [kx - 13 * s, ky]], c); poly([[kx, ky - 16 * s], [kx + 13 * s, ky], [kx, ky]], "rgba(255,255,255,.35)"); }
      for (let k = 0; k < 6; k++) { const bx = (t * 40 + k * 230) % (W + 60) - 30, by = H * .3 + k * 18 + Math.sin(t * 2 + k) * 6, f = Math.sin(t * 10 + k) * 4; g.strokeStyle = "#1e293b"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx - 6, by - f); g.quadraticCurveTo(bx, by, bx + 6, by - f); g.stroke(); }
    },
  },
  belltower: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#2a1640"], [.55, "#a34a4a"], [1, "#f3a05a"]]); g.fillRect(0, 0, W, H);
      g.fillStyle = rad(W / 2, H * .7, 0, H, [[0, "rgba(255,200,120,.35)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, W, H);
      // temple silhouettes
      seed = 5; for (let x = -40; x < W; x += 180 + rnd() * 80) { const cx = x + 60, by = H * .86; rect(cx - 50, by - 60, 100, 60, "#2a1020"); for (let k = 0; k < 3; k++) poly([[cx - 80 + k * 18, by - 60 - k * 40], [cx, by - 100 - k * 40], [cx + 80 - k * 18, by - 60 - k * 40]], "#1e0a18"); rect(cx - 2, by - 210, 4, 40, "#c08a2a"); }
      g.fillStyle = lin(0, H * .85, 0, H, [[0, "#5a4a42"], [1, "#2a201c"]]); g.fillRect(0, H * .85, W, H * .15);
      rect(0, 0, W, 34, "#2a1206"); rect(0, 30, W, 4, "#c08a2a");
    },
    anim(t) {
      const n = Math.floor(W / 70); for (let i = 0; i < n; i++) { const x = 35 + i * 70; if (Math.abs(x - W / 2) < 380) continue; const a = Math.sin(t * 2 + i * .7) * .25; g.save(); g.translate(x, 34); g.rotate(a);
        line(0, 0, 0, 30 + (i % 3) * 14, "#3a2a1a", 1.5); const y = 30 + (i % 3) * 14;
        g.beginPath(); g.moveTo(-8, y); g.quadraticCurveTo(-9, y + 16, -13, y + 22); g.lineTo(13, y + 22); g.quadraticCurveTo(9, y + 16, 8, y); g.closePath(); g.fillStyle = lin(-13, 0, 13, 0, [[0, "#7a4b12"], [.4, "#f3c969"], [1, "#6b4512"]]); g.fill(); g.restore(); }
      for (let k = 0; k < 7; k++) { const x = (t * 50 + k * 200) % (W + 80) - 40, y = H * .25 + Math.sin(t + k * 2) * 40 + k * 20, f = Math.sin(t * 14 + k) * 5;
        ell(x, y, 7, 3.5, "#cbd5e1"); poly([[x - 2, y], [x + 3, y], [x, y - 6 - f]], "#e2e8f0"); }
      const C = ["#2563eb", "#f8fafc", "#dc2626", "#16a34a", "#facc15"];
      for (let row = 0; row < 2; row++) { const y0 = H * (.42 + row * .14); for (let i = 0; i < W / 22; i++) { const x = i * 22, y = y0 + Math.sin(i / (W / 22) * Math.PI) * 30; if (Math.abs(x - W / 2) < 460) continue; const w = Math.sin(t * 3 + i) * 2; poly([[x, y], [x + 14, y], [x + 14 + w, y + 18], [x + w, y + 18]], C[i % 5]); } }
    },
  },
  palace: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#2a0a08"], [.5, "#5a1810"], [1, "#1a0604"]]); g.fillRect(0, 0, W, H);
      // carved lattice panels
      const side = Math.max(0, (W - 980) / 2); [[10, side - 20], [W - side + 10, side - 20]].forEach(([x, w]) => { if (w < 80) return;
        for (let y = 60; y < H - 160; y += 230) { g.fillStyle = "#3a1206"; g.fillRect(x, y, w, 200); g.fillStyle = "#c08a2a"; g.fillRect(x + 8, y + 8, w - 16, 184);
          g.save(); g.beginPath(); g.rect(x + 12, y + 12, w - 24, 176); g.clip(); g.fillStyle = "#2a0a04"; g.fillRect(x, y, w, 200);
          g.strokeStyle = "#e8b04a"; g.lineWidth = 2.5; for (let i = -200; i < w + 200; i += 16) { g.beginPath(); g.moveTo(x + i, y); g.lineTo(x + i + 200, y + 200); g.moveTo(x + i + 200, y); g.lineTo(x + i, y + 200); g.stroke(); }
          g.restore(); } });
      // drapes
      [[0, 1], [W, -1]].forEach(([x, s]) => { for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? "#8a1010" : "#6a0a0a"; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + s * (40 + k * 18), H * .4, x + s * (10 + k * 10), H); g.lineTo(x, H); g.fill(); } });
      rect(0, 0, W, 22, "#c08a2a"); for (let x = 0; x < W; x += 24) circ(x + 12, 11, 5, "#7a4b0a");
      g.fillStyle = lin(0, H * .86, 0, H, [[0, "#3a1a0a"], [1, "#120604"]]); g.fillRect(0, H * .86, W, H * .14);
      for (let x = 0; x < W; x += 60) { rect(x, H * .86, 30, H * .14, "rgba(255,220,150,.04)"); }
    },
    anim(t) {
      const xs = W > 1100 ? [W * .04, W * .96] : [24, W - 24];
      xs.forEach((x, i) => { const y = H * .52; rect(x - 4, y, 8, 50, "#3a1a0a"); rect(x - 10, y - 4, 20, 6, "#c08a2a"); flame(x, y - 4, 26, t, i); glow(x, y - 20, 240, "rgba(255,150,60,.5)", .6 + Math.sin(t * 8 + i) * .1); });
      if (Math.random() < .2) P.push({ x: Math.random() * W, y: -10, a: 0, k: "gold" });
    },
  },
  festival: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#1e1b4b"], [.5, "#7c2d5a"], [1, "#f97316"]]); g.fillRect(0, 0, W, H);
      seed = 9; for (let x = -40; x < W; x += 70 + rnd() * 50) { const h = 120 + rnd() * 140, w = 60 + rnd() * 40; rect(x, H - h, w, h, "#2a1030"); poly([[x - 10, H - h], [x + w / 2, H - h - 20], [x + w + 10, H - h]], "#1a0820"); if (rnd() < .6) rect(x + 14, H - h + 30, 10, 12, "#ffb45c"); }
      rect(0, H * .9, W, H * .1, "#3a1a10");
    },
    anim(t) {
      const C = ["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#f8fafc", "#ec4899"];
      for (let row = 0; row < 3; row++) { const y0 = 30 + row * 60; for (let i = 0; i < W / 26; i++) { const x = i * 26, y = y0 + Math.sin(i / (W / 26) * TAU * 2 + row) * 18; if (Math.abs(x - W / 2) < 400) continue; const w = Math.sin(t * 3 + i + row) * 2.5; poly([[x, y], [x + 18, y], [x + 9 + w, y + 22]], C[(i + row) % 6]); } }
      for (let i = 0; i < W / 22; i++) { const x = i * 22 + 10, b = Math.abs(Math.sin(t * 3 + i * 1.7)) * 6, y = H - 10 - b; if (Math.abs(x - W / 2) < 470 && i % 3) continue;
        ell(x, y - 30, 12, 26, i % 4 ? "#140814" : "#1e0f1e"); circ(x, y - 64, 9, "#140814"); if (i % 5 === 0) { rect(x - 9, y - 76, 18, 5, ["#dc2626", "#facc15", "#16a34a"][i % 3]); } if (i % 7 === 0) { line(x + 6, y - 50, x + 14, y - 90 - b * 2, "#140814", 4); } }
      if (Math.random() < .6) P.push({ x: Math.random() * W, y: -10, a: 0, k: "petal", c: C[Math.floor(Math.random() * 6)] });
    },
  },
  nighttree: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#05031a"], [.6, "#1b1145"], [1, "#0a1a1a"]]); g.fillRect(0, 0, W, H);
      seed = 3; for (let i = 0; i < 260; i++) circ(rnd() * W, rnd() * H * .7, rnd() * 1.3, `rgba(255,255,255,${.3 + rnd() * .6})`);
      circ(W * .82, H * .16, 46, "#fdf6dc"); g.fillStyle = rad(W * .82, H * .16, 40, 260, [[0, "rgba(220,220,255,.25)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, W, H);
      // giant framing roots & branches
      g.fillStyle = "#0a0612";
      [[0, 1], [W, -1]].forEach(([x, s]) => { g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + s * 220, H * .2, x + s * 80, H * .55, x + s * 200, H); g.lineTo(x, H); g.fill();
        for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(x + s * 60, H * (.1 + k * .14)); g.quadraticCurveTo(x + s * (180 + k * 30), H * (.05 + k * .15), x + s * (260 + k * 26), H * (.12 + k * .14)); g.lineWidth = 10 - k; g.strokeStyle = "#0a0612"; g.stroke(); } });
      g.fillStyle = lin(0, H * .8, 0, H, [[0, "rgba(120,80,200,0)"], [1, "rgba(120,80,200,.25)"]]); g.fillRect(0, H * .8, W, H * .2);
    },
    anim(t) {
      for (let i = 0; i < 40; i++) { const x = (i * 137.5 % 1) * W + ((i * 263) % W) + Math.sin(t * .4 + i) * 40, y = ((i * 89) % H) + Math.cos(t * .3 + i * 2) * 30, a = (Math.sin(t * 2 + i) + 1) / 2;
        glow(x % W, y, 14, "rgba(190,255,150,.9)", a * .8); }
      for (let i = 0; i < 6; i++) { const x = W * (.05 + (i % 3) * .05) + (i > 2 ? W * .8 : 0), y = H * (.3 + (i % 3) * .15); const sw = Math.sin(t + i) * 4; line(x, y - 30, x + sw, y, "#2a1a10", 1);
        ell(x + sw, y + 10, 8, 12, i % 2 ? "#f97316" : "#a855f7"); glow(x + sw, y + 10, 50, i % 2 ? "rgba(255,150,60,.7)" : "rgba(180,110,255,.7)", .6 + Math.sin(t * 3 + i) * .2); }
    },
  },

  valley: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#6fb6e8"], [.55, "#bfe3f5"], [1, "#e8f6e0"]]); g.fillRect(0, 0, W, H);
      circ(W * .86, H * .14, 40, "#fff6c9"); glow(W * .86, H * .14, 220, "rgba(255,240,180,.5)");
      seed = 11; for (const [c, base, amp] of [["#9cc5a1", .5, .18], ["#6fae73", .62, .14], ["#4c8f55", .76, .1]]) { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 30) g.lineTo(x, H * base - Math.abs(Math.sin(x / 260 + base * 9)) * H * amp - rnd() * 6); g.lineTo(W, H); g.fillStyle = c; g.fill(); }
      // rice terraces on both sides
      [[0, 1], [W, -1]].forEach(([x0, s]) => { for (let k = 0; k < 7; k++) { const y = H * .62 + k * H * .055, w = W * (.26 - k * .012); g.fillStyle = k % 2 ? "#8bc34a" : "#a5d65a"; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(x0 + s * w * .6, y - 14, x0 + s * w, y + 8); g.lineTo(x0 + s * w, y + H * .06); g.lineTo(x0, y + H * .06); g.fill(); line(x0, y, x0 + s * w * .98, y + 6, "rgba(255,255,255,.45)", 2); } });
      // little houses
      [[W * .08, H * .55], [W * .92, H * .52], [W * .18, H * .6]].forEach(([x, y]) => { rect(x - 18, y - 16, 36, 22, "#f2e3c6"); rect(x - 18, y - 2, 36, 8, "#b45309"); poly([[x - 24, y - 16], [x, y - 34], [x + 24, y - 16]], "#7c2d12"); rect(x - 4, y - 8, 8, 14, "#3b2412"); });
    },
    anim(t) {
      for (let i = 0; i < 3; i++) { const x = ((t * 14 + i * 400) % (W + 300)) - 150, y = H * (.12 + i * .07); g.globalAlpha = .9; for (const [dx, r] of [[0, 26], [24, 32], [52, 22]]) circ(x + dx, y, r, "#fff"); g.globalAlpha = 1; }
      for (let i = 0; i < 2; i++) { const x0 = i ? W * .9 : W * .1, y0 = H * .3; line(x0 - 90, y0, x0 + 90, y0 + 20, "rgba(60,40,20,.6)", 1); ["#1d4ed8", "#f8fafc", "#dc2626", "#16a34a", "#facc15"].forEach((c, k) => { for (let j = 0; j < 2; j++) { const f = (k * 2 + j + .5) / 10, x = x0 - 90 + 180 * f, y = y0 + 20 * f + 2, sw = Math.sin(t * 3 + k + j) * 3; poly([[x - 7, y], [x + 7, y], [x + 7 + sw, y + 16], [x - 7 + sw, y + 16]], c); } }); }
      if (Math.random() < .06) P.push({ x: Math.random() < .5 ? Math.random() * W * .2 : W * (.8 + Math.random() * .2), y: H * (.5 + Math.random() * .4), a: 0, k: "fly", c: ["#facc15", "#f472b6", "#fb923c"][Math.random() * 3 | 0] });
    },
  },
  river: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#f6b26b"], [.35, "#fde2b4"], [.5, "#a8d8e8"], [1, "#2f7c96"]]); g.fillRect(0, 0, W, H);
      g.fillStyle = "#6b8f5e"; g.beginPath(); g.moveTo(0, H * .46); for (let x = 0; x <= W; x += 40) g.lineTo(x, H * .44 - Math.abs(Math.sin(x / 180)) * 50); g.lineTo(W, H * .5); g.lineTo(0, H * .5); g.fill();
      // ghat steps on both sides
      [[0, 1], [W, -1]].forEach(([x0, s]) => { for (let k = 0; k < 9; k++) { const y = H * .5 + k * H * .045, w = W * (.24 - k * .018); rect(s > 0 ? x0 : x0 - w, y, w, H * .045, k % 2 ? "#c9a27a" : "#dbb88f"); rect(s > 0 ? x0 : x0 - w, y, w, 3, "rgba(255,255,255,.35)"); }
        const tx = x0 + s * W * .09, ty = H * .5; rect(tx - 22, ty - 70, 44, 70, "#e7d3b0"); for (let k = 0; k < 4; k++) poly([[tx - 34 + k * 6, ty - 70 - k * 16], [tx + 34 - k * 6, ty - 70 - k * 16], [tx + 24 - k * 6, ty - 84 - k * 16], [tx - 24 + k * 6, ty - 84 - k * 16]], "#9a3412"); circ(tx, ty - 140, 6, "#facc15"); rect(tx - 7, ty - 30, 14, 30, "#3b2412"); });
    },
    anim(t) {
      for (let i = 0; i < 40; i++) { const y = H * .55 + (i % 10) * H * .045, x = ((i * 137 + t * (20 + (i % 5) * 8)) % (W + 80)) - 40; g.globalAlpha = .35; line(x, y, x + 30, y, "#e0f7ff", 2); } g.globalAlpha = 1;
      for (let i = 0; i < 12; i++) { const s = i < 6, x = s ? W * (.03 + i * .03) : W * (.97 - (i - 6) * .03), y = H * (.62 + (i % 3) * .1) + Math.sin(t * 1.5 + i) * 3; glow(x, y, 30, "rgba(255,170,60,.7)", .6 + Math.sin(t * 7 + i) * .15); poly([[x - 7, y], [x + 7, y], [x + 4, y + 5], [x - 4, y + 5]], "#9a3412"); flameS(x, y, 7, t, i); }
    },
  },
  snow: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#3b6fa8"], [.6, "#a9c9e6"], [1, "#eef5fb"]]); g.fillRect(0, 0, W, H);
      seed = 5; for (const [c, sn, base, amp, f] of [["#7f9cbc", "#f1f6fb", .55, .35, 300], ["#5d7a99", "#e3ecf5", .7, .28, 210]]) { const pts = []; for (let x = 0; x <= W + 60; x += 60) pts.push([x, H * base - Math.abs(Math.sin(x / f + base * 7)) * H * amp - rnd() * 20]); g.beginPath(); g.moveTo(0, H); pts.forEach(p => g.lineTo(...p)); g.lineTo(W, H); g.fillStyle = c; g.fill();
        pts.forEach((p, i) => { if (i && p[1] < H * (base - amp * .55)) poly([[p[0] - 40, p[1] + 34], [p[0], p[1]], [p[0] + 40, p[1] + 34], [p[0] + 14, p[1] + 26], [p[0] - 10, p[1] + 38]], sn); }); }
      rect(0, H * .86, W, H * .14, "#f4f8fc"); for (const x of [W * .08, W * .93]) { line(x, H * .86, x, H * .4, "#5b4636", 3); }
    },
    anim(t) {
      const x1 = W * .08, x2 = W * .93, y = H * .4; ["#1d4ed8", "#f8fafc", "#dc2626", "#16a34a", "#facc15"].forEach((c, k) => { for (let j = 0; j < 3; j++) { const f = (k * 3 + j + .5) / 15, x = x1 + (x2 - x1) * f; if (Math.abs(x - W / 2) < 470) continue; const yy = y + Math.sin(f * Math.PI) * 50 + 2, sw = Math.sin(t * 4 + k * 3 + j) * 4; poly([[x - 8, yy], [x + 8, yy], [x + 8 + sw, yy + 18], [x - 8 + sw, yy + 18]], c); } });
      if (Math.random() < .9) P.push({ x: Math.random() * W, y: -5, a: 0, k: "snow", r: .8 + Math.random() * 2.2 });
    },
  },
  stupa: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#8ec5ea"], [.7, "#dff0fa"], [1, "#efe6d4"]]); g.fillRect(0, 0, W, H);
      rect(0, H * .8, W, H * .2, "#d9cbb0"); for (let x = 0; x < W; x += 50) line(x, H * .8, x - 30, H, "rgba(120,100,70,.2)", 1);
      [[W * .1, 1], [W * .9, 1]].forEach(([x]) => { if (W < 1100) return; const y = H * .8; ell(x, y - 60, 120, 80, "#fbfaf6"); g.fillStyle = "#fbfaf6"; g.fillRect(x - 130, y - 62, 260, 62); rect(x - 140, y - 6, 280, 10, "#e5ded0");
        rect(x - 34, y - 180, 68, 46, "#d4a23a"); ell(x - 14, y - 158, 9, 5, "#fff"); ell(x + 14, y - 158, 9, 5, "#fff"); circ(x - 14, y - 158, 3.5, "#1e3a8a"); circ(x + 14, y - 158, 3.5, "#1e3a8a"); line(x - 24, y - 168, x - 6, y - 166, "#1e3a8a", 2); line(x + 6, y - 166, x + 24, y - 168, "#1e3a8a", 2); line(x, y - 152, x - 3, y - 144, "#1e3a8a", 2);
        for (let k = 0; k < 9; k++) rect(x - 26 + k * 2.5, y - 196 - k * 11, 52 - k * 5, 10, k % 2 ? "#c08a2a" : "#e2b347"); poly([[x - 20, y - 296], [x + 20, y - 296], [x, y - 330]], "#e2b347"); });
      // prayer wheels along the base
      for (let x = 20; x < W; x += 34) { if (Math.abs(x - W / 2) < 470) continue; rect(x - 12, H * .8 - 40, 24, 36, "#a16207"); rect(x - 12, H * .8 - 34, 24, 4, "#fde68a"); rect(x - 12, H * .8 - 14, 24, 4, "#fde68a"); }
    },
    anim(t) {
      for (let i = 0; i < 6; i++) { const cx = W * (i < 3 ? .1 : .9), y = H * .8 - 320; for (let k = 0; k < 5; k++) { const a = -.9 - k * .14 + (i % 3) * .5 + (i < 3 ? 0 : Math.PI), x = cx + Math.cos(a) * (60 + k * 28), yy = y + 40 + k * 26 + Math.sin(t * 2 + k) * 3; if (Math.abs(x - W / 2) < 470) continue; rect(x - 6, yy, 12, 15, ["#1d4ed8", "#f8fafc", "#dc2626", "#16a34a", "#facc15"][k]); } }
      if (Math.random() < .02) P.push({ x: Math.random() < .5 ? -10 : W + 10, y: H * (.15 + Math.random() * .3), a: 0, k: "bird", v: 0 });
    },
  },

  teahouse: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#7dd3fc"], [.6, "#e0f2fe"], [1, "#d6c3a0"]]); g.fillRect(0, 0, W, H);
      seed = 21; for (const [c, base, amp] of [["#cbd5e1", .45, .3], ["#94a3b8", .55, .22]]) { const pts = []; for (let x = 0; x <= W + 60; x += 60) pts.push([x, H * base - Math.abs(Math.sin(x / 260 + base * 8)) * H * amp - rnd() * 20]); g.beginPath(); g.moveTo(0, H); pts.forEach(p => g.lineTo(...p)); g.lineTo(W, H); g.fillStyle = c; g.fill(); pts.forEach(p => { if (p[1] < H * (base - amp * .5)) poly([[p[0] - 34, p[1] + 30], [p[0], p[1]], [p[0] + 34, p[1] + 30], [p[0] + 10, p[1] + 22], [p[0] - 8, p[1] + 34]], "#f8fafc"); }); }
      g.fillStyle = "#65a30d"; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 40) g.lineTo(x, H * .72 - Math.sin(x / 200) * 30); g.lineTo(W, H); g.fill();
      [[W * .08, 1], [W * .92, -1]].forEach(([x]) => { if (W < 1100) return; const y = H * .78; rect(x - 90, y - 120, 180, 120, "#f5f0e1"); rect(x - 92, y - 130, 184, 14, "#15803d"); for (let i = 0; i < 3; i++) { rect(x - 70 + i * 52, y - 100, 34, 30, "#1d4ed8"); rect(x - 66 + i * 52, y - 96, 26, 22, "#fde68a"); } rect(x - 16, y - 50, 32, 50, "#7c2d12"); });
    },
    anim(t) { if (Math.random() < .25) P.push({ x: W * (Math.random() < .5 ? .1 : .9), y: H * .62, a: 0, k: "smoke" }); for (let i = 0; i < 2; i++) { const x0 = i ? W * .9 : W * .1; for (let k = 0; k < 8; k++) { const x = x0 - 90 + k * 24, y = H * .6 + Math.sin(k / 7 * Math.PI) * 10, sw = Math.sin(t * 3 + k) * 3; poly([[x, y], [x + 16, y], [x + 16 + sw, y + 18], [x + sw, y + 18]], ["#2563eb", "#f8fafc", "#dc2626", "#16a34a", "#facc15"][k % 5]); } } },
  },
  pottery: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#fbbf77"], [.6, "#fde7c7"], [1, "#b45309"]]); g.fillRect(0, 0, W, H);
      rect(0, H * .8, W, H * .2, "#a16207"); for (let x = 0; x < W; x += 60) line(x, H * .8, x - 30, H, "rgba(80,40,10,.2)", 2);
      seed = 31; for (let r = 0; r < 3; r++) for (let x = 20; x < W; x += 54) { if (Math.abs(x - W / 2) < 480) continue; const y = H * (.6 + r * .08), s = 14 + rnd() * 8; ell(x, y, s, s * 1.1, ["#c2410c", "#b45309", "#9a3412"][(r + x) % 3]); ell(x, y - s * 1.05, s * .5, s * .2, "#451a03"); }
      [[W * .1], [W * .9]].forEach(([x]) => { if (W < 1100) return; const y = H * .5; g.fillStyle = "#9a3412"; g.beginPath(); g.arc(x, y, 90, Math.PI, 0); g.fill(); rect(x - 26, y - 40, 52, 40, "#1a0a04"); });
    },
    anim(t) { for (const x of [W * .1, W * .9]) { if (W < 1100) continue; glow(x, H * .5 - 20, 70, "rgba(255,120,30,.6)", .6 + Math.sin(t * 6) * .15); flame(x, H * .5, 24, t, x); } if (Math.random() < .3) P.push({ x: W * (Math.random() < .5 ? .1 : .9), y: H * .4, a: 0, k: "smoke" }); },
  },
  loom: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#2a1206"], [1, "#4a2512"]]); g.fillRect(0, 0, W, H);
      const C = ["#b91c1c", "#111827", "#f8fafc", "#f59e0b"]; for (const x0 of [0, W - 300]) { if (W < 1100) break; for (let r = 0; r < H / 24; r++) for (let c = 0; c < 300 / 24; c++) { const d = Math.abs((c % 6) - 2.5) + Math.abs((r % 6) - 2.5); g.globalAlpha = .55; rect(x0 + c * 24, r * 24, 24, 24, C[d < 1.5 ? 3 : d < 2.5 ? 0 : d < 3.5 ? 1 : 2]); } } g.globalAlpha = 1;
      g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, 0, W, H);
    },
    anim(t) { for (let i = 0; i < 6; i++) { const x = (i % 2 ? W * .93 : W * .07), y = H * (.2 + Math.floor(i / 2) * .25); glow(x, y, 50, "rgba(255,180,80,.35)", .5 + Math.sin(t * 2 + i) * .1); } },
  },
  jungle: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#fde68a"], [.5, "#bbf7d0"], [1, "#365314"]]); g.fillRect(0, 0, W, H);
      seed = 41; for (let i = 0; i < 26; i++) { const x = rnd() * W; if (Math.abs(x - W / 2) < 470) continue; const y = H * (.3 + rnd() * .3); rect(x - 8, y, 16, H - y, "#4a2a12"); circ(x, y, 60 + rnd() * 40, ["#166534", "#15803d", "#3f6212"][i % 3]); }
      g.fillStyle = "#4d7c0f"; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, H * .8 - Math.abs(Math.sin(x * .3)) * 40); g.lineTo(W, H); g.fill();
    },
    anim(t) { for (let i = 0; i < 30; i++) { const x = (i * 97 + t * 10) % W, y = H * .3 + (i * 53) % (H * .5); if (Math.abs(x - W / 2) < 460) continue; glow(x, y, 6, "rgba(255,255,200,.8)", (Math.sin(t * 3 + i) + 1) / 2); } if (Math.random() < .01) P.push({ x: Math.random() < .5 ? -10 : W + 10, y: H * (.1 + Math.random() * .2), a: 0, k: "bird", v: 0 }); },
  },
  city: {
    base() {
      g.fillStyle = lin(0, 0, 0, H, [[0, "#9fd0f5"], [.7, "#f3d2a8"], [1, "#78716c"]]); g.fillRect(0, 0, W, H);
      seed = 51; for (let x = 0; x < W; x += 90 + rnd() * 30) { if (Math.abs(x - W / 2) < 520) continue; const h = 160 + rnd() * 220; rect(x, H - h, 84, h, ["#b4532a", "#c2410c", "#a16207", "#e7d8bf"][Math.floor(rnd() * 4)]); for (let y = H - h + 20; y < H - 60; y += 44) for (let k = 0; k < 2; k++) rect(x + 14 + k * 34, y, 20, 26, rnd() < .3 ? "#fde68a" : "#3b1d0b"); poly([[x - 6, H - h], [x + 42, H - h - 30], [x + 90, H - h]], "#451a03"); }
      for (let i = 0; i < 6; i++) { const y = H * (.2 + i * .03); g.strokeStyle = "rgba(20,20,20,.5)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(W / 2, y + 60, W, y + i * 5); g.stroke(); }
    },
    anim(t) { const y = H * .93; for (let i = 0; i < 3; i++) { const x = ((t * 80 + i * 500) % (W + 200)) - 100; if (Math.abs(x - W / 2) < 460) continue; rect(x - 30, y - 30, 60, 26, "#16a34a"); rect(x - 30, y - 34, 60, 6, "#f8fafc"); circ(x - 18, y - 2, 7, "#111"); circ(x + 18, y - 2, 7, "#111"); } },
  },
};
const sc = S[scene] || S.monastery;

function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; g.clearRect(0, 0, W, H); sc.base(); stat = g.getImageData(0, 0, W, H); }
addEventListener("resize", resize); resize();
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let last = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (now - last < 33) return; const dt = Math.min(.1, (now - last) / 1000); last = now; T += dt;
  g.putImageData(stat, 0, 0); sc.anim(T);
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.a += dt;
    if (p.k === "smoke") { p.y -= 22 * dt; p.x += Math.sin(p.a * 1.5 + i) * 12 * dt; g.globalAlpha = .18 * (1 - p.a / 6); circ(p.x, p.y, 6 + p.a * 8, "#e7e0d8"); if (p.a > 6) P.splice(i, 1); }
    else if (p.k === "steam") { p.y -= 40 * dt; p.x += Math.sin(p.a * 2 + i) * 14 * dt; g.globalAlpha = .2 * (1 - p.a / 4); circ(p.x, p.y, 8 + p.a * 10, "#fff"); if (p.a > 4) P.splice(i, 1); }
    else if (p.k === "ember") { p.y -= 70 * dt; p.x += Math.sin(p.a * 4 + i) * 20 * dt; g.globalAlpha = 1 - p.a / 3; circ(p.x, p.y, 1.8, "#ffb347"); if (p.a > 3) P.splice(i, 1); }
    else if (p.k === "gold") { p.y += 30 * dt; p.x += Math.sin(p.a * 2 + i) * 10 * dt; g.globalAlpha = .7 * (.5 + .5 * Math.sin(p.a * 8)); circ(p.x, p.y, 1.6, "#ffe59a"); if (p.y > H) P.splice(i, 1); }
    else if (p.k === "petal") { p.y += 60 * dt; p.x += Math.sin(p.a * 2 + i) * 30 * dt; g.globalAlpha = 1; g.save(); g.translate(p.x, p.y); g.rotate(p.a * 3); ell(0, 0, 4, 2, p.c); g.restore(); if (p.y > H) P.splice(i, 1); }
    else if (p.k === "snow") { p.y += (40 + p.r * 20) * dt; p.x += Math.sin(p.a + i) * 15 * dt; g.globalAlpha = .9; circ(p.x, p.y, p.r, "#fff"); if (p.y > H) P.splice(i, 1); }
    else if (p.k === "fly") { p.x += Math.sin(p.a * 1.3 + i) * 40 * dt; p.y += Math.cos(p.a * 1.7 + i) * 30 * dt - 8 * dt; const w = Math.abs(Math.sin(p.a * 14)) * 6 + 1; ell(p.x - 3, p.y, w, 4, p.c); ell(p.x + 3, p.y, w, 4, p.c); if (p.a > 10) P.splice(i, 1); }
    else if (p.k === "bird") { if (!p.v) p.v = p.x < 0 ? 60 : -60; p.x += p.v * dt; p.y += Math.sin(p.a * 2) * 6 * dt; const f = Math.sin(p.a * 10) * 5; line(p.x - 8, p.y - f, p.x, p.y, "#334155", 2); line(p.x, p.y, p.x + 8, p.y - f, "#334155", 2); if (p.a > 40) P.splice(i, 1); }
    g.globalAlpha = 1; }
  if (P.length > 220) P.splice(0, P.length - 220);
  // soft vignette that keeps the game in focus
  g.fillStyle = rad(W / 2, H / 2, Math.min(W, H) * .35, Math.max(W, H) * .75, [[0, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.55)"]]); g.fillRect(0, 0, W, H);
  if (still) return;
}
requestAnimationFrame(loop);

// ----- ambient sound (starts after the first tap or key, can be muted) -----
const KEY = "arcade-ambience-muted";
let muted = localStorage.getItem(KEY) === "1", ac = null, master = null;
const btn = document.createElement("button"); btn.id = "sound"; document.body.appendChild(btn);
const label = () => btn.textContent = muted ? "♪ Ambience off" : "♪ Ambience on";
label();
btn.onclick = e => { e.stopPropagation(); muted = !muted; localStorage.setItem(KEY, muted ? "1" : "0"); label(); if (!muted) start(); if (master) master.gain.setTargetAtTime(muted ? 0 : .5, ac.currentTime, .3); btn.blur(); };
function noise(sec = 2) { const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; return s; }
function osc(f, type, v, dest) { const o = ac.createOscillator(), gn = ac.createGain(); o.type = type; o.frequency.value = f; gn.gain.value = v; o.connect(gn).connect(dest || master); o.start(); return o; }
function ping(fs, decay, v) { const t0 = ac.currentTime; fs.forEach((f, i) => { const o = ac.createOscillator(), gn = ac.createGain(); o.frequency.value = f; gn.gain.setValueAtTime(0, t0); gn.gain.linearRampToValueAtTime(v / (i + 1), t0 + .02); gn.gain.exponentialRampToValueAtTime(.0001, t0 + decay); o.connect(gn).connect(master); o.start(t0); o.stop(t0 + decay); }); }
function filtered(type, f, q, v) { const n = noise(), fl = ac.createBiquadFilter(), gn = ac.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; gn.gain.value = v; n.connect(fl).connect(gn).connect(master); n.start(); return { fl, gn }; }
function drum(f, v) { const t0 = ac.currentTime, o = ac.createOscillator(), gn = ac.createGain(); o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * .5, t0 + .2); gn.gain.setValueAtTime(v, t0); gn.gain.exponentialRampToValueAtTime(.0001, t0 + .35); o.connect(gn).connect(master); o.start(t0); o.stop(t0 + .4); }
const SOUND = {
  monastery() { osc(110, "sine", .05); osc(110.6, "sine", .04); osc(165, "sine", .02); setInterval(() => ping([392, 392 * 2.7, 392 * 5.1], 7, .05), 9000); ping([392, 392 * 2.7], 7, .05); },
  kitchen() { filtered("lowpass", 500, 1, .05); setInterval(() => { if (Math.random() < .6) { const { gn } = filtered("highpass", 3000, 1, .0); gn.gain.setValueAtTime(.08, ac.currentTime); gn.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .05); } }, 180); },
  rooftops() { const { fl } = filtered("bandpass", 400, .7, .12); setInterval(() => fl.frequency.setTargetAtTime(250 + Math.random() * 600, ac.currentTime, 1.5), 2000); },
  belltower() { filtered("bandpass", 300, .6, .05); const ring = () => ping([98, 98 * 2.76, 98 * 5.4, 98 * 8.9], 6, .08); ring(); setInterval(ring, 7000); },
  palace() { osc(73.4, "sine", .04); osc(110, "triangle", .012); let k = 0; setInterval(() => { drum(k % 4 === 0 ? 90 : 140, k % 4 === 0 ? .18 : .06); k++; }, 600); },
  festival() { filtered("bandpass", 800, .5, .06); let k = 0; setInterval(() => { const pat = [1, 0, 1, 1, 0, 1, 0, 1]; if (pat[k % 8]) drum(k % 8 === 0 ? 100 : 170, .14); k++; }, 220); },
  valley() { const { fl } = filtered("bandpass", 600, .5, .05); setInterval(() => fl.frequency.setTargetAtTime(400 + Math.random() * 500, ac.currentTime, 2), 2500); setInterval(() => { if (Math.random() < .7) { const f = 2400 + Math.random() * 900; for (let i = 0; i < 3; i++) setTimeout(() => ping([f + i * 120], .12, .015), i * 110); } }, 2600); },
  river() { filtered("lowpass", 380, .8, .14); filtered("bandpass", 1400, 1.2, .02); setInterval(() => ping([523, 784], 2.2, .02), 11000); },
  snow() { const { fl } = filtered("bandpass", 350, 1.4, .1); setInterval(() => fl.frequency.setTargetAtTime(200 + Math.random() * 500, ac.currentTime, 2.5), 3000); setInterval(() => ping([220, 220 * 2.7], 5, .03), 12000); },
  stupa() { osc(98, "sine", .035); osc(147, "sine", .015); setInterval(() => ping([1568, 2093], 1.2, .02), 3200); let k = 0; setInterval(() => { drum(k % 2 ? 160 : 110, .05); k++; }, 1400); },
  teahouse() { const { fl } = filtered("bandpass", 500, .6, .06); setInterval(() => fl.frequency.setTargetAtTime(300 + Math.random() * 500, ac.currentTime, 2), 3000); setInterval(() => ping([1568], .4, .015), 4100); },
  pottery() { filtered("lowpass", 300, 1, .07); let k = 0; setInterval(() => { drum(k % 2 ? 140 : 90, .05); k++; }, 900); },
  loom() { let k = 0; setInterval(() => { const { gn } = filtered("highpass", 2500, 1, 0); gn.gain.setValueAtTime(.05, ac.currentTime); gn.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .08); drum(k % 2 ? 220 : 160, .04); k++; }, 700); },
  jungle() { filtered("bandpass", 3000, 2, .02); setInterval(() => { if (Math.random() < .7) { const f = 1800 + Math.random() * 1500; for (let i = 0; i < 4; i++) setTimeout(() => ping([f - i * 80], .1, .015), i * 90); } }, 1600); },
  city() { filtered("lowpass", 250, .7, .1); setInterval(() => { if (Math.random() < .5) { ping([440, 554], .3, .02); } }, 2600); },
  nighttree() { osc(130.8, "sine", .025); osc(196, "sine", .015); setInterval(() => { for (let i = 0; i < 3; i++) setTimeout(() => ping([4200 + Math.random() * 300], .05, .012), i * 60); }, 900); },
};
function start() { if (ac || muted) return; try { ac = new AudioContext(); master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination); master.gain.setTargetAtTime(.5, ac.currentTime, 1.5); (SOUND[scene] || SOUND.monastery)(); } catch (e) {} }
const first = () => { start(); removeEventListener("pointerdown", first); removeEventListener("keydown", first); };
addEventListener("pointerdown", first); addEventListener("keydown", first);
} catch (e) { console.warn("ambience off:", e); } })();
