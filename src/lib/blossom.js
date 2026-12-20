// The cursor: a cross-stitched blossom that sheds petals, and grows and spins over links.

// One character per stitch: w petal, y pale yellow, g gold
const PATTERN = [
  '.........www.........',
  '........wwwww........',
  '.......wwwwwww.......',
  '.......wwwwwww.......',
  '.......wwwwwww.......',
  '...www.wwwwwww.......',
  '.wwwwwwwwyyywwwwwwww.',
  'wwwwwwwwwygywwwwwwwww',
  'wwwwwwywwygwwyywwwwww',
  'wwwwwyygywgwggyywwwww',
  '.wwwwyyggywgyywwwwww.',
  '...wwwyyyyyggwwwwww..',
  '.....wwwwggwggww.....',
  '....wwwwygywggyw.....',
  '....wwwwygwwyyyww....',
  '...wwwwwyywwwywww....',
  '...wwwwwwwwwwwwwww...',
  '...wwwwww..wwwwwww...',
  '...wwwww....wwwwww...',
  '....ww.......wwww....',
];
const THREAD = { w: ['#fdfaf0', '#d9d3bd'], y: ['#f8e6a6', '#d9bd62'], g: ['#eda93f', '#b87718'] }; // [light, shade]
const STITCH = 14, EDGE = 26, SPAN = PATTERN[0].length * STITCH;

// Sewn once at a large size, then scaled, so it stays crisp while it turns
function sewBlossom() {
  const sprite = document.createElement('canvas'), g = sprite.getContext('2d'), s = STITCH;
  sprite.width = SPAN + EDGE * 2; sprite.height = PATTERN.length * s + EDGE * 2;
  const each = fn => PATTERN.forEach((row, y) => [...row].forEach((k, x) => k !== '.' && fn(THREAD[k], EDGE + x * s, EDGE + y * s)));
  g.shadowColor = 'rgba(52,26,20,.62)'; g.shadowBlur = 15; g.shadowOffsetY = 3; g.fillStyle = THREAD.w[1]; // keeps white visible on cream
  g.beginPath(); each((_, x, y) => g.rect(x - .5, y - .5, s + 1, s + 1)); g.fill(); g.shadowColor = 'transparent';
  g.lineCap = 'round'; g.lineWidth = s * .5;
  each(([light, shade], x, y) => {
    g.fillStyle = shade; g.fillRect(x, y, s, s); g.strokeStyle = light;
    g.globalAlpha = .72; g.beginPath(); g.moveTo(x + s * .76, y + s * .24); g.lineTo(x + s * .24, y + s * .76); g.stroke();
    g.globalAlpha = 1; g.beginPath(); g.moveTo(x + s * .24, y + s * .24); g.lineTo(x + s * .76, y + s * .76); g.stroke();
  });
  return sprite;
}

export function followPointer(canvas, signal) {
  const g = canvas.getContext('2d'), blossom = sewBlossom(), root = document.documentElement;
  let w, h, at = null, link = null, petals = [], open = 0, press = 0, spin = 0, travel = 0, frame = 0, last = 0;
  const fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
    canvas.width = w * d; canvas.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
  };
  const go = () => { if (!signal.aborted) frame ||= requestAnimationFrame(draw); };
  const shed = (x, y, vx, vy, life) => petals.push({ x, y, vx, vy, life, turn: Math.random() * 6, twist: (Math.random() - .5) * 3.4, size: .8 + Math.random() * .45, born: performance.now() });
  // Over a link the blossom dips below the pointer so the words stay readable
  const centre = () => [at.x + 20 * open, at.y + 46 * open];
  const leave = () => { at = link = null; root.classList.remove('blossom'); go(); };

  function draw(now) {
    frame = 0; const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; g.clearRect(0, 0, w, h);
    const target = link ? 1 : 0; open += (target - open) * Math.min(1, dt * 10); press = Math.max(0, press - dt * 3.2);
    petals = petals.filter(p => now - p.born < p.life);
    for (const p of petals) {
      const t = (now - p.born) / 1000, k = (now - p.born) / p.life;
      g.save(); g.translate(p.x + p.vx * t * (1 - k * .35) + Math.sin(t * 3.4 + p.turn) * 9, p.y + p.vy * t + 15 * t * t); g.rotate(p.turn + p.twist * t); g.scale(p.size, p.size);
      g.globalAlpha = Math.min(1, (1 - k) * 1.6); g.fillStyle = '#fffaf0'; g.shadowColor = 'rgba(52,26,20,.38)'; g.shadowBlur = 5;
      g.beginPath(); g.moveTo(0, -7); g.bezierCurveTo(7, -4, 5.5, 6, 0, 8); g.bezierCurveTo(-5.5, 6, -7, -4, 0, -7); g.fill(); g.restore();
    }
    if (at) {
      const [x, y] = centre(), scale = (50 + 20 * open) * (1 + press * .16) / SPAN; spin += dt * open * 2.6;
      g.save(); g.translate(x, y); g.rotate(spin); g.scale(scale, scale); g.imageSmoothingQuality = 'high';
      g.drawImage(blossom, -blossom.width / 2, -blossom.height / 2 + 4); g.restore();
      if (open > .05) { // the exact point being clicked
        const r = 4; g.globalAlpha = open; g.lineCap = 'round';
        for (const [width, color] of [[5, 'rgba(52,26,20,.55)'], [2.6, '#fffaf0']]) { g.lineWidth = width; g.strokeStyle = color; g.beginPath(); g.moveTo(at.x - r, at.y - r); g.lineTo(at.x + r, at.y + r); g.moveTo(at.x + r, at.y - r); g.lineTo(at.x - r, at.y + r); g.stroke(); }
        g.globalAlpha = 1;
      }
    }
    if (petals.length || press || Math.abs(open - target) > .01 || (at && link)) go(); else last = 0;
  }

  const on = (target, type, fn) => target.addEventListener(type, fn, { passive: true, signal });
  on(window, 'pointermove', e => {
    if (e.pointerType !== 'mouse') { if (at) leave(); return; }
    if (at) travel += Math.hypot(e.clientX - at.x, e.clientY - at.y); else root.classList.add('blossom');
    at = { x: e.clientX, y: e.clientY }; link = e.target.closest?.('a,button') ?? null;
    if (travel > (e.target.closest?.('[data-cloth]') ? 170 : 80)) { // fewer petals where the thread already follows the pointer
      travel = 0; const [x, y] = centre(); shed(x, y + 6, (Math.random() - .5) * 24, 16 + Math.random() * 20, 1700);
    }
    go();
  });
  on(window, 'scroll', () => { if (at) { link = document.elementFromPoint(at.x, at.y)?.closest('a,button') ?? null; go(); } });
  on(window, 'pointerdown', e => {
    if (!at || e.pointerType !== 'mouse') return; press = 1; const [x, y] = centre();
    for (let i = 0; i < 9; i++) { const a = i * Math.PI / 4.5 + Math.random() * .3, v = 48 + Math.random() * 52; shed(x, y, Math.cos(a) * v, Math.sin(a) * v - 14, 1250); }
    go();
  });
  on(root, 'pointerleave', leave); on(window, 'blur', leave); on(window, 'resize', fit); fit();
  signal.addEventListener('abort', () => { cancelAnimationFrame(frame); root.classList.remove('blossom'); });
}
