// Every stitched piece on the page: what it draws, its thread, and how it is sewn.
import { image, line, pressed, setLine } from './stitch';
import roseSrc from '../assets/paintings/rose.webp';
import bellsSrc from '../assets/paintings/bells.webp';

const CREAM = '#f5edda', WINE = '#6b1232', ROSE = '#d58198', OLIVE = '#8c8832', BLUSH = '#e9a3b6';
const ROMAN = "400 PX 'Libre Caslon Condensed'", ITALIC = `italic ${ROMAN}`;
const small = () => innerWidth < 800;
const size = (phone, desk) => () => (small() ? phone : typeof desk === 'function' ? desk() : desk);
const big = size(3.6, () => Math.max(5, innerWidth / 250));
const once = fn => { let p; return () => (p ??= fn()); };

const type = once(() => Promise.all([document.fonts.load(ROMAN.replace('PX', '90px')), document.fonts.load(ITALIC.replace('PX', '90px'))]));
const lettered = draw => async () => { await type(); return draw; };

// Two botanical plates by Redouté, lifted off their paper
const rosePlate = once(() => image(roseSrc));
const rose = once(async () => pressed(await rosePlate(), [.1, .06, .8, .83], { thr: 34, carve: 13, n: 640, skip: [[0, .9, .36, 1], [.62, .9, 1, 1]] }));
const bells = once(async () => pressed(await image(bellsSrc), [.16, 0, .66, .86], { thr: 60, carve: 20, n: 560, skip: [[.68, .9, 1, 1]] }));

// Stand a flower with its stem at x, y
const plant = (c, flower, x, y, h, { flip = 1, rot = 0 } = {}) => {
  const w = h * flower.width / flower.height;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(flip, 1); c.drawImage(flower, -w / 2, -h, w, h); c.restore();
};

export const kenzy = { cell: big, color: CREAM, hot: BLUSH, speed: 1500, prepare: lettered(setLine('Kenzy', ROMAN, { widest: 'Ibrahim', size: .86, base: .76, weight: .006 })) };
export const ibrahim = { cell: big, color: CREAM, hot: BLUSH, speed: 1900, prepare: lettered(setLine('Ibrahim', ITALIC, { size: .98, base: .9, weight: .006 })) };
export const sayHello = { cell: big, color: CREAM, hot: '#3f0a1e', prepare: lettered(setLine('Say hello', ROMAN, { size: .95, base: .74, align: 'center', weight: .006 })) };
export const employer = name => ({ cell: size(3, () => Math.max(4, innerWidth / 330)), color: WINE, hot: ROSE, speed: 1500, prepare: lettered(line(name, ROMAN, { weight: .016, pad: .015 })) });

// Lines from lib/shapes.js stitched over a picture. A phone card is narrower than the picture and crops it,
// so with `focus` the lines shift along with the part that is still in view.
export const marks = (lines, color = '#b02f5c', focus) => ({
  cell: size(3.4, () => Math.max(4, innerWidth / 260)), color, hot: BLUSH, speed: 1900, cut: .4,
  prepare: async () => (c, w, h) => {
    c.strokeStyle = color; c.lineWidth = small() ? 4.2 : Math.max(5.5, innerWidth / 210); c.lineJoin = c.lineCap = 'round';
    const wide = focus === undefined ? w : Math.max(w, h * 1.6), left = (w - wide) * (focus ?? 0);
    lines.forEach(line => { c.beginPath(); line.forEach(([x, y]) => c.lineTo(left + x * wide, y * h)); c.stroke(); });
  },
});

export const sprays = {
  cell: big, color: CREAM, hot: BLUSH, order: 'up', speed: 2600, cut: .42,
  prepare: async () => {
    const r = await rose();
    return (c, w, h) => {
      // on narrow phones the job title runs nearly the full width, so the right rose stays below it too
      if (small()) { plant(c, r, w * .93, h * (w < 370 ? 1.17 : 1.04), h * .23, { rot: .12 }); plant(c, r, w * .3, h * 1.125, h * .19, { flip: -1, rot: -.2 }); return; }
      const tall = Math.min(h, w * .6); // in squarer windows the width sets the size, so the roses never reach the words
      plant(c, r, w * (h > w ? .2 : .275), h + tall * .07, tall * .56, { flip: -1, rot: -.1 }); plant(c, r, w * .915, h + tall * .03, tall * .9, { rot: .07 }); if (h < w) plant(c, r, w * .69, h + tall * .14, tall * .4, { rot: .2 });
    };
  },
};

// The painted rose, continued in thread of its own colours
export const paintedRose = {
  cell: size(4, 6), hot: OLIVE, order: 'up', when: 'scroll', span: [1, .1], cut: .5,
  prepare: async () => {
    const plate = await rosePlate(), cut = pressed(plate, [0, 0, 1, 1], { thr: 62, skip: [[0, .87, .44, 1], [.52, .87, 1, 1], [0, .9, 1, 1]], n: 760 });
    return (c, w, h) => { const ph = w * plate.height / plate.width; c.drawImage(cut, 0, (h - ph) * .22, w, ph); };
  },
};

// The border along the foot of each project's sleeve: roses or a row of fritillaries
export const border = (color, i) => ({
  cell: size(4, 5), color, hot: CREAM, order: 'up', speed: 1800, cut: .5,
  prepare: async () => {
    if (i % 3 === 1) { const b = await bells(); return (c, w, h) => [.1, .3, .5, .7, .9].forEach((x, k) => plant(c, b, w * x, h * 1.04, h * (.7 + .14 * ((k * 7) % 3)), { flip: k % 2 ? -1 : 1 })); }
    const r = await rose(), f = i % 2 ? -1 : 1;
    return (c, w, h) => { plant(c, r, w * (f > 0 ? .8 : .2), h * 1.1, h * 1.12, { flip: f, rot: f * .1 }); plant(c, r, w * (f > 0 ? .34 : .66), h * 1.2, h * .82, { flip: -f, rot: -f * .16 }); };
  },
});

export const quoteRose = {
  cell: size(4.4, 6.5), color: '#a44a61', hot: ROSE, order: 'up', when: 'scroll', span: [.95, .2], cut: .5,
  prepare: async () => { const r = await rose(); return (c, w, h) => plant(c, r, w * .55, h * 1.08, h * 1.12); },
};

// Sewn from the blossoms beside the first job down to the root beside the last
export const stem = {
  cell: size(4, 6.5), color: '#d9cf9a', hot: ROSE, order: 'down', when: 'scroll', span: [.64, .39], ragged: .07, chase: 620, glint: 4200, cut: .45,
  prepare: async () => {
    const b = await bells();
    // on a phone the leaves run past the column instead of being squeezed into it
    return (c, w, h) => { const pw = small() ? Math.max(w, h * .4) : w; c.drawImage(b, (w - pw) / 2, 0, pw, h); };
  },
};

export const icon = svg => ({
  cell: size(3.6, 4.6), color: WINE, hot: OLIVE, order: 'up', speed: 1300,
  prepare: async () => {
    const im = await image('data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg', '<svg width="400" height="400"')));
    return (c, w, h) => { const s = Math.min(w, h); c.drawImage(im, (w - s) / 2, (h - s) / 2, s, s); };
  },
});
