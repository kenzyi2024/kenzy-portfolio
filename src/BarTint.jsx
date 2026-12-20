import useScroll from './lib/useScroll';

const CREAM = '#f5edda';

// Safari colours its own bars from the page: the top one from theme-color, and on newer iPhones both from
// the body. This keeps them matched to whatever is beside them. Sections that aren't cream say so with
// data-bar, plus data-foot when they end in a different colour.
export default function BarTint() {
  useScroll(() => {
    const sections = [...document.querySelectorAll('[data-bar]')];
    const at = y => sections.find(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; })?.dataset;
    const top = at(1)?.bar ?? CREAM, low = at(window.innerHeight - 1), foot = low?.foot ?? low?.bar ?? CREAM;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta.content !== top) meta.content = top;
    if (document.body.dataset.tint !== foot) { document.body.dataset.tint = foot; document.body.style.backgroundColor = foot; }
  });
  return null;
}
