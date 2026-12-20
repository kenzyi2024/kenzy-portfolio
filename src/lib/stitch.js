// Cross-stitch engine. Whatever `draw` paints on a canvas is resampled into rows of ×'s.
//   when: 'enter'   sews each time the canvas comes into view, and unpicks once it has left
//   when: 'scroll'  follows the scrollbar both ways
// `prepare` runs only when the canvas is nearly in view and returns the draw function.
// Aborting `signal` stops every listener, observer, timer and frame.
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const css = (c, k = 1) => `rgb(${c[0] * k | 0},${c[1] * k | 0},${c[2] * k | 0})`;
export const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

export async function sew(canvas, { cell = () => 6, prepare, color, hot = '#d58198', order = 'x', when = 'enter', speed = 1700, cut = 0.38, span = [0.95, 0.35], ragged = .18, chase = 110, glint = 8500 }, signal) {
  const watch = (fn, options) => { const io = new IntersectionObserver(fn, options); io.observe(canvas); signal.addEventListener('abort', () => io.disconnect()); return io; };
  await new Promise(ok => { const io = watch(e => e.some(x => x.isIntersecting) && (io.disconnect(), ok()), { rootMargin: '300px' }); });
  const draw = await prepare(); if (signal.aborted) return;
  const g = canvas.getContext('2d'), H = rgb(hot);
  let W, HH, cols, rows, list, grid, shown = 0, goal = 0, raf = 0, last = 0, visible = false;
  let C = cell();
  const build = () => {
    C = cell(); W = canvas.clientWidth; HH = canvas.clientHeight; if (!W || !HH) return false;
    const dpr = Math.min(devicePixelRatio || 1, 2), q = 4; cols = Math.ceil(W / C); rows = Math.ceil(HH / C);
    canvas.width = W * dpr; canvas.height = HH * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const off = document.createElement('canvas'); off.width = cols * q; off.height = rows * q;
    const o = off.getContext('2d', { willReadFrequently: true }); o.scale(q / C, q / C); draw(o, W, HH);
    const d = o.getImageData(0, 0, off.width, off.height).data, fixed = color && rgb(color); list = []; grid = new Map();
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      let a = 0, r = 0, gr = 0, b = 0;
      for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) { const p = ((y * q + j) * off.width + x * q + i) * 4, A = d[p + 3]; a += A; r += d[p] * A; gr += d[p + 1] * A; b += d[p + 2] * A; }
      if (a / (q * q * 255) < cut) continue;
      const t = order === 'up' ? 1 - y / rows : order === 'down' ? y / rows : order === 'out' ? Math.hypot(x / cols - .5, y / rows - .5) * 1.4 : x / cols;
      const k = { x, y, c: fixed || [r / a, gr / a, b / a], t: t * (1 - ragged) + Math.random() * ragged, heat: 0, on: false }; list.push(k); grid.set(y * cols + x, k);
    }
    list.sort((a, b) => a.t - b.t); base(); list.forEach((k, i) => { k.on = i < shown * list.length; if (k.on) put(k); }); return true;
  };
  const base = () => g.clearRect(0, 0, W, HH);
  const wipe = k => g.clearRect(k.x * C, k.y * C, C, C);
  const put = k => {
    const X = k.x * C, Y = k.y * C, m = C * .17, e = C - m, h = Math.min(1, Math.max(0, k.heat)), c = h ? k.c.map((v, i) => v + (H[i] - v) * h) : k.c;
    g.lineCap = 'round'; g.lineWidth = C * .24;
    g.strokeStyle = css(c, .8); g.beginPath(); g.moveTo(X + e, Y + m); g.lineTo(X + m, Y + e); g.stroke();
    g.strokeStyle = css(c); g.beginPath(); g.moveTo(X + m, Y + m); g.lineTo(X + e, Y + e); g.stroke();
  };
  const warm = new Set();                            // stitches still cooling from the pointer or a glint
  const tick = now => {
    const dt = Math.min(500, now - (last || now)); last = now;
    if (shown !== goal) {
      const stepBy = dt / (goal > shown ? speed : speed * .6), a = Math.round(shown * list.length);
      shown = when === 'scroll' ? shown + (goal - shown) * Math.min(1, dt / chase) : goal > shown ? Math.min(goal, shown + stepBy) : Math.max(goal, shown - stepBy);
      if (Math.abs(shown - goal) < .002) shown = goal;
      const b = Math.round(shown * list.length);
      for (let i = a; i < b; i++) { list[i].on = true; put(list[i]); }
      for (let i = a - 1; i >= b; i--) { list[i].on = false; wipe(list[i]); }
    }
    warm.forEach(k => { k.heat -= dt / 900; if (k.heat <= 0) { k.heat = 0; warm.delete(k); } if (k.on) { wipe(k); put(k); } });
    raf = shown !== goal || warm.size ? requestAnimationFrame(tick) : 0; if (!raf) last = 0;
  };
  signal.addEventListener('abort', () => cancelAnimationFrame(raf));
  const go = () => { if (!signal.aborted) raf ||= requestAnimationFrame(tick); };
  if (!build()) return;
  if (still) { shown = goal = 1; build(); } else {
    if (when === 'scroll') {
      const f = () => { const r = canvas.getBoundingClientRect(), h = innerHeight; if (r.top > h + 40) { if (shown) { shown = goal = 0; list.forEach(k => { k.on = false; k.heat = 0; }); warm.clear(); base(); } return; } if (r.bottom < -200) return; goal = Math.max(0, Math.min(1, (h * span[0] - r.top) / (r.height + h * (span[0] - span[1]) - h * .25))); go(); };
      addEventListener('scroll', f, { passive: true, signal }); f();
    } else watch(e => {                                   // sewn on the way in, unpicked once out of sight
      const x = e.at(-1); visible = x.isIntersecting;
      if (x.intersectionRatio > .18) { goal = 1; go(); } else if (!visible) { shown = goal = 0; warm.clear(); list.forEach(k => { k.on = false; k.heat = 0; }); base(); }
    }, { threshold: [0, .2] });
    const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / C, (e.clientY - r.top) / C]; };
    (canvas.closest('[data-cloth]') || canvas).addEventListener('pointermove', e => {
      const [px, py] = at(e), R = 7; if (px < -R || py < -R || px > cols + R || py > rows + R) return;
      for (let y = Math.max(0, py - R | 0); y <= Math.min(rows - 1, py + R); y++) for (let x = Math.max(0, px - R | 0); x <= Math.min(cols - 1, px + R); x++) {
        if ((x - px) ** 2 + (y - py) ** 2 > R * R) continue; const k = grid.get(y * cols + x);
        if (k?.on) { k.heat = 1.15; warm.add(k); }
      }
      if (warm.size) go();
    }, { passive: true, signal });
    const timer = setInterval(() => {              // a slow glint now and then, so finished work never goes dead
      if (when === 'enter' && !visible || shown < (when === 'scroll' ? .05 : 1) || document.hidden) return; let x = -4; const id = setInterval(() => { if (signal.aborted) return clearInterval(id); x += Math.max(1, cols / 60); list.forEach(k => { if (k.on && !k.heat && Math.abs(k.x + (rows - k.y) * .4 - x) < .8) { k.heat = .62; warm.add(k); } }); go(); if (x > cols + rows * .4) clearInterval(id); }, 32);
    }, glint);
    signal.addEventListener('abort', () => clearInterval(timer));
  }
  let rt, lw = innerWidth; addEventListener('resize', () => { if (innerWidth === lw) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(build, 180); }, { signal });
}

// One line of type fitted inside its canvas. Each line gets its own canvas, so lines can never cover each other.
export const line = (text, font, { align = 'center', weight = 0, pad = .03, fill = '#000' } = {}) => (c, w, h) => {
  const f = px => `${font.replace('PX', px + 'px')}`; c.font = f(100); const m = c.measureText(text), L = m.actualBoundingBoxLeft, R = m.actualBoundingBoxRight, U = m.actualBoundingBoxAscent, D = m.actualBoundingBoxDescent;
  const s = Math.min(w * (1 - 2 * pad) / (L + R), h * (1 - 2 * pad) / (U + D)), tw = (L + R) * s, th = (U + D) * s; c.font = f(100 * s);
  const x = (align === 'left' ? w * pad : align === 'right' ? w * (1 - pad) - tw : (w - tw) / 2) + L * s, y = (h - th) / 2 + U * s;
  c.fillStyle = c.strokeStyle = fill; c.lineJoin = 'round'; c.lineWidth = weight * s * 100; c.fillText(text, x, y); if (weight) c.strokeText(text, x, y);
};

// Lift a botanical plate off its paper. crop and skip are shares of the plate.
export const pressed = (im, [cx, cy, cw, ch], { thr = 26, skip = [], carve = 0, n = 520 } = {}) => {
  const o = document.createElement('canvas'), m = Math.round(n * (ch * im.height) / (cw * im.width)); o.width = n; o.height = m; const q = o.getContext('2d', { willReadFrequently: true });
  q.drawImage(im, cx * im.width, cy * im.height, cw * im.width, ch * im.height, 0, 0, n, m); const D = q.getImageData(0, 0, n, m), a = D.data, p = [0, 1, 2].map(i => (a[i + 4 * (n * 6 + 6)] + a[i + 4 * (n * 7 - 8)]) / 2);
  for (let i = 0; i < a.length; i += 4) { const x = (i / 4 % n) / n, y = (i / 4 / n | 0) / m, d = Math.abs(a[i] - p[0]) + Math.abs(a[i + 1] - p[1]) + Math.abs(a[i + 2] - p[2]); a[i + 3] = d > thr && !skip.some(s => x > s[0] && x < s[2] && y > s[1] && y < s[3]) ? 255 : 0; }
  if (carve) { // open the folds and veins: leave cloth bare wherever the engraving is darker than its surroundings
    const L = new Float32Array(n * m), r = Math.round(n / 34); for (let i = 0; i < L.length; i++) L[i] = a[i * 4] * .5 + a[i * 4 + 1] * .4 + a[i * 4 + 2] * .1;
    const S = new Float64Array((n + 1) * (m + 1)), Q = new Float64Array((n + 1) * (m + 1)); // averages count the plant only, never the paper
    for (let y = 0; y < m; y++) { let t = 0, u = 0; for (let x = 0; x < n; x++) { const i = y * n + x, j = (y + 1) * (n + 1) + x + 1; if (a[i * 4 + 3]) { t += L[i]; u++; } S[j] = S[j - n - 1] + t; Q[j] = Q[j - n - 1] + u; } }
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) { const i = y * n + x; if (!a[i * 4 + 3]) continue; const x0 = Math.max(0, x - r), x1 = Math.min(n, x + r), y0 = Math.max(0, y - r), y1 = Math.min(m, y + r), N = n + 1, box = T => T[y1 * N + x1] - T[y0 * N + x1] - T[y1 * N + x0] + T[y0 * N + x0], mean = box(S) / box(Q); if (L[i] < mean - carve) a[i * 4 + 3] = 0; }
  }
  q.putImageData(D, 0, 0); return o;
};

// Same as line(), but lines that belong together share one type size
export const setLine = (text, font, { widest = text, size = .8, base = .74, align = 'left', weight = 0 } = {}) => (c, w, h) => {
  const f = px => font.replace('PX', px + 'px'); c.font = f(100); const px = Math.min(h * size, w * .965 / c.measureText(widest).width * 100); c.font = f(px);
  const tw = c.measureText(text).width, x = align === 'left' ? w * .012 : align === 'right' ? w * .988 - tw : (w - tw) / 2; c.lineJoin = 'round'; c.lineWidth = weight * px; c.fillText(text, x, h * base); if (weight) c.strokeText(text, x, h * base);
};
